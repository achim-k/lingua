import assert from "node:assert/strict";
import { test } from "node:test";
import type { VocabItem } from "../src/types.ts";
import { decoys, nounsFor, similarity } from "../src/views/games/nouns.ts";

const v = (term: string, gloss = term): VocabItem => ({ term, gloss }) as VocabItem;

test("nounsFor: single nouns with their article, no pairs or phrases", () => {
  const de = nounsFor(
    [
      v("der Tisch", "table"),
      v("die Miete erhöhen"),
      v("die künstliche Intelligenz"),
      v("der Sprecher / die Sprecherin"),
      v("das Grundgesetz (GG)", "basic law"),
      v("die Vereinten Nationen"),
      v("erhöhen"),
    ],
    ["der", "die", "das"],
  );
  assert.deepEqual(
    de.map((n) => `${n.article} ${n.noun}`),
    ["der Tisch", "das Grundgesetz (GG)", "die Vereinten Nationen"],
  );
  assert.equal(de[0]?.gloss, "table");
  const pt = nounsFor([v("a casa"), v("o aluguel"), v("os livros"), v("alugar")], ["o", "a"]);
  assert.deepEqual(
    pt.map((n) => n.article),
    ["a", "o"],
  );
});

test("similarity: shared start and article count most", () => {
  assert.ok(similarity("die Miete", "die Mitte") > similarity("die Miete", "der Hund"));
  assert.ok(similarity("die Lösung", "die Lage") > similarity("die Lösung", "das Lager"));
});

test("decoys: never the target, the right count, the most similar at full level", () => {
  const words = ["die Miete", "die Mitte", "die Mieter", "der Hund", "das Auto", "die Katze", "der Baum"].map((t) =>
    v(t),
  );
  const target = words[0] as VocabItem;
  for (let i = 0; i < 20; i++) {
    const d = decoys(target, words, Math.random(), 3);
    assert.equal(d.length, 3);
    assert.ok(!d.includes(target));
    assert.equal(new Set(d).size, 3);
  }
  const hard = decoys(target, words, 1, 2).map((w) => w.term);
  assert.deepEqual(hard.sort(), ["die Mieter", "die Mitte"]);
});
