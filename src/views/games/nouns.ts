import { pick, shuffle } from "../../engine/util.ts";
import type { VocabItem } from "../../types.ts";

export interface Noun {
  article: string;
  /** The noun without its article, as shown in the sprint (notes in brackets kept). */
  noun: string;
  gloss: string;
}

/**
 * Single nouns with a clear article, for the article sprint. Skips pairs ("der Sprecher / die
 * Sprecherin"), and in German phrases or adjective + noun ("die Miete erhöhen", "die künstliche
 * Intelligenz"), where every word but the article would have to be capitalised.
 */
export function nounsFor(words: readonly VocabItem[], articles: readonly string[]): Noun[] {
  const re = new RegExp(`^(${articles.join("|")}) (.+)$`);
  const german = articles.includes("der");
  const out: Noun[] = [];
  for (const w of words) {
    const m = w.term.match(re);
    const article = m?.[1];
    const noun = m?.[2]?.trim();
    if (!article || !noun || noun.includes("/")) continue;
    const core = noun.replace(/\s*\([^)]*\)/g, "").trim();
    if (!core) continue;
    if (german && core.split(/\s+/).some((x) => /^\p{Ll}/u.test(x))) continue;
    out.push({ article, noun, gloss: w.gloss });
  }
  return out;
}

/** The word without a leading article, lower case. */
const bare = (term: string): string =>
  term
    .toLowerCase()
    .replace(/^(der|die|das|o|a|os|as|um|uma) /, "")
    .trim();
const articleOf = (term: string): string => term.toLowerCase().match(/^(der|die|das|o|a|os|as) /)?.[1] ?? "";

/** How much a decoy looks like the target: shared beginning and ending, same article, similar length. */
export function similarity(target: string, other: string): number {
  const a = bare(target);
  const b = bare(other);
  let prefix = 0;
  while (prefix < Math.min(a.length, b.length) && a[prefix] === b[prefix]) prefix++;
  let suffix = 0;
  while (suffix < Math.min(a.length, b.length) - prefix && a.at(-1 - suffix) === b.at(-1 - suffix)) suffix++;
  return (
    prefix * 2 +
    suffix +
    (articleOf(target) && articleOf(target) === articleOf(other) ? 2 : 0) -
    Math.abs(a.length - b.length) * 0.3
  );
}

/** Decoys for a target: random at first, drawn from the most similar words as `level` goes to 1. */
export function decoys(target: VocabItem, words: readonly VocabItem[], level: number, n: number): VocabItem[] {
  const others = words.filter((w) => w !== target);
  const ranked = shuffle(others).sort((x, y) => similarity(target.term, y.term) - similarity(target.term, x.term));
  const pool = Math.max(n, Math.round(ranked.length * (1 - Math.min(1, level) * 0.95)));
  return pick(ranked.slice(0, pool), n);
}
