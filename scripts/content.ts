/**
 * Content pipeline CLI.
 *
 *   tsx scripts/content.ts build              validate + lint, write src/data/generated/content.json
 *   tsx scripts/content.ts check              validate + lint only
 *   options:
 *     --strict          also fail on warnings
 *     --report <file>   write a Markdown report of every issue
 *     --quiet           print only the summary and errors
 *     --files-from <f>  report only issues in the files listed in <f>, one per line
 *                       (plus errors that have no file); errors anywhere still fail
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContent } from '../src/lib/content/load';
import { compileContent } from '../src/lib/content/compile';
import { lintContent } from '../src/lib/content/lint';
import { type Issue, countByLevel } from '../src/lib/content/issues';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(repoRoot, 'content');
const outFile = join(repoRoot, 'src', 'data', 'generated', 'content.json');

const args = process.argv.slice(2);
const command = args[0] && !args[0].startsWith('--') ? args[0] : 'build';
const strict = args.includes('--strict');
const quiet = args.includes('--quiet');
const reportIdx = args.indexOf('--report');
const reportPath = reportIdx >= 0 ? args[reportIdx + 1] : undefined;
const filesIdx = args.indexOf('--files-from');
const onlyFiles =
  filesIdx >= 0
    ? new Set(
        readFileSync(args[filesIdx + 1], 'utf8')
          .split(/\r?\n/)
          .map((l) => l.trim().split('\\').join('/'))
          .filter(Boolean)
      )
    : null;

if (!['build', 'check'].includes(command)) {
  console.error(`Unknown command "${command}". Use "build" or "check".`);
  process.exit(2);
}

const { loaded, issues: loadIssues } = loadContent(contentDir, repoRoot);
const { content, issues: compileIssues } = compileContent(loaded);
const lintIssues = lintContent(content, loaded.bannedTerms);
const allIssues: Issue[] = [...loadIssues, ...compileIssues, ...lintIssues];
// Pass/fail always considers every file; --files-from only narrows what is shown.
const allCounts = countByLevel(allIssues);
const issues = onlyFiles
  ? allIssues.filter((i) => (i.file ? onlyFiles.has(i.file) : i.level === 'error'))
  : allIssues;
const counts = countByLevel(issues);

const color = (code: number, s: string) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
const LABEL = { error: color(31, 'error'), warning: color(33, 'warn '), info: color(36, 'info ') };

function where(i: Issue): string {
  return [i.file ?? i.id ?? '', i.field].filter(Boolean).join(' › ');
}

for (const i of issues) {
  if (quiet && i.level !== 'error') continue;
  if (i.level === 'info' && !reportPath && !args.includes('--verbose')) continue;
  console.log(`${LABEL[i.level]} ${i.rule.padEnd(18)} ${where(i)}\n      ${i.message}`);
}

console.log(
  `\n${content.events.length} events, ${content.sources.length} sources, ${content.epochs.length} epochs — ` +
    `${counts.error} error(s), ${counts.warning} warning(s), ${counts.info} note(s)` +
    (counts.info && !reportPath ? ' (pass --verbose or --report to see notes)' : '')
);

if (reportPath) {
  const byRule = new Map<string, Issue[]>();
  for (const i of issues) byRule.set(i.rule, [...(byRule.get(i.rule) ?? []), i]);
  const order: Record<string, number> = { error: 0, warning: 1, info: 2 };
  const rules = [...byRule.entries()].sort(
    ([, a], [, b]) => order[a[0].level] - order[b[0].level] || b.length - a.length
  );
  const lines = [
    '# Content report',
    '',
    `${content.events.length} events · ${content.sources.length} sources · ${content.epochs.length} epochs` +
      (onlyFiles ? ` · showing issues in ${onlyFiles.size} changed file(s)` : ''),
    '',
    `| Level | Count |`,
    `|---|---|`,
    `| Errors | ${counts.error} |`,
    `| Warnings | ${counts.warning} |`,
    `| Notes | ${counts.info} |`,
    '',
  ];
  for (const [rule, list] of rules) {
    lines.push(`## ${rule} (${list[0].level}, ${list.length})`, '');
    for (const i of list) lines.push(`- \`${where(i)}\`: ${i.message}`);
    lines.push('');
  }
  const abs = resolve(repoRoot, reportPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, lines.join('\n'), 'utf8');
  console.log(`Report written to ${reportPath}`);
}

const failed = allCounts.error > 0 || (strict && allCounts.warning > 0);

if (command === 'build' && allCounts.error === 0) {
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, JSON.stringify(content, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${outFile.slice(repoRoot.length + 1).replace(/\\/g, '/')}`);
}

process.exit(failed ? 1 : 0);
