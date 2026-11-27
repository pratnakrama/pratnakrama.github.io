import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import {
  type BannedTerms,
  BannedTermsSchema,
  type Domain,
  DomainSchema,
  type Epoch,
  EpochSchema,
  type EventRecord,
  EventSchema,
  type Source,
  SourceSchema,
} from './schema';
import { type Issue } from './issues';

export interface Located<T> {
  file: string;
  data: T;
}

export interface LoadedContent {
  domains: Domain[];
  epochs: Epoch[];
  events: Located<EventRecord>[];
  sources: Located<Source>[];
  bannedTerms: BannedTerms;
}

function zodIssues(err: z.ZodError, file: string, id?: string): Issue[] {
  return err.issues.map((i) => ({
    level: 'error' as const,
    rule: 'schema',
    file,
    id,
    field: i.path.join('.') || undefined,
    message: i.message,
  }));
}

function readYaml(path: string, repoRoot: string, issues: Issue[]): unknown {
  const file = relative(repoRoot, path).replace(/\\/g, '/');
  try {
    return parse(readFileSync(path, 'utf8'));
  } catch (e) {
    issues.push({ level: 'error', rule: 'yaml', file, message: (e as Error).message });
    return undefined;
  }
}

function loadOne<T>(
  path: string,
  repoRoot: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  issues: Issue[]
): T | undefined {
  const raw = readYaml(path, repoRoot, issues);
  if (raw === undefined) return undefined;
  const res = schema.safeParse(raw);
  if (!res.success) {
    issues.push(...zodIssues(res.error, relative(repoRoot, path).replace(/\\/g, '/')));
    return undefined;
  }
  return res.data;
}

/**
 * Drops blank values so an optional field left empty in the editor counts as
 * absent: '' and whitespace-only strings, null, empty arrays, and objects
 * that are empty after pruning. Required fields left blank still fail
 * validation as "Required".
 */
export function pruneEmpty(value: unknown): unknown {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string') return value.trim() === '' ? undefined : value;
  if (Array.isArray(value)) {
    const items = value.map(pruneEmpty).filter((v) => v !== undefined);
    return items.length ? items : undefined;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => [k, pruneEmpty(v)] as const)
      .filter(([, v]) => v !== undefined);
    return entries.length ? Object.fromEntries(entries) : undefined;
  }
  return value;
}

function loadDir<T extends { id: string }>(
  dir: string,
  repoRoot: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  issues: Issue[]
): Located<T>[] {
  if (!existsSync(dir)) return [];
  const out: Located<T>[] = [];
  for (const name of readdirSync(dir).sort()) {
    if (!/\.ya?ml$/.test(name)) continue;
    const path = join(dir, name);
    const file = relative(repoRoot, path).replace(/\\/g, '/');
    const parsed = readYaml(path, repoRoot, issues);
    if (parsed === undefined) continue;
    const raw = pruneEmpty(parsed) ?? {};
    const id = (raw as { id?: unknown })?.id;
    const res = schema.safeParse(raw);
    if (!res.success) {
      issues.push(...zodIssues(res.error, file, typeof id === 'string' ? id : undefined));
      continue;
    }
    const stem = basename(name).replace(/\.ya?ml$/, '');
    if (res.data.id !== stem) {
      issues.push({
        level: 'error',
        rule: 'filename',
        file,
        id: res.data.id,
        message: `id "${res.data.id}" must match the file name "${stem}"`,
      });
    }
    out.push({ file, data: res.data });
  }
  return out;
}

/** Reads and schema-validates every file under content/. */
export function loadContent(contentDir: string, repoRoot: string): {
  loaded: LoadedContent;
  issues: Issue[];
} {
  const issues: Issue[] = [];
  const domains =
    loadOne(join(contentDir, 'domains.yaml'), repoRoot, z.array(DomainSchema), issues) ?? [];
  const epochs =
    loadOne(join(contentDir, 'epochs.yaml'), repoRoot, z.array(EpochSchema), issues) ?? [];
  const bannedTerms = loadOne(
    join(contentDir, 'style', 'banned-terms.yaml'),
    repoRoot,
    BannedTermsSchema,
    issues
  ) ?? { en: [], bn: [] };
  const events = loadDir(join(contentDir, 'events'), repoRoot, EventSchema, issues);
  const sources = loadDir(join(contentDir, 'sources'), repoRoot, SourceSchema, issues);
  return { loaded: { domains, epochs, events, sources, bannedTerms }, issues };
}
