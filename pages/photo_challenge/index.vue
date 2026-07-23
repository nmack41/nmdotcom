<template>
  <div class="pc">
    <div class="pc-nav">
      <div class="pc-nav-brand">PHOTO CHALLENGE</div>
      <button
        class="pc-nav-link"
        :aria-current="screen === 'deck' ? 'true' : undefined"
        @click="screen = 'deck'"
      >
        The Deck
      </button>
      <button
        class="pc-nav-link"
        :aria-current="screen === 'learn' ? 'true' : undefined"
        @click="screen = 'learn'"
      >
        Lesson Zero
      </button>
    </div>

    <!-- ═══ The Deck ═══ -->
    <div v-if="screen === 'deck'" class="pc-pane">
      <div class="pc-kick pc-kick-space">α6300 · E 16–50MM · FIELD DECK</div>
      <h1 class="pc-h1">Draw a shot. Go make it.</h1>
      <p class="pc-text-muted pc-lede">
        One random subject, one technique to try on it. Dealt cards leave the
        deck — no repeats until you've shot the whole roll. Beginner techniques
        progress through four tiers, shuffled within each tier.
      </p>

      <div class="pc-drawbar">
        <button class="pc-btn pc-btn-primary pc-btn-big pc-btn-deal" @click="deal">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m14.31 8 5.74 9.94" />
            <path d="M9.69 8h11.48" />
            <path d="m7.38 12 5.74-9.94" />
            <path d="M9.69 16 3.95 6.06" />
            <path d="M14.31 16H2.83" />
            <path d="m16.62 12-5.74 9.94" />
          </svg>
          <span>{{ frame ? "Deal again" : "Draw a shot" }}</span>
        </button>
        <button v-if="frame" class="pc-new-roll" @click="startNewRoll">
          New roll
        </button>
        <div :key="frames.length" class="pc-frame-label">{{ frameLabel }}</div>
      </div>

      <div class="pc-weekly">
        <span class="pc-kick pc-kick-muted">This week · {{ weeklyWeek }}</span>
        <span class="pc-weekly-pair">
          <b>{{ weekly.subject }}</b> × <b>{{ weekly.style.name }}</b>
        </span>
        <span class="pc-chip">{{ weekly.style.settings }}</span>
        <NuxtLink class="pc-weekly-link" to="/blog/photography"
          >journal it →</NuxtLink
        >
      </div>

      <div v-if="frame" class="pc-cards" aria-live="polite">
        <div :key="`s${subjectSeq}`" class="pc-card pc-card-subject pc-deal-in">
          <div class="pc-kick pc-kick-muted">Subject — what to shoot</div>
          <div class="pc-subject-ghost" aria-hidden="true">{{ frameNum }}</div>
          <div class="pc-subject-name">{{ frame.subject }}</div>
          <p class="pc-subject-prompt">{{ subjectPrompt }}</p>
          <button class="pc-btn pc-btn-secondary pc-self-start" @click="redoSubject">
            Redraw subject
          </button>
        </div>

        <div
          :key="`y${styleSeq}`"
          class="pc-card pc-card-style pc-deal-in pc-deal-in--late"
        >
          <div class="pc-card-style-head">
            <div class="pc-kick">Style — how to shoot</div>
            <div class="pc-card-style-tags">
              <span class="pc-tag pc-tag-outline">{{ style.cat }}</span>
              <span class="pc-tag pc-tag-tier">
                Tier {{ style.tier }} · {{ styleTier.name }}
              </span>
            </div>
          </div>
          <div class="pc-style-name">{{ style.name }}</div>
          <div class="pc-style-art"><PhotoStyleArt :name="style.name" /></div>
          <div class="pc-settings">{{ style.settings }}</div>
          <p class="pc-style-why">{{ style.why }}</p>
          <p v-if="showHow" class="pc-style-how">{{ style.how }}</p>
          <div class="pc-card-actions">
            <button class="pc-btn pc-btn-primary" @click="showHow = !showHow">
              {{ showHow ? "Hide setup" : "Show me how" }}
            </button>
            <button class="pc-btn pc-btn-secondary" @click="redoStyle">
              Redraw style
            </button>
          </div>
        </div>
      </div>

      <template v-else>
        <div class="pc-cards">
          <button
            v-for="back in ['Subject', 'Style']"
            :key="back"
            class="pc-card-back"
            :aria-label="`Draw a shot (flips the ${back.toLowerCase()} card)`"
            @click="deal"
          >
            <svg
              class="pc-card-back-mark"
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m14.31 8 5.74 9.94" />
              <path d="M9.69 8h11.48" />
              <path d="m7.38 12 5.74-9.94" />
              <path d="M9.69 16 3.95 6.06" />
              <path d="M14.31 16H2.83" />
              <path d="m16.62 12-5.74 9.94" />
            </svg>
            <span class="pc-card-back-label">{{ back }}</span>
          </button>
        </div>
        <p class="pc-text-muted pc-empty-sub">
          New to the camera? Start with
          <button class="pc-learn-link" @click="screen = 'learn'">
            Lesson Zero</button
          >
          — five minutes on what the three dials do.
        </p>
      </template>

      <section v-if="frames.length > 1" class="pc-sheet">
        <div class="pc-sheet-head">
          <span class="pc-kick pc-kick-muted">Contact sheet — the roll so far</span>
          <span class="pc-sheet-count">{{ frames.length }} frames</span>
        </div>
        <ol ref="stripEl" class="pc-sheet-strip">
          <li
            v-for="(f, i) in frames"
            :key="i"
            class="pc-sheet-frame"
            :class="{ 'pc-sheet-frame--live': i === frames.length - 1 }"
          >
            <span class="pc-sheet-num">{{ String(i + 1).padStart(2, "0") }}</span>
            <span class="pc-sheet-subject">{{ f.subject }}</span>
            <span class="pc-sheet-style">{{ f.style }}</span>
          </li>
        </ol>
      </section>
    </div>

    <!-- ═══ Lesson Zero ═══ -->
    <PhotoLessonZero v-else @deal="dealMeIn" />
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

