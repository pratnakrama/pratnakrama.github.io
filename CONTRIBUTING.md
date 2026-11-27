# Contributing to Pratnakrama / প্রত্নক্রম

The register only accepts statements that cite a source someone else can check,
written without evaluative language, with the same facts in English and Bengali.
The full rules are in the [content guide](content/README.md).

There are three ways to contribute.

## 1. Report a problem or propose a record (no account setup)

Every record page has a **Report a correction** link, and every source page a
**Report what you found** link. They open a GitHub issue form with the record or
source already filled in. You can also start from
[New issue](https://github.com/kalrekha/kalrekha.github.io/issues/new/choose):

| Form | Use it for |
|---|---|
| Correction / সংশোধন | A wrong date, figure, name, translation mismatch, loaded wording, or source detail |
| Propose a record / নতুন নথির প্রস্তাব | A new event, with its primary source |
| Source verification / উৎস যাচাই | You checked a source at the archive or in a published edition |

A maintainer turns accepted issues into changes to `content/`.

## 2. Edit in the browser (editors with write access)

Open **`/admin/`** on the site (for example `https://kalrekha.github.io/admin/`).
It is a form-based editor for records and sources
([Sveltia CMS](https://sveltiacms.app), served from this site).

**Sign in** with a GitHub fine-grained personal access token:

1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.
2. Repository access: only `kalrekha/kalrekha.github.io`.
3. Permissions: **Contents: Read and write**, **Pull requests: Read and write**.
4. Paste the token into the editor's sign-in screen. It stays in your browser; do not share it.

**Every save becomes a pull request** (the editor's "editorial workflow"). The
**Content check** runs on it and comments with any problems in the files you
changed. A maintainer reviews and merges; only then does the change reach the
live site.

Working offline: run `npm run dev`, open `http://localhost:4321/admin/` in a
Chromium-based browser, and choose **Work with Local Repository**. Changes are
written straight to your copy of the repository.

## 3. Edit the YAML directly (developers)

```bash
npm install
npm run content:check     # validate and lint
npm test
npm run dev               # preview at http://localhost:4321/en/
```

Open a pull request. The same Content check runs, and the built site is attached
to the run as the `site-preview` artifact.

## What the check enforces

- **Errors** (block merging): invalid files or dates, broken links between records
  and sources, gaps between epochs, banned evaluative terms, disputed figures with
  fewer than two sources.
- **Warnings** (reviewed by a maintainer): headlines over 8 words, records over 3
  sentences, figures or length that differ between English and Bengali.
- **Notes**: unverified sources, source titles that name more than one document.

## Verifying sources

A source is marked `verified: true` only after someone has compared its title,
catalog number and repository with the holding institution or a published
edition. Record who checked it and how in `verificationNote`. When in doubt,
leave it unverified; the site says so openly.
