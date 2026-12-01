import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#07111f",
        navy: "#0c1d35",
        ink: "#101827",
        gold: "#7dd3fc",
        brass: "#38bdf8",
        ivory: "#edf7ff",
        lagoon: "#22d3ee",
        coral: "#fb7185",
        cyan: "#67e8f9"
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 34px rgba(34, 211, 238, 0.3)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "museum-grid":
          "linear-gradient(rgba(103,232,249,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
} satisfies Config;
