import type { Metadata } from 'next';
import {
  instrumentSans,
  instrumentSerif,
  academicSerif,
  purnoFont,
  shokuntolaFont,
  typewriterDirtyFont,
  typewriterRevoFont,
} from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kalrekha (কালরেখা) — Interactive Deep-History of Bengal',
  description:
    'A bespoke, humane, bilingual chronological chronicle of Bengal and Bangladesh from prehistoric archaeological horizons to contemporary history.',
  keywords: [
    'Bengal history',
    'Bangladesh history',
    'Wari Bateshwar',
    'Pala dynasty',
    'Bengal Sultanate',
    '1971 Liberation War',
    'archaeology',
    'Kalrekha',
    'কালরেখা',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${academicSerif.variable} ${purnoFont.variable} ${shokuntolaFont.variable} ${typewriterDirtyFont.variable} ${typewriterRevoFont.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink dark:bg-archival-base dark:text-archival-bone font-serif antialiased selection:bg-terracotta selection:text-paper transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
