# guoluona.com

Luona's personal site: writing, music, life. Built with [Astro](https://astro.build), hosted on Vercel.

## Write a new post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL
(`my-post.md` → `guoluona.com/writing/my-post/`).

```md
---
title: 标题
date: 2026-12-10
description: One line shown in the list (optional)
lang: zh          # zh or en
tags: [读书心得]   # optional
draft: false      # true = hidden from the site
---

正文从这里开始。Use `## ` for section headings.
```

Commit and push to `main`; Vercel publishes it in about a minute.
You can also do this from github.com: open `src/content/posts/` → **Add file → Create new file**.

Images and audio: put them in `public/` (e.g. `public/images/x.jpg`) and reference them as `/images/x.jpg`.

## Add a song

Edit `src/data/songs.ts`, add an entry with a Spotify/Apple Music/YouTube embed URL,
or drop an mp3 into `public/audio/` and set `audio: '/audio/name.mp3'`.

## Turn on comments (Giscus)

1. In this GitHub repo: Settings → General → Features → turn on **Discussions**. Create a Discussion category called `Comments` (type: Announcement).
2. Install the giscus app: https://github.com/apps/giscus → select this repo.
3. Go to https://giscus.app, enter `guoluona-create/guoluona-site`, pick the `Comments` category.
   It shows `data-repo-id` and `data-category-id`.
4. Paste those two values into `src/consts.ts` (`repoId`, `categoryId`) and push.

The repo must be **public** for giscus to work.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Structure

```
src/
  content/posts/     ← your writing (.md)
  data/songs.ts      ← your songs
  pages/             ← home, writing, music, about, rss.xml
  layouts/Base.astro ← header / footer
  styles/global.css  ← all styling (colors at the top)
  consts.ts          ← site title, tagline, comments config
public/              ← favicon, images, audio
```
