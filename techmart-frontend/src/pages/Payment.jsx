import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/format";

const ORDERS_KEY = "technest_orders";

export default function Payment() {
  const navigate = useNavigate();

  // IMPORTANT:
  // CartContext uses "items", so rename it to cartItems here.
  const {
    items: cartItems,
    clearCart,
    subtotal,
    count,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [processing, setProcessing] = useState(false);

  const shipping = subtotal > 999 ? 0 : 199;
  const total = subtotal + shipping;

  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      // Don't redirect immediately so the page doesn't crash.
    }
  }, [cartItems]);

  function saveOrder() {
    const existingOrders = JSON.parse(
      localStorage.getItem(ORDERS_KEY) || "[]"
    );

    const order = {
      id: `TM${Date.now()}`,
      date: new Date().toISOString(),

      items: cartItems.map((item) => ({
        ...item,
        qty: item.qty,
      })),

      subtotal,
      shipping,
      total,
      count,

      paymentMethod,

      status: "Confirmed",
    };

    const updatedOrders = [
      order,
      ...existingOrders,
    ];

    localStorage.setItem(
      ORDERS_KEY,
      JSON.stringify(updatedOrders)
    );

    return order;
  }

  function handlePayment() {
    if (!cartItems || cartItems.length === 0) {
      return;
    }

    setProcessing(true);

    // Demo payment delay
    setTimeout(() => {
      const order = saveOrder();

      clearCart();

      navigate(`/order-success/${order.id}`, {
        state: {
          order,
        },
      });
    }, 1200);
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center">
            <CreditCard
              size={34}
              className="text-accent"
            />
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-ink">
            No Items to Pay
          </h1>

          <p className="mt-3 text-ink-faint">
            Your cart is empty. Add products before checkout.
          </p>

          <Link
            to="/"
            className="btn-primary inline-flex mt-7"
          >
            Browse Devices
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">

      {/* Header */}

      <div className="mb-10">

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm text-ink-faint hover:text-accent transition"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </Link>

        <p className="mt-6 text-accent uppercase tracking-[4px] text-sm font-semibold">
          Secure Checkout
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold text-ink">
          Payment
        </h1>

        <p className="mt-3 text-ink-faint">
          Choose your preferred payment method.
        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Payment Methods */}

        <div className="lg:col-span-2">

          <div className="bg-surface border border-border rounded-2xl p-6">

            <h2 className="font-display font-semibold text-xl text-ink">
              Payment Method
            </h2>

            <p className="mt-1 text-sm text-ink-faint">
              Select a payment option
            </p>

            <div className="mt-6 flex flex-col gap-3">

              {/* UPI */}

              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                  paymentMethod === "upi"
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                }`}
              >

                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Smartphone
                    size={21}
                    className="text-accent"
                  />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-ink">
                    UPI
                  </h3>

                  <p className="text-xs text-ink-faint mt-1">
                    Google Pay, PhonePe, Paytm
                  </p>

                </div>

                {paymentMethod === "upi" && (
                  <CheckCircle
                    size={21}
                    className="text-accent"
                  />
                )}

              </button>

              {/* Card */}

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                  paymentMethod === "card"
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                }`}
              >

                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                  <CreditCard
                    size={21}
                    className="text-accent"
                  />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-ink">
                    Credit / Debit Card
                  </h3>

                  <p className="text-xs text-ink-faint mt-1">
                    Visa, Mastercard, RuPay
                  </p>

                </div>

                {paymentMethod === "card" && (
                  <CheckCircle
                    size={21}
                    className="text-accent"
                  />
                )}

              </button>

              {/* Cash */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("cod")
                }
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                  paymentMethod === "cod"
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                }`}
              >

                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Banknote
                    size={21}
                    className="text-accent"
                  />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-ink">
                    Cash on Delivery
                  </h3>

                  <p className="text-xs text-ink-faint mt-1">
                    Pay when your order arrives
                  </p>

                </div>

                {paymentMethod === "cod" && (
                  <CheckCircle
                    size={21}
                    className="text-accent"
                  />
                )}

              </button>

            </div>

            {/* Demo Notice */}

            <div className="mt-6 rounded-xl bg-accent/5 border border-accent/20 p-4">

              <p className="text-sm text-ink">

                <span className="font-semibold text-accent">
                  Demo Payment
                </span>

                {" "}— No real payment will be processed.
                This frontend simulates a successful payment.

              </p>

            </div>

          </div>

        </div>

        {/* Order Summary */}

        <div className="bg-surface border border-border rounded-2xl p-6 h-fit sticky top-24">

          <h3 className="font-display font-semibold text-lg text-ink mb-4">
            Order Summary
          </h3>

          <div className="flex flex-col gap-2 text-sm">

            <Row
              label="Items"
              value={`${count}`}
            />

            <Row
              label="Subtotal"
              value={formatINR(subtotal)}
            />

            <Row
              label="Shipping"
              value={
                shipping === 0
                  ? "Free"
                  : formatINR(shipping)
              }
            />

          </div>

          <div className="border-t border-border mt-4 pt-4 flex items-center justify-between">

            <span className="font-semibold text-ink">
              Total
            </span>

            <span className="font-display font-bold text-xl text-ink">
              {formatINR(total)}
            </span>

          </div>

          <button
            type="button"
            onClick={handlePayment}
            disabled={processing}
            className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing
              ? "Processing..."
              : "Place Order"}
          </button>

          <p className="text-xs text-ink-faint text-center mt-3">
            Secure demo checkout
          </p>

        </div>

      </div>

    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">

      <span className="text-ink-faint">
        {label}
      </span>

      <span className="text-ink font-medium">
        {value}
      </span>

    </div>
  );
}