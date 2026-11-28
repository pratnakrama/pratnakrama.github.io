/**
 * Repository the site is built from. Used for "report a correction" links
 * and the content editor. Change here if the repository is renamed or moved.
 */
export const REPO = 'kalrekha/kalrekha.github.io';
export const REPO_URL = `https://github.com/${REPO}`;

/** Link to a new-issue form, pre-filling fields by their form ids. */
export function issueFormUrl(template: string, fields: Record<string, string> = {}): string {
  const params = new URLSearchParams({ template, ...fields });
  return `${REPO_URL}/issues/new?${params.toString()}`;
}

/** প্রত্নকোষ (Pratnakoṣa), the sister site this one shares its mark, type and colours with. */
export const SISTER_URL = 'https://pratna.vercel.app/';
