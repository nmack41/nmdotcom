<template>
  <div class="pc">
    <div class="pc-nav">
      <div class="pc-nav-brand">PHOTO CHALLENGE</div>
      <a
        class="pc-nav-link"
        :aria-current="screen === 'deck' ? 'page' : undefined"
        @click="screen = 'deck'"
        >The Deck</a
      >
      <a
        class="pc-nav-link"
        :aria-current="screen === 'learn' ? 'page' : undefined"
        @click="screen = 'learn'"
        >Lesson Zero</a
      >
    </div>

    <!-- ═══ The Deck ═══ -->
    <div v-if="screen === 'deck'" class="pane">
      <div class="kick pc-kick-space">α6300 · E 16–50MM · FIELD DECK</div>
      <h1 class="pc-h1">Draw a shot. Go make it.</h1>
      <p class="text-muted pc-lede">
        One random subject, one technique to try on it. No thinking — just
        press the shutter and go shoot what you're dealt.
      </p>

      <div class="pc-drawbar">
        <button class="btn btn-primary pc-btn-big" @click="dash">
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
          <span>{{ style ? "Deal again" : "Draw a shot" }}</span>
        </button>
        <div class="pc-frame-label">{{ frameLabel }}</div>
      </div>

      <div v-if="style" class="pc-cards">
        <div class="pc-card pc-card-subject">
          <div class="kick kick-muted">Subject — what to shoot</div>
          <div class="pc-subject-name">{{ subject }}</div>
          <button class="btn btn-secondary pc-self-start" @click="nextSubject">
            Redraw subject
          </button>
        </div>

        <div class="pc-card pc-card-style">
          <div class="pc-card-style-head">
            <div class="kick">Style — how to shoot</div>
            <span class="tag tag-outline">{{ style.cat }}</span>
          </div>
          <div class="pc-style-name">{{ style.name }}</div>
          <div class="pc-style-art" v-html="artString(style.name)"></div>
          <div class="pc-settings">{{ style.settings }}</div>
          <p class="pc-style-why">{{ style.why }}</p>
          <p v-if="showHow" class="pc-style-how">{{ style.how }}</p>
          <div class="pc-card-actions">
            <button class="btn btn-primary" @click="showHow = !showHow">
              {{ showHow ? "Hide setup" : "Show me how" }}
            </button>
            <button class="btn btn-secondary" @click="nextStyle">
              Redraw style
            </button>
          </div>
        </div>
      </div>

      <div v-else class="pc-empty">
        <div class="pc-empty-title">
          Press <span class="pc-accent">Draw a shot</span> to deal your first
          frame.
        </div>
        <p class="text-muted pc-empty-sub">
          New to the camera? Start with
          <span class="pc-learn-link" @click="screen = 'learn'"
            >Lesson Zero</span
          >
          — five minutes on what the three dials do.
        </p>
      </div>
    </div>

    <!-- ═══ Lesson Zero ═══ -->
    <div v-else class="pane">
      <div class="kick pc-kick-space">Lesson Zero — the one idea</div>
      <h1 class="pc-h1 pc-h1-learn">A photo is a recipe for light.</h1>
      <p class="pc-lede-learn">
        Every photo needs a certain amount of light — not too much (blown-out
        white), not too little (murky black). Your camera collects that light
        with exactly three controls, and <b>each one has a side effect</b>.
        Photography is choosing which side effects you want. That's the whole
        game.
      </p>

      <hr class="hr" />
      <div class="kick kick-muted pc-section-kick">
        The three controls — tap to open
      </div>

      <div class="pc-triangle">
        <div v-for="row in TRIANGLE" :key="row.key" class="pc-tri-cell">
          <div class="pc-tri-head" @click="toggleLesson(row.key)">
            <div>
              <div class="pc-tri-name">{{ row.name }}</div>
              <div class="pc-tri-dial">{{ row.dial }}</div>
            </div>
            <div class="pc-tri-sign">
              {{ openLesson === row.key ? "−" : "+" }}
            </div>
          </div>
          <div v-if="openLesson === row.key" class="pc-tri-body">
            <div>{{ row.what }}</div>
            <div class="pc-tri-gotcha">{{ row.gotcha }}</div>
            <div>{{ row.side }}</div>
            <div class="pc-tri-oncam">{{ row.onCam }}</div>
          </div>
        </div>
      </div>

      <hr class="hr" />
      <div class="kick pc-kick-space">Try it — bright sunny afternoon</div>
      <p class="pc-sim-intro">
        Pick one from each row and watch the exposure and side effects. Every
        choice trades light against a look. The stops are real — this is how
        your a6300 meters a sunny scene.
      </p>

      <div class="pc-sim">
        <div class="pc-sim-rows">
          <div v-for="simRow in simRows" :key="simRow.name">
            <div class="kick kick-muted pc-sim-row-kick">
              {{ simRow.name }}
            </div>
            <div class="pc-sim-opts">
              <button
                v-for="(opt, i) in simRow.opts"
                :key="opt.label"
                class="pc-pill"
                :class="{ 'pc-pill--active': sim[simRow.key] === i }"
                @click="sim[simRow.key] = i"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div class="pc-meter">
            <div class="kick pc-meter-kick">Meter readout</div>
            <div class="pc-verdict" :style="{ color: verdict.color }">
              {{ verdict.text }}
            </div>
            <div class="pc-meter-rule"></div>
            <div class="pc-meter-line">— {{ AP[sim.aperture].effect }}</div>
            <div class="pc-meter-line">— {{ SH[sim.shutter].effect }}</div>
            <div class="pc-meter-line">— {{ ISO[sim.iso].effect }}</div>
          </div>
          <p class="text-muted pc-homework">
            Homework: find a good exposure with a <i>frozen</i>, <i>clean</i>,
            <i>blurry-background</i> look. Then find one with everything sharp.
            Notice what you gave up each time.
          </p>
        </div>
      </div>

      <hr class="hr" />
      <button class="btn btn-primary pc-btn-big" @click="dealMeIn">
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
        <span>I'm ready — deal me in</span>
      </button>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

