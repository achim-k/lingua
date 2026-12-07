import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, addMistake, addVocab, answer, dueKeys, INTERVALS } from "../src/engine/srs.ts";

test("addDays crosses month and year ends", () => {
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
  assert.equal(addDays("2026-02-28", 1), "2026-03-01");
});

test("a right answer moves the card up a box, a wrong one resets it", () => {
  const today = "2026-12-05";
  let card = { box: 0, due: today };
  card = answer(card, true, today);
  assert.deepEqual(card, { box: 1, due: addDays(today, INTERVALS[1] ?? 0) });
  card = answer(card, true, today);
  assert.deepEqual(card, { box: 2, due: addDays(today, INTERVALS[2] ?? 0) });
  card = answer(card, false, today);
  assert.deepEqual(card, { box: 0, due: "2026-12-06" });
  for (let i = 0; i < 20; i++) card = answer(card, true, today);
  assert.equal(card.box, INTERVALS.length - 1);
});

test("mistakes are due today, new vocabulary tomorrow, existing cards keep their schedule", () => {
  const deck = {};
  addMistake(deck, "3:4", "2026-12-05");
  addVocab(deck, 1, 2, "2026-12-05");
  assert.deepEqual(dueKeys(deck, "2026-12-05"), ["x:3:4"]);
  assert.deepEqual(dueKeys(deck, "2026-12-06").sort(), ["v:1:0", "v:1:1", "x:3:4"]);
  const moved = { "v:1:0": { box: 4, due: "2027-01-01" } };
  addVocab(moved, 1, 1, "2026-12-05");
  assert.deepEqual(moved["v:1:0"], { box: 4, due: "2027-01-01" });
});