import {
  STYLE_TIERS,
  STYLES,
  SUBJECT_PROMPTS,
  weeklyDraw,
  currentISOWeek,
  newSession,
  drawFrame,
  redrawSubject,
  redrawStyle,
  currentFrame,
  serializeSession,
  deserializeSession,
} from "~/utils/photoDeck.mjs";

const weeklyWeek = currentISOWeek();
const weekly = weeklyDraw(weeklyWeek);

useHead({
  title: "Photo Challenge - Nick Mackowski",
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=Spline+Sans+Mono:wght@500;700&display=swap",
    },
  ],
});

const STORAGE_KEY = "photo-challenge-roll-v3";

const screen = ref("deck");
const showHow = ref(false);
const session = reactive(newSession());
// Bumped on every card change so the keyed card re-mounts and re-deals.
const subjectSeq = ref(0);
const styleSeq = ref(0);
const stripEl = ref(null);

const frames = computed(() => session.frames);
const frame = computed(() => currentFrame(session));
const style = computed(() =>
  frame.value ? STYLES.find((s) => s.name === frame.value.style) : null
);
const styleTier = computed(() =>
  style.value
    ? STYLE_TIERS.find((tier) => tier.id === style.value.tier)
    : null
);
const subjectPrompt = computed(() =>
  frame.value ? SUBJECT_PROMPTS[frame.value.subject] : ""
);
const frameNum = computed(() => String(frames.value.length).padStart(2, "0"));
const frameLabel = computed(() =>
  frames.value.length > 0
    ? `Frame ${frameNum.value}`
    : "20 subjects · 4 beginner tiers"
);

