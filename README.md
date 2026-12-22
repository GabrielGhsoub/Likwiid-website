# likwiid.com

The Likwiid website: a static site built with [Astro](https://astro.build) and Tailwind CSS, in nine languages (English at the root, then `/pt`, `/es`, `/it`, `/fr`, `/de`, `/nl`, `/el` and `/ar`, which reads right to left). The guides and the pages for one trade exist in the first five only. Every page is plain HTML with a small amount of script, served by GitHub Pages.

## Run it

Node 24 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # checks types, then writes the site to dist/
npm run check:dist # checks the built site before it goes live
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/[...lang]/` | One folder per page. Each is built once per language. |
| `src/layouts/Base.astro` | The shell of every page: head tags, navigation, footer. |
| `src/components/` | Shared pieces of pages. |
| `src/styles/` | `global.css` (colours, type, motion) and `kit.css` (page pieces). |
| `src/scripts/` | The little script the pages need: theme, motion, forms, calculators. |
| `src/i18n/locales/` | The full copy in each language. |
| `src/i18n/site/` | The short copy written for the current design. |
| `src/data/` | Projects, services and the Likwiid Direct market pages. |
| `src/guides/` | Guide articles: `<slug>/meta.ts` and one `<lang>.astro` per language. |
| `src/lib/routes.ts` | Every address that is not a plain page in every language, and the old addresses that send readers on. |
| `public/` | Files served as they are: pictures, fonts, the email signature. |
| `scripts/` | The pre-publish checker, IndexNow, demo pictures and brand assets. |

## Adding things

- **A page in every language:** add `src/pages/[...lang]/<name>/index.astro` and list its path in `PAGES` in `src/lib/routes.ts` so it reaches the sitemap.
- **A guide:** add `src/guides/<slug>/meta.ts` and a `<lang>.astro` file for each language it is written in.
- **A case study:** add the project to `src/data/projects.ts`, its slug to `CASE_STUDIES` in `src/lib/routes.ts` and its search copy to `src/data/caseStudySeo.ts`.
- **A removed or renamed page:** add its old address to `MOVED` in `src/lib/routes.ts`.

When pages change, move `LAST_UPDATED` in `src/lib/site.ts` forward: the sitemap reads it.

## Publishing

A push to `main` builds the site, runs `scripts/check-dist.mjs` and deploys to GitHub Pages (`.github/workflows/deploy.yml`). The same workflow runs every Saturday to retake the pictures of the Likwiid Direct demos.

`public/beit-toureef-walkthrough/` is a private page kept as built files. Its source is in the history of this repository, in `src/pages/BeitToureefPoc.tsx` before the site was rebuilt.
