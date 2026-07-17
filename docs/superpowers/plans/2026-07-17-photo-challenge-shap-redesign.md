# Photo Challenge — Shap Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle `pages/photo_challenge/index.vue` from its current brutalist/red look to the shap template's soft-minimal aesthetic (oklch tokens, pill controls, rounded cards, Satoshi type, floating navbar, light/dark toggle), then fix the 7 weakest `artString()` illustrations so each is identifiable before reading its title.

**Architecture:** Scoped-CSS rebuild inside the existing single-file component. Template structure and script logic stay the same except: nav links/accordion headers become real `<button>`s, a theme-toggle button and two decorative CTA-panel circles are added, SVG cases get unique filter/gradient ids + `aria-hidden`, and `artString()` is extracted to a shared `utils/photoArt.mjs` module (Task 7) so the contact-sheet QA page imports it instead of carrying a drift-prone duplicate. No other pages, layouts, or Tailwind config change.

**Tech Stack:** Vue 3 `<script setup>`, Nuxt 3, scoped SFC CSS (no Tailwind in this file), self-hosted Satoshi webfont, vanilla `localStorage` + `matchMedia` for theme persistence.

## Global Constraints

- Source spec: `docs/superpowers/specs/2026-07-16-photo-challenge-shap-redesign-design.md` (source of truth for anything this plan doesn't spell out numerically).
- Target files: `pages/photo_challenge/index.vue`, the extracted art module `utils/photoArt.mjs` (created in Task 7), the QA page `pages/photo_challenge/contact-sheet.vue` (created in Task 10), font files under `public/fonts/`, and the two doc/plan files this work touches. Nothing else.
- No changes to game logic, deck data (`utils/photoDeck.mjs`), simulator math (`AP`/`SH`/`ISO` arrays, `verdict` computed), or copy, beyond what layout requires.
- No mobile drawer, no blog-card grid, no newsletter/footer sections copied from shap — only the visual patterns named per task.
- Light tokens: `--background: oklch(0.968 0.001 286.375)`, `--card: oklch(1 0 0)`, `--foreground: oklch(0.145 0 0)`, `--muted-foreground: oklch(0.48 0 0)`, `--border: oklch(0.905 0 0)`, `--primary: oklch(0.205 0 0)`, `--primary-foreground: oklch(0.985 0 0)`.
- Dark tokens: `--background: oklch(0.155 0 0)`, `--card: oklch(0.205 0 0)`, `--foreground: oklch(0.955 0 0)`, `--muted-foreground: oklch(0.65 0 0)`, `--border: oklch(0.32 0 0)`, `--primary: oklch(0.955 0 0)`, `--primary-foreground: oklch(0.155 0 0)`.
- Accent (both themes): `--accent: oklch(0.723 0.219 149.579)`, `--accent-hover: oklch(0.68 0.2 149.579)`. Text on accent surfaces is `oklch(0.205 0 0)` (near-black) in **both** themes — never white. White/inverted text appears only on solid `--primary` pills.
- Semantic meter tokens, decoupled from accent: `--meter-good`, `--meter-warn`, `--meter-bad`. The meter card surface is **theme-stable dark** — a fixed near-black, never derived from `--foreground` (which would flip the card light in dark mode) — so a single set of meter token values works in both themes and no dark-mode overrides exist for them. The `verdict` computed property's `color` binding must use these, never `--accent`/`--accent-500`-style tokens.
- Radius scale: `--radius-sm: 0.75rem`, `--radius-md: 1rem` (cards), `--radius-lg: 1.5rem` (panels), `--radius-full: 9999px` (pills). Shadows: `--shadow-sm` on chips/nav, `--shadow-md` on hover states.
- Type: Satoshi, weights 400/500/700 only — no Black/900 file. (CSS font matching resolves a requested weight above 500 *upward* first, so shipping a 900 face would silently render the file's many existing `font-weight: 800` declarations in Black.) Self-hosted `woff2` under `public/fonts/`, `font-display: swap`, `system-ui` fallback. Headings are bold (700) with `letter-spacing: -0.025em` — not 800/900-black; every existing `font-weight: 800` declaration is swept to 700 in Task 2.
- Dark mode toggle state = `pc-dark` class on `document.documentElement`; FOUC prevention via an inline pre-paint script; all `window`/`localStorage`/`matchMedia` reads outside that script happen in `onMounted`.
- Task 2 deletes every legacy `--color-*` token, so it must repoint **all** of their ~60 consumers in the same task (Task 2 Step 5) — an undefined `var()` computes to transparent/initial for non-inherited properties, so unswept rules lose their borders and backgrounds entirely. After Task 2's commit, the only surviving `var(--color-` references are the four inside the `verdict` computed (a script string, fixed in Task 5 Step 2); after Task 5, zero. Task 6 re-checks this as a gate.
- `.pc { margin-top: -6rem; }` is load-bearing: it cancels `app.vue`'s global `padding-top: 6rem` (`app.vue:24`). It must survive every task — removing it opens a 6rem strip of site-default background above the page, glaring in dark mode.
- Verdict text keeps its literal wording ("Way too bright…" etc.) in every state — state is never color-only.
- Every hover transform/transition added by this plan is wrapped in `@media (prefers-reduced-motion: no-preference)`.
- No automated test suite exists for this repo path — verification is manual via `npm run dev` plus the specific checks each task lists. Do not add a test framework.
- This work happens directly on `main`, in place (no worktree) — a prior decision already made with the user this session. `README.md` has pre-existing unrelated local modifications; do not touch, stage, or revert it.
- `utils/photoDeck.mjs` currently has 20 entries in `STYLES` and `artString()` has 20 matching `case` statements (verified by direct count) — preserve this 1:1 mapping through every task.

---

### Task 1: Self-host Satoshi and wire up `@font-face`

**Files:**
- Create: `public/fonts/Satoshi-Regular.woff2`, `public/fonts/Satoshi-Medium.woff2`, `public/fonts/Satoshi-Bold.woff2`
- Modify: `pages/photo_challenge/index.vue:221-229` (the `useHead` call), `pages/photo_challenge/index.vue:419` and `:433` (`--font-heading` var and `.pc` `font-family`)

**Interfaces:**
- Produces: `--font-heading: "Satoshi", system-ui, sans-serif;` custom property, consumed by every later task's typography.

Fontshare distributes Satoshi free and self-hostable. These are the exact, verified-working source URLs for this weight set (fetched and confirmed as valid `WOFF2` binaries during planning — do not substitute a different font or fabricate placeholder files):

- 400: `https://cdn.fontshare.com/wf/TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2`
- 500: `https://cdn.fontshare.com/wf/P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2`
- 700: `https://cdn.fontshare.com/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2`

(No 900/Black file — see the Global Constraints type bullet: loading it would make every legacy `font-weight: 800` rule resolve up to Black.)

These URLs are session-specific Fontshare CDN tokens and can expire or 404 later. If any of them fail, re-derive fresh ones instead of guessing: `curl -s "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"` returns current `@font-face` CSS with live URLs.

- [ ] **Step 1: Fetch the three font files into `public/fonts/`**

```bash
mkdir -p public/fonts
curl -sL -o public/fonts/Satoshi-Regular.woff2 "https://cdn.fontshare.com/wf/TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2"
curl -sL -o public/fonts/Satoshi-Medium.woff2 "https://cdn.fontshare.com/wf/P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2"
curl -sL -o public/fonts/Satoshi-Bold.woff2 "https://cdn.fontshare.com/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2"
```

- [ ] **Step 2: Verify all three are real woff2 binaries, not error pages**

Run: `file public/fonts/*.woff2`
Expected: all three lines read `Web Open Font Format (Version 2), TrueType, ...` — if any says `ASCII text` or `HTML document`, that URL is dead; re-derive it from the Fontshare CSS endpoint above and retry.

- [ ] **Step 3: Replace the Google Fonts `useHead` link with self-hosted `@font-face`**

Replace `pages/photo_challenge/index.vue:221-229`:

```js
useHead({
  title: "Photo Challenge - Nick Mackowski",
});
```

- [ ] **Step 4: Add `@font-face` rules and update the font tokens**

At the top of the `<style scoped>` block (before the `.pc {` rule, currently `pages/photo_challenge/index.vue:400-401`), add:

```css
@font-face {
  font-family: "Satoshi";
  src: url("/fonts/Satoshi-Regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
  font-style: normal;
}
@font-face {
  font-family: "Satoshi";
  src: url("/fonts/Satoshi-Medium.woff2") format("woff2");
  font-weight: 500;
  font-display: swap;
  font-style: normal;
}
@font-face {
  font-family: "Satoshi";
  src: url("/fonts/Satoshi-Bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
  font-style: normal;
}
```

Update line 419 (`--font-heading`) and line 433 (`.pc` `font-family`) from `"Archivo", system-ui, sans-serif` to `"Satoshi", system-ui, sans-serif`.

- [ ] **Step 5: Verify in the browser**

Run: `npm run dev`, open `http://localhost:3000/photo_challenge` in a browser, open DevTools → Network, filter "font".
Expected: three requests to `/fonts/Satoshi-*.woff2` each return `200` (not `404`). In the Elements/Computed panel, `body` text shows `font-family: Satoshi` as the first matched font, and the rendered typeface visibly changes from the old Archivo grotesque to Satoshi's geometric-humanist shapes.

- [ ] **Step 6: Commit**

```bash
git add public/fonts pages/photo_challenge/index.vue
git commit -m "feat: self-host Satoshi font for photo challenge page"
```

---

### Task 2: Design tokens, dark-mode infrastructure, and radius/shadow scale

**Files:**
- Modify: `pages/photo_challenge/index.vue:400-436` (token block), `pages/photo_challenge/index.vue:213-397` (`<script setup>`, add theme state), `pages/photo_challenge/index.vue` `useHead` call (add FOUC-prevention inline script)

**Interfaces:**
- Consumes: `--font-heading` from Task 1.
- Produces: full oklch token set (`--background`, `--card`, `--foreground`, `--muted-foreground`, `--border`, `--primary`, `--primary-foreground`, `--accent`, `--accent-hover`, `--accent-foreground`, `--meter-good`, `--meter-warn`, `--meter-bad`, `--radius-sm/md/lg/full`, `--shadow-sm`, `--shadow-md`) plus `--art-accent` / `--art-accent-2` (consumed by Task 7-9's SVG work) — all scoped under `.pc`, with dark overrides under `html.pc-dark .pc`. Produces a `isDark` ref and `toggleTheme()` function in `<script setup>`, consumed by Task 3's toggle button.

This task keeps every existing selector's structure but repoints hardcoded hex values at the new custom properties, so the page still renders (just re-colored/re-radiused) before Tasks 3-6 touch any markup.

- [ ] **Step 1: Replace the `.pc` token block**

Replace `pages/photo_challenge/index.vue:402-436`:

```css
.pc {
  --background: oklch(0.968 0.001 286.375);
  --card: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --muted-foreground: oklch(0.48 0 0);
  --border: oklch(0.905 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --accent: oklch(0.723 0.219 149.579);
  --accent-hover: oklch(0.68 0.2 149.579);
  --accent-foreground: oklch(0.205 0 0);
  --meter-good: oklch(0.75 0.19 149.579);
  --meter-warn: oklch(0.75 0.17 70.08);
  --meter-bad: oklch(0.65 0.24 25.331);
  --art-accent: oklch(0.723 0.219 149.579);
  --art-accent-2: oklch(0.85 0.17 145);

  --font-heading: "Satoshi", system-ui, sans-serif;

  --radius-sm: 0.75rem;
  --radius-md: 1rem;
  --radius-lg: 1.5rem;
  --radius-full: 9999px;
  --shadow-sm: 0 1px 2px oklch(0 0 0 / 0.06);
  --shadow-md: 0 4px 12px oklch(0 0 0 / 0.1);

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  min-height: 100vh;
  margin-top: -6rem;
  background: var(--background);
  color: var(--foreground);
  font-family: "Satoshi", system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.55;
}
html.pc-dark .pc {
  --background: oklch(0.155 0 0);
  --card: oklch(0.205 0 0);
  --foreground: oklch(0.955 0 0);
  --muted-foreground: oklch(0.65 0 0);
  --border: oklch(0.32 0 0);
  --primary: oklch(0.955 0 0);
  --primary-foreground: oklch(0.155 0 0);
  --shadow-sm: 0 1px 2px oklch(0 0 0 / 0.3);
  --shadow-md: 0 4px 16px oklch(0 0 0 / 0.4);
}
```

Note: `--accent` / `--accent-hover` / `--accent-foreground` are identical in both themes per the spec (green accent doesn't invert), and the `--meter-*` tokens need no dark overrides because the meter card surface is theme-stable dark (Task 5 Step 6) — only tokens that actually differ appear in the dark block. `--font-heading` must stay in this block: `.pc h1`, `.btn`, and `.pc-pill` all consume it, and Task 1 just repointed it to Satoshi.

- [ ] **Step 2: Add theme state to `<script setup>`**

After the existing `const screen = ref("deck");` line (`pages/photo_challenge/index.vue:262`), add:

```js
const isDark = ref(false);

function toggleTheme() {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("pc-dark", isDark.value);
  localStorage.setItem("pc-theme", isDark.value ? "dark" : "light");
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains("pc-dark");
});
```

- [ ] **Step 3: Add the FOUC-prevention inline script to `useHead`**

In the `useHead` call from Task 1 (now just `{ title: ... }`), add a `script` array:

```js
useHead({
  title: "Photo Challenge - Nick Mackowski",
  script: [
    {
      innerHTML: `
        (function () {
          var stored = localStorage.getItem("pc-theme");
          var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
          if (dark) document.documentElement.classList.add("pc-dark");
        })();
      `,
    },
  ],
});
```

- [ ] **Step 4: De-black the heading weight/tracking and sweep all 800 weights to 700**

The spec requires headings to read as bold (700), tracking-tight, not the current 800-black. Update `.pc h1` (`pages/photo_challenge/index.vue:447-452`):

```css
.pc h1 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.025em;
}
```

This is global to `.pc h1`, so it applies to both the Deck screen's "Draw a shot. Go make it." and Lesson Zero's "A photo is a recipe for light." without a separate change in Tasks 4/5.

Then sweep every other `font-weight: 800` declaration to `700`. Run `grep -n "font-weight: 800" pages/photo_challenge/index.vue` — it currently hits `.pc b`, `.btn`, `.kick`, `.pc-nav-brand`, `.pc-frame-label`, `.pc-subject-name`, `.pc-empty-title`, `.pc-learn-link`, `.pc-style-name` (via its 800 declaration), `.pc-tri-name`, `.pc-tri-sign`, and `.pc-verdict`, plus the inline `font-weight="800"` on Full Manual's SVG `<text>` (leave that one — it's art, handled in Task 9). Without this sweep, the page's biggest text (subject/style names at 44px/34px) requests weight 800 and would render in whatever heavy face resolves — exactly the black look the spec forbids. With only 400/500/700 loaded, 800 falls back to 700 anyway; the sweep makes the CSS say what it means. When done, `grep -c "font-weight: 800" pages/photo_challenge/index.vue` inside the `<style>` block must be 0.

- [ ] **Step 5: Repoint every remaining `--color-*` consumer**

Step 1 deleted the entire legacy `--color-*` token set, but ~60 declarations in the `<style>` block still reference it. An undefined `var()` computes to the *initial* value for non-inherited properties — backgrounds and borders simply vanish — so every consumer must be repointed in this task, not left for Tasks 3-5 (which only replace a subset of rules; repointing everything here means the page never renders broken between commits, and rules that later tasks rewrite anyway lose nothing). Run `grep -n 'var(--color-' pages/photo_challenge/index.vue` and apply this mapping:

| Old reference | New value |
|---|---|
| `var(--color-accent)` in `.pc-nav-link` hover/current, `.tag-outline`, `.pc-accent`, `.pc-learn-link`, `.pc-weekly-link`, `.pc-tri-sign`, `.pc ::selection` (inside its `color-mix`, switch `in srgb` → `in oklch`), `.pc :focus-visible` | `var(--accent)` |
| `var(--color-accent)` in `.kick` | `var(--muted-foreground)` — shap's eyebrow labels are muted uppercase; accent lives in chips and CTAs. `.kick-muted` then carries the same value; keep both classes so the markup doesn't change |
| `color-mix(in srgb, var(--color-text) 55%, transparent)` in `.text-muted` | `var(--muted-foreground)` |
| `color-mix(in srgb, var(--color-text) 7%/14%, transparent)` in `.btn-secondary:hover/:active` | same recipe with `in oklch` and `var(--foreground)` |
| `var(--color-divider)` in `.hr`, `.pc-drawbar`, `.pc-triangle`, `.pc-tri-cell`, `.pc-tri-oncam`, `.pc-style-how`, `.btn-secondary`, `.pc-weekly`, `.pc-empty` | `var(--border)`, and thin every `2px` divider border to `1px` (soft-minimal) |
| `var(--color-surface)` in `.pc-card`, `.pc-tri-cell`, `.pc-weekly` | `var(--card)` |
| `var(--color-text)` / `var(--color-bg)` in `.pc`, `.btn`, `.btn-primary`, `.pc-pill`, `.pc-pill--active`, `.pc-weekly-pair b` | `var(--foreground)` / `var(--background)` |
| `.pc-settings` (`background: var(--color-text); color: var(--color-bg)`) | `background: var(--primary); color: var(--primary-foreground); border-radius: var(--radius-sm);` |
| `var(--color-neutral-600)` (`.kick-muted`, `.pc-frame-label`, `.pc-tri-dial`) and `-700` (`.pc-tri-oncam`) | `var(--muted-foreground)` |
| `.pc-meter` family (`--color-neutral-900/500/700/400`) | fixed grays that read on the theme-stable dark meter card: `.pc-meter` background `oklch(0.22 0 0)` + `color: oklch(0.955 0 0)` (Task 5 Step 6 finalizes this rule with radius/border), `.pc-meter-kick` `oklch(0.65 0 0)`, `.pc-meter-rule` `oklch(0.4 0 0)`, `.pc-meter-line` `oklch(0.78 0 0)` |
| `var(--color-accent-100)` / `var(--color-accent-800)` in `.pc-tri-gotcha` | `color-mix(in oklch, var(--accent) 15%, transparent)` / `var(--foreground)` (Task 5 Step 4 finalizes this rule) |
| `var(--color-accent-500/-400)` and `var(--color-bg)` inside the `verdict` computed (script, not CSS) | leave — Task 5 Step 2 fixes these |

Also repoint the hardcoded `#d7d3d3` border on `.pc-style-art` to `var(--border)` (Task 4 Step 3 finalizes that rule with radius). When done: `grep -c 'var(--color-' pages/photo_challenge/index.vue` must report exactly 4 — all inside the `verdict` computed — and the `<style>` block must have zero.

- [ ] **Step 6: Verify manually (no toggle UI yet — this task is infra only)**

Run: `npm run dev`, open `http://localhost:3000/photo_challenge`.
Expected: page renders in the new light palette (near-white background, near-black text, green accent nav-link hover). Both screens' h1 now render visibly lighter/less black than the old 800-weight (compare against a before/after screenshot or the git diff if unsure). In the browser console, run `document.documentElement.classList.add('pc-dark')` — background/card/border/text colors should all flip to the dark set immediately (CSS-only, no reload needed). Run `localStorage.setItem('pc-theme','dark')` then hard-reload — page should load already dark with no flash of light content (FOUC check).

- [ ] **Step 7: Commit**

```bash
git add pages/photo_challenge/index.vue
git commit -m "feat: add oklch design tokens and dark-mode infrastructure to photo challenge"
```

---

### Task 3: Floating pill navbar with theme toggle

**Files:**
- Modify: `pages/photo_challenge/index.vue:1-17` (nav template), `pages/photo_challenge/index.vue:461-483` (nav styles)

**Interfaces:**
- Consumes: `isDark` ref and `toggleTheme()` from Task 2; `--card`, `--border`, `--primary`, `--radius-full`, `--shadow-sm` tokens from Task 2.
- Produces: no new interfaces — this is a leaf UI task.

Reference pattern (verified against the actual shap `navbar.tsx`): `rounded-full border border-border bg-card/90 px-2 py-2 shadow-sm backdrop-blur-md`, with the active link as a solid `bg-primary` pill and a circular `h-9 w-9 rounded-full border border-border bg-card` icon button for the theme toggle. This spec explicitly excludes the mobile hamburger/drawer — just let the pill bar compress.

- [ ] **Step 1: Replace the nav template**

Replace `pages/photo_challenge/index.vue:1-17`:

```html
<template>
  <div class="pc">
    <header class="pc-nav">
      <div class="pc-nav-bar">
        <div class="pc-nav-brand">
          <span class="pc-nav-brand-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 7h3l2-2h8l2 2h3v13H3z"/></svg>
          </span>
          <span class="pc-nav-brand-word">Photo Challenge</span>
        </div>
        <button
          type="button"
          class="pc-nav-link"
          :class="{ 'pc-nav-link--active': screen === 'deck' }"
          :aria-current="screen === 'deck' ? 'page' : undefined"
          @click="screen = 'deck'"
        >The Deck</button>
        <button
          type="button"
          class="pc-nav-link"
          :class="{ 'pc-nav-link--active': screen === 'learn' }"
          :aria-current="screen === 'learn' ? 'page' : undefined"
          @click="screen = 'learn'"
        >Lesson Zero</button>
        <button
          type="button"
          class="pc-theme-toggle"
          :aria-pressed="isDark"
          aria-label="Toggle dark mode"
          @click="toggleTheme"
        >
          <svg v-if="isDark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
      </div>
    </header>
```

Note the closing `</div>` for the old `.pc-nav` is now `</header>`, and the outer `<div class="pc">` wrapper stays open for the rest of the template (unchanged from the original file).

- [ ] **Step 2: Replace the nav styles**

Replace `pages/photo_challenge/index.vue:461-483`:

```css
.pc-nav {
  position: fixed;
  top: 1rem;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  justify-content: center;
  padding: 0 var(--space-4);
}
.pc-nav-bar {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2);
  border: 1px solid var(--border);
  background: color-mix(in oklch, var(--card) 90%, transparent);
  backdrop-filter: blur(12px);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
}
.pc-nav-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 14px;
  padding: 0 var(--space-2) 0 var(--space-3);
  margin-right: var(--space-1);
  color: var(--foreground);
}
.pc-nav-brand-word {
  white-space: nowrap;
}
@media (max-width: 480px) {
  .pc-nav-brand-word {
    display: none;
  }
}
.pc-nav-link {
  border: none;
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  padding: var(--space-2) calc(var(--space-3) * 1.2);
  border-radius: var(--radius-full);
}
@media (prefers-reduced-motion: no-preference) {
  .pc-nav-link {
    transition: background-color 0.15s ease, color 0.15s ease;
  }
}
.pc-nav-link:hover {
  background: color-mix(in oklch, var(--foreground) 7%, transparent);
}
.pc-nav-link--active {
  background: var(--primary);
  color: var(--primary-foreground);
}
.pc-nav-link--active:hover {
  background: var(--primary);
}
.pc-theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-left: var(--space-1);
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  border-radius: var(--radius-full);
  cursor: pointer;
}
@media (prefers-reduced-motion: no-preference) {
  .pc-theme-toggle {
    transition: background-color 0.15s ease;
  }
}
.pc-theme-toggle:hover {
  background: color-mix(in oklch, var(--foreground) 7%, transparent);
}
```

Keep `.pc { margin-top: -6rem; }` exactly as Task 2's token block carries it — it cancels `app.vue`'s global `padding-top: 6rem` (`app.vue:24`), and removing it would open a 6rem strip of site-default background above `.pc` (invisible-ish in light mode, glaring in dark). The fixed pill bar's clearance is handled separately: add top padding to `.pane` (`pages/photo_challenge/index.vue:486-490`) so content clears it:

```css
.pane {
  max-width: 1040px;
  margin: 0 auto;
  padding: 7rem var(--space-4) var(--space-8);
}
```

- [ ] **Step 3: Verify manually**

Run: `npm run dev`, open `http://localhost:3000/photo_challenge`.
Expected: a centered, floating pill navbar at the top with a blurred translucent background; "The Deck" / "Lesson Zero" switch screens on click with the active one shown as a solid dark pill; the sun/moon toggle button flips the page to dark mode and back; page content starts below the fixed bar with no overlap at 375px, 768px, and 1280px widths (use browser DevTools device toolbar).

- [ ] **Step 4: Commit**

```bash
git add pages/photo_challenge/index.vue
git commit -m "feat: rebuild photo challenge nav as floating pill bar with theme toggle"
```

---

### Task 4: Deck screen restyle

**Files:**
- Modify: `pages/photo_challenge/index.vue:20-106` (deck screen template), `pages/photo_challenge/index.vue:576-702` (deck screen styles)

**Interfaces:**
- Consumes: tokens from Task 2 (`--card`, `--border`, `--radius-md/lg/full`, `--shadow-sm/md`, `--accent`, `--accent-hover`, `--accent-foreground`, `--primary`).
- Produces: none (leaf task).

Reference patterns verified against shap's actual components: hero icon-badge (`hero-section.tsx`: `rounded-full border border-border bg-card px-4 py-1.5 shadow-sm`), stats strip (`stats-section.tsx`: `rounded-2xl border bg-card p-6` container, `h-10 w-10 rounded-xl bg-accent/20` icon tiles).

- [ ] **Step 1: Restyle the hero kicker as an icon-badge pill**

Replace `pages/photo_challenge/index.vue:21` (`<div class="kick pc-kick-space">α6300 · E 16–50MM · FIELD DECK</div>`) with:

```html
<div class="pc-badge">
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3l2-2h8l2 2h3v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg>
  α6300 · E 16–50mm · Field Deck
</div>
```

Add to the deck-screen styles section:

```css
.pc-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-3);
}
```

- [ ] **Step 2: Restyle the draw button and frame label**

Update `.pc-btn-big` / `.btn-primary` (currently part of the shared button rules at `pages/photo_challenge/index.vue:533-556`) so the primary CTA uses the accent green with near-black text, pill-shaped:

```css
.btn-primary {
  background: var(--accent);
  color: var(--accent-foreground);
  border-radius: var(--radius-full);
}
.btn-primary:hover {
  background: var(--accent-hover);
}
.btn-primary:active {
  background: var(--accent-hover);
}
.btn-secondary {
  border-color: var(--border);
  border-radius: var(--radius-full);
  color: var(--foreground);
}
```

(This shared `.btn` rule change also affects Lesson Zero buttons — expected and consistent with the spec; no separate override needed there.)

- [ ] **Step 3: Round and shadow the subject/style cards**

Update `.pc-card` (`pages/photo_challenge/index.vue:621-625`):

```css
.pc-card {
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  padding: var(--space-4);
}
.pc-card-style {
  border-color: var(--border);
}
.pc-style-art {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: var(--space-3);
}
```

The `.pc-style-art` rule replaces the hardcoded `#d7d3d3` border (Task 2 Step 5 already repointed the color; this adds the radius and clips the SVG's corners) — it satisfies the spec's "in dark mode the art container gets a subtle border so light artworks don't glare" requirement, since `var(--border)` tracks the theme.

(The old `.pc-card-style { border-color: var(--color-accent); }` accent-colored border is dropped — shap cards use a neutral border with the category chip carrying the accent instead, per the spec's "kicker + category as a rounded-full outline chip" note. Keep `.tag-outline` using the accent border/color, already defined at `pages/photo_challenge/index.vue:565-568` — just repoint its `var(--color-accent)` to `var(--accent)`.)

- [ ] **Step 4: Restyle the empty state as a shap stats strip**

Replace `pages/photo_challenge/index.vue:93-105`:

```html
<div v-else class="pc-empty">
  <div class="pc-empty-title">
    Press <span class="pc-accent">Draw a shot</span> to deal your first
    frame.
  </div>
  <p class="text-muted pc-empty-sub">
    New to the camera? Start with
    <button type="button" class="pc-learn-link" @click="screen = 'learn'">Lesson Zero</button>
    — five minutes on what the three dials do.
  </p>
  <div class="pc-stats">
    <div class="pc-stat">
      <div class="pc-stat-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
      </div>
      <span class="pc-stat-value">{{ SUBJECTS.length }}</span>
      <span class="pc-stat-label">subjects</span>
    </div>
    <div class="pc-stat">
      <div class="pc-stat-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg>
      </div>
      <span class="pc-stat-value">{{ STYLES.length }}</span>
      <span class="pc-stat-label">styles</span>
    </div>
    <div class="pc-stat">
      <div class="pc-stat-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20"/></svg>
      </div>
      <span class="pc-stat-value">3</span>
      <span class="pc-stat-label">dials</span>
    </div>
  </div>
</div>
```

Add styles:

```css
.pc-empty {
  margin-top: var(--space-6);
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: var(--radius-lg);
  padding: var(--space-8) var(--space-6);
  text-align: left;
}
.pc-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  margin-top: var(--space-6);
  padding-top: var(--space-6);
  border-top: 1px solid var(--border);
}
.pc-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.pc-stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-bottom: var(--space-2);
  border-radius: var(--radius-sm);
  background: color-mix(in oklch, var(--accent) 20%, transparent);
  color: var(--accent);
}
.pc-stat-value {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.pc-stat-label {
  margin-top: 2px;
  font-size: 12px;
  color: var(--muted-foreground);
}
.pc-learn-link {
  border: none;
  background: none;
  padding: 0;
  font: inherit;
  font-weight: 700;
  color: var(--accent);
  cursor: pointer;
}
```

`{{ SUBJECTS.length }}` / `{{ STYLES.length }}` work because both are already imported in `<script setup>` — hardcoding "20" would silently lie if the deck grows. The `.pc-learn-link` rule replaces the old span styling with a button reset (the span was mouse-only — a keyboard user couldn't reach it). Remove the now-unused `.pc-empty-title` / `.pc-empty-sub` color rules only if they duplicate the above — otherwise leave them (they still style the existing prompt text, unchanged in structure).

- [ ] **Step 5: Verify manually**

Run: `npm run dev`. On `/photo_challenge`, confirm: hero badge pill renders above the h1; drawing a shot still works and shows rounded, shadowed subject/style cards; the empty state (before first draw, or after a hard reload) shows the "20 subjects · 20 styles · 3 dials" stats strip with green icon tiles; toggle dark mode and confirm cards/badge/stats strip all re-color correctly (no invisible text, no hardcoded-light backgrounds left over).

- [ ] **Step 6: Commit**

```bash
git add pages/photo_challenge/index.vue
git commit -m "feat: restyle photo challenge deck screen to shap card/badge/stats patterns"
```

---

### Task 5: Lesson Zero screen restyle

**Files:**
- Modify: `pages/photo_challenge/index.vue:108-209` (Lesson Zero template), `pages/photo_challenge/index.vue:703-836` (Lesson Zero styles)

**Interfaces:**
- Consumes: tokens from Task 2; `--meter-good`/`--meter-warn`/`--meter-bad` (critical — the `verdict` computed at `pages/photo_challenge/index.vue:284-295` currently returns `var(--color-accent-500)` / `var(--color-accent-400)` / `var(--color-bg)`, all of which are removed by Task 2's token rewrite; this task MUST update that computed property or the verdict text will render invisible/wrong-colored).
- Produces: none.

Reference patterns verified against shap: accordion-style filter tabs (`filter-tabs.tsx`: active = `bg-primary text-primary-foreground`, inactive = `border border-border bg-card hover:bg-muted`, both `rounded-full`); section header icon-badge (`hero-section.tsx`/`featured-section.tsx`: `rounded-full border border-border bg-card px-4 py-1.5 shadow-sm` — the same pattern Task 4 Step 1 used for the Deck screen's hero badge).

- [ ] **Step 1: Restyle the Lesson Zero kicker as a section-header icon-badge**

Replace `pages/photo_challenge/index.vue:110` (`<div class="kick pc-kick-space">Lesson Zero — the one idea</div>`) with:

```html
<div class="pc-badge">
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
  Lesson Zero — the one idea
</div>
```

This reuses the `.pc-badge` class Task 4 Step 1 already defined — no new CSS needed here.

- [ ] **Step 2: Fix the `verdict` computed property's color tokens**

Replace `pages/photo_challenge/index.vue:284-295`:

```js
const verdict = computed(() => {
  const sum =
    AP[sim.aperture].light + SH[sim.shutter].light + ISO[sim.iso].light;
  if (sum >= 4)
    return { text: "Way too bright — blown out white", color: "var(--meter-bad)" };
  if (sum >= 2)
    return { text: "A bit too bright", color: "var(--meter-warn)" };
  if (sum > -2) return { text: "Good exposure ✓", color: "var(--meter-good)" };
  if (sum > -4)
    return { text: "A bit too dark", color: "var(--meter-warn)" };
  return { text: "Way too dark — murky black", color: "var(--meter-bad)" };
});
```

- [ ] **Step 3: Make accordion headers real buttons with `aria-expanded`/`aria-controls`**

Replace `pages/photo_challenge/index.vue:126-142`:

```html
<div v-for="row in TRIANGLE" :key="row.key" class="pc-tri-cell">
  <button
    type="button"
    class="pc-tri-head"
    :aria-expanded="openLesson === row.key"
    :aria-controls="`tri-panel-${row.key}`"
    @click="toggleLesson(row.key)"
  >
    <span class="pc-tri-head-text">
      <span class="pc-tri-name">{{ row.name }}</span>
      <span class="pc-tri-dial">{{ row.dial }}</span>
    </span>
    <span class="pc-tri-chevron" :class="{ 'pc-tri-chevron--open': openLesson === row.key }" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
    </span>
  </button>
  <div v-if="openLesson === row.key" :id="`tri-panel-${row.key}`" class="pc-tri-body">
    <div>{{ row.what }}</div>
    <div class="pc-tri-gotcha">{{ row.gotcha }}</div>
    <div>{{ row.side }}</div>
    <div class="pc-tri-oncam">{{ row.onCam }}</div>
  </div>
</div>
```

Update the corresponding styles (`pages/photo_challenge/index.vue:719-743`) — change `.pc-tri-head` from a `div` styling to a `button` reset plus rotating chevron:

```css
.pc-tri-head {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-4);
  border: none;
  background: transparent;
  color: inherit;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
.pc-tri-head-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.pc-tri-chevron {
  color: var(--accent);
  flex-shrink: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .pc-tri-chevron {
    transition: transform 0.15s ease;
  }
}
.pc-tri-chevron--open {
  transform: rotate(180deg);
}
```

The `.pc-tri-head-text` rule is required, not cosmetic: the name/dial pair used to be block `<div>`s but must become `<span>`s inside the `<button>` (buttons only allow phrasing content), and without this column-flex wrapper they'd render inline side-by-side and `.pc-tri-dial`'s `margin-top` would be ignored (drop that `margin-top`; the `gap` replaces it). The old `.pc-tri-sign` rule is dead after this step — delete it.

- [ ] **Step 4: Restyle the "gotcha" callout with accent-tinted background**

Update `.pc-tri-gotcha` (`pages/photo_challenge/index.vue:751-756`):

```css
.pc-tri-gotcha {
  background: color-mix(in oklch, var(--accent) 15%, transparent);
  color: var(--foreground);
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-weight: 500;
}
```

- [ ] **Step 5: Restyle simulator option pills as shap filter tabs**

Update `.pc-pill` and its active state (`pages/photo_challenge/index.vue:788-807`):

```css
.pc-pill {
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-weight: 500;
  font-size: 14px;
  padding: 9px 16px;
  cursor: pointer;
  border-radius: var(--radius-full);
}
.pc-pill:hover {
  background: color-mix(in oklch, var(--foreground) 7%, transparent);
}
.pc-pill--active,
.pc-pill--active:hover {
  border-color: var(--primary);
  background: var(--primary);
  color: var(--primary-foreground);
}
```

- [ ] **Step 6: Restyle the meter card and rounded corners**

Update `.pc-meter` (`pages/photo_challenge/index.vue:808-815`). The surface is a fixed near-black in **both** themes — do not derive it from `--foreground` (that flips the card light in dark mode and breaks the contrast the meter tokens were chosen for) and do not use `var(--background)` for the text (dark-on-dark in dark mode):

```css
.pc-meter {
  background: oklch(0.22 0 0);
  color: oklch(0.955 0 0);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
```

- [ ] **Step 7: Rebuild the final CTA as a decorative accent panel**

Replace `pages/photo_challenge/index.vue:192-208`:

```html
<div class="pc-final-cta">
  <div class="pc-final-cta-circle pc-final-cta-circle--a" aria-hidden="true"></div>
  <div class="pc-final-cta-circle pc-final-cta-circle--b" aria-hidden="true"></div>
  <div class="pc-final-cta-content">
    <button class="btn pc-final-cta-btn" @click="dealMeIn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
      <span>I'm ready — deal me in</span>
    </button>
  </div>
</div>
```

Add styles (pattern verified against shap's actual newsletter-CTA panel in `footer.tsx`: `relative overflow-hidden rounded-3xl bg-accent`, two circles at `-left-16 -top-16 h-56 w-56 rounded-full bg-foreground/5` and `-bottom-20 -right-20 h-64 w-64 rounded-full bg-foreground/5`):

```css
.pc-final-cta {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--accent);
  padding: var(--space-8) var(--space-6);
  text-align: center;
}
.pc-final-cta-circle {
  position: absolute;
  border-radius: 50%;
  background: color-mix(in oklch, var(--accent-foreground) 5%, transparent);
}
.pc-final-cta-circle--a {
  width: 224px;
  height: 224px;
  top: -64px;
  left: -64px;
}
.pc-final-cta-circle--b {
  width: 256px;
  height: 256px;
  bottom: -80px;
  right: -80px;
}
.pc-final-cta-content {
  position: relative;
  z-index: 1;
}
.pc-final-cta-btn {
  background: var(--primary);
  color: var(--primary-foreground);
  border-radius: var(--radius-full);
  font-size: 17px;
  padding: 15px 24px;
  gap: 10px;
}
```

Remove the standalone `<hr class="hr" />` immediately before this block (`pages/photo_challenge/index.vue:192`, now folded into the panel's own spacing) — keep the other two `<hr>`s in the Lesson Zero template unchanged.

- [ ] **Step 8: Verify manually**

Run: `npm run dev`. On the Lesson Zero screen, confirm the new section-header badge (Step 1) renders above the h1, then: accordion headers are keyboard-operable (Tab to focus, Enter/Space to open), only one section opens at a time (existing `openLesson` logic unchanged), the chevron rotates on open. Run the exposure simulator to a "too bright" and "too dark" state in both light and dark mode — verdict text color must be clearly legible (not the near-invisible `var(--color-bg)` bug the old code had) and the wording must always state the direction (never color-only). The final CTA renders as a green rounded panel with two large soft circles peeking from opposite corners, clicking it returns to the deck screen and deals a new frame.

- [ ] **Step 9: Commit**

```bash
git add pages/photo_challenge/index.vue
git commit -m "feat: restyle photo challenge Lesson Zero screen and fix verdict color tokens"
```

---

### Task 6: Accessibility, motion, and responsive verification pass

**Files:**
- Modify: `pages/photo_challenge/index.vue` (focus-visible rule, any remaining hover transition not yet wrapped)

**Interfaces:**
- Consumes: everything from Tasks 1-5. This is a whole-page verification + small cleanup task, not a new feature.

- [ ] **Step 1: Recolor the focus ring to the new accent**

Update `.pc :focus-visible` (`pages/photo_challenge/index.vue:440-443`):

```css
.pc :focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

- [ ] **Step 2: Sweep for any hover transition not wrapped in `prefers-reduced-motion`**

Run: `grep -n "transition" pages/photo_challenge/index.vue`
For any `transition` declaration outside a `@media (prefers-reduced-motion: no-preference)` block introduced in Tasks 3-5, move it inside one. (Tasks 3 and 5 already wrap their new transitions — this step is a safety net in case a hover rule was missed.)

Then run the two zero-grep gates from the Global Constraints: `grep -c 'var(--color-' pages/photo_challenge/index.vue` and `grep -c 'font-weight: 800' pages/photo_challenge/index.vue` must both report 0 (Task 2's sweeps plus Task 5's verdict fix should have eliminated every occurrence — fix any straggler now, since a survivor means an invisible border/background or a Black-weight heading somewhere).

- [ ] **Step 3: Manual accessibility + responsive checklist**

Run: `npm run dev`. Using keyboard only (Tab/Shift+Tab/Enter/Space), confirm you can: reach and activate both nav pills, the theme toggle, all three accordion headers, all simulator pills, "Show me how"/"Redraw style"/"Redraw subject", the draw button, the empty state's inline "Lesson Zero" link, and the final CTA — every one of these is now a real `<button>`, so none should be skipped by Tab or require a mouse. Resize to 375px, 768px, 1280px and confirm: navbar pill doesn't overflow or wrap awkwardly, cards stack to one column below ~600px, no horizontal scrollbar appears at any width. Toggle `prefers-reduced-motion: reduce` in DevTools rendering settings and confirm chevron rotation and hover backgrounds no longer animate (they may still snap instantly, which is correct).

- [ ] **Step 4: Commit (only if Step 2 found anything to fix)**

```bash
git add pages/photo_challenge/index.vue
git commit -m "fix: recolor focus ring and wrap remaining transitions for reduced motion"
```

If Step 2's sweeps and gates found nothing to fix, skip the commit — this task's only required change is Step 1.

---

### Task 7: SVG art — extract to shared module + token/id/a11y mechanical pass across all 20 cases

**Files:**
- Create: `utils/photoArt.mjs` (the extracted `artString()`)
- Modify: `pages/photo_challenge/index.vue:333-397` (remove local `artString()`, import the module), `pages/photo_challenge/index.vue` template line ~78 (`.pc-style-art` wrapper)

**Interfaces:**
- Consumes: `--art-accent` / `--art-accent-2` tokens from Task 2.
- Produces: exported `artString()` in `utils/photoArt.mjs` — consumed by `index.vue` and by Task 10's contact sheet (a real import, so no duplicate copy to keep in sync) — plus the unique-id convention (`{filter-or-gradient-id}-{kebab-case-style-slug}`) that Tasks 8-9 must follow for any new filter/gradient they introduce.

This task does NOT change any illustration's composition — it moves `artString()` verbatim into a plain module (it's a pure `name → SVG string` function with zero component dependencies; extraction is what lets Task 10 import it, since an SFC's `<script setup>` locals aren't importable), recolors the two recurring hardcoded accent hexes, gives every filter/gradient id a unique per-case suffix, switches the two `font-family="Archivo"` references to Satoshi, and marks the art as decorative. Composition redesigns happen in Tasks 8-9.

- [ ] **Step 1: Extract `artString()` into `utils/photoArt.mjs`**

Cut the entire `artString()` function out of `pages/photo_challenge/index.vue`'s `<script setup>` (currently `pages/photo_challenge/index.vue:333-397`) and paste it, unchanged in this step, into a new file:

```js
// utils/photoArt.mjs — SVG thumbnails for the photo-challenge style deck.
// Pure name → SVG-string lookup; imported by pages/photo_challenge/index.vue
// and pages/photo_challenge/contact-sheet.vue (dev QA).
export function artString(name) {
  // ...moved body, byte-for-byte identical to what index.vue had...
}
```

In `index.vue`, add `import { artString } from "~/utils/photoArt.mjs";` next to the existing `photoDeck.mjs` import — imported bindings are directly usable in the template, so `artString(style.name)` keeps working. Verify with `npm run dev`: draw a few shots, art still renders. All remaining art steps in Tasks 7-9 edit `utils/photoArt.mjs`, not `index.vue`.

- [ ] **Step 2: Mark the SVG container as decorative**

At the template line rendering `v-html="artString(style.name)"` (`pages/photo_challenge/index.vue:78`), the wrapping `<div class="pc-style-art">` already sits next to the visible style name/settings/why text, so its content is redundant to a screen reader. Since `v-html` output can't carry a Vue-bound attribute inside the injected markup easily, add `aria-hidden="true"` to the *wrapper div* itself:

```html
<div class="pc-style-art" aria-hidden="true" v-html="artString(style.name)"></div>
```

- [ ] **Step 3: Replace every hardcoded `#E8630A` and `#9FE870` with the art tokens**

Run: `grep -n "#E8630A\|#9FE870" utils/photoArt.mjs` to list every occurrence (verified by direct grep: `#E8630A` appears in the Show the Motion, Panning, Rule of Thirds, Leading Lines, Fill the Frame, and Full Manual cases; `#9FE870` in Bokeh Hunt and Full Manual). Since these are inline SVG attribute strings (not CSS), a literal CSS variable reference (`fill="var(--art-accent)"`) works directly in inline SVG `fill`/`stroke` attributes when the SVG is inserted into the DOM via `v-html` (it inherits the page's CSS custom property scope). Replace:
- `#E8630A` → `var(--art-accent)`
- `#9FE870` → `var(--art-accent-2)`

Do this as a literal find-and-replace inside the template-literal strings in `artString()` — do not touch any other hex value (scene colors like sky blues, sunset gradients, and night navy stay hardcoded per the spec, since they depict real-world scenes and shouldn't invert with theme).

- [ ] **Step 4: Give every filter/gradient id a unique per-case suffix**

Run: `grep -n 'id="' utils/photoArt.mjs` inside the `artString()` cases. Currently: `id="a"` (Shallow Depth of Field's blur filter), `id="s"` (Silhouette's gradient), `id="g"` (Golden Hour's gradient), `id="b"` (Bokeh Hunt's blur filter). Rename each to a unique, case-specific id and update its matching `url(#...)` reference in the same case:
- Shallow Depth of Field: `id="a"` → `id="blur-shallow-dof"`, update `url(#a)` → `url(#blur-shallow-dof)`
- Silhouette: `id="s"` → `id="grad-silhouette"`, update `url(#s)` → `url(#grad-silhouette)`
- Golden Hour: `id="g"` → `id="grad-golden-hour"`, update `url(#g)` → `url(#grad-golden-hour)`
- Bokeh Hunt: `id="b"` → `id="blur-bokeh-hunt"`, update `url(#b)` → `url(#blur-bokeh-hunt)`

- [ ] **Step 5: Switch the two Archivo references to Satoshi**

In the Full Manual case (locate via `grep -n 'Archivo' utils/photoArt.mjs` — two hits), replace both `font-family="Archivo, sans-serif"` with `font-family="Satoshi, sans-serif"`.

- [ ] **Step 6: Verify no regressions**

Run: `npm run dev`, draw shots repeatedly (click "Draw a shot" / "Redraw style" until you've cycled through all 20) and confirm every illustration still renders (no blank/broken SVG from a mismatched filter/gradient id), the two accent-colored elements (Panning's runner accent, Bokeh Hunt's sharp-subject dot, Golden Hour's person, etc.) still show their green accent color rather than disappearing, and Full Manual's "M" and tick labels still render in the Satoshi typeface. Confirm via `document.querySelectorAll('[aria-hidden="true"]')` in DevTools console that each `.pc-style-art` div is included.

- [ ] **Step 7: Commit**

```bash
git add utils/photoArt.mjs pages/photo_challenge/index.vue
git commit -m "chore: extract SVG art module, token-ize colors, uniquify ids, mark art decorative"
```

---

### Task 8: Redesign "Shoot Into the Light" illustration (highest priority)

**Files:**
- Modify: `utils/photoArt.mjs` — the `"Shoot Into the Light"` case inside `artString()` (moved there by Task 7 Step 1 — locate via `grep -n '"Shoot Into the Light"' utils/photoArt.mjs`)

**Interfaces:**
- Consumes: `--art-accent` token and the unique-id convention from Task 7.
- Produces: none.

The design-review finding: this case currently draws a dark humanoid silhouette with only a thin light-colored stroke outline — structurally identical to the actual `"Silhouette"` case (same dark-shape-against-bright-sky composition). The fix must show visible subject detail (not a flat dark silhouette) plus rim light and lens flare, so it reads as a distinct technique before the title is visible.

- [ ] **Step 1: Replace the case's SVG string**

Find the current case (subject rendered as a solid dark fill with only a stroke outline) and replace it with a version where the subject has visible mid-tone facial/body shading (not pure silhouette black), a bright sun disc with a soft glow halo, and 2-3 flare streaks crossing the frame:

```js
case "Shoot Into the Light":
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><radialGradient id="grad-shoot-into-light" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#FFF6DC"/><stop offset="100%" stop-color="#F3E2C0"/></radialGradient></defs><rect width="300" height="110" fill="url(#grad-shoot-into-light)"/><circle cx="150" cy="46" r="46" fill="#FFE9A8" opacity="0.55"/><circle cx="150" cy="46" r="26" fill="#FFDA8E"/><line x1="60" y1="20" x2="240" y2="72" stroke="#FFF3C4" stroke-width="2" opacity="0.55"/><line x1="90" y1="90" x2="230" y2="18" stroke="#FFF3C4" stroke-width="1.5" opacity="0.4"/><path d="M136 108 L140 68 L160 68 L164 108 Z" fill="#6B5540"/><circle cx="150" cy="56" r="12" fill="#8A6A4E"/><path d="M143 50 Q150 44 157 50" stroke="#3B2F22" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M140 62 Q150 68 160 62" stroke="#4A3826" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.6"/><path d="M136 108 L140 68 L160 68 L164 108 Z" fill="none" stroke="var(--art-accent)" stroke-width="2" opacity="0.5"/></svg>`;
```

- [ ] **Step 2: Verify against the design acceptance criterion**

Run: `npm run dev`, redraw until "Shoot Into the Light" appears, and view just the illustration with the title hidden (scroll so only the art thumbnail is visible, or screenshot and crop). Confirm: the subject now reads as a person with visible brown/tan mid-tones on face and body (not solid black), a warm glowing sun disc sits behind/beside them, and 1-2 faint diagonal flare lines cross the frame. Compare side-by-side with the `"Silhouette"` case's rendered art — the two must now be visually distinguishable at a glance (Silhouette = flat black cutout against a graduated sky; this case = lit, shaded subject with visible detail and flare).

- [ ] **Step 3: Commit**

```bash
git add utils/photoArt.mjs
git commit -m "fix: redesign Shoot Into the Light art so it no longer reads as Silhouette"
```

---

### Task 9: Redesign remaining 6 weak illustrations

**Files:**
- Modify: `utils/photoArt.mjs` — the `"Everything Sharp"`, `"Show the Motion"`, `"Embrace the Grain"`, `"Bokeh Hunt"`, `"Fill the Frame"`, and `"Full Manual"` cases inside `artString()`

**Interfaces:**
- Consumes: `--art-accent` / `--art-accent-2` tokens and the unique-id convention from Task 7.
- Produces: none.

Do not touch `"Rule of Thirds"`, `"Leading Lines"`, `"Negative Space"`, `"Symmetry"`, or `"Frame in a Frame"` — the colleague's note explicitly says these composition-concept illustrations already work and should be kept as-is.

- [ ] **Step 1: Everything Sharp — distinct foreground/middle/background sharp layers**

The current version has generic silhouette triangles. Replace with three clearly separated, equally crisp depth layers (a sharp near object, a mid-distance tree line, a far mountain ridge — all rendered with hard edges, no blur filter anywhere in this case, which is itself the point):

```js
case "Everything Sharp":
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#C7D6E2"/><polygon points="0,72 90,30 180,72" fill="#8FA5B8"/><polygon points="130,72 220,20 300,72" fill="#6E8DA3"/><polygon points="0,110 60,55 130,110" fill="#4A5F42"/><polygon points="150,110 220,50 300,110" fill="#3A4E33"/><rect x="0" y="96" width="300" height="14" fill="#2E4028"/><circle cx="252" cy="22" r="9" fill="#F2D06B"/><rect x="20" y="80" width="10" height="26" fill="#2A2A28"/></svg>`;
```

- [ ] **Step 2: Show the Motion — a recognizable blurred subject passing a sharp static one**

Current version is abstract orange bars. Replace with a sharp static post/sign on the left and a clearly bicycle-shaped motion blur (wheel-like ellipses trailed by streaks) crossing past it:

```js
case "Show the Motion":
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#DDD8CE"/><rect x="42" y="14" width="6" height="86" fill="#1C1B1A"/><rect x="30" y="14" width="30" height="16" fill="#1C1B1A"/><g opacity="0.75"><ellipse cx="120" cy="78" rx="16" ry="15" fill="none" stroke="var(--art-accent)" stroke-width="3" opacity="0.3"/><ellipse cx="190" cy="78" rx="16" ry="15" fill="none" stroke="var(--art-accent)" stroke-width="3" opacity="0.3"/><path d="M120 78 L150 46 L190 78 M150 46 L162 46" stroke="var(--art-accent)" stroke-width="3" fill="none" opacity="0.3"/></g><ellipse cx="140" cy="78" rx="16" ry="15" fill="none" stroke="#1C1B1A" stroke-width="3"/><ellipse cx="210" cy="78" rx="16" ry="15" fill="none" stroke="#1C1B1A" stroke-width="3"/><path d="M140 78 L170 46 L210 78 M170 46 L182 46" stroke="#1C1B1A" stroke-width="3" fill="none"/><circle cx="170" cy="34" r="9" fill="var(--art-accent-2)"/></svg>`;
```

- [ ] **Step 3: Embrace the Grain — fine irregular full-frame noise, not sparse star-like dots**

Current version places 90 evenly-modulo-spaced 0.9px dots, which reads as stars in a night sky rather than film grain. Replace with a denser (~220), smaller (0.4-0.7px, varied), less regularly spaced field covering the entire frame including over the buildings, using a pseudo-random-looking multi-step offset instead of a single linear modulo (so it doesn't visibly repeat):

```js
case "Embrace the Grain": {
  let s = "";
  for (let i = 0; i < 220; i++) {
    const x = (i * 53 + (i % 7) * 41 + 13) % 300;
    const y = (i * 31 + (i % 11) * 19 + 5) % 110;
    const r = 0.35 + (i % 5) * 0.08;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#C9C3B8" opacity="${0.3 + (i % 4) * 0.15}"/>`;
  }
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#101820"/><circle cx="240" cy="26" r="12" fill="#E7E2D6"/><rect x="20" y="60" width="30" height="50" fill="#1E2A36"/><rect x="58" y="45" width="24" height="65" fill="#243240"/><rect x="90" y="68" width="34" height="42" fill="#1E2A36"/><rect x="132" y="52" width="26" height="58" fill="#243240"/>${s}</svg>`;
}
```

- [ ] **Step 4: Bokeh Hunt — obvious sharp foreground subject against the blur**

Current version has a tiny 5px green dot as the "sharp subject," easy to miss. Replace with a clearly readable sharp silhouette (a small person/object with a hard, unblurred edge) sized large enough to read at thumbnail scale, placed in front of the blurred bokeh circles:

```js
case "Bokeh Hunt":
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><filter id="blur-bokeh-hunt"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="300" height="110" fill="#141414"/><g filter="url(#blur-bokeh-hunt)"><circle cx="60" cy="30" r="13" fill="#E8A13B" opacity="0.85"/><circle cx="110" cy="55" r="10" fill="#F2D06B" opacity="0.8"/><circle cx="170" cy="26" r="15" fill="#E86F3B" opacity="0.85"/><circle cx="225" cy="48" r="11" fill="#F2D06B" opacity="0.75"/><circle cx="265" cy="24" r="9" fill="#E8A13B" opacity="0.8"/><circle cx="200" cy="74" r="8" fill="#E86F3B" opacity="0.7"/></g><path d="M0 104 Q90 84 160 96 T300 88" stroke="#050505" stroke-width="9" fill="none"/><circle cx="150" cy="84" r="10" fill="var(--art-accent-2)"/><rect x="145" y="92" width="10" height="18" rx="3" fill="var(--art-accent-2)"/></svg>`;
```

- [ ] **Step 5: Fill the Frame — a recognizable cropped subject, not a bullseye**

Current version is concentric orange rings that read as a target/bullseye logo rather than "cropped in tight." Replace with a single leaf/petal shape drawn intentionally larger than the viewBox so its edges bleed off all four sides — the compositional idea of "no room, no background, just the subject":

```js
case "Fill the Frame":
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#EFE9DC"/><path d="M-20 -30 C 80 -10, 220 20, 320 15 C 260 60, 200 130, 150 140 C 100 130, 40 60, -20 -30 Z" fill="var(--art-accent)"/><path d="M150 -20 C 150 30, 150 80, 150 140" stroke="#B34A05" stroke-width="4" fill="none" opacity="0.6"/></svg>`;
```

- [ ] **Step 6: Full Manual — depict three exposures (−1 / 0 / +1), not an abstract mode badge**

The colleague noted Full Manual is a camera control exercise, not a "look" — per the product decision this session, keep it in the 20-style deck with art-only changes. Replace the current single meter-strip abstraction with three small side-by-side frames showing the same scene darker / correct / brighter, visually tying "Full Manual" to the actual exposure outcomes it produces:

```js
case "Full Manual": {
  const frame = (x, brightness) =>
    `<rect x="${x}" y="10" width="86" height="90" fill="${brightness}"/><circle cx="${x + 43}" cy="55" r="18" fill="${brightness === "#0C0C0C" ? "#2A2A2A" : brightness === "#F2EFE9" ? "#FFF6DC" : "#C9C4B8"}"/>`;
  return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#1C1B1A"/>${frame(6, "#0C0C0C")}${frame(107, "#5A5750")}${frame(208, "#F2EFE9")}<text x="49" y="106" font-family="Satoshi, sans-serif" font-size="10" fill="var(--art-accent)" text-anchor="middle">-1</text><text x="150" y="106" font-family="Satoshi, sans-serif" font-size="10" fill="var(--art-accent)" text-anchor="middle">0</text><text x="251" y="106" font-family="Satoshi, sans-serif" font-size="10" fill="var(--art-accent)" text-anchor="middle">+1</text></svg>`;
}
```

- [ ] **Step 7: Verify all 6 against the design acceptance criterion**

Run: `npm run dev`, redraw through the deck until each of the 6 revised styles appears. For each, cover the title/text and confirm the illustration alone suggests the technique: Everything Sharp shows three crisp depth layers with no blur anywhere; Show the Motion shows a sharp post next to a clearly bike-shaped blur trail; Embrace the Grain shows fine all-over noise with no star-field look; Bokeh Hunt shows an unmistakable sharp silhouette in front of soft light blobs; Fill the Frame shows a subject bleeding off all four edges, not a target logo; Full Manual shows three exposures going dark → correct → bright. Also confirm none of the 5 untouched composition cases (Rule of Thirds, Leading Lines, Negative Space, Symmetry, Frame in a Frame) were accidentally modified: review the full `git diff utils/photoArt.mjs` hunks (not `--stat`, which only shows per-file totals) and confirm only the six case bodies above changed.

- [ ] **Step 8: Commit**

```bash
git add utils/photoArt.mjs
git commit -m "fix: redesign 6 weak photo-challenge illustrations for style legibility"
```

---

### Task 10: Temporary contact-sheet QA view

**Files:**
- Create: `pages/photo_challenge/contact-sheet.vue`

**Interfaces:**
- Consumes: `STYLES` from `utils/photoDeck.mjs` and `artString()` from `utils/photoArt.mjs` (extracted in Task 7) — a real import, so the contact sheet automatically shows exactly what ships, with no duplicated copy to keep in sync.

This is an explicit QA aid the colleague asked for — "much faster than repeatedly clicking Redraw style" — not a linked, user-facing page. Do not add a nav link to it.

- [ ] **Step 1: Create the contact-sheet page**

```vue
<template>
  <div class="cs">
    <h1 class="cs-title">Photo Challenge — Art Contact Sheet (dev QA only)</h1>
    <p class="cs-note">
      Renders all 20 style illustrations at once for design review. Not linked from the app nav — visit directly at /photo_challenge/contact-sheet. Safe to delete once the redesign and art fixes are approved.
    </p>
    <div class="cs-grid">
      <div v-for="s in STYLES" :key="s.name" class="cs-cell">
        <div class="cs-art" v-html="artString(s.name)"></div>
        <div class="cs-name">{{ s.name }}</div>
        <div class="cs-cat">{{ s.cat }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { STYLES } from "~/utils/photoDeck.mjs";
import { artString } from "~/utils/photoArt.mjs";

useHead({ title: "Photo Challenge — Contact Sheet (dev QA)" });
</script>

<style scoped>
.cs {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 1rem 4rem;
  font-family: system-ui, sans-serif;
}
.cs-title {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 0.5rem;
}
.cs-note {
  color: #666;
  font-size: 13px;
  margin: 0 0 2rem;
  max-width: 60ch;
}
.cs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}
.cs-cell {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0.75rem;
}
.cs-art {
  border: 1px solid #eee;
  margin-bottom: 0.5rem;
}
.cs-name {
  font-weight: 700;
  font-size: 14px;
}
.cs-cat {
  font-size: 12px;
  color: #888;
}
</style>
```

- [ ] **Step 2: Verify all 20 render with light/dark and mobile/desktop checks**

Run: `npm run dev`, open `http://localhost:3000/photo_challenge/contact-sheet`. Confirm all 20 cells render a name, category, and non-blank illustration. Since `--art-accent` / `--art-accent-2` are defined under the `.pc` scope in `index.vue` and this page doesn't have that scope, check whether the accent-colored elements (Panning, Bokeh Hunt, Fill the Frame, Show the Motion, Full Manual) render with a visible fallback color rather than invisible/black — if `var(--art-accent)` resolves to nothing outside `.pc`, add a plain fallback wrapper rule to this page's own `<style>`: `.cs-grid { --art-accent: #16A34A; --art-accent-2: #86EFAC; }`. Resize the browser to 375px and 1280px and confirm the grid reflows without horizontal scroll. This page has no dark-mode toggle of its own (out of scope for a throwaway QA tool) — to check the illustrations against a dark background, temporarily wrap `.cs` in DevTools with a dark `background` override, or view `/photo_challenge` itself in dark mode instead, since that's where the real dark-mode rendering matters.

- [ ] **Step 3: Commit**

```bash
git add pages/photo_challenge/contact-sheet.vue
git commit -m "chore: add temporary contact-sheet QA view for all 20 photo challenge illustrations"
```

---

### Task 11: Fix the spec doc's illustration count

**Files:**
- Modify: `docs/superpowers/specs/2026-07-16-photo-challenge-shap-redesign-design.md:62`

**Interfaces:** None — isolated doc fix.

Note: `docs/` is listed in this repo's `.gitignore` (confirmed — `git add docs/...` reports "paths are ignored"), so this file is local-only and was never committed. Skip any `git add`/`git commit` for it; editing the file directly is the entire task.

- [ ] **Step 1: Correct the count**

Change line 62 from:

```
The 19 `artString` illustrations keep their compositions but are re-plumbed for the new system:
```

to:

```
The 20 `artString` illustrations keep their compositions but are re-plumbed for the new system:
```

- [ ] **Step 2: Verify**

Run: `grep -n "19\|20" docs/superpowers/specs/2026-07-16-photo-challenge-shap-redesign-design.md` — confirm no other stale "19" reference exists in the doc.

- [ ] **Step 3: No commit needed**

`docs/` is gitignored in this repo, so there is nothing to stage or commit for this task — the file edit itself is the complete, local-only deliverable.

---

### Task 12: Final manual verification against the original spec's test plan

**Files:** None modified — verification only. Fix forward in `pages/photo_challenge/index.vue` if any check fails.

**Interfaces:** Consumes everything from Tasks 1-11.

- [ ] **Step 1: Run the spec's original 5-point manual test plan**

Run: `npm run dev`, then on `http://localhost:3000/photo_challenge`:
1. Deck: draw, redraw subject/style, frame counter increments, show/hide how — all still work.
2. Lesson Zero: accordions toggle one-at-a-time, simulator pills update the verdict, verdict colors show amber/red for bad exposure in **both** themes, "deal me in" returns to deck and deals.
3. Theme: toggle persists across reload with no flash of wrong theme; `prefers-color-scheme: dark` respected on first visit (test via DevTools "Emulate CSS prefers-color-scheme" with `localStorage` cleared).
4. Responsive: 375px, 768px, 1280px — navbar pill doesn't overflow, cards stack, no horizontal scroll.
5. Keyboard: tab through nav/toggle/accordions/pills; focus rings visible; accordions operable with Enter/Space.

- [ ] **Step 2: Spot-check the contact sheet one more time post-Task-9**

Open `/photo_challenge/contact-sheet` and confirm all 20 illustrations render the post-Task-8/9 versions — both pages import the same `utils/photoArt.mjs`, so no manual sync check is needed.

- [ ] **Step 3: Production build sanity check**

Run: `npm run build`
Expected: build completes with no errors related to `pages/photo_challenge/index.vue` or `pages/photo_challenge/contact-sheet.vue`.

- [ ] **Step 4: If everything passes, this plan is complete — proceed to superpowers:finishing-a-development-branch.**
