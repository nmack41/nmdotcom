import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { HERO, CONNECT, SECTIONS } from "../utils/trainingAppPage.mjs";

const shots = SECTIONS.flatMap((s) => s.shots);

test("sections are athletes then coaches", () => {
  assert.deepEqual(
    SECTIONS.map((s) => s.id),
    ["athletes", "coaches"]
  );
});

test("every screenshot file exists", () => {
  for (const { src } of shots) {
    assert.ok(src.startsWith("/training_app/"), src);
    assert.ok(fs.existsSync(new URL("../public" + src, import.meta.url)), src);
  }
});

test("every screenshot has real alt text", () => {
  for (const { alt } of shots) assert.ok(alt.trim().length >= 15, alt);
});

test("kinds match the manifest", () => {
  for (const { src, kind } of shots) {
    const file = src.split("/").pop();
    assert.equal(kind, file.startsWith("app-") ? "phone" : "desktop", src);
    assert.ok(file.startsWith("app-") || file.startsWith("portal-"), src);
  }
});

test("portal captions say demo account", () => {
  for (const s of shots.filter((s) => s.kind === "desktop"))
    assert.match(s.caption, /demo account/i);
});

test("copy has no call to action or unsupported claim", () => {
  const text = JSON.stringify({ HERO, CONNECT, SECTIONS });
  assert.doesNotMatch(
    text,
    /download|sign up|app store|google play|get started|\bai\b|guarantee/i
  );
});

test("status line is verbatim", () => {
  assert.equal(HERO.status, "Currently in a private pilot.");
});
