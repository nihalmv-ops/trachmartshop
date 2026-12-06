import assert from "node:assert/strict";
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/dbConnection.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

dotenv.config();

async function expectValidationError(doc, expectedField, label) {
  let caught = null;
  try {
    await doc.validate();
  } catch (err) {
    caught = err;
  }
  assert.ok(caught, `Expected validation error for: ${label}`);
  assert.equal(caught.name, "ValidationError", `Expected ValidationError for: ${label}`);
  if (expectedField) {
    assert.ok(
      caught.errors[expectedField],
      `Expected field "${expectedField}" error for: ${label}, got: ${Object.keys(caught.errors).join(", ")}`
    );
  }
}

async function runDatabaseTests() {
  try {
    console.log("[Test] Connecting to MongoDB...");
    const conn = await connectDB();

    assert.equal(conn.connection.readyState, 1, "MongoDB connection should be ready (1)");
    assert.equal(
      conn.connection.name,
      "ecommerce_db",
      `Expected database name "ecommerce_db", got "${conn.connection.name}"`
    );
    console.log(`[Test] Connected to database: ${conn.connection.name}`);

    // Verify all models are registered without duplicate compilation issues
    const registeredModels = mongoose.modelNames();
    for (const modelName of ["User", "Product", "Order"]) {
      assert.ok(
        registeredModels.includes(modelName),
        `Model "${modelName}" should be registered in Mongoose`
      );
    }
    console.log(`[Test] Models loaded: ${registeredModels.join(", ")}`);

    // 1. User validation tests (in-memory only, no DB writes)
    const validUser = new User({
      name: "  Alex Morgan  ",
      email: "  Alex.Morgan@Example.COM ",
      password: "placeholderPassword123",
    });
    await validUser.validate();
    assert.equal(validUser.name, "Alex Morgan", "User name should be trimmed");
    assert.equal(
      validUser.email,
      "alex.morgan@example.com",
      "User email should be trimmed and lowercased"
    );
    assert.equal(validUser.role, "user", "Default user role should be 'user'");
    assert.equal(validUser.isActive, true, "Default user isActive should be true");

    await expectValidationError(
      new User({ name: "Test", email: "invalid-email", password: "secret" }),
      "email",
      "invalid email format"
    );
    await expectValidationError(
      new User({ name: "Test", email: "test@example.com" }),
      "password",
      "missing password"
    );
    console.log("[Test] User schema validation passed.");

    // 2. Product validation tests (in-memory only, no DB writes)
    const validProduct = new Product({
      name: "Dell XPS 15",
      slug: "dell-xps-15",
      description: "Precision-milled aluminum laptop with OLED display.",
      brand: "Dell",
      category: "Laptop",
      price: 134900,
      stock: 12,
      images: ["https://example.com/xps.jpg"],
      specifications: {
        processor: "Intel Core i7-13700H",
        ram: "16GB",
        storage: "512GB SSD",
      },
      rating: 4.6,
      numReviews: 214,
      createdBy: validUser._id,
    });
    await validProduct.validate();
    assert.equal(validProduct.category, "laptop", "Category should be lowercased");

    await expectValidationError(
      new Product({
        name: "Bad Price Item",
        description: "Test",
        category: "laptop",
        price: -100,
      }),
      "price",
      "negative price"
    );
    await expectValidationError(
      new Product({
        name: "Bad Stock Item",
        description: "Test",
        category: "laptop",
        price: 1000,
        stock: -5,
      }),
      "stock",
      "negative stock"
    );
    await expectValidationError(
      new Product({
        name: "Bad Rating Item",
        description: "Test",
        category: "laptop",
        price: 1000,
        rating: 5.5,
      }),
      "rating",
      "rating above 5"
    );
    console.log("[Test] Product schema validation passed.");

    // 3. Order validation tests (in-memory only, no DB writes)
    const validOrder = new Order({
      user: validUser._id,
      orderItems: [
        {
          product: validProduct._id,
          name: validProduct.name,
          image: validProduct.images[0],
          price: validProduct.price,
          quantity: 1,
        },
      ],
      shippingAddress: {
        fullName: "Alex Morgan",
        phone: "9876543210",
        street: "123 Cyber Towers",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500081",
        country: "India",
      },
      paymentMethod: "UPI",
      itemsPrice: 134900,
      shippingPrice: 0,
      taxPrice: 0,
      totalPrice: 134900,
    });
    await validOrder.validate();
    assert.equal(validOrder.paymentStatus, "Pending", "Default paymentStatus should be Pending");
    assert.equal(validOrder.orderStatus, "Pending", "Default orderStatus should be Pending");

    await expectValidationError(
      new Order({
        user: validUser._id,
        orderItems: [
          {
            product: validProduct._id,
            name: validProduct.name,
            image: validProduct.images[0],
            price: 100,
            quantity: 0,
          },
        ],
        shippingAddress: {
          fullName: "Alex Morgan",
          phone: "9876543210",
          street: "123 Cyber Towers",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500081",
          country: "India",
        },
        paymentMethod: "Card",
        itemsPrice: 100,
        shippingPrice: 0,
        taxPrice: 0,
        totalPrice: 100,
      }),
      "orderItems.0.quantity",
      "order item quantity <= 0"
    );
    await expectValidationError(
      new Order({
        user: validUser._id,
        orderItems: [
          {
            product: validProduct._id,
            name: validProduct.name,
            image: validProduct.images[0],
            price: 100,
            quantity: 1,
          },
        ],
        shippingAddress: {
          fullName: "Alex Morgan",
          phone: "9876543210",
          street: "123 Cyber Towers",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500081",
          country: "India",
        },
        paymentMethod: "Card",
        itemsPrice: -50,
        shippingPrice: 0,
        taxPrice: 0,
        totalPrice: 100,
      }),
      "itemsPrice",
      "negative itemsPrice"
    );
    console.log("[Test] Order schema validation passed.");

    console.log("[Test] All Phase 2 database & model checks succeeded (no fake records inserted).");
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("[Test] MongoDB disconnected cleanly.");
    }
  }
}

runDatabaseTests().catch((err) => {
  console.error("[Test] Database test failed:", err.message);
  process.exit(1);
});
