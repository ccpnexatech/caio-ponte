import type { Config } from "tailwindcss";

const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const NAMES = ["page", "surface", "soft", "line", "edge", "ink", "muted", "action", "on-action", "accent", "on-accent", "accent-soft", "hero", "on-hero", "code", "on-code"];

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: Object.fromEntries(NAMES.map((name) => [name, color(name)])),
      borderRadius: { control: "0.875rem", panel: "1.75rem" },
      // Escala de 1,25: cada passo é o anterior vezes 1,25.
      fontSize: {
        xl: ["1.25rem", "1.5"],
        "2xl": ["1.5625rem", "1.25"],
        "3xl": ["1.9375rem", "1.2"],
        "4xl": ["2.4375rem", "1.12"],
        "5xl": ["3.0625rem", "1.08"],
        "6xl": ["3.8125rem", "1.04"],
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { text: "65ch" },
    },
  },
  plugins: [],
};

export default config;
