/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {
      colors: {
        /* Backgrounds */
        base: "#060807",
        surface: "#101412",
        "surface-light": "#181F1B",
        "surface-hover": "#212B25",
        border: "#23382C",
        charcoal: "#090C0A",

        /* Accent Colors (Emerald Green + Gold) */
        accent: {
          DEFAULT: "#2AA36B",
          cyan: "#38C17F",
          dim: "#1E7C52",
        },

        gold: {
          DEFAULT: "#D4AF37",
          light: "#F5D061",
          dim: "#9E7B1C",
        },

        /* Text */
        ink: {
          DEFAULT: "#F7FBF8",
          muted: "#B6C2BA",
          faint: "#7A877F",
        },

        /* Status */
        sale: "#D4AF37",
        success: "#39D98A",
      },

      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      boxShadow: {
        glow: "0 12px 34px rgba(42,163,107,.28), 0 0 22px rgba(212,175,55,.16)",
        card: "0 16px 38px rgba(0,0,0,.55)",
      },

      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(6,8,7,0) 0%, #060807 100%)",

        hero:
          "radial-gradient(circle at top left, rgba(42,163,107,.24), transparent 45%), radial-gradient(circle at bottom right, rgba(212,175,55,.16), transparent 45%), linear-gradient(135deg,#060807,#0C120F,#122018,#060807)",

        card:
          "linear-gradient(145deg,#121915,#0B0E0C)",

        button:
          "linear-gradient(135deg,#1E7C52,#2AA36B,#38C17F)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },

      transitionTimingFunction: {
        premium: "cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },

  plugins: [],
};