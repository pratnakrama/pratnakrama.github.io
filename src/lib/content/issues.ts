export type IssueLevel = 'error' | 'warning' | 'info';

export interface Issue {
  level: IssueLevel;
  /** Stable rule identifier, e.g. "banned-term" or "parity-numbers". */
  rule: string;
  /** Path of the offending file, relative to the repo root, when known. */
  file?: string;
  /** Record id, when known. */
  id?: string;
  /** Field path within the record, e.g. "record.bn". */
  field?: string;
  message: string;
}

export function countByLevel(issues: Issue[]): Record<IssueLevel, number> {
  const out: Record<IssueLevel, number> = { error: 0, warning: 0, info: 0 };
  for (const i of issues) out[i.level]++;
  return out;
}
