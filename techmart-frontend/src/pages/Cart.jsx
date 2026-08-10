import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/format";

export default function Cart() {
  const {
    items,
    removeItem,
    updateQty,
    subtotal,
    count,
  } = useCart();

  const [activeVideo, setActiveVideo] = useState(null);
  const videoRefs = useRef({});

  /* =========================================
     EMPTY CART
  ========================================== */

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">

        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center">
            <ShoppingBag
              size={34}
              className="text-accent"
            />
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-ink">
            Your cart is empty
          </h1>

          <p className="mt-2 text-ink-faint">
            Find something worth clicking "Add to Cart" for.
          </p>

          <Link
            to="/"
            className="btn-primary inline-flex mt-6"
          >
            Browse devices
          </Link>

        </div>

      </div>
    );
  }

  /* =========================================
     SHIPPING
  ========================================== */

  const shipping = subtotal > 999 ? 0 : 199;

  const total = subtotal + shipping;

  /* =========================================
     PLAY PRODUCT VIDEO
  ========================================== */

  const handleVideoClick = (item) => {
    /*
     * Stop every currently playing video
     */

    Object.values(videoRefs.current).forEach(
      (video) => {
        if (video) {
          video.pause();
          video.currentTime = 0;
        }
      }
    );

    /*
     * If same video is already active,
     * stop it.
     */

    if (activeVideo === item.id) {
      setActiveVideo(null);
      return;
    }

    setActiveVideo(item.id);

    /*
     * Wait for React to update the video
     */

    setTimeout(() => {
      const video =
        videoRefs.current[item.id];

      if (video) {
        video.play().catch(() => {});
      }
    }, 100);
  };

  /* =========================================
     UPDATE QUANTITY
  ========================================== */

  const increaseQty = (item) => {
    updateQty(item.id, item.qty + 1);
  };

  const decreaseQty = (item) => {
    if (item.qty <= 1) {
      removeItem(item.id);
      return;
    }

    updateQty(item.id, item.qty - 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-8">

        <p className="text-accent uppercase tracking-[4px] text-sm font-semibold">
          Shopping
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold text-ink">
          Your Cart ({count})
        </h1>

      </div>

      {/* =====================================
          CART CONTENT
      ====================================== */}

      <div className="grid lg:grid-cols-3 gap-8">

        {/* ===================================
            PRODUCTS
        ==================================== */}

        <div className="lg:col-span-2 flex flex-col gap-4">

          {items.map((item) => (

            <div
              key={item.id}
              className="flex gap-4 bg-surface border border-border rounded-xl p-4"
            >

              {/* =================================
                  PRODUCT IMAGE / VIDEO
              ================================== */}

              <Link
                to={
                  activeVideo === item.id
                    ? "#"
                    : `/product/${item.id}`
                }
                className="shrink-0"
                onClick={(e) => {

                  /*
                   * On click play video instead
                   * of immediately opening product.
                   */

                  if (
                    activeVideo !== item.id
                  ) {
                    e.preventDefault();

                    handleVideoClick(item);
                  }

                }}
              >

                <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-xl overflow-hidden bg-surface-light">

                  {/* IMAGE */}

                  <img
                    src={item.image}
                    alt={item.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                      activeVideo === item.id
                        ? "opacity-0 scale-105"
                        : "opacity-100"
                    }`}
                  />

                  {/* VIDEO */}

                  {item.video && (
                    <video
                      ref={(el) => {
                        videoRefs.current[
                          item.id
                        ] = el;
                      }}
                      src={item.video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                        activeVideo === item.id
                          ? "opacity-100"
                          : "opacity-0 pointer-events-none"
                      }`}
                    />
                  )}

                </div>

              </Link>

              {/* =================================
                  PRODUCT DETAILS
              ================================== */}

              <div className="flex-1 min-w-0 flex flex-col">

                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0">

                    <p className="text-xs text-ink-faint uppercase tracking-wide font-mono">
                      {item.brand}
                    </p>

                    <Link
                      to={`/product/${item.id}`}
                    >
                      <h2 className="mt-1 font-display font-semibold text-ink leading-snug hover:text-accent transition-colors">
                        {item.name}
                      </h2>
                    </Link>

                  </div>

                  {/* REMOVE */}

                  <button
                    type="button"
                    onClick={() =>
                      removeItem(item.id)
                    }
                    aria-label={`Remove ${item.name} from cart`}
                    className="shrink-0 text-ink-faint hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

                {/* PRICE */}

                <div className="mt-2">

                  <span className="font-display font-bold text-lg text-ink">
                    {formatINR(item.price)}
                  </span>

                </div>

                {/* =================================
                    QUANTITY
                ================================== */}

                <div className="mt-auto pt-4 flex items-center justify-between gap-3">

                  <div className="flex items-center border border-border rounded-lg overflow-hidden">

                    <button
                      type="button"
                      onClick={() =>
                        decreaseQty(item)
                      }
                      className="w-9 h-9 flex items-center justify-center text-ink-faint hover:text-accent hover:bg-surface-light transition"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="w-10 text-center text-sm font-semibold text-ink">
                      {item.qty}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        increaseQty(item)
                      }
                      className="w-9 h-9 flex items-center justify-center text-ink-faint hover:text-accent hover:bg-surface-light transition"
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                  {/* ITEM TOTAL */}

                  <span className="font-display font-bold text-ink">
                    {formatINR(
                      item.price * item.qty
                    )}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ===================================
            ORDER SUMMARY
        ==================================== */}

        <div className="bg-surface border border-border rounded-2xl p-6 h-fit sticky top-24">

          <h3 className="font-display font-semibold text-lg text-ink mb-4">
            Order Summary
          </h3>

          <div className="flex flex-col gap-2 text-sm">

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

          {/* =================================
              CHECKOUT
          ================================== */}

          <Link
            to="/payment"
            className="btn-primary w-full mt-6 flex items-center justify-center"
          >
            Checkout
          </Link>

          <p className="text-xs text-ink-faint text-center mt-3">
            This is a demo storefront — checkout
            is not wired to a payment processor.
          </p>

        </div>

      </div>

    </div>
  );
}

/* =========================================
   SUMMARY ROW
========================================= */

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">

      <span className="text-ink-faint">
        {label}
      </span>

      <span className="text-ink">
        {value}
      </span>

    </div>
  );
}