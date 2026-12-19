import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          50: "#eef4f5",
          100: "#d3e3e6",
          200: "#a7c7cd",
          300: "#7aabb3",
          400: "#4d8f9a",
          500: "#2c6b76",
          600: "#1c505c",
          700: "#123842",
          800: "#0c262e",
          900: "#081a20",
          950: "#050f13",
        },
        graphite: {
          50: "#f5f6f6",
          100: "#e6e8e8",
          200: "#c9cdce",
          300: "#a6acaf",
          400: "#7d8588",
          500: "#5f676a",
          600: "#4a5254",
          700: "#3a4042",
          800: "#282d2e",
          900: "#1b1f20",
          950: "#0f1213",
        },
        sand: {
          50: "#fbf9f6",
          100: "#f6f1ea",
          200: "#ece2d2",
          300: "#dfceb2",
          400: "#cdb28b",
          500: "#bd9a6c",
          600: "#a9835a",
        },
        copper: {
          400: "#c88a5d",
          500: "#b8703f",
          600: "#9c5a2f",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
        "grid-sm": "20px 20px",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