function deal() {
  showHow.value = false;
  drawFrame(session);
  subjectSeq.value += 1;
  styleSeq.value += 1;
}
function redoSubject() {
  redrawSubject(session);
  subjectSeq.value += 1;
}
function redoStyle() {
  showHow.value = false;
  redrawStyle(session);
  styleSeq.value += 1;
}
function startNewRoll() {
  showHow.value = false;
  Object.assign(session, newSession());
  subjectSeq.value += 1;
  styleSeq.value += 1;
}
function dealMeIn() {
  screen.value = "deck";
  deal();
}

onMounted(() => {
  try {
    const restored = deserializeSession(localStorage.getItem(STORAGE_KEY));
    if (restored) {
      Object.assign(session, restored);
      subjectSeq.value += 1;
      styleSeq.value += 1;
    }
  } catch {
    /* storage unavailable — play a fresh roll */
  }
  watch(
    session,
    () => {
      try {
        localStorage.setItem(STORAGE_KEY, serializeSession(session));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );
  watch(
    () => frames.value.length,
    async () => {
      await nextTick();
      stripEl.value?.scrollTo({
        left: stripEl.value.scrollWidth,
        behavior: "smooth",
      });
    }
  );
});
</script>

<style>
/* Modernist design-system tokens. Unscoped so PhotoLessonZero/PhotoStyleArt
   share them — every selector is .pc-prefixed to keep it page-safe. */
.pc {
  /* Neutrals track the site's Tailwind gray ramp so this page sits on the same
     white as the rest of nickmackowski.com. Accent is a muted deep-teal — the
     tint the photography section owns, the way the climbing journal owns amber.
     The ramp holds hue 162 throughout; only lightness moves. */
  --color-bg: #f9fafb;
  --color-surface: #f3f4f6;
  --color-text: #111827;
  --color-accent: #5a716a;
  --color-divider: color-mix(in srgb, #111827 40%, transparent);
  --color-neutral-400: #9ca3af;
  --color-neutral-500: #6b7280;
  --color-neutral-600: #4b5563;
  --color-neutral-700: #374151;
  --color-neutral-900: #1f2937;
  --color-accent-100: #e7eeeb;
  --color-accent-400: #8ba398;
  --color-accent-500: #708b81;
  --color-accent-600: #485b55;
  --color-accent-700: #384741;
  --color-accent-800: #384741;
  /* Status colors are deliberately independent of the brand accent: a light
     meter must read wrong-vs-right even when the brand is green. */
  --color-warn-400: #cf8a7f;
  --color-warn-500: #c25a4f;
  --color-hud: #9cc9bc;
  --font-heading: "Archivo", system-ui, sans-serif;
  --font-mono: "Spline Sans Mono", ui-monospace, "SF Mono", monospace;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --radius-sm: 8px;
  --radius-md: 14px;
  --color-card: #ffffff;
  --shadow-card: 0 1px 2px rgba(17, 24, 39, 0.05),
    0 12px 32px -14px rgba(17, 24, 39, 0.22);

  min-height: 100vh;
  /* cancel app.vue's global 6rem padding-top (reserved for the site navbar,
     which this standalone page opts out of via layout: false) */
  margin-top: -6rem;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: "Archivo", system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.55;
}
.pc :focus {
  outline: none;
}
.pc :focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
.pc ::selection {
  background: color-mix(in srgb, var(--color-accent) 30%, transparent);
}
.pc h1 {
  font-family: var(--font-heading);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.015em;
}
.pc p {
  margin: 0 0 var(--space-3);
}
.pc b {
  font-weight: 800;
}

/* — nav — */
.pc-nav {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-bottom: 2px solid var(--color-divider);
}
.pc-nav-brand {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 18px;
  margin-right: auto;
}
.pc-nav-link {
  background: none;
  border: 0;
  padding: 0;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}
.pc-nav-link:hover,
.pc-nav-link[aria-current] {
  color: var(--color-accent);
}

/* — shared — */
.pc-pane {
  max-width: 1040px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4) var(--space-8);
}
.pc-kick {
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent);
  font-weight: 800;
}
.pc-kick-muted {
  color: var(--color-neutral-600);
}
.pc-kick-space {
  margin-bottom: var(--space-2);
}
.pc-text-muted {
  color: color-mix(in srgb, var(--color-text) 55%, transparent);
}
.pc-hr {
  height: 2px;
  border: 0;
  margin: var(--space-4) 0;
  background: var(--color-divider);
}
.pc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  text-decoration: none;
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 14px;
  line-height: 1.2;
  color: var(--color-text);
  background: transparent;
  border: 1px solid transparent;
  padding: var(--space-2) calc(var(--space-3) * 1.2);
  border-radius: var(--radius-sm);
}
.pc-btn svg {
  display: block;
}
.pc-btn-primary {
  background: var(--color-accent);
  color: var(--color-bg);
}
.pc-btn-primary:hover {
  background: var(--color-accent-600);
}
.pc-btn-primary:active {
  background: var(--color-accent-700);
}
.pc-btn-secondary {
  background: color-mix(in srgb, var(--color-text) 6%, transparent);
}
.pc-btn-secondary:hover {
  background: color-mix(in srgb, var(--color-text) 11%, transparent);
}
.pc-btn-secondary:active {
  background: color-mix(in srgb, var(--color-text) 16%, transparent);
}
.pc-btn-big {
  font-size: 17px;
  padding: 15px 24px;
  gap: 10px;
}
.pc-btn-deal svg {
  transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.4, 1);
}
.pc-btn-deal:active svg {
  transform: rotate(150deg);
}
.pc-tag {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  letter-spacing: 0.02em;
  padding: 3px 10px;
  border-radius: 999px;
}
.pc-tag-outline {
  background: var(--color-accent-100);
  color: var(--color-accent-700);
  font-weight: 600;
}
.pc-tag-tier {
  background: var(--color-text);
  color: var(--color-bg);
  font-weight: 600;
}
.pc-self-start {
  align-self: flex-start;
}
.pc-chip {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 12px;
  background: var(--color-text);
  color: var(--color-bg);
  padding: 2px 10px;
  border-radius: 999px;
}

