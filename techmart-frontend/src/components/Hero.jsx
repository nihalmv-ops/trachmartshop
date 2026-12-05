import { Link } from "react-router-dom";
import { Laptop, Smartphone } from "lucide-react";
import "./Hero.css";

import laptopVideo from "../assets/laptop-demo.mp4";
import mobileVideo from "../assets/mobile-demo.mp4";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero">
      {/* =========================================
          EMERALD & GOLD GLOW
      ========================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -top-32
          -left-24
          w-72
          h-72
          sm:w-96
          sm:h-96
          rounded-full
          bg-accent
          opacity-25
          blur-[120px]
          sm:blur-[150px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          w-80
          h-80
          sm:w-[500px]
          sm:h-[500px]
          rounded-full
          bg-gold
          opacity-15
          blur-[130px]
          sm:blur-[170px]
        "
      />

      {/* =========================================
          MAIN CONTAINER
      ========================================== */}

      <div
        className="
          container-shell
          relative
          py-14
          sm:py-16
          md:py-24
          lg:py-28
          grid
          md:grid-cols-2
          gap-12
          md:gap-10
          lg:gap-16
          items-center
        "
      >
        {/* =====================================
            LEFT CONTENT
        ====================================== */}

        <div className="min-w-0">
          {/* Badge */}

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              px-3
              sm:px-4
              py-2
              mb-5
              sm:mb-6
              bg-surface
              border
              border-border
              max-w-full
            "
          >
            <span className="w-2 h-2 rounded-full bg-gold-light animate-pulse shrink-0" />

            <span
              className="
                text-[10px]
                sm:text-xs
                tracking-wider
                font-semibold
                text-accent-cyan
                whitespace-nowrap
              "
            >
              NEW ARRIVALS EVERY WEEK
            </span>
          </div>

          {/* Heading */}

          <h1
            className="
              font-display
              font-bold
              text-4xl
              sm:text-5xl
              md:text-5xl
              lg:text-6xl
              leading-[1.08]
              text-ink
            "
          >
            Find Your
            <br />

            <span className="bg-gradient-to-r from-[#38C17F] via-[#63D69B] to-[#F5D061] bg-clip-text text-transparent">
              Perfect Device.
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              mt-5
              sm:mt-6
              text-[16px]
              sm:text-lg
              leading-7
              sm:leading-8
              text-ink-muted
              max-w-lg
            "
          >
            Explore premium laptops and smartphones with detailed
            specifications, trusted brands, competitive pricing,
            and fast delivery.
          </p>

          {/* =====================================
              BUTTONS
          ====================================== */}

          <div
            className="
              mt-8
              sm:mt-10
              flex
              flex-col
              sm:flex-row
              flex-wrap
              gap-3
              sm:gap-4
            "
          >
            <Link
              to="/shop/laptop"
              className="
                btn-primary
                inline-flex
                items-center
                justify-center
                gap-2
                w-full
                sm:w-auto
              "
            >
              <Laptop size={19} />
              Shop Laptops
            </Link>

            <Link
              to="/shop/mobile"
              className="
                btn-outline
                inline-flex
                items-center
                justify-center
                gap-2
                w-full
                sm:w-auto
              "
            >
              <Smartphone size={19} />
              Shop Mobiles
            </Link>
          </div>

          {/* =====================================
              STATS
          ====================================== */}

          <div
            className="
              mt-10
              sm:mt-12
              flex
              flex-wrap
              items-center
              gap-x-7
              gap-y-5
              sm:gap-x-10
            "
          >
            <Stat
              value="120+"
              label="Products"
            />

            <Stat
              value="4.9★"
              label="Customer Rating"
            />

            <Stat
              value="Free"
              label="Shipping"
            />
          </div>
        </div>

        {/* =====================================
            RIGHT DEVICE AREA
        ====================================== */}

        <div
          className="
            relative
            hidden
            md:flex
            justify-center
            items-center
            min-h-[400px]
            lg:min-h-[500px]
          "
        >
          <DeviceMockups />
        </div>
      </div>
    </section>
  );
}

/* =========================================
   STAT
========================================= */

function Stat({ value, label }) {
  return (
    <div className="min-w-[75px]">
      <p
        className="
          font-display
          font-bold
          text-xl
          sm:text-2xl
          text-ink
        "
      >
        {value}
      </p>

      <p
        className="
          text-xs
          sm:text-sm
          text-ink-muted
          mt-1
          whitespace-nowrap
        "
      >
        {label}
      </p>
    </div>
  );
}

/* =========================================
   DEVICE MOCKUPS
========================================= */

function DeviceMockups() {
  return (
    <div
      className="
        relative
        w-full
        max-w-[650px]
        h-[400px]
        lg:h-[500px]
        flex
        items-center
        justify-center
      "
    >
      {/* =====================================
          GREEN GLOW
      ====================================== */}

      <div
        className="
          absolute
          w-[300px]
          h-[300px]
          lg:w-[430px]
          lg:h-[430px]
          rounded-full
          bg-accent
          opacity-20
          blur-[110px]
          lg:blur-[140px]
          pointer-events-none
        "
      />

      {/* =====================================
          LAPTOP VIDEO
      ====================================== */}

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="
          relative
          z-10\
          w-[90%]
          lg:w-[700px]
          max-w-none
          rounded-3xl
          shadow-2xl
          object-cover
          animate-[float_6s_ease-in-out_infinite]
        "
      >
        <source
          src={laptopVideo}
          type="video/mp4"
        />

        Your browser does not support the video tag.
      </video>

      {/* =====================================
          MOBILE VIDEO
      ====================================== */}

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="
          absolute
          z-20
          w-[130px]
          sm:w-[160px]
          lg:w-[200px]
          bottom-2
          sm:bottom-6
          lg:bottom-10
          right-0
          sm:right-2
          lg:right-2
          rounded-[22px]
          sm:rounded-[28px]
          shadow-2xl
          object-cover
          animate-[float_5s_ease-in-out_infinite]
        "
      >
        <source
          src={mobileVideo}
          type="video/mp4"
        />

        Your browser does not support the video tag.
      </video>
    </div>
  );
}