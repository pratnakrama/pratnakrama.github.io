/**
 * Subsets the source TTFs in fonts/ to WOFF2 files in src/assets/fonts/.
 * Run after changing a source font:  npm run fonts:build
 * Output is committed; the site build does not run this.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const root = fileURLToPath(new URL('..', import.meta.url));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join('');

const LATIN =
  range(0x20, 0x7e) + // Basic Latin
  range(0xa0, 0xff) + // Latin-1 punctuation and accented letters
  range(0x2010, 0x2027) + // dashes, quotes, ellipsis
  range(0x2030, 0x203a) +
  '™−×';
const BENGALI =
  range(0x0980, 0x09ff) + // Bengali block (letters, signs, digits)
  '।॥' + // danda, double danda
  '‌‍' + // ZWNJ, ZWJ (conjunct control)
  '◌'; // dotted circle

const FONTS = [
  ['purno/Purno Regular.ttf', 'purno-regular.woff2', BENGALI + LATIN],
  ['purno/Purno Bold.ttf', 'purno-bold.woff2', BENGALI + LATIN],
  ['shokuntola/Shokuntola Unicode.ttf', 'shokuntola-regular.woff2', BENGALI + LATIN],
];

await mkdir(`${root}src/assets/fonts`, { recursive: true });
for (const [src, out, text] of FONTS) {
  const input = await readFile(`${root}fonts/${src}`);
  const output = await subsetFont(input, text, { targetFormat: 'woff2' });
  await writeFile(`${root}src/assets/fonts/${out}`, output);
  console.log(`${out.padEnd(32)} ${(input.length / 1024).toFixed(0).padStart(5)} KB → ${(output.length / 1024).toFixed(0).padStart(4)} KB`);
}
