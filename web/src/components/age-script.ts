/**
 * Fills every [data-age-date] element with a badge computed in the viewer's
 * browser, so a page built days ago still shows the true age of its data.
 */
import { messages } from '../i18n/messages';
import { dhakaDate } from '../domain/freshness';

const BN = '০১২৩৪৫৬৭৮৯';

function run() {
  const today = dhakaDate(new Date());
  const t0 = Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1, +today.slice(8, 10));
  document.querySelectorAll<HTMLElement>('[data-age-date]').forEach((el) => {
    const d = el.dataset.ageDate!;
    const lang = (el.dataset.ageLang === 'en' ? 'en' : 'bn') as 'bn' | 'en';
    const m = messages[lang];
    const staleAfter = Number(el.dataset.ageStale ?? '4');
    const days = Math.round((t0 - Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10))) / 86_400_000);
    const badge = el.querySelector<HTMLElement>('.age-badge');
    if (!badge) return;
    const n = lang === 'bn' ? String(days).replace(/\d/g, (x) => BN[+x]) : String(days);
    let cls = 'badge-green';
    let label = days === 0 ? m['age.today'] : days === 1 ? m['age.oneDay'] : m['age.daysAgo'].replace('{n}', n);
    if (days < 0) {
      cls = 'badge-plain';
      label = m['age.unknown'];
    } else if (days > staleAfter) {
      cls = 'badge-red';
      label = `${m['age.stale']} · ${label}`;
    }
    badge.className = `age-badge badge ${cls}`;
    badge.textContent = label;
  });
}

run();
