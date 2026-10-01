import localFont from 'next/font/local';
import { Instrument_Sans, Instrument_Serif, EB_Garamond } from 'next/font/google';

export const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-sans',
  fallback: ['system-ui', 'sans-serif'],
});

export const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-serif',
  fallback: ['Georgia', 'serif'],
});

export const academicSerif = EB_Garamond({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-academic-serif',
  fallback: ['Georgia', 'serif'],
});

export const purnoFont = localFont({
  src: [
    {
      path: '../fonts/purno/Purno Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/purno/Purno Italic.ttf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../fonts/purno/Purno Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/purno/Purno Bold-Italic.ttf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-purno',
  display: 'swap',
  fallback: ['serif'],
});

export const shokuntolaFont = localFont({
  src: [
    {
      path: '../fonts/shokuntola/Shokuntola Unicode.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/shokuntola/Shokuntola Italic.ttf',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-shokuntola',
  display: 'swap',
  fallback: ['var(--font-purno)', 'serif'],
});

export const typewriterDirtyFont = localFont({
  src: '../fonts/typewriter/DirtY/Typewriter DirtY Regular.ttf',
  weight: '400',
  style: 'normal',
  variable: '--font-typewriter-dirty',
  display: 'swap',
  fallback: ['Courier New', 'monospace', 'serif'],
});

export const typewriterRevoFont = localFont({
  src: [
    {
      path: '../fonts/typewriter/Revo/TypewriterRevo-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/typewriter/Revo/TypewriterRevo-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/typewriter/Revo/TypewriterRevo-RegularItalic.ttf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../fonts/typewriter/Revo/TypewriterRevo-BoldItalic.ttf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-typewriter-revo',
  display: 'swap',
  fallback: ['Courier New', 'monospace', 'serif'],
});


