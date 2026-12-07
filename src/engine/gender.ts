import type { DialogueLine } from "../types.ts";

export type Gender = "f" | "m";

/** First names and role nouns that mark a speaker as female or male (lower case). */
const FEMALE = new Set(
  [
    // German first names
    "anna anke claudia eva hannah helga ines jana katrin lea lena leonie miriam mira olena petra sabine lucía",
    // Portuguese first names
    "ana beatriz bia camila carla clara débora fernanda helena isabela júlia letícia lúcia mari marina patrícia paula renata simone sofia",
    // Portuguese role nouns
    "amiga apresentadora avó farmacêutica funcionária locutora mãe médica moradora professora tia senhora",
  ]
    .join(" ")
    .split(" "),
);
const MALE = new Set(
  [
    // German first names
    "ahmet benjamin daniel felix jan jonas kai martin murat peter stefan thomas tim tobias wilhelm",
    // Portuguese first names
    "bruno carlos diego felipe gustavo henrique léo lucas marcelo paulo rafael ricardo rodrigo thiago vinícius",
    // German role nouns (masculine forms)
    "arzt berater jäger kommentator lehrer leiter moderator nachrichtensprecher professor referent reporter sprecher wildbiologe",
    // Portuguese role nouns
    "amigo avô corretor entrevistador funcionário locutor médico pai professor senhor tio",
  ]
    .join(" ")
    .split(" "),
);

const words = (s: string): string[] =>
  s
    .toLowerCase()
    .split(/[\s,.;:()]+/)
    .filter(Boolean);

/** Gender from the speaker label alone: names, titles (Frau, Herr) and role nouns. */
export function genderFromName(name: string): Gender | null {
  const w = words(name);
  if (w.includes("frau")) return "f";
  if (w.includes("herr")) return "m";
  for (const x of w) {
    if (FEMALE.has(x)) return "f";
    if (MALE.has(x)) return "m";
  }
  // German feminine role nouns: Moderatorin, Sprecherin, Referentin, Bürgermeisterin…
  return w.some((x) => x.length >= 6 && x.endsWith("in")) ? "f" : null;
}

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Gender from the surrounding text: "Um repórter entrevista uma moradora", "Frau Dr. Lange, Sie…",
 * "Herr Professor Wendt". Looks for an article or title right before the label's last word.
 */
function genderFromContext(name: string, context: string): Gender | null {
  const last = words(name).at(-1);
  if (!last || last.length < 3) return null;
  const re = new RegExp(
    `(?:^|[^\\p{L}])(um|uma|o|a|do|da|ao|à|pelo|pela|no|na|ein|eine|einen|einem|einer|der|die|frau|herr|herrn)\\s+(?:(?:dr\\.?|prof\\.?|professor|professorin)\\s+)*${escapeRe(last)}(?![\\p{L}])`,
    "giu",
  );
  let f = 0;
  let m = 0;
  for (const match of context.matchAll(re)) {
    const art = match[1]?.toLowerCase() ?? "";
    if (["uma", "a", "da", "à", "pela", "na", "eine", "einer", "frau", "die"].includes(art)) f++;
    else if (["um", "o", "do", "ao", "pelo", "no", "ein", "einen", "einem", "der", "herr", "herrn"].includes(art)) m++;
  }
  // "die"/"der"/"einer" are ambiguous (plural, genitive, dative); only trust a clear majority.
  if (f > m) return "f";
  if (m > f) return "m";
  return null;
}

/**
 * Works out a gender for every speaker of a dialogue: explicit `genders` first, then the speaker's
 * label, then the intro and the dialogue itself. Speakers left unknown are null.
 */
export function speakerGenders(
  lines: readonly DialogueLine[],
  intro = "",
  genders: Readonly<Record<string, Gender>> = {},
): Map<string, Gender | null> {
  const context = `${intro.replace(/<[^>]*>/g, " ")} ${lines.map((l) => l.t).join(" ")}`;
  const out = new Map<string, Gender | null>();
  for (const { s } of lines) {
    if (out.has(s)) continue;
    out.set(s, genders[s] ?? genderFromName(s) ?? genderFromContext(s, context));
  }
  return out;
}
