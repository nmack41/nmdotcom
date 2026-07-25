// Shared photo deck: subjects + styles used by /photo_challenge and /blog/photography.
// Every tier is beginner-friendly. The progression changes how much camera
// control a challenge asks the photographer to use, not whether it is "easy"
// or "advanced."
export const STYLE_TIERS = [
  { id: 1, name: "First Frames" },
  { id: 2, name: "Build the Frame" },
  { id: 3, name: "Try One Control" },
  { id: 4, name: "Creative Experiments" },
];

export const STYLES = [
  { name: "Shallow Depth of Field", tier: 3, cat: "Exposure", settings: "A · f/5.6 · 50mm · Auto ISO", why: "A soft background helps one subject stand out.", how: "Set the mode dial to A and ISO to Auto. Zoom to 50mm and choose the lowest f-number available. Get close to your subject and keep the background far away. If the blur is subtle, that is normal with this lens." },
  { name: "Everything Sharp", tier: 3, cat: "Exposure", settings: "A · f/8 · 16mm · Auto ISO", why: "A smaller opening and wide view can keep more of the scene clear.", how: "In daylight, set the mode dial to A, ISO to Auto, f/8, and zoom to 16mm. Include something near and something far. If the shutter drops below 1/60, brace the camera against something steady." },
  { name: "Freeze It", tier: 3, cat: "Exposure", settings: "S · 1/1000s · Auto ISO", why: "A fast shutter can stop an easy-to-see moment of motion.", how: "Try this outside in daylight. Set the mode dial to S, ISO to Auto, and shutter to 1/1000. Photograph a tossed object, running water, or someone jumping. Let the camera handle everything else." },
  { name: "Show the Motion", tier: 3, cat: "Exposure", settings: "S · 1/15s · Auto ISO", why: "A slow shutter turns movement into a visible streak.", how: "Set the mode dial to S, ISO to Auto, and shutter to 1/15. Rest your elbows or the camera on something steady, then photograph movement beside something still. Make several tries; variation is the point." },
  { name: "Panning", tier: 4, cat: "Exposure", settings: "S · 1/60s · Auto ISO", why: "Following a moving subject can make the background flow behind it.", how: "Start with a person walking across your view. Set S mode, Auto ISO, and 1/60. Turn your torso to follow them, press the shutter while moving, and keep following afterward. Once that feels comfortable, try 1/30. A perfectly sharp subject is a bonus, not the requirement." },
  { name: "Silhouette", tier: 3, cat: "Light", settings: "A · Auto ISO · EV −2", why: "Making a bright background darker turns your subject into a simple shape.", how: "Put your subject in front of a bright sky. Use A mode and Auto ISO, then set exposure compensation to −2. Look for a clean outline. If the subject is still bright, move the compensation a little farther toward minus." },
  { name: "Golden Hour", tier: 2, cat: "Light", settings: "Auto or A · sunset −30min", why: "Low sunlight makes it easier to notice direction, warmth, and long shadows.", how: "Go outside during the hour before sunset and leave the camera on Auto if you want. Put the low sun beside your subject instead of directly behind it. Take one photo, move around the subject, and notice how the light changes." },
  { name: "Embrace the Grain", tier: 4, cat: "Light", settings: "A · ISO 3200 · evening", why: "Raising ISO makes a dark scene brighter and shows you what digital grain looks like.", how: "In the evening, use A mode and take one photo with Auto ISO. Then set ISO 3200 and take the same photo again. Zoom in afterward and compare them. Grain is the lesson, not a mistake." },
  { name: "Shoot Into the Light", tier: 4, cat: "Light", settings: "A · Auto ISO · EV +1", why: "Backlight can make bright edges glow around a subject.", how: "Place the sun or another light just behind your subject, without staring at it. Use A mode and Auto ISO, then set exposure compensation to +1. Move slightly until you see a bright rim or flare you like." },
  { name: "Black & White", tier: 2, cat: "Light", settings: "Creative Style: B/W", why: "Removing color makes shape, brightness, and texture easier to notice.", how: "Choose Menu → Creative Style → Black & White. Photograph a simple scene with one bright area and one dark area. Compare it with a color photo of the same scene." },
  { name: "Bokeh Hunt", tier: 4, cat: "Light", settings: "A · f/5.6 · 50mm · Auto ISO", why: "Distant points of light can become soft circles behind a nearby subject.", how: "Find string lights, lamps, or traffic lights in the evening. Use A mode and Auto ISO, zoom to 50mm, and choose the lowest f-number. Focus on something close with the lights far behind it. Small or faint circles still count." },
  { name: "Rule of Thirds", tier: 1, cat: "Composition", settings: "Grid: on", why: "The grid gives you an easy starting place for arranging a photo.", how: "Choose Menu → Custom Settings → Grid Line → Rule of 3rds. Put the main subject or horizon on one of the lines instead of in the exact center. Take a centered version too and compare." },
  { name: "Leading Lines", tier: 2, cat: "Composition", settings: "16mm · follow one line", why: "Edges such as paths, counters, or railings can guide the eye through a photo.", how: "Find one obvious line and move until it points toward your subject. Zoom to 16mm to make nearby lines look stronger. Keep the first attempt simple: one line and one subject." },
  { name: "Fill the Frame", tier: 1, cat: "Composition", settings: "50mm · move closer", why: "Removing distractions makes the subject easier to understand.", how: "Choose an everyday object, zoom to 50mm, and move closer until it nearly fills the picture. Check every edge of the frame before pressing the shutter." },
  { name: "Negative Space", tier: 1, cat: "Composition", settings: "small subject · big empty area", why: "An uncluttered area gives a small subject more visual attention.", how: "Place one small subject against a plain wall, open sky, or empty floor. Leave most of the picture empty. The subject does not need to be a person." },
  { name: "Symmetry", tier: 1, cat: "Composition", settings: "center · level the grid", why: "Matching shapes on both sides make a clear, satisfying composition.", how: "Look for a doorway, window, reflection, or repeated object. Turn on the grid, place the middle on the center line, and make the camera level." },
  { name: "Frame in a Frame", tier: 2, cat: "Composition", settings: "photograph through something", why: "A nearby border can direct attention toward the subject.", how: "Photograph through a doorway, window, railing, or gap between objects. Keep the subject simple and make sure part of the surrounding frame is visible on at least two sides." },
  { name: "Get Low", tier: 1, cat: "Composition", settings: "tilt screen up", why: "A lower viewpoint makes a familiar subject look new.", how: "Flip the screen up and hold the camera around knee height. Photograph an ordinary, stationary subject from below. Stay somewhere stable and clear of traffic." },
  { name: "Get High", tier: 2, cat: "Composition", settings: "tilt screen down", why: "Looking down turns objects into simple shapes and patterns.", how: "Arrange a few safe, everyday objects on a table. Tilt the screen down, hold the camera above them, and photograph straight down. Use a chair only if you can remain safely on the floor." },
  { name: "Meet Manual Mode", tier: 4, cat: "Exposure", settings: "M · copy a working exposure", why: "Manual mode is easier when you begin with settings the camera already proved will work.", how: "First take a well-exposed photo in A mode and note its aperture, shutter speed, and ISO. Switch to M and copy those three values. Take the same photo, then change only the shutter one step darker and one step brighter. You are experimenting, not taking a test." },
];

