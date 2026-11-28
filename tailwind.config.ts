import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{astro,html,js,ts,jsx,tsx,md,mdx}",
  ],
  theme: {
    extend: {
      // The palette of প্রত্নকোষ (pratna.directory): cream ground, warm ink, stone greys, maroon accent
      // (rose in dark mode). The accent and ground are CSS variables (global.css) so they flip with the theme.
      colors: {
        ground: 'rgb(var(--ground) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        archival: {
          base: '#121110', // dark ground
          surface: '#1A1816',
          surfaceHover: '#221F1D',
          border: '#292524', // stone-800
          borderLight: '#44403C', // stone-700
          bone: '#ECEBE4', // dark-mode text
          pencil: '#A8A29E', // stone-400: dark-mode muted text
          terracotta: 'rgb(var(--accent) / <alpha-value>)',
          terracottaMuted: 'rgb(var(--accent) / 0.7)',
        },
        ink: {
          DEFAULT: '#1A1715',
          soft: '#292524',
          muted: '#44403C',
          faint: '#78716C', // stone-500: light-mode muted text
        },
        paper: {
          DEFAULT: '#FDFCF7',
          tint: '#F7F5EE',
          aged: '#F0EDE4',
          darker: '#E7E5E4', // stone-200
        },
        // Kept under its old name so every component follows the accent without renaming classes.
        terracotta: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          dark: 'rgb(var(--accent) / <alpha-value>)',
          faint: 'rgb(var(--accent) / 0.08)',
          burnished: 'rgb(var(--accent) / <alpha-value>)',
        },
        bronze: {
          DEFAULT: '#78716C',
          dark: '#44403C',
          light: '#A8A29E',
          rule: '#292524',
        },
        ochre: {
          DEFAULT: '#8A6120',
          muted: '#8A6120',
        },
      },
      // Text faces as on প্রত্নকোষ; headings in Instrument Serif and Shokuntola. See src/styles/fonts.css.
      fontFamily: {
        serif: ['var(--font-newsreader)'],
        headline: ['var(--font-instrument-serif)'],
        academic: ['var(--font-newsreader)'],
        record: ['var(--font-newsreader)'],
        mono: ['var(--font-mono)'],
        'bn-head': ['var(--font-shokuntola)'],
        'bn-text': ['var(--font-bengali)'],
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
  plugins: [animate],
};

export default config;
