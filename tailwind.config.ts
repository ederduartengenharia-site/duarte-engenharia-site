import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Verde corporativo — paleta oficial Duarte Engenharia
        forest: {
          50:  "#f1f8f1",
          100: "#dcf0dc",
          200: "#b8e0b9",
          300: "#81c784",
          400: "#4CAF50", // verde secundário oficial
          500: "#2E7D32", // verde principal oficial
          600: "#256427",
          700: "#1b4d1d",
          800: "#123614",
          900: "#0a200b",
          950: "#051006",
        },
        // Dark backgrounds — preto corporativo
        dark: {
          950: "#121212", // preto oficial
          900: "#1a1a1a",
          800: "#212121",
          700: "#2a2a2a",
          600: "#333333",
          500: "#3d3d3d",
        },
        // Cinzas neutros — paleta oficial
        steel: {
          50:  "#f8f8f8",
          100: "#f0f0f0",
          200: "#e0e0e0",
          300: "#c0c0c0",
          400: "#A6A6A6", // cinza claro oficial
          500: "#7A7A7A", // cinza médio oficial
          600: "#4A4A4A", // cinza escuro oficial
          700: "#424242", // cinza escuro oficial
          800: "#2D2D2D", // preto/charcoal
          900: "#1a1a1a",
          950: "#0d0d0d",
        },
      },
      fontFamily: {
        sans: ["Inter var", "Inter", "system-ui", "sans-serif"],
        heading: ["Montserrat", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "display-xl": ["5rem",   { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["3.75rem",{ lineHeight: "1.1",  letterSpacing: "-0.025em" }],
        "display-md": ["3rem",   { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["2.25rem",{ lineHeight: "1.2",  letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        "card":       "0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)",
        "card-hover": "0 10px 40px -10px rgb(0 0 0 / 0.18), 0 2px 8px -2px rgb(0 0 0 / 0.08)",
        "glow-green": "0 0 40px -10px rgba(46, 125, 50, 0.55)",
        "glow-green-md": "0 0 60px -15px rgba(76, 175, 80, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
