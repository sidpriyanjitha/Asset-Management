import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(45, 212, 191, 0.18)",
        panel: "0 20px 60px rgba(15, 23, 42, 0.12)",
      },
      colors: {
        ink: "#101828",
        aqua: "#0f766e",
        signal: "#f97316",
      },
    },
  },
  plugins: [],
} satisfies Config;
