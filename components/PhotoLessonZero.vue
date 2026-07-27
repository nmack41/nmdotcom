<template>
  <div class="pc-pane">
    <div class="pc-kick pc-kick-space">Lesson Zero · the one idea</div>
    <h1 class="pc-h1 pc-h1-learn">A photo is a recipe for light.</h1>
    <p class="pc-lede-learn">
      Every photo needs a certain amount of light: not too much (blown-out
      white), not too little (murky black). Your camera collects that light
      with exactly three controls, and <b>each one has a side effect</b>.
      Photography is choosing which side effects you want. That's the whole
      game.
    </p>

    <hr class="pc-hr" />
    <div class="pc-kick pc-kick-muted pc-section-kick">
      The three controls · tap to open
    </div>

    <div class="pc-triangle">
      <div v-for="row in TRIANGLE" :key="row.key" class="pc-tri-cell">
        <button
          class="pc-tri-head"
          :aria-expanded="openLesson === row.key"
          @click="toggleLesson(row.key)"
        >
          <span>
            <span class="pc-tri-name">{{ row.name }}</span>
            <span class="pc-tri-dial">{{ row.dial }}</span>
          </span>
          <span class="pc-tri-sign" aria-hidden="true">
            {{ openLesson === row.key ? "−" : "+" }}
          </span>
        </button>
        <div v-if="openLesson === row.key" class="pc-tri-body">
          <div>{{ row.what }}</div>
          <div class="pc-tri-gotcha">{{ row.gotcha }}</div>
          <div>{{ row.side }}</div>
          <div class="pc-tri-oncam">{{ row.onCam }}</div>
        </div>
      </div>
    </div>

    <hr class="pc-hr" />
    <div class="pc-kick pc-kick-space">Try it · bright sunny afternoon</div>
    <p class="pc-sim-intro">
      Pick one from each row and watch the needle. Every choice shoves the
      exposure toward light or dark while buying you a look. The stops are
      real. This is how your a6300 meters a sunny scene.
    </p>

    <div class="pc-sim">
      <div class="pc-sim-rows">
        <div v-for="simRow in simRows" :key="simRow.name">
          <div class="pc-kick pc-kick-muted pc-sim-row-kick">
            {{ simRow.name }}
          </div>
          <div class="pc-sim-opts">
            <button
              v-for="(opt, i) in simRow.opts"
              :key="opt.label"
              class="pc-pill"
              :class="{ 'pc-pill--active': sim[simRow.key] === i }"
              :aria-pressed="sim[simRow.key] === i"
              @click="sim[simRow.key] = i"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>
      </div>

      <div>
        <div class="pc-meter">
          <div class="pc-kick pc-meter-kick">Meter readout</div>
          <div
            class="pc-meter-scale"
            role="img"
            :aria-label="`Exposure meter: ${verdict.text}`"
          >
            <div class="pc-meter-track">
              <span
                v-for="t in TICKS"
                :key="t"
                class="pc-meter-tick"
                :class="{ 'pc-meter-tick--zero': t === 0 }"
                :style="{ left: tickLeft(t) }"
              ></span>
              <span
                class="pc-meter-needle"
                :style="{ left: needleLeft, background: verdict.tone }"
              ></span>
            </div>
            <div class="pc-meter-ends" aria-hidden="true">
              <span>− under</span><span>0</span><span>over +</span>
            </div>
          </div>
          <div class="pc-verdict" :style="{ color: verdict.tone }">
            <span aria-hidden="true">{{ verdict.icon }}</span>
            {{ verdict.text }}
          </div>
          <div class="pc-meter-rule"></div>
          <div class="pc-meter-line">· {{ AP[sim.aperture].effect }}</div>
          <div class="pc-meter-line">· {{ SH[sim.shutter].effect }}</div>
          <div class="pc-meter-line">· {{ ISO[sim.iso].effect }}</div>
        </div>
        <p class="pc-text-muted pc-homework">
          Homework: find a good exposure with a <i>frozen</i>, <i>clean</i>,
          <i>blurry-background</i> look. Then find one with everything sharp.
          Notice what you gave up each time.
        </p>
      </div>
    </div>

    <hr class="pc-hr" />
    <button class="pc-btn pc-btn-primary pc-btn-big" @click="$emit('deal')">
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
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
      <span>I'm ready, deal me in</span>
    </button>
  </div>