/* — deck screen — */
.pc-h1 {
  font-size: clamp(36px, 6vw, 52px);
  max-width: 14ch;
  margin: 0;
}
.pc-h1-learn {
  font-size: clamp(34px, 5.5vw, 48px);
  max-width: 16ch;
}
.pc-lede {
  max-width: 52ch;
  margin-top: var(--space-3);
  font-size: 16px;
}
.pc-lede-learn {
  max-width: 60ch;
  margin-top: var(--space-3);
  font-size: 16px;
}
.pc-drawbar {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
  padding: var(--space-4) 0;
  border-top: 2px solid var(--color-divider);
  border-bottom: 2px solid var(--color-divider);
  margin-top: var(--space-4);
}
.pc-new-roll {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  font-size: 13px;
  color: var(--color-neutral-600);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.pc-new-roll:hover {
  color: var(--color-accent);
}
.pc-frame-label {
  margin-left: auto;
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 13px;
  color: var(--color-neutral-600);
  animation: pc-tick 0.3s backwards;
}
@keyframes pc-tick {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
.pc-weekly {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.6rem 0;
  margin-top: 1rem;
}
.pc-weekly-pair b {
  color: var(--color-text);
}
.pc-weekly-link {
  margin-left: auto;
  color: var(--color-accent);
  cursor: pointer;
  text-decoration: none;
}

/* — cards & the deal — */
.pc-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-6);
  align-items: start;
  perspective: 1100px;
}
.pc-deal-in {
  animation: pc-deal 0.5s cubic-bezier(0.2, 0.7, 0.25, 1) backwards;
}
.pc-deal-in--late {
  animation-delay: 0.12s;
}
@keyframes pc-deal {
  from {
    opacity: 0;
    transform: rotateY(70deg) translateY(10px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pc-deal-in,
  .pc-frame-label {
    animation: none;
  }
  .pc-btn-deal svg {
    transition: none;
  }
}
.pc-card {
  background: var(--color-card);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}
.pc-card-style-tags {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.pc-card-subject {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  position: relative;
}
.pc-subject-ghost {
  position: absolute;
  top: var(--space-2);
  right: var(--space-3);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 88px;
  line-height: 1;
  color: color-mix(in srgb, var(--color-text) 8%, transparent);
  pointer-events: none;
  user-select: none;
}
.pc-subject-name {
  font-size: 44px;
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.015em;
  margin: var(--space-3) 0;
  position: relative;
}
.pc-subject-prompt {
  color: var(--color-neutral-600);
  font-size: 16px;
  max-width: 40ch;
  margin: 0 0 var(--space-6);
  flex: 1;
  position: relative;
}
.pc-card-style-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-2);
}
.pc-style-name {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.015em;
  margin: var(--space-2) 0 var(--space-3);
}
.pc-style-art {
  margin-bottom: var(--space-3);
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.pc-settings {
  background: var(--color-text);
  color: var(--color-bg);
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.06em;
  font-size: 13px;
  padding: 9px 12px;
  margin-bottom: var(--space-3);
  border-radius: var(--radius-sm);
}
.pc-style-why {
  font-size: 15px;
  margin: 0;
}
.pc-style-how {
  font-size: 15px;
  margin: var(--space-3) 0 0;
  padding-top: var(--space-3);
  border-top: 1px solid color-mix(in srgb, var(--color-text) 14%, transparent);
}
.pc-card-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

/* — face-down deck (empty state) — */
.pc-card-back {
  min-height: 240px;
  border: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  background: repeating-linear-gradient(
    -45deg,
    var(--color-card) 0 10px,
    color-mix(in srgb, var(--color-text) 4%, var(--color-card)) 10px 20px
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  cursor: pointer;
  color: var(--color-neutral-600);
  font: inherit;
  padding: var(--space-4);
}
.pc-card-back:hover {
  color: var(--color-accent);
}
.pc-card-back-mark {
  opacity: 0.8;
}
.pc-card-back-label {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.pc-empty-sub {
  margin: var(--space-4) 0 0;
}
.pc-learn-link {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--color-accent);
  cursor: pointer;
  font-weight: 800;
}

/* — contact sheet — */
.pc-sheet {
  margin-top: var(--space-8);
}
.pc-sheet-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
}
.pc-sheet-count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-neutral-600);
}
.pc-sheet-strip {
  list-style: none;
  display: flex;
  gap: var(--space-2);
  margin: var(--space-3) 0 0;
  padding: 18px 10px;
  background: var(--color-text);
  overflow-x: auto;
  position: relative;
  border-radius: var(--radius-md);
  /* film sprocket holes */
  background-image: radial-gradient(
      circle at 50% 50%,
      var(--color-bg) 2px,
      transparent 2.6px
    ),
    radial-gradient(circle at 50% 50%, var(--color-bg) 2px, transparent 2.6px);
  background-size: 16px 6px, 16px 6px;
  background-position: 0 5px, 0 calc(100% - 5px);
  background-repeat: repeat-x, repeat-x;
}
.pc-sheet-frame {
  flex: 0 0 auto;
  width: 150px;
  background: color-mix(in srgb, var(--color-bg) 9%, transparent);
  border-radius: var(--radius-sm);
  padding: 8px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.pc-sheet-frame--live {
  background: color-mix(in srgb, var(--color-accent-500) 24%, transparent);
}
.pc-sheet-num {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 11px;
  color: var(--color-hud);
}
.pc-sheet-subject {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 13px;
  line-height: 1.2;
  color: var(--color-bg);
}
.pc-sheet-style {
  font-size: 11px;
  color: var(--color-neutral-400);
}
</style>
