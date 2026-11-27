/**
 * Command palette (Ctrl/⌘ K, or any [data-open-palette] button).
 *
 * Jump to a record, epoch or domain; type a year (Arabic or Bengali digits)
 * to land on the nearest record; run actions (search, language, theme).
 * Vanilla DOM so it works on static pages and on the React ledger alike.
 */

type Bi = [string, string];
interface PaletteData {
  events: { id: string; y: number; m?: number; d?: number; epoch: string; tags: string[]; en: Bi; bn: Bi }[];
  epochs: { id: string; en: Bi; bn: Bi }[];
  domains: { id: string; en: string; bn: string }[];
}
interface Item {
  group: 'action' | 'record' | 'epoch' | 'domain';
  title: string;
  meta?: string;
  href?: string;
  run?: () => void;
  score: number;
}

const locale: 'en' | 'bn' = document.documentElement.lang === 'bn' ? 'bn' : 'en';
const other = locale === 'en' ? 'bn' : 'en';
const T = {
  placeholder: { en: 'Jump to a record, epoch, year…', bn: 'নথি, যুগ বা সাল লিখুন…' },
  action: { en: 'Actions', bn: 'কাজ' },
  record: { en: 'Records', bn: 'নথি' },
  epoch: { en: 'Epochs', bn: 'যুগ' },
  domain: { en: 'Domains', bn: 'ক্ষেত্র' },
  search: { en: 'Search full text for', bn: 'পূর্ণ পাঠ্যে খুঁজুন' },
  ledger: { en: 'Open the detailed ledger', bn: 'বিস্তারিত খতিয়ান খুলুন' },
  timeline: { en: 'Open the deep-time chart', bn: 'সময়চিত্র খুলুন' },
  records: { en: 'Simple view (home)', bn: 'সহজ পাঠ (প্রথম পাতা)' },
  language: { en: 'Read this page in Bengali', bn: 'এই পাতা ইংরেজিতে পড়ুন' },
  theme: { en: 'Toggle light/dark theme', bn: 'আলো/অন্ধকার থিম পরিবর্তন' },
  nearest: { en: 'nearest to', bn: 'নিকটতম' },
  empty: { en: 'No matches', bn: 'কিছু পাওয়া যায়নি' },
  hint: { en: '↑↓ to move · Enter to open · Esc to close', bn: '↑↓ সরান · Enter খুলুন · Esc বন্ধ' },
  label: { en: 'Command palette', bn: 'কমান্ড প্যালেট' },
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const toAscii = (s: string) => s.replace(/[০-৯]/g, (c) => String(BN_DIGITS.indexOf(c)));
const norm = (s: string) => toAscii(s).toLowerCase().normalize('NFC');
const path = (p = '') => `/${locale}/${p ? p.replace(/^\/|\/$/g, '') + '/' : ''}`;

let data: PaletteData | null = null;
let loading: Promise<void> | null = null;
function load() {
  loading ??= fetch('/api/v1/palette.json')
    .then((r) => r.json())
    .then((d: PaletteData) => {
      data = d;
    })
    .catch(() => {
      loading = null;
    });
  return loading;
}

function toggleTheme() {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (btn) btn.click();
  else window.dispatchEvent(new CustomEvent('pratnakrama:toggle-theme'));
}

function otherLanguageHref(): string {
  const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${other}"]`);
  return alt ? new URL(alt.href).pathname : `/${other}/`;
}

function score(haystack: string, q: string): number {
  const h = norm(haystack);
  if (!q) return 0;
  if (h.startsWith(q)) return 3;
  if (h.includes(` ${q}`)) return 2;
  if (h.includes(q)) return 1;
  return -1;
}

function buildItems(raw: string): Item[] {
  const q = norm(raw.trim());
  const items: Item[] = [];
  const actions: Item[] = [
    { group: 'action', title: T.ledger[locale], href: path('ledger'), score: 0 },
    { group: 'action', title: T.timeline[locale], href: path('timeline'), score: 0 },
    { group: 'action', title: T.records[locale], href: path(), score: 0 },
    { group: 'action', title: T.language[locale], href: otherLanguageHref(), score: 0 },
    { group: 'action', title: T.theme[locale], run: toggleTheme, score: 0 },
  ];
  if (q) {
    items.push({
      group: 'action',
      title: `${T.search[locale]} “${raw.trim()}”`,
      href: `${path('search')}?q=${encodeURIComponent(raw.trim())}`,
      score: 0.5,
    });
  }
  for (const a of actions) {
    const s = q ? score(a.title, q) : 0;
    if (s >= 0) items.push({ ...a, score: s });
  }
  if (!data) return items;

  const year = /^-?\d{1,5}$/.test(q) ? parseInt(q, 10) : null;
  if (year !== null) {
    const nearest = [...data.events]
      .sort((a, b) => Math.abs(a.y - year) - Math.abs(b.y - year))
      .slice(0, 6);
    for (const e of nearest) {
      items.push({
        group: 'record',
        title: e[locale][0],
        meta: e[locale][1],
        href: path(`event/${e.id}`),
        score: 10 - Math.min(9, Math.abs(e.y - year) / 50),
      });
    }
  }

  for (const ep of data.epochs) {
    const s = q ? Math.max(score(ep.en[0], q), score(ep.bn[0], q)) : 0.1;
    if (s >= 0) items.push({ group: 'epoch', title: ep[locale][0], meta: ep[locale][1], href: path(`epoch/${ep.id}`), score: s });
  }
  for (const d of data.domains) {
    const s = q ? Math.max(score(d.en, q), score(d.bn, q)) : -1;
    if (s >= 0) items.push({ group: 'domain', title: d[locale], href: path(`domain/${d.id}`), score: s });
  }
  if (q && year === null) {
    for (const e of data.events) {
      const s = Math.max(
        score(e.en[0], q),
        score(e.bn[0], q),
        score(e.en[1], q) - 0.5,
        score(e.bn[1], q) - 0.5,
        ...e.tags.map((t) => score(t.replace(/-/g, ' '), q) - 0.5)
      );
      if (s >= 0) items.push({ group: 'record', title: e[locale][0], meta: e[locale][1], href: path(`event/${e.id}`), score: s + 1 });
    }
  }

  const order = { action: 0, record: 1, epoch: 2, domain: 3 };
  return items
    .sort((a, b) => (q ? b.score - a.score : 0) || order[a.group] - order[b.group])
    .slice(0, 40);
}

// ---------- DOM ----------

const font = locale === 'bn' ? 'font-bn-text' : 'font-academic';
const meta = locale === 'bn' ? 'font-bn-text' : 'font-mono';
let dialog: HTMLDialogElement | null = null;
let input: HTMLInputElement;
let list: HTMLUListElement;
let items: Item[] = [];
let active = 0;

function ensureDialog() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', T.label[locale]);
  dialog.className =
    'palette m-0 mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-h-[70vh] p-0 border border-archival-strong dark:border-archival-border bg-paper dark:bg-archival-surface text-ink dark:text-archival-bone shadow-2xl backdrop:bg-ink/50 dark:backdrop:bg-black/70';
  dialog.innerHTML = `
    <div class="flex flex-col max-h-[70vh]">
      <input type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list"
        class="w-full px-4 py-3 text-base bg-transparent border-b border-archival dark:border-archival-border outline-none placeholder:text-ink/65 dark:placeholder:text-archival-pencil/60 ${font}"
        placeholder="${T.placeholder[locale]}" />
      <ul id="palette-list" role="listbox" class="overflow-y-auto py-1"></ul>
      <p class="px-4 py-2 text-[11px] border-t border-archival dark:border-archival-border text-ink/65 dark:text-archival-pencil ${meta}">${T.hint[locale]}</p>
    </div>`;
  document.body.appendChild(dialog);
  input = dialog.querySelector('input')!;
  list = dialog.querySelector('ul')!;

  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      highlight();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(items[active]);
    }
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog!.close();
  });
  return dialog;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function render() {
  items = buildItems(input.value);
  active = 0;
  if (!items.length) {
    list.innerHTML = `<li class="px-4 py-3 text-sm text-ink/60 dark:text-archival-pencil ${font}">${T.empty[locale]}</li>`;
    return;
  }
  let lastGroup = '';
  list.innerHTML = items
    .map((it, i) => {
      const heading =
        it.group !== lastGroup
          ? `<li role="presentation" class="px-4 pt-3 pb-1 text-[11px] tracking-wider text-terracotta ${locale === 'bn' ? 'font-bn-text' : 'font-mono uppercase'}">${T[it.group][locale]}</li>`
          : '';
      lastGroup = it.group;
      return `${heading}<li role="option" id="palette-opt-${i}" data-index="${i}" aria-selected="false"
        class="mx-1 px-3 py-2 cursor-pointer flex items-baseline justify-between gap-3 aria-selected:bg-paper-tint dark:aria-selected:bg-archival-surfaceHover">
        <span class="text-[15px] leading-snug ${font}">${escapeHtml(it.title)}</span>
        ${it.meta ? `<span class="shrink-0 text-xs text-ink/65 dark:text-archival-pencil ${meta}">${escapeHtml(it.meta)}</span>` : ''}
      </li>`;
    })
    .join('');
  list.querySelectorAll<HTMLLIElement>('[role=option]').forEach((li) => {
    li.addEventListener('mousemove', () => {
      active = Number(li.dataset.index);
      highlight();
    });
    li.addEventListener('click', () => choose(items[Number(li.dataset.index)]));
  });
  highlight();
}

function highlight() {
  list.querySelectorAll<HTMLLIElement>('[role=option]').forEach((li) => {
    const on = Number(li.dataset.index) === active;
    li.setAttribute('aria-selected', String(on));
    if (on) {
      input.setAttribute('aria-activedescendant', li.id);
      li.scrollIntoView({ block: 'nearest' });
    }
  });
}

function choose(item: Item | undefined) {
  if (!item) return;
  dialog?.close();
  if (item.run) item.run();
  else if (item.href) window.location.assign(item.href);
}

export function openPalette() {
  const d = ensureDialog();
  if (d.open) return;
  input.value = '';
  render();
  d.showModal();
  input.focus();
  void load().then(() => d.open && render());
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog?.open) dialog.close();
    else openPalette();
  }
});
document.addEventListener('click', (e) => {
  const trigger = (e.target as HTMLElement).closest('[data-open-palette]');
  if (trigger) {
    e.preventDefault();
    openPalette();
  }
});
