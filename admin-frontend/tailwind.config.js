/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#F7F0E6",
        surface: "#FFF9F0",
        "surface-light": "#F2E8D9",
        "surface-hover": "#E9DDCC",
        border: "#E9DDCC",
        charcoal: "#252629",
        accent: {
          DEFAULT: "#D98A19",
          hover: "#C47912",
        },
        gold: "#F2B544",
        ink: {
          DEFAULT: "#171717",
          muted: "#81786D",
        },
        success: "#2E7D5B",
        danger: "#C94A38",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 10px 28px rgba(37,38,41,.07)",
        glow: "0 12px 30px rgba(217,138,25,.22)",
      },
    },
  },
  plugins: [],
};
