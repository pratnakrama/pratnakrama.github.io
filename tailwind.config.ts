import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        archival: {
          base: "#121314",       // Primary background (deep soot/carbon)
          surface: "#18191C",    // Elevated ledger rows, drawers, search input
          surfaceHover: "#202226",
          border: "#27282D",     // 1px hairline dividers
          borderLight: "#36373E",
          bone: "#E8E5DE",       // Primary high-readability text
          pencil: "#8E8F94",     // Metadata, mono dates, citations
          terracotta: "#C85A32", // Active epoch rule, document reference accent
          terracottaMuted: "#8E3F24",
        },
        ink: {
          DEFAULT: "#121314",
          soft: "#1C1D1F",
          muted: "#2A2B2E",
          faint: "#45474D",
        },
        paper: {
          DEFAULT: "#F4F1EA",
          tint: "#EFECE3",
          aged: "#E5E0D3",
          darker: "#DDD6C7",
        },
        terracotta: {
          DEFAULT: "#C85A32",
          dark: "#9E3C1B",
          faint: "#F1DDD4",
          burnished: "#853014",
        },
        bronze: {
          DEFAULT: "#827768",
          dark: "#4E463B",
          light: "#B8AE9E",
          rule: "#2A2B2E",
        },
        ochre: {
          DEFAULT: "#B37D2A",
          muted: "#8A6120",
        },
      },
      fontFamily: {
        serif: ["var(--font-academic-serif)", "Georgia", "Cambria", "serif"],
        headline: ["var(--font-instrument-serif)", "Georgia", "serif"],
        academic: ["var(--font-academic-serif)", "Georgia", "Cambria", "serif"],
        typewriter: ["var(--font-typewriter-dirty)", "Courier New", "monospace"],
        title: ["var(--font-instrument-sans)", "system-ui", "sans-serif"],
        "instrument-sans": ["var(--font-instrument-sans)", "system-ui", "sans-serif"],
        "bn-head": ["var(--font-shokuntola)", "var(--font-purno)", "serif"],
        "bn-text": ["var(--font-purno)", "serif"],
      },
      borderWidth: {
        hairline: "0.5px",
        subtle: "1px",
      },
      letterSpacing: {
        archival: "0.12em",
        tighter: "-0.03em",
      },
    },
  },
  plugins: [],
};

export default config;