useHead({
  title: "Photo Challenge - Nick Mackowski",
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap",
    },
  ],
});

const STYLES = [
  { name: "Shallow Depth of Field", cat: "Exposure", settings: "A · f/5.6 · 50mm", why: "A blurry background makes your subject pop. This is the #1 'pro look.'", how: "Mode dial to A. Zoom all the way to 50mm, set the lowest f-number it allows. Get as close to your subject as the lens will focus, and keep the background far behind them." },
  { name: "Everything Sharp", cat: "Exposure", settings: "A · f/8 · 16mm", why: "Small apertures keep front-to-back detail crisp — the landscape standard.", how: "Mode dial to A, f/8, zoom to 16mm. Notice the shutter gets slower to compensate — that's the exposure triangle at work." },
  { name: "Freeze It", cat: "Exposure", settings: "S · 1/1000s", why: "Fast shutter speeds stop motion dead — droplets, jumps, wagging tails.", how: "Mode dial to S, set 1/1000. Leave ISO on Auto and watch it climb — that's the tradeoff you're learning." },
  { name: "Show the Motion", cat: "Exposure", settings: "S · 1/15s", why: "Slow shutters turn movement into streaks while still things stay sharp.", how: "Mode dial to S, 1/15. Tuck your elbows in, hold your breath, and shoot something moving past something still." },
  { name: "Panning", cat: "Exposure", settings: "S · 1/30s", why: "Tracking a moving subject blurs the background but keeps them sharp. Speed!", how: "S mode, 1/30. Rotate your whole torso to follow a cyclist or car, fire mid-swing, and follow through like a golf swing." },
  { name: "Silhouette", cat: "Light", settings: "EV −2 · bright sky", why: "Exposing for the bright background turns your subject into pure shape.", how: "Put your subject in front of a bright sky. Spin the exposure comp dial to −2 until they go black. Shape is everything — find a clean outline." },
  { name: "Golden Hour", cat: "Light", settings: "A · f/5.6 · sunset −30min", why: "The hour after sunrise / before sunset gives soft, warm, flattering light.", how: "Time the shoot, not the settings. Shoot with the sun low and to the side of your subject. Try White Balance on Cloudy to warm it further." },
  { name: "Embrace the Grain", cat: "Light", settings: "ISO 3200+ · night", why: "High ISO brightens dark scenes at the cost of noise — learn where your limit is.", how: "After dark, set ISO manually to 3200, then 6400. Compare the noise. The a6300 handles this better than you'd think." },
  { name: "Shoot Into the Light", cat: "Light", settings: "EV +1 · backlight", why: "Backlight makes glowing rim-light around hair, leaves, and steam.", how: "Put the sun behind your subject. Dial exposure comp to +1 so their face isn't a silhouette. Watch for lens flare — sometimes keep it." },
  { name: "Black & White", cat: "Light", settings: "Creative Style: B/W", why: "Removing color forces you to see contrast, shape, and texture.", how: "Menu → Creative Style → Black & White. Hunt hard shadows and bright edges. Midday harsh sun — usually 'bad' light — is great here." },
  { name: "Bokeh Hunt", cat: "Light", settings: "A · f/5.6 · 50mm · night", why: "Out-of-focus points of light become soft glowing orbs.", how: "Night, 50mm, lowest f-number. Focus on something close and let distant lights (traffic, string lights) melt behind it." },
  { name: "Rule of Thirds", cat: "Composition", settings: "Grid: on", why: "Placing subjects on the grid's intersections feels balanced, not bullseyed.", how: "Menu → Custom Settings → Grid Line → Rule of 3rds. Put your subject's eye or the horizon on a line, not dead center." },
  { name: "Leading Lines", cat: "Composition", settings: "16mm · low angle", why: "Roads, rails, and railings pull the viewer's eye to your subject.", how: "Find a line, then position yourself so it points at the subject. Wide 16mm exaggerates lines when you get low and close." },
  { name: "Fill the Frame", cat: "Composition", settings: "50mm · closer", why: "Cropping out everything else makes one detail hit harder.", how: "Zoom to 50mm, then take two steps closer than feels polite. No background, no context — just the thing." },
  { name: "Negative Space", cat: "Composition", settings: "small subject · big empty", why: "Emptiness gives your subject room to breathe and adds mood.", how: "Make the subject tiny in the frame — one person against a wall, one bird in sky. Resist the urge to zoom in." },
  { name: "Symmetry", cat: "Composition", settings: "dead center · level", why: "Breaking rule-of-thirds on purpose: perfect balance is striking.", how: "Center the subject exactly. Use the grid to level your horizon. Reflections and architecture are easy wins." },
  { name: "Frame in a Frame", cat: "Composition", settings: "shoot through something", why: "A doorway, window, or branches around your subject adds depth.", how: "Find a natural border and shoot through it. Try focusing on the subject so the frame goes soft — hello, depth of field again." },
  { name: "Get Low", cat: "Composition", settings: "tilt screen up", why: "Ground level makes ordinary things monumental.", how: "Flip the a6300's screen up and hold the camera at your knees or on the ground. Shoot up at your subject." },
  { name: "Get High", cat: "Composition", settings: "tilt screen down", why: "Looking straight down flattens a scene into shapes and patterns.", how: "Tilt the screen down, raise the camera overhead, or find stairs/a window above your subject. Food and flat-lays live here." },
  { name: "Full Manual", cat: "Exposure", settings: "M · you decide", why: "The graduation card: you set aperture, shutter, AND ISO.", how: "Mode dial to M. Watch the meter at the bottom of the screen — get it to 0, take the shot, then push it to −1 and +1 on purpose. Now you own the triangle." },
];

