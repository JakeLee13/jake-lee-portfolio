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
      typography: () => ({
        jake: {
          css: {
            "--tw-prose-body": "var(--color-gray-900)",
            "--tw-prose-headings": "var(--color-gray-900)",
            "--tw-prose-lead": "var(--color-gray-600)",
            "--tw-prose-links": "var(--color-accent)",
            "--tw-prose-bold": "var(--color-gray-900)",
            "--tw-prose-counters": "var(--color-gray-500)",
            "--tw-prose-bullets": "var(--color-gray-300)",
            "--tw-prose-hr": "var(--color-gray-200)",
            "--tw-prose-quotes": "var(--color-gray-700)",
            "--tw-prose-quote-borders": "var(--color-gray-200)",
            "--tw-prose-captions": "var(--color-gray-500)",
            "--tw-prose-code": "var(--color-gray-900)",
            "--tw-prose-th-borders": "var(--color-gray-300)",
            "--tw-prose-td-borders": "var(--color-gray-200)",

            maxWidth: "none",
            fontSize: "var(--text-base)",
            lineHeight: "var(--text-base--line-height)",
            letterSpacing: "var(--text-base--letter-spacing)",

            h2: {
              fontSize: "var(--text-h2)",
              lineHeight: "var(--text-h2--line-height)",
              letterSpacing: "var(--text-h2--letter-spacing)",
              fontWeight: "600",
              marginTop: "2.75em",
              marginBottom: "0.75em",
            },
            h3: {
              fontSize: "var(--text-h3)",
              lineHeight: "var(--text-h3--line-height)",
              letterSpacing: "var(--text-h3--letter-spacing)",
              fontWeight: "600",
              marginTop: "2em",
              marginBottom: "0.5em",
            },

            a: {
              textDecoration: "none",
              fontWeight: "400",
              borderBottom: "1px solid var(--color-gray-300)",
              transition: "color 120ms, border-color 120ms",
            },
            "a:hover": {
              color: "var(--color-accent-hover)",
              borderBottomColor: "var(--color-accent)",
            },

            hr: {
              borderTopStyle: "dashed",
              borderTopColor: "var(--color-gray-300)",
              marginTop: "3.5em",
              marginBottom: "3.5em",
            },

            blockquote: {
              fontStyle: "normal",
              fontWeight: "400",
              borderLeftWidth: "1px",
              paddingLeft: "1.25em",
            },
            // Posts type their own quote marks; drop the preset's extra pair.
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:last-of-type::after": { content: "none" },

            "code::before": { content: "none" },
            "code::after": { content: "none" },
            code: {
              fontWeight: "400",
              fontSize: "13px",
              backgroundColor: "var(--color-gray-100)",
              padding: "0.15em 0.4em",
              borderRadius: "var(--radius-sm)",
            },

            pre: {
              backgroundColor: "var(--color-surface-sunken)",
              border: "1px solid var(--color-gray-200)",
              borderRadius: "var(--radius-lg)",
              fontSize: "13px",
              lineHeight: "22px",
            },

            "thead th": {
              fontWeight: "500",
              fontSize: "13px",
            },
            table: {
              fontSize: "14px",
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
} satisfies Config;
