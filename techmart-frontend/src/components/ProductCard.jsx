import { Link } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import {
  ShoppingCart,
  Heart,
  GitCompare,
  Play,
} from "lucide-react";

import RatingStars from "./RatingStars";
import SpecStrip from "./SpecStrip";

import {
  formatINR,
  discountPercent,
} from "../utils/format";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useCompare } from "../context/CompareContext";

export default function ProductCard({
  product,
  activeVideo: externalActiveVideo,
  setActiveVideo: externalSetActiveVideo,
}) {
  /* =========================
     CART
  ========================= */

  const { addItem } = useCart();

  /* =========================
     WISHLIST
  ========================= */

  const {
    items: wishlistItems,
    toggleWishlist,
  } = useWishlist();

  /* =========================
     COMPARE
  ========================= */

  const {
    addToCompare,
    removeFromCompare,
    isInCompare,
    count: compareCount,
  } = useCompare();

  /* =========================
     PRODUCT
  ========================= */

  const discount = discountPercent(
    product.price,
    product.oldPrice
  );

  /* =========================
     VIDEO STATE
  ========================= */

  const [
    internalActiveVideo,
    internalSetActiveVideo,
  ] = useState(null);

  const activeVideo =
    externalActiveVideo ?? internalActiveVideo;

  const setActiveVideo =
    externalSetActiveVideo ??
    internalSetActiveVideo;

  const videoRef = useRef(null);

  /* =========================
     WISHLIST STATUS
  ========================= */

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  /* =========================
     VIDEO PLAY / STOP
  ========================= */

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (activeVideo === product.id) {
      video.currentTime = 0;

      const playPromise = video.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [activeVideo, product.id]);

  /* =========================
     PLAY VIDEO
  ========================= */

  const playVideo = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (activeVideo === product.id) {
      return;
    }

    document.querySelectorAll("video").forEach((video) => {
      video.pause();
      video.currentTime = 0;
    });

    setActiveVideo(product.id);
  };

  /* =========================
     WISHLIST
  ========================= */

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product);
  };

  /* =========================
     COMPARE
  ========================= */

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInCompare(product.id)) {
      removeFromCompare(product.id);
      return;
    }

    if (compareCount >= 3) {
      return;
    }

    addToCompare(product);
  };

  /* =========================
     CART
  ========================= */

  const handleCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addItem(product, 1);
  };

  return (
    <div
      className="
        group
        relative
        w-full
        min-w-0
        bg-surface
        border
        border-border
        rounded-2xl
        overflow-hidden
        flex
        flex-col
        shadow-card
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-gold/60
        hover:shadow-glow
      "
    >
      {/* Ambient emerald + gold top glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-0
          h-28
          bg-[radial-gradient(ellipse_at_top,rgba(42,163,107,0.18),transparent_65%)]
          opacity-60
          group-hover:opacity-100
          transition-opacity
          duration-300
          z-[1]
        "
      />

      {/* =========================================
          PRODUCT IMAGE / VIDEO
      ========================================== */}

      <div
        className="
          relative
          w-full
          aspect-square
          overflow-hidden
          bg-surface-light
        "
      >
        {/* =====================================
            IMAGE
        ====================================== */}

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={playVideo}
          className={`
            absolute
            inset-0
            w-full
            h-full
            object-cover
            cursor-pointer
            transition-all
            duration-500
            ${
              activeVideo === product.id
                ? "opacity-0 scale-105"
                : "opacity-100 group-hover:scale-105"
            }
          `}
        />

        {/* =====================================
            VIDEO
        ====================================== */}

        {product.video && (
          <video
            ref={videoRef}
            src={product.video}
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            onClick={playVideo}
            className={`
              absolute
              inset-0
              w-full
              h-full
              object-cover
              cursor-pointer
              transition-all
              duration-500
              ${
                activeVideo === product.id
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }
            `}
          />
        )}

        {/* =====================================
            PRODUCT PAGE CLICK AREA
        ====================================== */}

        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="
            absolute
            inset-0
            z-[5]
            pointer-events-none
          "
        />

        {/* =====================================
            SUBTLE MEDIA VIGNETTE & VIDEO CUE
        ====================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0
            h-20
            bg-gradient-to-t
            from-surface/65
            via-surface/10
            to-transparent
            z-[6]
          "
        />

        {product.video && (
          <div
            className="
              pointer-events-none
              absolute
              bottom-2.5
              left-2.5
              sm:bottom-3
              sm:left-3
              z-20
              inline-flex
              items-center
              gap-1.5
              rounded-full
              bg-surface/90
              backdrop-blur-md
              border
              border-border
              px-2.5
              py-1
              text-[10px]
              font-mono
              font-medium
              text-ink
              shadow-sm
            "
          >
            {activeVideo === product.id ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                <span>PLAYING</span>
              </>
            ) : (
              <>
                <Play size={10} className="fill-current" />
                <span>PREVIEW</span>
              </>
            )}
          </div>
        )}

        {/* =====================================
            DISCOUNT / NEW
        ====================================== */}

        <div
          className="
            absolute
            top-2.5
            left-2.5
            sm:top-3
            sm:left-3
            z-20
            flex
            flex-col
            gap-1.5
            pointer-events-none
          "
        >
          {discount > 0 && (
            <span
              className="
                bg-gold
                text-[#060807]
                text-[10px]
                sm:text-[11px]
                font-bold
                font-mono
                tracking-wide
                px-2
                sm:px-2.5
                py-0.5
                rounded-full
                shadow-sm
              "
            >
              -{discount}%
            </span>
          )}

          {product.tags?.includes("new") && (
            <span
              className="
                bg-accent
                text-white
                border
                border-gold/40
                text-[10px]
                sm:text-[11px]
                font-bold
                tracking-wider
                px-2
                sm:px-2.5
                py-0.5
                rounded-full
                shadow-sm
              "
            >
              NEW
            </span>
          )}
        </div>

        {/* =====================================
            WISHLIST BUTTON
        ====================================== */}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          title={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          className={`
            absolute
            top-2.5
            right-2.5
            sm:top-3
            sm:right-3
            z-30
            w-9
            h-9
            sm:w-10
            sm:h-10
            rounded-full
            flex
            items-center
            justify-center
            backdrop-blur-md
            border
            transition-all
            duration-300
            hover:scale-110
            ${
              isWishlisted
                ? "bg-red-500 border-red-500 text-white shadow-sm"
                : "bg-black/65 border-border text-ink hover:bg-red-500 hover:border-red-500 hover:text-white"
            }
          `}
        >
          <Heart
            size={18}
            className="sm:w-[19px] sm:h-[19px]"
            fill={
              isWishlisted
                ? "currentColor"
                : "none"
            }
          />
        </button>
      </div>

      {/* =========================================
          PRODUCT DETAILS
      ========================================== */}

      <div
        className="
          p-3
          sm:p-4
          flex
          flex-col
          gap-2
          flex-1
          min-w-0
        "
      >
        {/* =====================================
            BRAND
        ====================================== */}

        <p
          className="
            text-[10px]
            sm:text-xs
            text-gold-light
            uppercase
            tracking-[0.14em]
            font-mono
            font-medium
            truncate
          "
        >
          {product.brand}
        </p>

        {/* =====================================
            PRODUCT NAME
        ====================================== */}

        <Link
          to={`/product/${product.id}`}
          className="
            block
            min-w-0
            w-full
            cursor-pointer
            no-underline
            relative
            z-10
          "
          aria-label={`View ${product.name}`}
        >
          <h3
            className="
              font-display
              font-semibold
              text-ink
              leading-snug
              group-hover:text-accent-cyan
              transition-colors
              duration-200
              break-words
              line-clamp-2
              text-sm
              sm:text-[16px]
              cursor-pointer
            "
          >
            {product.name}
          </h3>
        </Link>

        {/* =====================================
            RATING
        ====================================== */}

        <div className="min-w-0 overflow-hidden">
          <RatingStars
            rating={product.rating}
            reviews={product.reviews}
          />
        </div>

        {/* =====================================
            SPECIFICATIONS
        ====================================== */}

        <div className="w-full min-w-0 overflow-hidden">
          <SpecStrip
            specs={{
              ram: product.specs?.ram,
              storage: product.specs?.storage,
              battery: product.specs?.battery,
            }}
            compact
          />
        </div>

        {/* =====================================
            PRICE + ACTIONS
        ====================================== */}

        <div
          className="
            mt-auto
            pt-3
            border-t
            border-border
            flex
            flex-col
            min-[400px]:flex-row
            min-[400px]:items-end
            min-[400px]:justify-between
            gap-3
            min-w-0
          "
        >
          {/* =================================
              PRICE
          ================================= */}

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span
                className="
                  font-display
                  font-bold
                  text-[16px]
                  sm:text-lg
                  text-ink
                  whitespace-nowrap
                "
              >
                {formatINR(product.price)}
              </span>
            </div>

            {product.oldPrice && (
              <span
                className="
                  block
                  text-[10px]
                  sm:text-xs
                  text-ink-faint
                  line-through
                  font-mono
                  truncate
                "
              >
                {formatINR(product.oldPrice)}
              </span>
            )}
          </div>

          {/* =================================
              ACTION BUTTONS
          ================================= */}

          <div
            className="
              flex
              items-center
              gap-1.5
              sm:gap-2
              shrink-0
            "
          >
            {/* =================================
                COMPARE
            ================================= */}

            <button
              type="button"
              onClick={handleCompare}
              disabled={
                !isInCompare(product.id) &&
                compareCount >= 3
              }
              aria-label={
                isInCompare(product.id)
                  ? `Remove ${product.name} from comparison`
                  : `Compare ${product.name}`
              }
              title={
                isInCompare(product.id)
                  ? "Remove from comparison"
                  : compareCount >= 3
                  ? "Maximum 3 products"
                  : "Add to comparison"
              }
              className={`
                shrink-0
                rounded-xl
                p-2
                sm:p-2.5
                border
                transition-all
                duration-200
                active:scale-95
                ${
                  isInCompare(product.id)
                    ? "bg-gold text-[#060807] border-gold shadow-sm"
                    : "bg-surface-light text-gold-light border-border hover:bg-gold hover:text-[#060807] hover:border-gold"
                }
                ${
                  !isInCompare(product.id) &&
                  compareCount >= 3
                    ? "opacity-40 cursor-not-allowed"
                    : ""
                }
              `}
            >
              <GitCompare
                size={16}
                className="sm:w-[18px] sm:h-[18px]"
              />
            </button>

            {/* =================================
                CART
            ================================= */}

            <button
              type="button"
              onClick={handleCart}
              aria-label={`Add ${product.name} to cart`}
              title="Add to cart"
              className="
                shrink-0
                rounded-xl
                p-2
                sm:p-2.5
                bg-button
                text-white
                border
                border-gold/45
                hover:border-gold-light
                hover:brightness-110
                hover:shadow-glow
                active:scale-95
                transition-all
                duration-200
              "
            >
              <ShoppingCart
                size={16}
                className="sm:w-[18px] sm:h-[18px]"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}