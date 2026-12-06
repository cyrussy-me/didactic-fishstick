# Cyrus Sy — personal site

A minimal feed of posts, built with [Astro](https://astro.build). Live at [launchpadco.ca](https://launchpadco.ca).

## Add a post

Create a markdown file in `src/content/posts/`. The file name becomes the URL.

```md
---
title: What I learned from my first half marathon
date: 2026-12-10
topics: [running]
---

Write the post here in plain markdown.
```

That's it. Commit it to `main` and the site rebuilds.

Optional front matter:

| Field     | What it does |
|-----------|--------------|
| `summary` | The home feed shows this line and a "Read the post" link instead of the full post. Use it for longer posts. |
| `draft`   | `true` hides the post from the live site. It still shows in `npm run dev`. |
| `topics`  | One or more topic ids, e.g. `[marketing, systems]`. |

Images: put them in `public/images/` and link them as `![alt text](/images/photo.jpg)`.

## Add a topic

Create a markdown file in `src/content/topics/`, e.g. `ai.md`:

```md
---
title: AI
description: Practical AI for real work.
order: 4        # position in the header nav
nav: true       # false = has a page, but not in the header
---

A sentence or two that introduces the topic. Shown at the top of /topics/ai/.
```

The topic page, header link, and topics index update automatically.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321, drafts visible
npm run build      # outputs to dist/
```

## Deploy

- **Cloudflare Workers Builds** (worker `cyrus-my-site`): `wrangler.jsonc` runs `npm run build` and uploads `dist/`.
- **GitHub Pages**: `.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`. Pages source must be set to **GitHub Actions** (Settings → Pages).

The custom domain lives in `public/CNAME`.
