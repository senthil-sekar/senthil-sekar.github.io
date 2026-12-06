# senthil-sekar.github.io

Senthil Sekar's professional site: resume, blog and projects.
Built with [Astro](https://astro.build) and published to GitHub Pages at
**https://senthil-sekar.github.io** by the workflow in `.github/workflows/deploy.yml`
on every push to `main`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321, shows drafts too
npm run build    # builds the published site into dist/
```

## Where things live

| To change…                    | Edit                                   |
|-------------------------------|----------------------------------------|
| Name, headline, contact links | `src/consts.ts`                        |
| Resume                        | `src/data/resume.ts`                   |
| Projects                      | `src/data/projects.ts`                 |
| Blog posts                    | add `.md` files to `src/content/blog/` |
| Home page text                | `src/pages/index.astro`                |
| Colours and fonts             | `src/styles/global.css`                |

## Writing a post

Create `src/content/blog/my-topic.md` (it will be served at `/blog/my-topic/`):

```markdown
---
title: "My topic"
description: "One-sentence summary."
date: 2026-12-05
tags: [ai, dotnet]
draft: false
---

Write in Markdown here.
```

Posts with `draft: true` appear in `npm run dev` only.

Also generated: `/rss.xml` (feed of blog posts) and `/sitemap-index.xml`.
