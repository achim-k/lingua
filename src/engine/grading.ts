import type { Answer } from "../types.ts";
import { esc } from "./util.ts";

/** Lowercase, unify apostrophes, drop punctuation, collapse spaces. */
export const norm = (s: string): string =>
  s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[.,!?¡¿;:"“”«»()…–—-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Remove diacritics (ä → a, ç → c) and spell ß as ss, so these count as small slips. */
export const noAccents = (s: string): string => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");

export const alternatives = (a: Answer): readonly string[] => (typeof a === "string" ? [a] : a);
export const firstAnswer = (a: Answer): string => alternatives(a)[0] ?? "";

/** 1 = exact, 0.75 = right apart from accents, 0 = wrong. */
export function grade(input: string, answer: Answer): number {
  const n = norm(input);
  if (!n) return 0;
  const alts = alternatives(answer).map(norm);
  if (alts.includes(n)) return 1;
  if (alts.some((a) => noAccents(a) === noAccents(n))) return 0.75;
  return 0;
}

export interface DiffResult {
  /** 0..1 share of target words typed correctly (accent slips count 0.75). */
  score: number;
  /** Target text as HTML, each word marked ok or miss. */
  html: string;
  accentSlips: boolean;
}

/** Word-level comparison for dictations (longest common subsequence, accent-insensitive). */
export function wordDiff(target: string, typed: string): DiffResult {
  const T = target.split(/\s+/).filter(Boolean);
  const U = norm(typed).split(" ").filter(Boolean);
  const tn = T.map((w) => noAccents(norm(w)));
  const un = U.map(noAccents);
  const L: number[][] = Array.from({ length: T.length + 1 }, () => new Array<number>(U.length + 1).fill(0));
  const at = (i: number, j: number): number => L[i]?.[j] ?? 0;
  for (let i = T.length - 1; i >= 0; i--) {
    for (let j = U.length - 1; j >= 0; j--) {
      const row = L[i] as number[];
      row[j] = tn[i] === un[j] ? at(i + 1, j + 1) + 1 : Math.max(at(i + 1, j), at(i, j + 1));
    }
  }
  const hit = new Array<boolean>(T.length).fill(false);
  const exact = new Array<boolean>(T.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < T.length && j < U.length) {
    if (tn[i] === un[j]) {
      hit[i] = true;
      exact[i] = norm(T[i] ?? "") === U[j];
      i++;
      j++;
    } else if (at(i + 1, j) >= at(i, j + 1)) i++;
    else j++;
  }
  const real = T.filter((w) => norm(w)).length || 1;
  let pts = 0;
  T.forEach((w, k) => {
    if (norm(w) && hit[k]) pts += exact[k] ? 1 : 0.75;
  });
  return {
    score: Math.min(1, pts / real),
    html: T.map((w, k) => `<span class="${hit[k] ? "ok" : "miss"}">${esc(w)}</span>`).join(" "),
    accentSlips: T.some((w, k) => hit[k] && !exact[k] && norm(w) !== ""),
  };
}
