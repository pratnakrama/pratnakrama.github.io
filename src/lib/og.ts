/**
 * Social preview images (1200×630 PNG), rendered at build time with resvg.
 *
 * Type matches the site: Instrument Serif for the headline, Source Serif 4
 * for the brand and labels. resvg reads only TrueType/OpenType, so the
 * Fontsource WOFF files are unpacked to TTF in a temp folder first.
 *
 * English only. resvg 2.6 mis-shapes Bengali with the site's Bengali fonts
 * (vowel signs reorder wrongly, spaces collapse), so Bengali pages reuse the
 * English image of the same record. Revisit with a renderer that shapes
 * Bengali correctly (e.g. a headless browser) before adding Bengali images.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { Resvg, type ResvgRenderOptions } from '@resvg/resvg-js';

const W = 1200;
const H = 630;
const PAD = 72;

const SERIF = 'Instrument Serif';
const TEXT = 'Source Serif 4';
const TEXT_SEMIBOLD = 'Source Serif 4 SemiBold';

const C = {
  bg: '#121314',
  rule: '#36373E',
  bone: '#E8E5DE',
  pencil: '#8E8F94',
  terracotta: '#C85A32',
};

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
  '@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff',
  '@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff',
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
    `<svg xmlns="http://www.w3.org/2000/svg" width="6000" height="200"><text x="0" y="150" font-family="${SERIF}" font-size="${REF_SIZE}">${esc(t)}</text></svg>`;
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

const EYEBROW_Y = 172;
/** Lowest allowed headline baseline: keeps clear of the footer rule. */
const HEADLINE_FLOOR = H - 150;
const lineHeight = (size: number) => Math.round(size * 1.12);
const firstBaseline = (size: number) => EYEBROW_Y + 30 + size * 0.95;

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
  const { size, lines } = fitHeadline(headline, W - PAD * 2);
  const lineH = lineHeight(size);
  const first = firstBaseline(size);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${C.terracotta}"/>
  <rect x="${PAD}" y="${PAD - 2}" width="16" height="16" fill="${C.terracotta}"/>
  <text x="${PAD + 30}" y="${PAD + 13}" font-family="${TEXT_SEMIBOLD}" font-size="24" letter-spacing="3" fill="${C.bone}">PRATNAKRAMA</text>
  <text x="${PAD}" y="${EYEBROW_Y}" font-family="${TEXT_SEMIBOLD}" font-size="24" letter-spacing="2" fill="${C.terracotta}">${esc(eyebrow.toUpperCase())}</text>
  ${lines
    .map(
      (l, i) =>
        `<text x="${PAD}" y="${Math.round(first + i * lineH)}" font-family="${SERIF}" font-size="${size}" fill="${C.bone}">${esc(l)}</text>`
    )
    .join('\n  ')}
  <line x1="${PAD}" y1="${H - 120}" x2="${W - PAD}" y2="${H - 120}" stroke="${C.rule}" stroke-width="1"/>
  <text x="${PAD}" y="${H - 72}" font-family="${TEXT}" font-size="24" fill="${C.pencil}">${esc(footer)}</text>
</svg>`;

  // Copy into an ArrayBuffer-backed array so it is a valid Response body.
  return new Uint8Array(new Resvg(svg, resvgOptions(W)).render().asPng());
}

export const OG_SIZE = { width: W, height: H };