</template>

<script setup>
defineEmits(["deal"]);

const TRIANGLE = [
  { key: "aperture", name: "APERTURE", dial: "f-numbers · A on the mode dial", what: "A hole inside the lens that opens and closes, like the pupil of your eye. Wider hole = more light gets in.", gotcha: "The numbers are backwards: f/3.5 is a BIG opening, f/22 is a TINY one. Low number = lots of light.", side: "Side effect: big openings (low f) blur the background. Tiny openings (high f) keep everything sharp.", onCam: "On your a6300: mode dial to A, then spin the top dial. Your 16-50mm ranges from f/3.5 (at 16mm) to f/22-36." },
  { key: "shutter", name: "SHUTTER SPEED", dial: "fractions of a second · S on the mode dial", what: "How long the sensor is exposed to light. Think of a blink: 1/1000s is a fast blink, 1/4s is a long stare.", gotcha: "Longer time = more light, but anything that moves during the blink becomes a streak, including your hands shaking.", side: "Side effect: fast shutters freeze motion, slow shutters blur it. Below ~1/60s handheld, shake creeps in.", onCam: "On your a6300: mode dial to S, spin the top dial. Range: 30s to 1/4000s." },
  { key: "iso", name: "ISO", dial: "sensor sensitivity · ISO button", what: "An amplifier for the light you captured, like turning up the volume on a quiet signal.", gotcha: "It doesn't add real light. It brightens what you got, and like turning up cheap speakers, it adds noise (grain).", side: "Side effect: ISO 100 is clean, ISO 6400 is visibly grainy. It's the 'fix it' knob when the other two can't.", onCam: "On your a6300: press the right side of the control wheel (marked ISO). Native range: 100-25,600." },
];

const AP = [
  { label: "f/3.5", light: 4, effect: "background melts away" },
  { label: "f/8", light: 2, effect: "most things in focus" },
  { label: "f/22", light: -1, effect: "everything sharp" },
];
const SH = [
  { label: "1/1000s", light: -3, effect: "motion frozen" },
  { label: "1/60s", light: 1, effect: "normal handheld" },
  { label: "1/4s", light: 5, effect: "streaks + shake blur" },
];
const ISO = [
  { label: "ISO 100", light: 0, effect: "clean, no grain" },
  { label: "ISO 800", light: 3, effect: "a little grain" },
  { label: "ISO 6400", light: 6, effect: "visible grain" },
];

const simRows = [
  { key: "aperture", name: "Aperture", opts: AP },
  { key: "shutter", name: "Shutter", opts: SH },
  { key: "iso", name: "ISO", opts: ISO },
];

const openLesson = ref(null);
const sim = reactive({ aperture: 1, shutter: 1, iso: 0 });

function toggleLesson(key) {
  openLesson.value = openLesson.value === key ? null : key;
}

const sum = computed(
  () => AP[sim.aperture].light + SH[sim.shutter].light + ISO[sim.iso].light
);

// Needle scale: −6…+6 stops; anything past the ends just pegs the needle.
const TICKS = [-6, -4, -2, 0, 2, 4, 6];
function tickLeft(t) {
  return `${((t + 6) / 12) * 100}%`;
}
const needleLeft = computed(() => {
  const clamped = Math.max(-6, Math.min(6, sum.value));
  return `${((clamped + 6) / 12) * 100}%`;
});

