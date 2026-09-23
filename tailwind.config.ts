import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          50: "var(--color-gray-50)",
          100: "var(--color-gray-100)",
          200: "var(--color-gray-200)",
          300: "var(--color-gray-300)",
          400: "var(--color-gray-400)",
          500: "var(--color-gray-500)",
          600: "var(--color-gray-600)",
          700: "var(--color-gray-700)",
          800: "var(--color-gray-800)",
          900: "var(--color-gray-900)",
          950: "var(--color-gray-950)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          subtle: "var(--color-accent-subtle)",
        },
        surface: {
          page: "var(--color-surface-page)",
          raised: "var(--color-surface-raised)",
          sunken: "var(--color-surface-sunken)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      fontSize: {
        xs: ["var(--text-xs)", { lineHeight: "var(--text-xs--line-height)" }],
        sm: [
          "var(--text-sm)",
          {
            lineHeight: "var(--text-sm--line-height)",
            letterSpacing: "var(--text-sm--letter-spacing)",
          },
        ],
        base: [
          "var(--text-base)",
          {
            lineHeight: "var(--text-base--line-height)",
            letterSpacing: "var(--text-base--letter-spacing)",
          },
        ],
        lg: [
          "var(--text-lg)",
          {
            lineHeight: "var(--text-lg--line-height)",
            letterSpacing: "var(--text-lg--letter-spacing)",
          },
        ],
        h3: [
          "var(--text-h3)",
          {
            lineHeight: "var(--text-h3--line-height)",
            letterSpacing: "var(--text-h3--letter-spacing)",
          },
        ],
        h2: [
          "var(--text-h2)",
          {
            lineHeight: "var(--text-h2--line-height)",
            letterSpacing: "var(--text-h2--letter-spacing)",
          },
        ],
        h1: [
          "var(--text-h1)",
          {
            lineHeight: "var(--text-h1--line-height)",
            letterSpacing: "var(--text-h1--letter-spacing)",
          },
        ],
        "h1-post": [
          "var(--text-h1-post)",
          {
            lineHeight: "var(--text-h1-post--line-height)",
            letterSpacing: "var(--text-h1-post--letter-spacing)",
          },
        ],
        eyebrow: [
          "var(--text-eyebrow)",
          {
            lineHeight: "var(--text-eyebrow--line-height)",
            letterSpacing: "var(--text-eyebrow--letter-spacing)",
          },
        ],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      maxWidth: {
        prose: "var(--width-prose)",
        content: "var(--width-content)",
        wide: "var(--width-wide)",
      },
      boxShadow: {
        xs: "0 1px 2px rgb(0 0 0 / 0.04)",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
