// Shared photo deck: subjects + styles used by /photo_challenge and /blog/photography.
export const STYLES = [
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

export const SUBJECTS = ["One dominant color", "Something mid-motion", "A story in two frames", "The space between people", "Weather in progress", "Pattern & repetition", "A stranger's world", "Hard vs. soft", "Something mid-change", "A quiet corner", "Tiny against vast", "The unnoticed everyday", "One small gesture", "Near to far", "Something waiting", "A collection of things", "Warm vs. cold", "Beautifully imperfect", "The last light of day", "A sense of scale"];

// ── Deck session: a "roll of film" of committed draws ──────────────────────
// A session walks two independently shuffled decks so nothing repeats until a
// deck is exhausted, and keeps every committed frame as history. rng is
// injectable for tests; state is a plain JSON-safe object so it can persist.

function shuffledIndices(n, rng = Math.random) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newSession(rng = Math.random) {
  return {
    styleOrder: shuffledIndices(STYLES.length, rng),
    subjectOrder: shuffledIndices(SUBJECTS.length, rng),
    stylePos: -1,
    subjectPos: -1,
    frames: [],
  };
}

// Advance one deck cursor; on exhaustion reshuffle, avoiding a back-to-back
// repeat across the boundary.
function advance(state, orderKey, posKey, n, rng) {
  if (state[posKey] + 1 >= n) {
    const last = state[orderKey][n - 1];
    const order = shuffledIndices(n, rng);
    if (n > 1 && order[0] === last) {
      const j = 1 + Math.floor(rng() * (n - 1));
      [order[0], order[j]] = [order[j], order[0]];
    }
    state[orderKey] = order;
    state[posKey] = 0;
  } else {
    state[posKey] += 1;
  }
}

function pick(state) {
  return {
    subject: SUBJECTS[state.subjectOrder[state.subjectPos]],
    style: STYLES[state.styleOrder[state.stylePos]].name,
  };
}

export function currentFrame(state) {
  return state.frames.length ? state.frames[state.frames.length - 1] : null;
}

export function drawFrame(state, rng = Math.random) {
  advance(state, "styleOrder", "stylePos", STYLES.length, rng);
  advance(state, "subjectOrder", "subjectPos", SUBJECTS.length, rng);
  state.frames.push(pick(state));
}

export function redrawSubject(state, rng = Math.random) {
  if (!state.frames.length) return;
  advance(state, "subjectOrder", "subjectPos", SUBJECTS.length, rng);
  state.frames[state.frames.length - 1] = pick(state);
}

export function redrawStyle(state, rng = Math.random) {
  if (!state.frames.length) return;
  advance(state, "styleOrder", "stylePos", STYLES.length, rng);
  state.frames[state.frames.length - 1] = pick(state);
}

export function serializeSession(state) {
  return JSON.stringify(state);
}

function isPermutation(arr, n) {
  return (
    Array.isArray(arr) &&
    arr.length === n &&
    new Set(arr).size === n &&
    arr.every((v) => Number.isInteger(v) && v >= 0 && v < n)
  );
}

export function deserializeSession(json) {
  if (typeof json !== "string" || !json) return null;
  let s;
  try {
    s = JSON.parse(json);
  } catch {
    return null;
  }
  if (
    !s ||
    typeof s !== "object" ||
    !isPermutation(s.styleOrder, STYLES.length) ||
    !isPermutation(s.subjectOrder, SUBJECTS.length) ||
    !Number.isInteger(s.stylePos) ||
    s.stylePos < -1 ||
    s.stylePos >= STYLES.length ||
    !Number.isInteger(s.subjectPos) ||
    s.subjectPos < -1 ||
    s.subjectPos >= SUBJECTS.length ||
    !Array.isArray(s.frames) ||
    !s.frames.every(
      (f) =>
        f &&
        SUBJECTS.includes(f.subject) &&
        STYLES.some((st) => st.name === f.style)
    )
  ) {
    return null;
  }
  return {
    styleOrder: s.styleOrder,
    subjectOrder: s.subjectOrder,
    stylePos: s.stylePos,
    subjectPos: s.subjectPos,
    frames: s.frames.map((f) => ({ subject: f.subject, style: f.style })),
  };
}

// "YYYY-Www" ISO 8601 week for a date (weeks start Monday; week 1 contains the first Thursday).
export function currentISOWeek(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function hashWeek(week, salt) {
  let h = salt;
  for (let i = 0; i < week.length; i++) {
    h = (h * 31 + week.charCodeAt(i)) >>> 0;
  }
  return h;
}

// Deterministic subject+style pair for an ISO week string.
// Different salts so subject and style indices don't move in lockstep.
export function weeklyDraw(week) {
  return {
    subject: SUBJECTS[hashWeek(week, 7) % SUBJECTS.length],
    style: STYLES[hashWeek(week, 13) % STYLES.length],
  };
}