const verdict = computed(() => {
  const s = sum.value;
  if (s >= 4)
    return { text: "Way too bright, blown out white", tone: "var(--color-warn-500)", icon: "▲▲" };
  if (s >= 2)
    return { text: "A bit too bright", tone: "var(--color-warn-400)", icon: "▲" };
  if (s > -2)
    return { text: "Good exposure", tone: "var(--color-hud)", icon: "✓" };
  if (s > -4)
    return { text: "A bit too dark", tone: "var(--color-warn-400)", icon: "▼" };
  return { text: "Way too dark, murky black", tone: "var(--color-warn-500)", icon: "▼▼" };
});
</script>

<style>
/* Lesson Zero: all selectors are .pc-prefixed so this can stay unscoped and
   compose with the page's shared .pc-* classes. */
.pc-section-kick {
  margin-bottom: var(--space-3);
}
.pc-triangle {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-3);
}
.pc-tri-cell {
  background: var(--color-card);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}
.pc-tri-head {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: flex-start;
  text-align: left;
  gap: var(--space-2);
  padding: var(--space-4);
  cursor: pointer;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
}
.pc-tri-name {
  display: block;
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.015em;
}
.pc-tri-dial {
  display: block;
  font-size: 12px;
  color: var(--color-neutral-600);
  margin-top: 6px;
}
.pc-tri-sign {
  font-size: 22px;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
}
.pc-tri-body {
  padding: 0 var(--space-4) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: 14px;
}
.pc-tri-gotcha {
  background: var(--color-accent-100);
  color: var(--color-accent-800);
  padding: 8px 10px;
  font-weight: 600;
  border-radius: var(--radius-sm);
}
.pc-tri-oncam {
  font-size: 12px;
  color: var(--color-neutral-700);
  border-top: 1px solid color-mix(in srgb, var(--color-text) 14%, transparent);
  padding-top: var(--space-2);
  margin-top: 2px;
}
.pc-sim-intro {
  max-width: 60ch;
  font-size: 15px;
  margin-bottom: var(--space-4);
}
.pc-sim {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-6);
  align-items: start;
}
.pc-sim-rows {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.pc-sim-row-kick {
  margin-bottom: var(--space-2);
}
.pc-sim-opts {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.pc-pill {
  border: 0;
  background: color-mix(in srgb, var(--color-text) 6%, transparent);
  color: var(--color-text);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 13px;
  padding: 11px 16px;
  cursor: pointer;
  border-radius: var(--radius-sm);
}
.pc-pill:hover {
  background: color-mix(in srgb, var(--color-text) 11%, transparent);
}
.pc-pill--active,
.pc-pill--active:hover {
  background: var(--color-accent);
  color: var(--color-bg);
}

/* — the meter — */
.pc-meter {
  background: var(--color-neutral-900);
  color: var(--color-bg);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-family: var(--font-mono);
}
.pc-meter-kick {
  color: var(--color-neutral-500);
}
.pc-meter-scale {
  padding: var(--space-2) 0 0;
}
.pc-meter-track {
  position: relative;
  height: 26px;
  margin: 0 6px;
  border-bottom: 2px solid var(--color-neutral-700);
}
.pc-meter-tick {
  position: absolute;
  bottom: 0;
  width: 2px;
  height: 10px;
  margin-left: -1px;
  background: var(--color-neutral-600);
}
.pc-meter-tick--zero {
  height: 18px;
  background: var(--color-bg);
}
.pc-meter-needle {
  position: absolute;
  bottom: 0;
  width: 4px;
  height: 26px;
  margin-left: -2px;
  transition: left 0.45s cubic-bezier(0.3, 1.5, 0.4, 1), background 0.3s;
}
@media (prefers-reduced-motion: reduce) {
  .pc-meter-needle {
    transition: none;
  }
}
.pc-meter-ends {
  display: flex;
  justify-content: space-between;
  margin: 4px 6px 0;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-neutral-500);
}
.pc-verdict {
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
}
.pc-meter-rule {
  height: 2px;
  background: var(--color-neutral-700);
  margin: 2px 0;
}
.pc-meter-line {
  font-size: 13px;
  color: var(--color-neutral-400);
}
.pc-homework {
  font-size: 13px;
  margin-top: var(--space-3);
}
</style>
