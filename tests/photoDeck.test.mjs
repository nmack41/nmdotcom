import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STYLE_TIERS,
  STYLES,
  SUBJECTS,
  SUBJECT_PROMPTS,
  weeklyDraw,
  currentISOWeek,
} from "../utils/photoDeck.mjs";

test("deck integrity: 20 subjects and 20 styles", () => {
  assert.equal(SUBJECTS.length, 20);
  assert.equal(Object.keys(SUBJECT_PROMPTS).length, SUBJECTS.length);
  assert.equal(STYLES.length, 20);
  for (const subject of SUBJECTS) {
    assert.equal(typeof SUBJECT_PROMPTS[subject], "string");
    assert.ok(SUBJECT_PROMPTS[subject].length > 0);
  }
  for (const s of STYLES) {
    assert.equal(typeof s.name, "string");
    assert.equal(typeof s.settings, "string");
    assert.ok(STYLE_TIERS.some((tier) => tier.id === s.tier));
  }
  for (const tier of STYLE_TIERS) {
    assert.equal(
      STYLES.filter((style) => style.tier === tier.id).length,
      5
    );
  }
});

test("weeklyDraw is deterministic for the same week", () => {
  assert.deepEqual(weeklyDraw("2026-W29"), weeklyDraw("2026-W29"));
});

test("weeklyDraw returns entries from the decks", () => {
  const d = weeklyDraw("2026-W29");
  assert.ok(SUBJECTS.includes(d.subject));
  assert.ok(STYLES.some((s) => s.name === d.style.name));
});

test("weeklyDraw varies across weeks", () => {
  const draws = Array.from({ length: 10 }, (_, i) =>
    weeklyDraw(`2026-W${String(i + 20).padStart(2, "0")}`)
  );
  assert.ok(new Set(draws.map((d) => d.subject)).size > 1);
  assert.ok(new Set(draws.map((d) => d.style.name)).size > 1);
});

test("currentISOWeek formats and computes correctly", () => {
  // Dates constructed via Date.UTC so this test is timezone-independent,
  // matching currentISOWeek's own UTC-based reading of its input.
  // 2026-07-16 falls in ISO week 29 of 2026
  assert.equal(currentISOWeek(new Date(Date.UTC(2026, 6, 16))), "2026-W29");
  // Monday of that week
  assert.equal(currentISOWeek(new Date(Date.UTC(2026, 6, 13))), "2026-W29");
  // Year boundary: 2026 has 53 ISO weeks; Jan 1 2027 (a Friday) belongs to 2026-W53
  assert.equal(currentISOWeek(new Date(Date.UTC(2027, 0, 1))), "2026-W53");
});