const SUBJECTS = ["Reflections", "Shadows", "Hands at work", "Your morning drink", "Something red", "Water", "A window", "A door", "Signs & typography", "Stairs", "Trees or leaves", "Clouds", "Your shoes", "A pet or animal", "Traffic or motion", "A corner of your home", "Your climbing gear", "Your running route", "Texture, up close", "Light itself"];

const TRIANGLE = [
  { key: "aperture", name: "APERTURE", dial: "f-numbers · A on the mode dial", what: "A hole inside the lens that opens and closes, like the pupil of your eye. Wider hole = more light gets in.", gotcha: "The numbers are backwards: f/3.5 is a BIG opening, f/22 is a TINY one. Low number = lots of light.", side: "Side effect: big openings (low f) blur the background. Tiny openings (high f) keep everything sharp.", onCam: "On your a6300: mode dial to A, then spin the top dial. Your 16-50mm ranges from f/3.5 (at 16mm) to f/22-36." },
  { key: "shutter", name: "SHUTTER SPEED", dial: "fractions of a second · S on the mode dial", what: "How long the sensor is exposed to light — a blink. 1/1000s is a fast blink, 1/4s is a long stare.", gotcha: "Longer time = more light, but anything that moves during the blink becomes a streak — including your hands shaking.", side: "Side effect: fast shutters freeze motion, slow shutters blur it. Below ~1/60s handheld, shake creeps in.", onCam: "On your a6300: mode dial to S, spin the top dial. Range: 30s to 1/4000s." },
  { key: "iso", name: "ISO", dial: "sensor sensitivity · ISO button", what: "An amplifier for the light you captured — turning up the volume on a quiet signal.", gotcha: "It doesn't add real light. It brightens what you got, and like turning up cheap speakers, it adds noise (grain).", side: "Side effect: ISO 100 is clean, ISO 6400 is visibly grainy. It's the 'fix it' knob when the other two can't.", onCam: "On your a6300: press the right side of the control wheel (marked ISO). Native range: 100-25,600." },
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

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const screen = ref("deck");
const styleDeck = ref(shuffle(STYLES));
const subjectDeck = ref(shuffle(SUBJECTS));
const styleIdx = ref(-1);
const subjectIdx = ref(-1);
const showHow = ref(false);
const drawCount = ref(0);
const openLesson = ref(null);
const sim = reactive({ aperture: 1, shutter: 1, iso: 0 });

const style = computed(() =>
  styleIdx.value >= 0 ? styleDeck.value[styleIdx.value] : null
);
const subject = computed(() =>
  subjectIdx.value >= 0 ? subjectDeck.value[subjectIdx.value] : null
);
const frameLabel = computed(() =>
  drawCount.value > 0
    ? `Frame ${String(drawCount.value).padStart(2, "0")}`
    : "20 subjects · 20 styles"
);

const verdict = computed(() => {
  const sum =
    AP[sim.aperture].light + SH[sim.shutter].light + ISO[sim.iso].light;
  if (sum >= 4)
    return { text: "Way too bright — blown out white", color: "var(--color-accent-500)" };
  if (sum >= 2)
    return { text: "A bit too bright", color: "var(--color-accent-400)" };
  if (sum > -2) return { text: "Good exposure ✓", color: "var(--color-bg)" };
  if (sum > -4)
    return { text: "A bit too dark", color: "var(--color-accent-400)" };
  return { text: "Way too dark — murky black", color: "var(--color-accent-500)" };
});

const simRows = [
  { key: "aperture", name: "Aperture", opts: AP },
  { key: "shutter", name: "Shutter", opts: SH },
  { key: "iso", name: "ISO", opts: ISO },
];

function nextStyle() {
  showHow.value = false;
  if (styleIdx.value + 1 >= styleDeck.value.length) {
    styleDeck.value = shuffle(STYLES);
    styleIdx.value = 0;
  } else {
    styleIdx.value += 1;
  }
}
function nextSubject() {
  if (subjectIdx.value + 1 >= subjectDeck.value.length) {
    subjectDeck.value = shuffle(SUBJECTS);
    subjectIdx.value = 0;
  } else {
    subjectIdx.value += 1;
  }
}
function dash() {
  nextStyle();
  nextSubject();
  drawCount.value += 1;
}
function dealMeIn() {
  screen.value = "deck";
  dash();
}
function toggleLesson(key) {
  openLesson.value = openLesson.value === key ? null : key;
}

function artString(name) {
  switch (name) {
    case "Shallow Depth of Field":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><filter id="a"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="300" height="110" fill="#D8DFCB"/><g filter="url(#a)"><circle cx="55" cy="34" r="22" fill="#8FA173"/><circle cx="140" cy="27" r="18" fill="#7C9469"/><circle cx="235" cy="37" r="24" fill="#9BAF7E"/><rect x="0" y="62" width="300" height="48" fill="#B9C49B"/></g><circle cx="150" cy="52" r="15" fill="#1C1B1A"/><rect x="136" y="66" width="28" height="44" rx="9" fill="#1C1B1A"/></svg>`;
    case "Everything Sharp":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#C7D6E2"/><circle cx="250" cy="24" r="12" fill="#F2D06B"/><polygon points="0,110 70,38 150,110" fill="#5C6B5A"/><polygon points="90,110 180,25 275,110" fill="#3E4C3E"/><polygon points="200,110 260,55 300,90 300,110" fill="#2C372C"/><rect x="0" y="98" width="300" height="12" fill="#8FA173"/></svg>`;
    case "Freeze It":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#16324A"/><ellipse cx="150" cy="92" rx="60" ry="10" fill="#2B5878"/><path d="M110 90 Q118 55 126 88 M135 90 Q143 42 151 88 M160 90 Q168 50 176 88 M185 90 Q191 62 196 89" stroke="#BFDDF2" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="122" cy="42" r="4" fill="#BFDDF2"/><circle cx="149" cy="28" r="5" fill="#BFDDF2"/><circle cx="176" cy="38" r="4" fill="#BFDDF2"/><circle cx="199" cy="52" r="3" fill="#BFDDF2"/></svg>`;
    case "Show the Motion":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#DDD8CE"/><rect x="52" y="18" width="6" height="82" fill="#1C1B1A"/><circle cx="55" cy="14" r="7" fill="#1C1B1A"/><rect x="120" y="30" width="120" height="10" rx="5" fill="#E8630A" opacity="0.35"/><rect x="110" y="46" width="130" height="10" rx="5" fill="#E8630A" opacity="0.55"/><rect x="125" y="62" width="115" height="10" rx="5" fill="#E8630A" opacity="0.75"/><rect x="118" y="78" width="122" height="10" rx="5" fill="#E8630A" opacity="0.5"/></svg>`;
    case "Panning": {
      let s = "";
      [14, 26, 38, 50, 62, 74, 86, 98].forEach((y, i) => {
        s += `<rect x="${-10 + (i % 3) * 8}" y="${y}" width="320" height="4" fill="#A9A294" opacity="${0.4 + (i % 3) * 0.15}"/>`;
      });
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#CFC8B8"/>${s}<circle cx="120" cy="82" r="14" fill="none" stroke="#1C1B1A" stroke-width="4"/><circle cx="185" cy="82" r="14" fill="none" stroke="#1C1B1A" stroke-width="4"/><path d="M120 82 L150 50 L185 82 M150 50 L162 50" stroke="#1C1B1A" stroke-width="4" fill="none"/><circle cx="150" cy="38" r="9" fill="#E8630A"/></svg>`;
    }
    case "Silhouette":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7C873"/><stop offset="100%" stop-color="#D95E1E"/></linearGradient></defs><rect width="300" height="110" fill="url(#s)"/><circle cx="150" cy="72" r="20" fill="#FFF0D0"/><rect x="0" y="88" width="300" height="22" fill="#1C0F08"/><circle cx="150" cy="52" r="10" fill="#1C0F08"/><path d="M138 88 L142 60 L158 60 L162 88 Z" fill="#1C0F08"/><path d="M142 64 L126 50 M158 64 L174 50" stroke="#1C0F08" stroke-width="5" stroke-linecap="round"/></svg>`;
    case "Golden Hour":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F4D9A8"/><stop offset="100%" stop-color="#F2A93B"/></linearGradient></defs><rect width="300" height="110" fill="url(#g)"/><circle cx="42" cy="78" r="16" fill="#FFE9B8"/><rect x="0" y="84" width="300" height="26" fill="#C98A3F"/><circle cx="180" cy="56" r="8" fill="#6B4A2B"/><rect x="174" y="63" width="12" height="22" rx="4" fill="#6B4A2B"/><polygon points="186,84 250,92 258,98 186,96" fill="#8A5A24" opacity="0.6"/></svg>`;
    case "Embrace the Grain": {
      let s = "";
      for (let i = 0; i < 90; i++) {
        s += `<circle cx="${(i * 37 + 11) % 300}" cy="${(i * 53 + 7) % 110}" r="0.9" fill="#C9C3B8" opacity="0.45"/>`;
      }
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#101820"/><circle cx="240" cy="26" r="12" fill="#E7E2D6"/><rect x="20" y="60" width="30" height="50" fill="#1E2A36"/><rect x="58" y="45" width="24" height="65" fill="#243240"/><rect x="90" y="68" width="34" height="42" fill="#1E2A36"/><rect x="132" y="52" width="26" height="58" fill="#243240"/>${s}</svg>`;
    }
    case "Shoot Into the Light":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#F3E2C0"/><circle cx="150" cy="48" r="42" fill="#FFE9A8" opacity="0.6"/><circle cx="150" cy="48" r="24" fill="#FFD98A"/><circle cx="150" cy="58" r="11" fill="#3B372F" stroke="#FFF3C4" stroke-width="2.5"/><path d="M138 110 L141 72 L159 72 L162 110 Z" fill="#3B372F" stroke="#FFF3C4" stroke-width="2.5"/></svg>`;
    case "Black & White":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#F2F2F2"/><polygon points="0,110 0,30 190,110" fill="#141414"/><rect x="205" y="34" width="42" height="76" fill="#8A8A8A"/><rect x="205" y="34" width="42" height="12" fill="#4A4A4A"/><circle cx="226" cy="70" r="9" fill="#141414"/></svg>`;
    case "Bokeh Hunt":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><defs><filter id="b"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="300" height="110" fill="#141414"/><g filter="url(#b)"><circle cx="60" cy="30" r="13" fill="#E8A13B" opacity="0.85"/><circle cx="110" cy="55" r="10" fill="#F2D06B" opacity="0.8"/><circle cx="170" cy="26" r="15" fill="#E86F3B" opacity="0.85"/><circle cx="225" cy="48" r="11" fill="#F2D06B" opacity="0.75"/><circle cx="265" cy="24" r="9" fill="#E8A13B" opacity="0.8"/><circle cx="200" cy="74" r="8" fill="#E86F3B" opacity="0.7"/></g><path d="M0 104 Q90 84 160 96 T300 88" stroke="#050505" stroke-width="9" fill="none"/><circle cx="150" cy="93" r="5" fill="#9FE870"/></svg>`;
    case "Rule of Thirds":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#DCE6EA"/><rect x="0" y="73" width="300" height="37" fill="#B9C49B"/><line x1="100" y1="0" x2="100" y2="110" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4"/><line x1="200" y1="0" x2="200" y2="110" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4"/><line x1="0" y1="37" x2="300" y2="37" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4"/><line x1="0" y1="73" x2="300" y2="73" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4"/><circle cx="100" cy="37" r="10" fill="#E8630A"/></svg>`;
    case "Leading Lines":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#D9D3C7"/><polygon points="30,110 205,32 215,32 130,110" fill="#8A857C"/><line x1="80" y1="105" x2="120" y2="82" stroke="#F2EFE9" stroke-width="3" stroke-dasharray="8 8"/><line x1="140" y1="70" x2="180" y2="46" stroke="#F2EFE9" stroke-width="2" stroke-dasharray="6 6"/><circle cx="210" cy="27" r="7" fill="#E8630A"/></svg>`;
    case "Fill the Frame":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#EFE9DC"/><circle cx="150" cy="55" r="92" fill="#E8630A"/><circle cx="150" cy="55" r="60" fill="none" stroke="#B34A05" stroke-width="7"/><circle cx="150" cy="55" r="30" fill="none" stroke="#B34A05" stroke-width="7"/><circle cx="150" cy="55" r="8" fill="#B34A05"/></svg>`;
    case "Negative Space":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#E9EDF0"/><path d="M92 37 Q100 30 108 37 M108 37 Q116 30 124 37" stroke="#1C1B1A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    case "Symmetry":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#CBD8DC"/><rect x="0" y="66" width="300" height="44" fill="#9FB4BC"/><rect x="120" y="26" width="60" height="40" fill="#3B4A52"/><polygon points="120,26 150,8 180,26" fill="#2B363C"/><g opacity="0.45" transform="translate(0,132) scale(1,-1)"><rect x="120" y="26" width="60" height="40" fill="#3B4A52"/><polygon points="120,26 150,8 180,26" fill="#2B363C"/></g><line x1="150" y1="0" x2="150" y2="110" stroke="#F2EFE9" stroke-width="1" stroke-dasharray="3 5" opacity="0.7"/></svg>`;
    case "Frame in a Frame":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#2B2622"/><rect x="92" y="16" width="116" height="78" fill="#F2C879"/><circle cx="130" cy="42" r="11" fill="#F2A93B"/><polygon points="92,94 145,58 208,94" fill="#7C9469"/><rect x="92" y="16" width="116" height="78" fill="none" stroke="#4A4038" stroke-width="5"/></svg>`;
    case "Get Low":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#C7D6E2"/><circle cx="60" cy="22" r="10" fill="#F2D06B"/><rect x="176" y="8" width="16" height="102" rx="5" fill="#1C1B1A"/><circle cx="184" cy="8" r="9" fill="#1C1B1A"/><polygon points="10,110 22,66 34,110" fill="#6B8F4E"/><polygon points="42,110 58,58 74,110" fill="#5C7F42"/><polygon points="96,110 110,72 124,110" fill="#6B8F4E"/><polygon points="236,110 252,62 268,110" fill="#5C7F42"/></svg>`;
    case "Get High":
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#B98A5A"/><line x1="100" y1="0" x2="100" y2="110" stroke="#A5773F" stroke-width="3"/><line x1="200" y1="0" x2="200" y2="110" stroke="#A5773F" stroke-width="3"/><circle cx="55" cy="55" r="26" fill="#F2EFE9"/><circle cx="55" cy="55" r="15" fill="#E8955B"/><circle cx="150" cy="46" r="22" fill="#F2EFE9"/><circle cx="150" cy="46" r="12" fill="#8FA173"/><circle cx="150" cy="88" r="10" fill="#5C4632"/><circle cx="245" cy="60" r="24" fill="#F2EFE9"/><circle cx="245" cy="60" r="13" fill="#C96F4A"/></svg>`;
    case "Full Manual": {
      let t = "";
      [80, 128, 176, 224, 272].forEach((x) => {
        t += `<line x1="${x}" y1="54" x2="${x}" y2="70" stroke="#9FE870" stroke-width="2"/>`;
      });
      let l = "";
      ["-2", "-1", "0", "+1", "+2"].forEach((v, i) => {
        l += `<text x="${80 + i * 48}" y="88" font-family="Archivo, sans-serif" font-size="11" fill="#9FE870" text-anchor="middle">${v}</text>`;
      });
      return `<svg viewBox="0 0 300 110" width="100%" style="display:block"><rect width="300" height="110" fill="#1C1B1A"/><text x="24" y="72" font-family="Archivo, sans-serif" font-weight="800" font-size="52" fill="#E8630A">M</text><line x1="80" y1="62" x2="272" y2="62" stroke="#4A463F" stroke-width="2"/>${t}${l}<polygon points="176,40 170,50 182,50" fill="#E8630A"/></svg>`;
    }
    default:
      return "";
  }
}
</script>

<style scoped>
/* Modernist design-system tokens, scoped to this page */
.pc {
  --color-bg: #f3f2f2;
  --color-surface: #eae9e9;
  --color-text: #201e1d;
  --color-accent: #ec3013;
  --color-divider: color-mix(in srgb, #201e1d 40%, transparent);
  --color-neutral-400: #bab6b6;
  --color-neutral-500: #9b9797;
  --color-neutral-600: #7d7979;
  --color-neutral-700: #605d5d;
  --color-neutral-900: #2d2b2b;
  --color-accent-100: #fff2ef;
  --color-accent-400: #ff9783;
  --color-accent-500: #ff563c;
  --color-accent-600: #dd2b0f;
  --color-accent-700: #ae1800;
  --color-accent-800: #7c1405;
  --font-heading: "Archivo", system-ui, sans-serif;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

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
  color: inherit;
  text-decoration: none;
  font-size: 14px;
  cursor: pointer;
}
.pc-nav-link:hover,
.pc-nav-link[aria-current="page"] {
  color: var(--color-accent);
}

/* — shared — */
.pane {
  max-width: 1040px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4) var(--space-8);
}
.kick {
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent);
  font-weight: 800;
}
.kick-muted {
  color: var(--color-neutral-600);
}
.pc-kick-space {
  margin-bottom: var(--space-2);
}
.text-muted {
  color: color-mix(in srgb, var(--color-text) 55%, transparent);
}
.hr {
  height: 2px;
  border: 0;
  margin: var(--space-4) 0;
  background: var(--color-divider);
}
.btn {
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
  border-radius: 0;
}
.btn svg {
  display: block;
}
.btn-primary {
  background: var(--color-accent);
  color: var(--color-bg);
}
.btn-primary:hover {
  background: var(--color-accent-600);
}
.btn-primary:active {
  background: var(--color-accent-700);
}
.btn-secondary {
  border-color: var(--color-divider);
}
.btn-secondary:hover {
  background: color-mix(in srgb, var(--color-text) 7%, transparent);
}
.btn-secondary:active {
  background: color-mix(in srgb, var(--color-text) 14%, transparent);
}
.pc-btn-big {
  font-size: 17px;
  padding: 15px 24px;
  gap: 10px;
}
.tag {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  letter-spacing: 0.02em;
  padding: 3px 10px;
  border-radius: 0;
}
.tag-outline {
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
}
.pc-accent {
  color: var(--color-accent);
}
.pc-self-start {
  align-self: flex-start;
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
.pc-frame-label {
  margin-left: auto;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 13px;
  color: var(--color-neutral-600);
}
.pc-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-6);
  align-items: start;
}
.pc-card {
  border: 2px solid var(--color-divider);
  background: var(--color-surface);
  padding: var(--space-4);
}
.pc-card-subject {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}
.pc-subject-name {
  font-size: 44px;
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.015em;
  margin: var(--space-3) 0 var(--space-6);
  flex: 1;
}
.pc-card-style {
  border-color: var(--color-accent);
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
  border: 1px solid #d7d3d3;
  margin-bottom: var(--space-3);
}
.pc-settings {
  background: var(--color-text);
  color: var(--color-bg);
  font-weight: 800;
  letter-spacing: 0.06em;
  font-size: 14px;
  padding: 9px 12px;
  margin-bottom: var(--space-3);
}
.pc-style-why {
  font-size: 15px;
  margin: 0;
}
.pc-style-how {
  font-size: 15px;
  margin: var(--space-3) 0 0;
  padding-top: var(--space-3);
  border-top: 2px solid var(--color-divider);
}
.pc-card-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-4);
}
.pc-empty {
  margin-top: var(--space-6);
  border: 2px dashed var(--color-divider);
  padding: var(--space-8) var(--space-6);
  text-align: left;
}
.pc-empty-title {
  font-size: 24px;
  font-weight: 800;
  max-width: 26ch;
}
.pc-empty-sub {
  margin: var(--space-2) 0 0;
}
.pc-learn-link {
  color: var(--color-accent);
  cursor: pointer;
  font-weight: 800;
}

