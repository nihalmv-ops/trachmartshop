import { Link } from "react-router-dom";
import {
  ArrowLeft,
  GitCompare,
  Trash2,
  ShoppingCart,
} from "lucide-react";

import { useCompare } from "../context/CompareContext";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/format";

export default function Compare() {
  const compare = useCompare();

  // Always make sure this is an array
  const products = Array.isArray(compare?.items)
    ? compare.items
    : [];

  const { removeFromCompare, clearCompare } = compare;
  const { addItem } = useCart();

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-10 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <div>
            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">
                <GitCompare
                  size={22}
                  className="text-[#63D69B]"
                />
              </div>

              <div>
                <p className="text-[#63D69B] text-xs uppercase tracking-[3px] font-semibold">
                  Product Comparison
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-1">
                  Compare Products
                </h1>
              </div>

            </div>

            <p className="text-gray-500 mt-3">
              Compare up to 3 products side by side.
            </p>
          </div>

          {/* CLEAR */}
          {products.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition"
            >
              <Trash2 size={17} />
              Clear All
            </button>
          )}

        </div>

        {/* EMPTY STATE */}

        {products.length === 0 ? (

          <div className="min-h-[400px] rounded-3xl border border-[#1F3A2D] bg-[#0B0B0B] flex flex-col items-center justify-center text-center px-6">

            <div className="w-20 h-20 rounded-2xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">

              <GitCompare
                size={36}
                className="text-[#63D69B]"
              />

            </div>

            <h2 className="mt-6 text-2xl font-bold">
              No Products to Compare
            </h2>

            <p className="mt-3 text-gray-500 max-w-md">
              Add products to comparison from the
              product cards or AI Assistant.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1F5D43] hover:bg-[#2FA36B] px-6 py-3 font-semibold transition"
            >
              <ArrowLeft size={18} />
              Browse Products
            </Link>

          </div>

        ) : (

          /* COMPARISON TABLE */

          <div className="overflow-x-auto rounded-3xl border border-[#1F3A2D] bg-[#0B0B0B]">

            <div
              className="grid min-w-[900px]"
              style={{
                gridTemplateColumns:
                  `220px repeat(${products.length}, minmax(220px, 1fr))`,
              }}
            >

              {/* Empty header */}

              <div className="border-b border-r border-[#1F3A2D] p-5" />

              {/* PRODUCTS */}

              {products.map((product) => (

                <div
                  key={product.id}
                  className="border-b border-r border-[#1F3A2D] p-5"
                >

                  <div className="relative">

                    {/* REMOVE */}

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCompare(product.id)
                      }
                      className="absolute top-0 right-0 w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={15} />
                    </button>

                    {/* IMAGE */}

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-44 object-contain rounded-xl bg-[#101010] p-4"
                    />

                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-4">
                      {product.brand || "Product"}
                    </p>

                    <h2 className="font-semibold text-white mt-1 pr-8">
                      {product.name}
                    </h2>

                    <p className="text-[#63D69B] font-bold text-lg mt-3">
                      {formatINR(product.price)}
                    </p>

                    {/* CART */}

                    <button
                      type="button"
                      onClick={() =>
                        addItem(product, 1)
                      }
                      className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-[#1F5D43] hover:bg-[#2FA36B] text-white py-2.5 font-semibold transition"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                  </div>

                </div>

              ))}

              {/* BRAND */}

              <CompareLabel label="Brand" />

              {products.map((product) => (
                <CompareValue
                  key={`brand-${product.id}`}
                  value={product.brand || "-"}
                />
              ))}

              {/* RATING */}

              <CompareLabel label="Rating" />

              {products.map((product) => (
                <CompareValue
                  key={`rating-${product.id}`}
                  value={
                    product.rating
                      ? `⭐ ${product.rating}`
                      : "-"
                  }
                />
              ))}

              {/* RAM */}

              <CompareLabel label="RAM" />

              {products.map((product) => (
                <CompareValue
                  key={`ram-${product.id}`}
                  value={product.specs?.ram || "-"}
                />
              ))}

              {/* STORAGE */}

              <CompareLabel label="Storage" />

              {products.map((product) => (
                <CompareValue
                  key={`storage-${product.id}`}
                  value={
                    product.specs?.storage || "-"
                  }
                />
              ))}

              {/* BATTERY */}

              <CompareLabel label="Battery" />

              {products.map((product) => (
                <CompareValue
                  key={`battery-${product.id}`}
                  value={
                    product.specs?.battery || "-"
                  }
                />
              ))}

              {/* PROCESSOR */}

              <CompareLabel label="Processor" />

              {products.map((product) => (
                <CompareValue
                  key={`processor-${product.id}`}
                  value={
                    product.specs?.processor || "-"
                  }
                />
              ))}

              {/* CATEGORY */}

              <CompareLabel label="Category" />

              {products.map((product) => (
                <CompareValue
                  key={`category-${product.id}`}
                  value={
                    product.category ||
                    product.type ||
                    "-"
                  }
                />
              ))}

            </div>

          </div>
        )}

        {/* BACK */}

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-8 text-gray-400 hover:text-[#63D69B] transition"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}


/* =========================================
   LABEL
========================================= */

function CompareLabel({ label }) {
  return (
    <div className="border-b border-r border-[#1F3A2D] p-5 bg-[#101010]">
      <span className="text-gray-400 text-sm font-semibold">
        {label}
      </span>
    </div>
  );
}


/* =========================================
   VALUE
========================================= */

function CompareValue({ value }) {
  return (
    <div className="border-b border-r border-[#1F3A2D] p-5">
      <span className="text-gray-300 text-sm">
        {value}
      </span>
    </div>
  );
}