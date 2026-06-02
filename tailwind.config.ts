import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#030303",
          900: "#050505",
          850: "#080808",
          800: "#0a0a0a",
          750: "#0d0d0d",
          700: "#121212",
          600: "#1a1a1a",
          500: "#737373",
          400: "#a3a3a3",
          300: "#d4d4d4",
          100: "#f5f5f5",
        },
        accent: {
          DEFAULT: "#f5f5f5",
          soft: "#c8ecff",
          cyan: "#7dd3fc",
          blue: "#38bdf8",
        },
      },
      boxShadow: {
        panel: "0 34px 80px rgba(0, 0, 0, 0.45)",
        glow: "0 0 90px rgba(125, 211, 252, 0.16)",
      },
      backgroundImage: {
        "light-line":
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