/* — lesson screen — */
.pc-section-kick {
  margin-bottom: var(--space-3);
}
.pc-triangle {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 0;
  border-top: 2px solid var(--color-divider);
  border-left: 2px solid var(--color-divider);
}
.pc-tri-cell {
  border-right: 2px solid var(--color-divider);
  border-bottom: 2px solid var(--color-divider);
  background: var(--color-surface);
}
.pc-tri-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-4);
  cursor: pointer;
}
.pc-tri-name {
  font-size: 22px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.015em;
}
.pc-tri-dial {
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
}
.pc-tri-oncam {
  font-size: 12px;
  color: var(--color-neutral-700);
  border-top: 2px solid var(--color-divider);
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
  border: 2px solid var(--color-divider);
  background: transparent;
  color: var(--color-text);
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 14px;
  padding: 9px 14px;
  cursor: pointer;
  border-radius: 0;
}
.pc-pill:hover {
  background: color-mix(in srgb, var(--color-text) 7%, transparent);
}
.pc-pill--active,
.pc-pill--active:hover {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-bg);
}
.pc-meter {
  background: var(--color-neutral-900);
  color: var(--color-bg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.pc-meter-kick {
  color: var(--color-neutral-500);
}
.pc-verdict {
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
  font-size: 14px;
  color: var(--color-neutral-400);
}
.pc-homework {
  font-size: 13px;
  margin-top: var(--space-3);
}
</style>
