import assert from "node:assert/strict";
import { test } from "node:test";
import { genderFromName, speakerGenders } from "../src/engine/gender.ts";

test("genderFromName: first names, titles and role nouns", () => {
  assert.equal(genderFromName("Marina"), "f");
  assert.equal(genderFromName("Dr. Martin Albers, Leiter einer Gedenkstätte"), "m");
  assert.equal(genderFromName("Frau Petrović"), "f");
  assert.equal(genderFromName("Herr Brückner"), "m");
  assert.equal(genderFromName("Moderatorin"), "f");
  assert.equal(genderFromName("Moderator"), "m");
  assert.equal(genderFromName("Locutora"), "f");
  assert.equal(genderFromName("Dr. Lange"), null);
});

test("speakerGenders: uses the intro and dialogue, and explicit genders win", () => {
  const lines = [
    { s: "Moderator", t: "Frau Dr. Lange, Sie plädieren für hundertdreißig." },
    { s: "Dr. Lange", t: "Ja." },
    { s: "Turista", t: "Com licença!" },
  ];
  const g = speakerGenders(lines, "Um turista pede direções.");
  assert.equal(g.get("Dr. Lange"), "f");
  assert.equal(g.get("Turista"), "m");
  assert.equal(speakerGenders(lines, "", { Turista: "f" }).get("Turista"), "f");
});
