/**
 * Social preview images (1200×630 PNG), rendered at build time with resvg.
 *
 * Drawn like the entry cards of প্রত্নকোষ (pratna.directory), the sister site: cream ground, the mark 古 in
 * maroon on the right, the rest in Newsreader. The headline is in Instrument Serif, the site's English heading face.
 * resvg reads only TrueType/OpenType, so the Fontsource WOFF files are unpacked to TTF in a temp folder first.
 *
 * English only. resvg 2.6 does not shape Bengali correctly (vowel signs reorder, conjuncts break), so Bengali
 * pages reuse the English image of the same record. প্রত্নকোষ shapes its Bengali cards with harfbuzzjs;
 * that is the way to add Bengali images here too.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { Resvg, type ResvgRenderOptions } from '@resvg/resvg-js';
import { markSvgGroup } from './mark';

const W = 1200;
const H = 630;
const PAD = 80;

const HEAD = 'Instrument Serif';
const TEXT = 'Newsreader';
const TEXT_MEDIUM = 'Newsreader Medium';

// The palette of প্রত্নকোষ's cards.
const C = {
  ground: '#FDFCF7',
  accent: '#4B0101',
  ink: '#1C1917',
  muted: '#78716C',
  rule: '#E7E5E4',
};

/** The mark, on the right as on প্রত্নকোষ's entry cards; the text column stays clear of it. */
const MARK_HEIGHT = 280;
const MARK_X = W - PAD - MARK_HEIGHT / 2;
const MARK_Y = 150;
const TEXT_WIDTH = MARK_X - PAD - 72;

// ---------- fonts ----------

/** Converts a WOFF 1.0 file to a plain sfnt (TTF/OTF) buffer. */
export function woffToSfnt(woff: Buffer): Buffer {
  if (woff.toString('ascii', 0, 4) !== 'wOFF') throw new Error('not a WOFF 1.0 file');
  const flavor = woff.readUInt32BE(4);
  const numTables = woff.readUInt16BE(12);
  const tables = Array.from({ length: numTables }, (_, i) => {
    const o = 44 + i * 20;
    const tag = woff.readUInt32BE(o);
    const offset = woff.readUInt32BE(o + 4);
    const compLength = woff.readUInt32BE(o + 8);
    const origLength = woff.readUInt32BE(o + 12);
    const checksum = woff.readUInt32BE(o + 16);
    const raw = woff.subarray(offset, offset + compLength);
    const data = compLength < origLength ? inflateSync(raw) : Buffer.from(raw);
    return { tag, checksum, data };
  });

  const headerSize = 12 + 16 * numTables;
  const pad4 = (n: number) => (n + 3) & ~3;
  const total = tables.reduce((sum, t) => sum + pad4(t.data.length), headerSize);
  const out = Buffer.alloc(total);

  let searchRange = 1;
  let entrySelector = 0;
  while (searchRange * 2 <= numTables) {
    searchRange *= 2;
    entrySelector++;
  }
  out.writeUInt32BE(flavor, 0);
  out.writeUInt16BE(numTables, 4);
  out.writeUInt16BE(searchRange * 16, 6);
  out.writeUInt16BE(entrySelector, 8);
  out.writeUInt16BE(numTables * 16 - searchRange * 16, 10);

  let offset = headerSize;
  tables.forEach((t, i) => {
    const rec = 12 + i * 16;
    out.writeUInt32BE(t.tag, rec);
    out.writeUInt32BE(t.checksum, rec + 4);
    out.writeUInt32BE(offset, rec + 8);
    out.writeUInt32BE(t.data.length, rec + 12);
    t.data.copy(out, offset);
    offset += pad4(t.data.length);
  });
  return out;
}

const FONT_SOURCES = [
  '@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff',
  '@fontsource/newsreader/files/newsreader-latin-400-normal.woff',
  '@fontsource/newsreader/files/newsreader-latin-500-normal.woff',
];

let fontFiles: string[] | null = null;
function ensureFonts(): string[] {
  if (fontFiles) return fontFiles;
  const dir = join(tmpdir(), 'pratnakrama-og-fonts');
  mkdirSync(dir, { recursive: true });
  fontFiles = FONT_SOURCES.map((src) => {
    const out = join(dir, src.split('/').pop()!.replace(/\.woff$/, '.ttf'));
    if (!existsSync(out)) {
      writeFileSync(out, woffToSfnt(readFileSync(join(process.cwd(), 'node_modules', src))));
    }
    return out;
  });
  return fontFiles;
}

