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

  const products = Array.isArray(compare?.items)
    ? compare.items
    : [];

  const {
    removeFromCompare,
    clearCompare,
  } = compare || {};

  const { addItem } = useCart();

  return (
    <div className="w-full overflow-hidden">

      <div className="container-shell py-8 sm:py-10 md:py-12">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8 sm:mb-10">

          <div className="min-w-0">

            <div className="flex items-center gap-3">

              <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">

                <GitCompare
                  size={20}
                  className="text-[#63D69B] sm:w-[22px] sm:h-[22px]"
                />

              </div>

              <div className="min-w-0">

                <p className="text-[#63D69B] text-[10px] sm:text-xs uppercase tracking-[2px] sm:tracking-[3px] font-semibold">
                  Product Comparison
                </p>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-1 text-white">
                  Compare Products
                </h1>

              </div>

            </div>

            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              Compare up to 3 products side by side.
            </p>

          </div>

          {/* CLEAR */}

          {products.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                w-full
                sm:w-auto
                px-4
                py-2.5
                rounded-xl
                border
                border-red-500/30
                text-red-400
                hover:bg-red-500
                hover:text-white
                transition
              "
            >
              <Trash2 size={17} />
              Clear All
            </button>
          )}

        </div>


        {/* =========================================
            EMPTY STATE
        ========================================== */}

        {products.length === 0 ? (

          <div className="
            min-h-[360px]
            sm:min-h-[400px]
            rounded-2xl
            sm:rounded-3xl
            border
            border-[#1F3A2D]
            bg-[#0B0B0B]
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-5
            sm:px-6
          ">

            <div className="
              w-16
              h-16
              sm:w-20
              sm:h-20
              rounded-2xl
              bg-[#11251B]
              border
              border-[#2C5E47]
              flex
              items-center
              justify-center
            ">

              <GitCompare
                size={30}
                className="text-[#63D69B] sm:w-[36px] sm:h-[36px]"
              />

            </div>

            <h2 className="mt-5 sm:mt-6 text-xl sm:text-2xl font-bold text-white">
              No Products to Compare
            </h2>

            <p className="mt-3 text-gray-500 max-w-md text-sm sm:text-base">
              Add products to comparison from the
              product cards or AI Assistant.
            </p>

            <Link
              to="/"
              className="
                mt-6
                sm:mt-7
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#1F5D43]
                hover:bg-[#2FA36B]
                px-5
                sm:px-6
                py-3
                font-semibold
                transition
              "
            >
              <ArrowLeft size={18} />
              Browse Products
            </Link>

          </div>

        ) : (

          /* =========================================
              COMPARISON TABLE
          ========================================== */

          <div className="
            w-full
            overflow-x-auto
            overflow-y-hidden
            rounded-2xl
            sm:rounded-3xl
            border
            border-[#1F3A2D]
            bg-[#0B0B0B]
            overscroll-x-contain
          ">

            <div
              className="
                grid
                min-w-[760px]
                sm:min-w-[900px]
              "
              style={{
                gridTemplateColumns:
                  `180px repeat(${products.length}, minmax(190px, 1fr))`,
              }}
            >

              {/* =====================================
                  EMPTY HEADER
              ====================================== */}

              <div className="
                border-b
                border-r
                border-[#1F3A2D]
                p-3
                sm:p-5
              " />


              {/* =====================================
                  PRODUCTS
              ====================================== */}

              {products.map((product) => (

                <div
                  key={product.id}
                  className="
                    border-b
                    border-r
                    border-[#1F3A2D]
                    p-3
                    sm:p-5
                  "
                >

                  <div className="relative">

                    {/* REMOVE */}

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCompare?.(product.id)
                      }
                      className="
                        absolute
                        top-1
                        right-1
                        z-10
                        w-7
                        h-7
                        sm:w-8
                        sm:h-8
                        rounded-lg
                        bg-red-500/10
                        text-red-400
                        hover:bg-red-500
                        hover:text-white
                        flex
                        items-center
                        justify-center
                        transition
                      "
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={14} />
                    </button>


                    {/* IMAGE */}

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="
                        w-full
                        h-32
                        sm:h-44
                        object-contain
                        rounded-xl
                        bg-[#101010]
                        p-3
                        sm:p-4
                      "
                    />


                    {/* BRAND */}

                    <p className="
                      text-[10px]
                      sm:text-xs
                      text-gray-500
                      uppercase
                      tracking-wider
                      mt-3
                      sm:mt-4
                    ">
                      {product.brand || "Product"}
                    </p>


                    {/* NAME */}

                    <h2 className="
                      font-semibold
                      text-white
                      mt-1
                      pr-7
                      text-sm
                      sm:text-base
                      leading-snug
                    ">
                      {product.name}
                    </h2>


                    {/* PRICE */}

                    <p className="
                      text-[#63D69B]
                      font-bold
                      text-base
                      sm:text-lg
                      mt-2
                      sm:mt-3
                    ">
                      {formatINR(product.price)}
                    </p>


                    {/* CART */}

                    <button
                      type="button"
                      onClick={() =>
                        addItem(product, 1)
                      }
                      className="
                        mt-3
                        sm:mt-4
                        w-full
                        flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-[#1F5D43]
                        hover:bg-[#2FA36B]
                        text-white
                        py-2.5
                        font-semibold
                        text-sm
                        transition
                      "
                    >
                      <ShoppingCart size={16} />
                      <span>Add to Cart</span>
                    </button>

                  </div>

                </div>

              ))}


              {/* =====================================
                  BRAND
              ====================================== */}

              <CompareLabel label="Brand" />

              {products.map((product) => (
                <CompareValue
                  key={`brand-${product.id}`}
                  value={product.brand || "-"}
                />
              ))}


              {/* =====================================
                  RATING
              ====================================== */}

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


              {/* =====================================
                  RAM
              ====================================== */}

              <CompareLabel label="RAM" />

              {products.map((product) => (
                <CompareValue
                  key={`ram-${product.id}`}
                  value={
                    product.specs?.ram || "-"
                  }
                />
              ))}


              {/* =====================================
                  STORAGE
              ====================================== */}

              <CompareLabel label="Storage" />

              {products.map((product) => (
                <CompareValue
                  key={`storage-${product.id}`}
                  value={
                    product.specs?.storage || "-"
                  }
                />
              ))}


              {/* =====================================
                  BATTERY
              ====================================== */}

              <CompareLabel label="Battery" />

              {products.map((product) => (
                <CompareValue
                  key={`battery-${product.id}`}
                  value={
                    product.specs?.battery || "-"
                  }
                />
              ))}


              {/* =====================================
                  PROCESSOR
              ====================================== */}

              <CompareLabel label="Processor" />

              {products.map((product) => (
                <CompareValue
                  key={`processor-${product.id}`}
                  value={
                    product.specs?.processor || "-"
                  }
                />
              ))}


              {/* =====================================
                  CATEGORY
              ====================================== */}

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


        {/* =========================================
            BACK
        ========================================== */}

        <Link
          to="/"
          className="
            inline-flex
            items-center
            gap-2
            mt-6
            sm:mt-8
            text-gray-400
            hover:text-[#63D69B]
            transition
            text-sm
            sm:text-base
          "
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
    <div className="
      border-b
      border-r
      border-[#1F3A2D]
      p-3
      sm:p-5
      flex
      items-center
      bg-[#0D1712]
    ">
      <span className="
        text-xs
        sm:text-sm
        font-semibold
        text-gray-400
      ">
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
    <div className="
      border-b
      border-r
      border-[#1F3A2D]
      p-3
      sm:p-5
      flex
      items-center
      min-w-0
    ">
      <span className="
        text-xs
        sm:text-sm
        text-gray-300
        break-words
      ">
        {value}
      </span>
    </div>
  );
}