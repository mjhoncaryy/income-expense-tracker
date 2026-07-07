import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "oklch(var(--ink) / <alpha-value>)",
        muted: "oklch(var(--muted) / <alpha-value>)",
        canvas: "oklch(var(--canvas) / <alpha-value>)",
        surface: "oklch(var(--surface) / <alpha-value>)",
        line: "oklch(var(--line) / <alpha-value>)",
        primary: "oklch(var(--primary) / <alpha-value>)",
        primaryInk: "oklch(var(--primary-ink) / <alpha-value>)",
        income: "oklch(var(--income) / <alpha-value>)",
        expense: "oklch(var(--expense) / <alpha-value>)",
        warning: "oklch(var(--warning) / <alpha-value>)",
        danger: "oklch(var(--danger) / <alpha-value>)",
      },
      boxShadow: {
        panel: "0 18px 45px -35px rgb(21 31 44 / 0.45)",
        focus: "0 0 0 3px oklch(var(--primary) / 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