function resvgOptions(width: number): ResvgRenderOptions {
  return {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: ensureFonts(), loadSystemFonts: false, defaultFontFamily: TEXT },
  };
}

// ---------- measuring and wrapping ----------

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);
}

const REF_SIZE = 100;
const widthCache = new Map<string, number>();
/** Advance width of `text` in the headline face at REF_SIZE, measured by resvg. */
function measure(text: string): number {
  const cached = widthCache.get(text);
  if (cached !== undefined) return cached;
  // Bracket with "|" so leading/trailing spaces are measured too.
  const svgFor = (t: string) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="6000" height="200"><text x="0" y="150" font-family="${HEAD}" font-size="${REF_SIZE}">${esc(t)}</text></svg>`;
  const bbox = (t: string) => new Resvg(svgFor(t), resvgOptions(6000)).getBBox()?.width ?? 0;
  const width = bbox(`|${text}|`) - bbox('||');
  widthCache.set(text, width);
  return width;
}

function wrap(text: string, size: number, maxWidth: number): string[] {
  const scale = size / REF_SIZE;
  const space = measure(' ');
  const lines: string[] = [];
  let line = '';
  let lineWidth = 0;
  for (const word of text.split(/\s+/)) {
    const w = measure(word);
    if (line && (lineWidth + space + w) * scale > maxWidth) {
      lines.push(line);
      line = word;
      lineWidth = w;
    } else {
      lineWidth += (line ? space : 0) + w;
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const EYEBROW_Y = 190;
/** Lowest allowed headline baseline: keeps clear of the footer rule. */
const HEADLINE_FLOOR = H - 140;
const lineHeight = (size: number) => Math.round(size * 1.18);
const firstBaseline = (size: number) => EYEBROW_Y + 24 + size * 0.95;

/** Largest size at which the wrapped headline fits above the footer. */
function fitHeadline(text: string, maxWidth: number) {
  const sizes = [92, 84, 76, 68, 60, 54, 48];
  for (const size of sizes) {
    const lines = wrap(text, size, maxWidth);
    if (firstBaseline(size) + (lines.length - 1) * lineHeight(size) <= HEADLINE_FLOOR) return { size, lines };
  }
  const size = sizes[sizes.length - 1];
  const maxLines = Math.floor((HEADLINE_FLOOR - firstBaseline(size)) / lineHeight(size)) + 1;
  const lines = wrap(text, size, maxWidth).slice(0, maxLines);
  lines[maxLines - 1] += '…';
  return { size, lines };
}

// ---------- rendering ----------

export interface OgInput {
  eyebrow: string;
  headline: string;
  footer: string;
}

export function renderOg({ eyebrow, headline, footer }: OgInput): Uint8Array<ArrayBuffer> {
  const { size, lines } = fitHeadline(headline, TEXT_WIDTH);
  const lineH = lineHeight(size);
  const first = firstBaseline(size);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.ground}"/>
  <text x="${PAD}" y="${PAD + 18}" font-family="${TEXT_MEDIUM}" font-size="34" fill="${C.accent}">Pratnakrama</text>
  <text x="${PAD}" y="${EYEBROW_Y}" font-family="${TEXT}" font-size="30" fill="${C.muted}">${esc(eyebrow)}</text>
  ${lines
    .map(
      (l, i) =>
        `<text x="${PAD}" y="${Math.round(first + i * lineH)}" font-family="${HEAD}" font-size="${size}" fill="${C.ink}">${esc(l)}</text>`
    )
    .join('\n  ')}
  ${markSvgGroup({ x: MARK_X, y: MARK_Y, height: MARK_HEIGHT, color: C.accent })}
  <line x1="${PAD}" y1="${H - 112}" x2="${W - PAD}" y2="${H - 112}" stroke="${C.rule}" stroke-width="2"/>
  <text x="${PAD}" y="${H - 62}" font-family="${TEXT}" font-size="28" fill="${C.ink}">${esc(footer)}</text>
</svg>`;

  // Copy into an ArrayBuffer-backed array so it is a valid Response body.
  return new Uint8Array(new Resvg(svg, resvgOptions(W)).render().asPng());
}

export const OG_SIZE = { width: W, height: H };
