import type { APIRoute } from 'astro';
import { stringify } from 'yaml';
import { REPO } from '@/lib/site';
import { SOURCE_KINDS } from '@/lib/content/schema';
import { SOURCE_KIND_LABELS } from '@/lib/i18n';
import { domains } from '@/lib/registry';

/**
 * Sveltia CMS configuration, generated so the editor's choices (domains,
 * source kinds) always match the content schema in src/lib/content/schema.ts.
 * The content check still validates every saved file.
 */

const SLUG_PATTERN = ['^[a-z0-9]+(-[a-z0-9]+)*$', 'Lowercase letters, digits and hyphens (e.g. plassey-battle)'];

type Field = Record<string, unknown>;

const bilingual = (name: string, label: string, opts: { widget?: 'string' | 'text'; required?: boolean; hint?: string } = {}): Field => ({
  name,
  label,
  widget: 'object',
  required: opts.required ?? true,
  ...(opts.hint ? { hint: opts.hint } : {}),
  fields: [
    { name: 'en', label: 'English', widget: opts.widget ?? 'string' },
    { name: 'bn', label: 'বাংলা', widget: opts.widget ?? 'string' },
  ],
});

const datePoint = (name: string, label: string, required: boolean): Field => ({
  name,
  label,
  widget: 'object',
  required,
  hint: 'Historical years: negative = BCE (−450 is 450 BCE); there is no year 0. Month and day only for CE dates.',
  fields: [
    { name: 'year', label: 'Year', widget: 'number', value_type: 'int' },
    { name: 'month', label: 'Month (1–12)', widget: 'number', value_type: 'int', min: 1, max: 12, required: false },
    { name: 'day', label: 'Day', widget: 'number', value_type: 'int', min: 1, max: 31, required: false },
  ],
});

const eventFields: Field[] = [
  {
    name: 'id',
    label: 'Record id',
    widget: 'string',
    pattern: SLUG_PATTERN,
    hint: 'Becomes the file name and the page URL. Never change it after publishing.',
  },
  {
    name: 'date',
    label: 'Date',
    widget: 'object',
    fields: [
      datePoint('start', 'Start', true),
      datePoint('end', 'End (for ranges)', false),
      { name: 'approx', label: 'Approximate date', widget: 'boolean', default: false, required: false },
      bilingual('display', 'Date as displayed', { hint: 'e.g. "c. 450–100 BCE" / "আনু. খ্রিস্টপূর্ব ৪৫০–১০০"' }),
    ],
  },
  {
    name: 'domain',
    label: 'Domain',
    widget: 'select',
    options: domains.map((d) => ({ label: `${d.label.en} / ${d.label.bn}`, value: d.id })),
  },
  {
    name: 'tags',
    label: 'Tags',
    widget: 'list',
    min: 1,
    hint: 'Lowercase, hyphenated (e.g. liberation-war).',
  },
  bilingual('headline', 'Headline', { hint: 'At most 8 words. Who did what. No evaluative adjectives.' }),
  bilingual('record', 'Record', {
    widget: 'text',
    hint: 'At most 3 sentences: actors, actions, places, recorded figures, legal outcomes. Both languages must carry the same facts and figures.',
  }),
  {
    name: 'sources',
    label: 'Sources',
    widget: 'relation',
    collection: 'sources',
    value_field: 'id',
    search_fields: ['id', 'title.en', 'title.bn'],
    display_fields: ['title.en'],
    multiple: true,
    min: 1,
    hint: 'The first is the primary source. Add the source under "Sources" first if it is new.',
  },
  bilingual('sourceLine', 'Short source line (optional)', {
    required: false,
    hint: 'Shown under the record. Defaults to the primary source title.',
  }),
  {
    name: 'excerpt',
    label: 'Verbatim excerpt (optional)',
    widget: 'object',
    required: false,
    hint: 'Quote the document exactly. Exempt from the style check.',
    fields: [
      bilingual('text', 'Excerpt', { widget: 'text' }),
      bilingual('language', 'Original language / form', { required: false }),
    ],
  },
  {
    name: 'outcomes',
    label: 'Institutional outcomes (optional)',
    widget: 'object',
    required: false,
    hint: 'Same number of items in both languages.',
    fields: [
      { name: 'en', label: 'English', widget: 'list', field: { name: 'item', label: 'Outcome', widget: 'text' } },
      { name: 'bn', label: 'বাংলা', widget: 'list', field: { name: 'item', label: 'ফলাফল', widget: 'text' } },
    ],
  },
  {
    name: 'disputed',
    label: 'Contested figures (optional)',
    widget: 'object',
    required: false,
    hint: 'At least two claims, each from a different source.',
    fields: [
      bilingual('metric', 'What is measured'),
      {
        name: 'claims',
        label: 'Claims',
        widget: 'list',
        min: 2,
        fields: [bilingual('source', 'Source'), bilingual('figure', 'Figure')],
      },
    ],
  },
];

