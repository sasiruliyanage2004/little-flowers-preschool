import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dynamic Semantic Theme Tokens (driven by Light/Dark x Active Season CSS variables)
        canvas: "rgb(var(--bg-primary) / <alpha-value>)",
        "canvas-alt": "rgb(var(--bg-secondary) / <alpha-value>)",
        surface: "rgb(var(--bg-surface) / <alpha-value>)",
        "surface-elevated": "rgb(var(--bg-elevated) / <alpha-value>)",
        fg: "rgb(var(--fg-primary) / <alpha-value>)",
        "fg-secondary": "rgb(var(--fg-secondary) / <alpha-value>)",
        "fg-muted": "rgb(var(--fg-muted) / <alpha-value>)",
        line: "rgb(var(--border-line) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--brand-primary) / <alpha-value>)",
          hover: "rgb(var(--brand-primary-hover) / <alpha-value>)",
          fg: "rgb(var(--brand-primary-fg) / <alpha-value>)",
          secondary: "rgb(var(--brand-secondary) / <alpha-value>)",
          "secondary-fg": "rgb(var(--brand-secondary-fg) / <alpha-value>)",
          cta: "rgb(var(--brand-cta) / <alpha-value>)",
          "cta-hover": "rgb(var(--brand-cta-hover) / <alpha-value>)",
          accent: "rgb(var(--brand-accent) / <alpha-value>)",
          "accent-text": "rgb(var(--brand-accent-text) / <alpha-value>)",
          footer: "rgb(var(--footer-bg) / <alpha-value>)",
        },
        pastel: {
          pink: "rgb(var(--soft-pink) / <alpha-value>)",
          mint: "rgb(var(--soft-mint) / <alpha-value>)",
          sky: "rgb(var(--soft-sky) / <alpha-value>)",
          yellow: "rgb(var(--soft-yellow) / <alpha-value>)",
        },
        // Static Brand & Accent Reference Tokens (preserved for illustrations & fixed visual anchors)
        cream: {
          50: "#FFFDF9",
          DEFAULT: "#FFF9F1",
          100: "#FFF1E8",
          200: "#FBEACB",
        },
        pink: {
          soft: "#F9DCE5",
          hover: "#F5C8D6",
          dark: "#E8A2B8",
        },
        coral: {
          light: "#F7B2A4",
          DEFAULT: "#E9A49B",
          dark: "#D96853",
          deep: "#C44F3A",
        },
        yellow: {
          sunshine: "#FFD66B",
          light: "#FFE396",
          dark: "#D6A84B",
        },
        mint: {
          soft: "#CBE8D5",
          hover: "#B5DEC1",
          dark: "#8EC6A0",
        },
        sky: {
          soft: "#D9ECFA",
          hover: "#C3E1F7",
          dark: "#9BCBF0",
        },
        charcoal: {
          DEFAULT: "#302F34",
          light: "#5A5862",
          muted: "#706B70",
          border: "#E9DFD4",
        },
        xmas: {
          forest: {
            deep: "#0B2921",
            DEFAULT: "#123D32",
            light: "#1A4F41",
          },
          green: {
            DEFAULT: "#176B48",
            light: "#228B5E",
          },
          burgundy: {
            deep: "#6E1B2C",
            DEFAULT: "#8E263B",
            soft: "#F8E8EC",
          },
          gold: {
            deep: "#8F6B1F",
            DEFAULT: "#D6AD57",
            light: "#E5C174",
            glow: "#FFE69C",
          },
          winter: {
            DEFAULT: "#DCEFFA",
            soft: "#EEF7FD",
          },
        },
        newyear: {
          ivory: "#FFFDF6",
          peach: "#FFF1E8",
          "peach-accent": "#E9A49B",
          "pastel-green": "#DDF2E3",
          "floral-pink": "#FADEE7",
          gold: "#D6A84B",
          sky: "#DCEFFA",
        },
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "var(--font-noto-sinhala)", "sans-serif"],
        body: ["var(--font-nunito)", "var(--font-noto-sinhala)", "sans-serif"],
        sinhala: ["var(--font-noto-sinhala)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "float-medium": "float 4s ease-in-out infinite",
        "float-reverse": "floatReverse 5s ease-in-out infinite",
        "gentle-spin": "spin 25s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" },
        },
        floatReverse: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(12px) rotate(-3deg)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(0.97)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