export const SUBJECTS = [
  "One colorful object",
  "Something you can move",
  "Two objects that belong together",
  "Light through a window",
  "Today's weather",
  "A repeating pattern",
  "A reflection",
  "One rough and one smooth thing",
  "Something being changed",
  "A quiet corner",
  "A small object in a big space",
  "Something you use every day",
  "A hand doing something",
  "One thing near, one thing far",
  "Something ready to be used",
  "Three similar objects",
  "Warm color beside cool color",
  "Something worn or imperfect",
  "A long shadow",
  "Something big beside something small",
];

// The frame stores only the short subject name. This lookup adds enough
// direction for a first-time photographer without complicating saved sessions.
export const SUBJECT_PROMPTS = {
  "One colorful object":
    "Choose one strongly colored object and place it against a simple background.",
  "Something you can move":
    "Try a ball, toy, running water, pet, or person—still or moving both count.",
  "Two objects that belong together":
    "Arrange an obvious pair, such as a cup and spoon, two shoes, or keys and a lock.",
  "Light through a window":
    "Photograph a person, object, or patch of floor lit by a nearby window.",
  "Today's weather":
    "Show the sky, a puddle, wet glass, bright sunlight, or leaves moving in the wind.",
  "A repeating pattern":
    "Find repeated tiles, windows, books, fence posts, or similar shapes.",
  "A reflection":
    "Look in a mirror, window, puddle, screen, or shiny household object.",
  "One rough and one smooth thing":
    "Place two contrasting textures beside each other so both are easy to see.",
  "Something being changed":
    "Try food being mixed, a page being turned, a shoelace being tied, or something under repair.",
  "A quiet corner":
    "Choose one calm, uncluttered spot at home, outside, or at work.",
  "A small object in a big space":
    "Place a toy, cup, chair, or person where plenty of empty space surrounds it.",
  "Something you use every day":
    "Choose a familiar item such as your keys, mug, shoes, bag, or phone.",
  "A hand doing something":
    "Photograph a hand holding, pouring, opening, drawing, or turning a page.",
  "One thing near, one thing far":
    "Line up one nearby object with a second object farther in the background.",
  "Something ready to be used":
    "Try shoes by a door, a mug by the coffeemaker, or a tool waiting on a table.",
  "Three similar objects":
    "Arrange three pieces of fruit, books, containers, toys, or other matching items.",
  "Warm color beside cool color":
    "Place a red, orange, or yellow object beside a blue, green, or purple one.",
  "Something worn or imperfect":
    "Look for a scuffed shoe, chipped paint, wrinkled fabric, or another visible flaw.",
  "A long shadow":
    "Use low sunlight or a lamp to cast an obvious shadow from a simple object.",
  "Something big beside something small":
    "Place two differently sized objects together so their size difference is unmistakable.",
};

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

