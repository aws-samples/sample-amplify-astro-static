---
title: 'Publish your blog'
description: 'Build it, deploy it, and share the link.'
date: 2026-11-16
tags: ['template', 'deploy']
---

This blog builds to plain files in the `dist` folder. Any static host can serve them. This sample deploys to AWS Amplify.

## Build it

```bash
npm run build
```

Astro builds every page ahead of time, so there is no server to run.

## Check it first

```bash
npm run preview
```

This serves the built site on your computer, the same way a host would.

## Set your site address

Open `astro.config.mjs` and change `site` to your real address. The RSS feed uses it to build full links.

## Deploy it

See the README for the deploy command, previews and rollback.
