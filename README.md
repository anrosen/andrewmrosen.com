# andrewmrosen.com

Andrew Rosen's personal site. It is a static React + TypeScript app built with Vite and intended for Cloudflare Pages.

## Local development

Requires Node.js 22 and pnpm.

```sh
pnpm install
pnpm dev
```

Create a production build with `pnpm build`. Vite writes the site to `dist/`.

## Customize the site

Edit the bio and social links in `src/site.ts`.

## Add a post

Add a Markdown file to `src/content/`. The filename becomes the URL slug. For example, `src/content/hello-world.md` is published at `/blog/hello-world`.

```md
---
title: Hello, world
date: 2026-07-01
description: A short description for the writing index.
---

Write the post here. GitHub-flavored Markdown is supported.
```

Also add the post URL to `public/sitemap.xml` so search engines can discover it.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages**, create a Pages project, and connect the GitHub repository.
3. Use `pnpm build` as the build command and `dist` as the build output directory. No environment variables are required.
4. After the first deployment, open the project’s **Custom domains** settings and add `andrewmrosen.com`.
5. Add `www.andrewmrosen.com` too, then configure a redirect to the apex domain if you want one canonical address.

An apex domain on Cloudflare Pages must use Cloudflare nameservers. Cloudflare will guide you through replacing the nameservers at your registrar if the domain is not already using Cloudflare DNS.
