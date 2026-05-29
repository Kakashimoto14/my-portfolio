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
        ink: {
          950: "#020617",
          900: "#0f172a",
          850: "#111827",
          800: "#1e293b",
          700: "#334155",
          500: "#64748b",
          400: "#94a3b8",
          100: "#f8fafc",
        },
        accent: {
          blue: "#38bdf8",
          green: "#22c55e",
        },
      },
      boxShadow: {
        glow: "0 0 60px rgba(56, 189, 248, 0.14)",
        card: "0 20px 60px rgba(2, 6, 23, 0.36)",
      },
    },
  },
  plugins: [],
};

export default config;
