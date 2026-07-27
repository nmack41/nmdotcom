# Nuxt 3 Minimal Starter

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Updating the Blog

The blog lives at `/blog` and has two streams, each a subdirectory under `content/blog/`:

- `content/blog/climbing/` → `/blog/climbing`
- `content/blog/photography/` → `/blog/photography`

Every post is a Markdown file with frontmatter. Nuxt Content routes each file by its path, so a new file automatically appears in its stream's index and at `/blog/<stream>/<filename-without-extension>` — no code changes needed.

### Adding a climbing post

Create a file in `content/blog/climbing/`, e.g. `2026-07-23-w30-checkin.md`:

```markdown
---
title: "Week 30 check-in: the roof sequence clicks"
description: "One-line summary shown on the post card and index."
date: 2026-07-23
type: weekly-challenge
tags: [bouldering, project]
videos:
  - id: dQw4w9WgXcQ
    caption: "Roof sequence, take 4"
challenge:
  goal: "Send the V5 in the cave"
  parent: /blog/climbing/2026-07-monthly-challenge
  result: in-progress
---

Write-up goes here in normal Markdown.
```

Frontmatter fields:

- `type` — one of `journal`, `weekly-challenge`, `monthly-challenge`. Controls the badge shown on the post and its card.
- `videos` (optional) — array of `{ id, caption }`. `id` is the YouTube video ID (the part after `v=` in a YouTube URL). Each renders as a privacy-enhanced (`youtube-nocookie.com`) embed above the post body.
- `challenge` (optional) — shown as a callout above the post body:
  - `goal` — the challenge description.
  - `parent` (weekly posts only) — path to the monthly-challenge post this check-in belongs to, e.g. `/blog/climbing/2026-07-monthly-challenge`. This is how `/blog/climbing` counts check-ins against the current monthly challenge.
  - `result` — one of `in-progress`, `done`, `partial`, `missed`.

**Starting a new month:** create a new `type: monthly-challenge` post (no `challenge.parent`, no `videos` needed) with that month's goal. `/blog/climbing` always shows the most recently dated `monthly-challenge` post as the current one, so just give it today's `date`.

### Adding a photography post

The weekly subject + style pairing is not something you choose — it's derived deterministically from the ISO week number by `utils/photoDeck.mjs` (`weeklyDraw(currentISOWeek())`), the same logic that drives the "This week" strip on `/photo_challenge`. Check `/blog/photography` or `/photo_challenge` to see the current week's draw before writing the post.

Create a file in `content/blog/photography/`, e.g. `2026-w30-second-draw.md`:

```markdown
---
title: "2026-W30: Reflections × Get Low"
description: "One-line summary shown on the post card and index."
date: 2026-07-23
type: weekly-challenge
tags: [a6300]
draw:
  week: "2026-W30"
  subject: "Reflections"
  style: "Get Low"
---

Write-up goes here in normal Markdown.
```

`draw.week` (format `YYYY-Www`, e.g. `2026-W30`) must match the ISO week the post is for — `/blog/photography` uses it to link that week's draw card to your write-up once it's published. `draw.subject` and `draw.style` should match what `weeklyDraw()` returned for that week; they're just for display, so a mismatch won't break anything, but keep them accurate.

### Adding photos to a post

Photos ship in the repo — there's no CMS or upload step. Markdown images can only reference files under `public/` (files in `assets/` need a component to import them), so put the week's shots there, one folder per week matching the post slug:

```
public/photos/2026-w30/01.jpg
public/photos/2026-w30/02.jpg
```

Camera JPEGs are ~6000px and several MB each — resize before committing so the repo and page stay light. On macOS, the built-in `sips` caps the longest edge (no install needed):

```bash
mkdir -p public/photos/2026-w30
for f in ~/Desktop/week30/*.JPG; do
  sips -Z 1600 "$f" --out "public/photos/2026-w30/$(basename "$f" | tr 'A-Z' 'a-z')"
done
```

1600px longest-edge stays crisp at blog width and lands around 300–600 KB per photo. Then reference them with plain Markdown in the post body — the post's `prose` styling renders them automatically:

```markdown
![My keys on the counter, thirds grid](/photos/2026-w30/01.jpg)
```

### General notes

- `date` drives sort order on both index pages (newest first) — always set it.
- `description` is what shows under the title on post cards; keep it to one line.
- Deleting a file removes the post; there's no separate unpublish step.
- After adding content, `npm run dev` picks up new files automatically; no restart needed.