// Shuffle the five styles inside each tier, then join the tiers in order.
// A roll still feels surprising, but it never deals a later skill before the
// beginner has worked through the earlier ones.
function progressiveStyleIndices(rng = Math.random) {
  return STYLE_TIERS.flatMap(({ id }) => {
    const indices = STYLES.reduce((matches, style, index) => {
      if (style.tier === id) matches.push(index);
      return matches;
    }, []);
    const order = shuffledIndices(indices.length, rng);
    return order.map((index) => indices[index]);
  });
}

export function newSession(rng = Math.random) {
  return {
    styleOrder: progressiveStyleIndices(rng),
    subjectOrder: shuffledIndices(SUBJECTS.length, rng),
    stylePos: -1,
    subjectPos: -1,
    frames: [],
  };
}

// Advance one deck cursor; on exhaustion reshuffle, avoiding a back-to-back
// repeat across the boundary.
function advance(state, orderKey, posKey, n, rng, orderFactory) {
  if (state[posKey] + 1 >= n) {
    const last = state[orderKey][n - 1];
    const order = orderFactory
      ? orderFactory(rng)
      : shuffledIndices(n, rng);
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
  advance(
    state,
    "styleOrder",
    "stylePos",
    STYLES.length,
    rng,
    progressiveStyleIndices
  );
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
  advance(
    state,
    "styleOrder",
    "stylePos",
    STYLES.length,
    rng,
    progressiveStyleIndices
  );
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

function isProgressiveStyleOrder(arr) {
  if (!isPermutation(arr, STYLES.length)) return false;
  const tiers = arr.map((index) => STYLES[index].tier);
  return tiers.every((tier, index) => index === 0 || tier >= tiers[index - 1]);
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
    !isProgressiveStyleOrder(s.styleOrder) ||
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

// The weekly challenge launches 2026-W31 (week of July 27, 2026). Before
// that, treat "this week" as the launch week so the site previews the first
// draw instead of a real-world week nobody is shooting.
export const CHALLENGE_START_WEEK = "2026-W31";

export function currentChallengeWeek(date = new Date()) {
  const week = currentISOWeek(date);
  return week < CHALLENGE_START_WEEK ? CHALLENGE_START_WEEK : week;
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
