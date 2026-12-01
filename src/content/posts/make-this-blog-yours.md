---
title: 'Make this blog yours in 5 minutes'
description: 'Change your name, bio, links and color in one file.'
date: 2026-11-02
tags: ['template', 'setup']
---

This blog is a template. You can make it yours without touching any page code.

## Change who it is about

Open `src/site.ts`. It holds everything about you:

- `name` and `title`: your name, in the top bar and page title.
- `bio`: a short intro for the home page and the About page.
- `links`: your GitHub and LinkedIn. Delete a line to hide that link.
- `accent` and `accentDark`: your color for light and dark mode.
- `projects`: the cards on the Projects page.

Save the file. The page updates.

## Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.
