import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STYLES,
  SUBJECTS,
  newSession,
  drawFrame,
  redrawSubject,
  redrawStyle,
  currentFrame,
  serializeSession,
  deserializeSession,
} from "../utils/photoDeck.mjs";

// Deterministic rng (mulberry32) so shuffle behavior is reproducible.
function seededRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("drawFrame commits a frame drawn from the decks", () => {
  const rng = seededRng(1);
  const s = newSession(rng);
  assert.equal(currentFrame(s), null);
  drawFrame(s, rng);
  assert.equal(s.frames.length, 1);
  const f = currentFrame(s);
  assert.ok(SUBJECTS.includes(f.subject));
  assert.ok(STYLES.some((st) => st.name === f.style));
});

test("a full roll never repeats a subject or style", () => {
  const rng = seededRng(2);
  const s = newSession(rng);
  for (let i = 0; i < 20; i++) drawFrame(s, rng);
  assert.equal(new Set(s.frames.map((f) => f.subject)).size, 20);
  assert.equal(new Set(s.frames.map((f) => f.style)).size, 20);
});

test("styles progress by tier and shuffle inside each tier", () => {
  const first = newSession(seededRng(20));
  const second = newSession(seededRng(21));
  const tiers = first.styleOrder.map((index) => STYLES[index].tier);

  assert.deepEqual(tiers, [
    1, 1, 1, 1, 1,
    2, 2, 2, 2, 2,
    3, 3, 3, 3, 3,
    4, 4, 4, 4, 4,
  ]);
  assert.notDeepEqual(
    first.styleOrder.slice(0, 5),
    second.styleOrder.slice(0, 5)
  );
});

test("redraws replace the live frame without committing a new one", () => {
  const rng = seededRng(3);
  const s = newSession(rng);
  drawFrame(s, rng);
  const before = { ...currentFrame(s) };
  redrawSubject(s, rng);
  assert.equal(s.frames.length, 1);
  assert.notEqual(currentFrame(s).subject, before.subject);
  assert.equal(currentFrame(s).style, before.style);
  redrawStyle(s, rng);
  assert.equal(s.frames.length, 1);
  assert.notEqual(currentFrame(s).style, before.style);
});

test("redraws consume the deck: draws + redraws stay unique until exhaustion", () => {
  const rng = seededRng(4);
  const s = newSession(rng);
  const seen = [];
  for (let i = 0; i < 10; i++) {
    drawFrame(s, rng);
    seen.push(currentFrame(s).subject);
  }
  for (let i = 0; i < 10; i++) {
    redrawSubject(s, rng);
    seen.push(currentFrame(s).subject);
  }
  assert.equal(new Set(seen).size, 20);
});

test("after exhaustion the deck reshuffles with no back-to-back repeat", () => {
  for (let seed = 10; seed < 40; seed++) {
    const rng = seededRng(seed);
    const s = newSession(rng);
    for (let i = 0; i < 21; i++) drawFrame(s, rng);
    assert.equal(s.frames.length, 21);
    assert.notEqual(s.frames[20].style, s.frames[19].style, `seed ${seed}`);
    assert.notEqual(s.frames[20].subject, s.frames[19].subject, `seed ${seed}`);
  }
});

test("serialize/deserialize roundtrips a session", () => {
  const rng = seededRng(5);
  const s = newSession(rng);
  drawFrame(s, rng);
  drawFrame(s, rng);
  redrawStyle(s, rng);
  const restored = deserializeSession(serializeSession(s));
  assert.deepEqual(restored, s);
});

test("deserializeSession rejects garbage", () => {
  assert.equal(deserializeSession(null), null);
  assert.equal(deserializeSession(""), null);
  assert.equal(deserializeSession("not json"), null);
  assert.equal(deserializeSession('{"frames":"nope"}'), null);
  // orders must be permutations of the deck indices
  const rng = seededRng(6);
  const s = newSession(rng);
  drawFrame(s, rng);
  const tampered = JSON.parse(serializeSession(s));
  tampered.styleOrder[0] = 99;
  assert.equal(deserializeSession(JSON.stringify(tampered)), null);

  const outOfOrder = JSON.parse(serializeSession(s));
  [outOfOrder.styleOrder[0], outOfOrder.styleOrder[19]] = [
    outOfOrder.styleOrder[19],
    outOfOrder.styleOrder[0],
  ];
  assert.equal(deserializeSession(JSON.stringify(outOfOrder)), null);
});
