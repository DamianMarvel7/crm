import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#faf8ff",
        surface: "#ffffff",
        "surface-soft": "#f2f5ff",
        "surface-blue": "#eaf0ff",
        border: "#d8deef",
        muted: "#657083",
        ink: "#111827",
        primary: "#2563eb",
        "primary-dark": "#004ac6",
        "primary-soft": "#dbe7ff",
        success: "#16a34a",
        warning: "#d97706",
        danger: "#ba1a1a",
      },
      boxShadow: {
        card: "0 10px 30px rgba(37, 99, 235, 0.08)",
        subtle: "0 1px 2px rgba(17, 24, 39, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
