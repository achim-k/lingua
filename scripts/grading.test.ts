import assert from "node:assert/strict";
import { test } from "node:test";
import { grade, norm, wordDiff } from "../src/engine/grading.ts";

test("norm ignores case, punctuation and extra spaces", () => {
  assert.equal(norm("  Olá,  tudo BEM? "), "olá tudo bem");
});

test("grade: exact, accent slip, wrong, alternatives", () => {
  assert.equal(grade("faço", "faço"), 1);
  assert.equal(grade("faco", "faço"), 0.75);
  assert.equal(grade("faz", "faço"), 0);
  assert.equal(grade("pra", ["para", "pra"]), 1);
  assert.equal(grade("", "x"), 0);
});

test("wordDiff scores dictations word by word", () => {
  assert.equal(wordDiff("Eu tomo café.", "eu tomo café").score, 1);
  assert.equal(wordDiff("Eu tomo café.", "eu tomo cafe").score, (1 + 1 + 0.75) / 3);
  assert.equal(wordDiff("Eu tomo café.", "eu").score, 1 / 3);
  assert.ok(wordDiff("Eu tomo café.", "eu tomo cafe").accentSlips);
});

test("grade: umlauts and ß count as small slips", () => {
  assert.equal(grade("Maßnahme", "die Maßnahme".slice(4)), 1);
  assert.equal(grade("Massnahme", "Maßnahme"), 0.75);
  assert.equal(grade("wurde", "würde"), 0.75);
});
