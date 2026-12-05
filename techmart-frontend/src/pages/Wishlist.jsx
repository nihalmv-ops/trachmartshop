import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
} from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/format";

export default function Wishlist() {
  const {
    items = [],
    toggleWishlist,
  } = useWishlist();

  const { addItem } = useCart();

  return (
    <div className="container-shell py-8 sm:py-10 md:py-14">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 sm:mb-10">

        <div className="min-w-0">

          <p className="text-accent uppercase tracking-[3px] sm:tracking-[4px] text-xs sm:text-sm font-semibold">
            Your Collection
          </p>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight">
            My Wishlist
          </h1>

          <p className="mt-3 text-sm sm:text-[16px] text-ink-muted max-w-xl">
            Save your favourite products and find them anytime.
          </p>

        </div>

        {items.length > 0 && (
          <div className="self-start md:self-auto shrink-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-surface border border-border shadow-sm">

            <span className="text-ink font-semibold">
              {items.length}
            </span>

            <span className="ml-1 text-sm text-ink-faint">
              {items.length === 1
                ? "Saved Product"
                : "Saved Products"}
            </span>

          </div>
        )}

      </div>

      {/* =========================
          EMPTY WISHLIST
      ========================= */}

      {items.length === 0 && (
        <div className="max-w-2xl mx-auto py-12 sm:py-16 md:py-20 text-center px-4">

          <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28">

            <div className="absolute inset-0 rounded-full bg-accent-dim blur-3xl opacity-45" />

            <div className="relative w-full h-full rounded-full bg-surface-light border border-border flex items-center justify-center shadow-card">

              <Heart
                size={42}
                className="sm:w-12 sm:h-12 text-accent"
              />

            </div>

          </div>

          <h2 className="mt-7 sm:mt-8 font-display text-2xl sm:text-3xl font-bold text-ink">
            Your Wishlist is Empty
          </h2>

          <p className="mt-3 text-sm sm:text-[16px] text-ink-muted max-w-md mx-auto leading-6">
            You haven't saved any products yet. Explore our collection and
            add your favourite laptops and mobiles to your wishlist.
          </p>

          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center gap-2 mt-7 sm:mt-8"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>

        </div>
      )}

      {/* =========================
          WISHLIST PRODUCTS
      ========================= */}

      {items.length > 0 && (
        <div
          className="
            grid
            grid-cols-1
            min-[420px]:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-4
            sm:gap-5
            lg:gap-6
            xl:gap-7
          "
        >

          {items.map((product) => (

            <div
              key={product.id}
              className="
                group
                min-w-0
                rounded-2xl
                sm:rounded-3xl
                overflow-hidden
                bg-surface
                border border-border
                hover:border-accent
                transition-all
                duration-300
                shadow-card
              "
            >

              {/* =========================
                  PRODUCT IMAGE
              ========================= */}

              <Link to={`/product/${product.id}`}>

                <div className="relative aspect-square overflow-hidden bg-surface-light">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="
                      w-full
                      h-full
                      object-cover
                      group-hover:scale-105
                      transition-transform
                      duration-500
                    "
                  />

                  {/* Wishlist indicator */}

                  <div
                    className="
                      absolute
                      top-2.5
                      right-2.5
                      sm:top-3
                      sm:right-3
                      w-9
                      h-9
                      sm:w-10
                      sm:h-10
                      rounded-full
                      bg-surface/90
                      backdrop-blur-md
                      border border-border
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Heart
                      size={17}
                      className="sm:w-[18px] sm:h-[18px] text-red-500"
                      fill="currentColor"
                    />
                  </div>

                </div>

              </Link>

              {/* =========================
                  PRODUCT DETAILS
              ========================= */}

              <div className="p-3.5 sm:p-5">

                {/* Brand */}

                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-ink-muted truncate">
                  {product.brand || "Product"}
                </p>

                {/* Product name */}

                <Link to={`/product/${product.id}`}>

                  <h3
                    className="
                      mt-1.5
                      sm:mt-2
                      font-display
                      font-semibold
                      text-[16px]
                      sm:text-lg
                      text-ink
                      leading-snug
                      line-clamp-2
                      hover:text-accent
                      transition
                    "
                  >
                    {product.name}
                  </h3>

                </Link>

                {/* =========================
                    RATING
                ========================= */}

                {product.rating && (
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-2.5 sm:mt-3">

                    <span className="text-[#F5D061] text-sm">
                      ★
                    </span>

                    <span className="text-xs sm:text-sm text-ink font-medium">
                      {product.rating}
                    </span>

                    {product.reviews && (
                      <span className="text-[10px] sm:text-xs text-ink-faint truncate">
                        ({product.reviews})
                      </span>
                    )}

                  </div>
                )}

                {/* =========================
                    SPECS
                ========================= */}

                {product.specs && (
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">

                    {product.specs.ram && (
                      <span className="max-w-full px-2 sm:px-2.5 py-1 rounded-lg bg-surface-light border border-border text-[10px] sm:text-xs text-ink-muted truncate">
                        {product.specs.ram}
                      </span>
                    )}

                    {product.specs.storage && (
                      <span className="max-w-full px-2 sm:px-2.5 py-1 rounded-lg bg-surface-light border border-border text-[10px] sm:text-xs text-ink-muted truncate">
                        {product.specs.storage}
                      </span>
                    )}

                    {product.specs.battery && (
                      <span className="max-w-full px-2 sm:px-2.5 py-1 rounded-lg bg-surface-light border border-border text-[10px] sm:text-xs text-ink-muted truncate">
                        {product.specs.battery}
                      </span>
                    )}

                  </div>
                )}

                {/* =========================
                    PRICE
                ========================= */}

                <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline gap-1.5 sm:gap-2">

                  <span className="font-display text-xl sm:text-2xl font-bold text-ink">
                    {formatINR(product.price)}
                  </span>

                  {product.oldPrice && (
                    <span className="text-xs sm:text-sm text-ink-faint line-through">
                      {formatINR(product.oldPrice)}
                    </span>
                  )}

                </div>

                {/* =========================
                    BUTTONS
                ========================= */}

                <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-5">

                  {/* ADD CART */}

                  <button
                    type="button"
                    onClick={() => addItem(product, 1)}
                    className="
                      min-w-0
                      flex-1
                      inline-flex
                      items-center
                      justify-center
                      gap-1.5
                      sm:gap-2
                      rounded-xl
                      bg-button
                      border border-gold/45
                      hover:brightness-110
                      text-white
                      px-2.5
                      sm:px-4
                      py-2.5
                      sm:py-3
                      text-xs
                      sm:text-sm
                      font-semibold
                      transition-all
                    "
                  >
                    <ShoppingCart
                      size={16}
                      className="shrink-0"
                    />

                    <span className="truncate">
                      Add to Cart
                    </span>
                  </button>

                  {/* REMOVE */}

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className="
                      w-10
                      h-10
                      sm:w-12
                      sm:h-12
                      shrink-0
                      rounded-xl
                      border
                      border-red-500/40
                      bg-red-500/5
                      text-red-400
                      hover:bg-red-500
                      hover:text-white
                      flex
                      items-center
                      justify-center
                      transition-all
                    "
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2
                      size={17}
                      className="sm:w-[18px] sm:h-[18px]"
                    />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}