---
title: 'Write your first post'
description: 'A post is one Markdown file. Add a file and it shows up.'
date: 2026-11-09
tags: ['template', 'writing']
---

Every post is one Markdown file in `src/content/posts/`. The file name becomes the URL. A file named `my-first-post.md` is served at `/blog/my-first-post/`.

## The top of the file

Start each post with these fields:

```markdown
---
title: 'My first post'
description: 'One line that shows in the post list.'
date: 2026-11-20
tags: ['hello']
---
```

`tags` is optional. The build fails if `title`, `description` or `date` is missing, so a typo cannot ship by accident.

## Code blocks

Put code between three backticks and name the language:

````markdown
```bash
npm run build
```
````

## Delete these samples

Remove the three starter posts when you add your own. The home page shows your newest three posts. Posts are sorted by `date`.