const sourceFields: Field[] = [
  { name: 'id', label: 'Source id', widget: 'string', pattern: SLUG_PATTERN, hint: 'Never change it after records cite it.' },
  {
    name: 'kind',
    label: 'Type',
    widget: 'select',
    options: SOURCE_KINDS.map((k) => ({ label: `${SOURCE_KIND_LABELS[k]?.en ?? k} / ${SOURCE_KIND_LABELS[k]?.bn ?? k}`, value: k })),
  },
  bilingual('title', 'Title', { hint: 'One document per source.' }),
  bilingual('authority', 'Authority (optional)', { required: false, hint: 'Signatory, issuing body or author.' }),
  bilingual('repository', 'Repository (optional)', { required: false, hint: 'Where the original is held.' }),
  { name: 'catalogNumber', label: 'Catalog number (optional)', widget: 'string', required: false, hint: 'Exactly as the repository writes it; do not transliterate.' },
  { name: 'url', label: 'Digitised copy URL (optional)', widget: 'string', required: false },
  bilingual('citation', 'Citation, Chicago style (optional)', { widget: 'text', required: false }),
  {
    name: 'verified',
    label: 'Verified against the holding repository',
    widget: 'boolean',
    default: false,
    hint: 'Tick only after checking title, catalog number and repository at the source. Say how in the note.',
  },
  { name: 'verificationNote', label: 'Verification note', widget: 'text', required: false },
];

const config = {
  backend: {
    name: 'github',
    repo: REPO,
    branch: 'main',
    // No OAuth service is deployed for this static site: sign in with a
    // fine-grained GitHub token (Contents + Pull requests: read/write).
    auth_methods: ['token'],
  },
  // Every save becomes a pull request, so the content check runs and a
  // maintainer reviews before anything reaches the live site.
  publish_mode: 'editorial_workflow',
  app_title: 'Pratnakrama editor',
  site_url: 'https://kalrekha.github.io',
  media_folder: 'public/media',
  collections: [
    {
      name: 'events',
      label: 'Records',
      label_singular: 'Record',
      description: 'One file per record in content/events. See content/README.md for the rules.',
      folder: 'content/events',
      format: 'yaml',
      extension: 'yaml',
      identifier_field: 'id',
      slug: '{{id}}',
      summary: '{{date.display.en}} · {{headline.en}}',
      sortable_fields: ['id'],
      fields: eventFields,
    },
    {
      name: 'sources',
      label: 'Sources',
      label_singular: 'Source',
      description: 'One file per primary source in content/sources.',
      folder: 'content/sources',
      format: 'yaml',
      extension: 'yaml',
      identifier_field: 'id',
      slug: '{{id}}',
      summary: '{{title.en}}',
      sortable_fields: ['id'],
      fields: sourceFields,
    },
  ],
};

export const GET: APIRoute = () =>
  new Response(stringify(config, { lineWidth: 0 }), {
    headers: { 'Content-Type': 'text/yaml; charset=utf-8' },
  });
