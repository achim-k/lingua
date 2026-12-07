/**
 * Spaced repetition (Leitner boxes). Pure functions, no DOM or storage, so they can be unit tested.
 *
 * A card is either a vocabulary item ("v:<lesson>:<index>") or an exercise the learner got wrong
 * ("x:<ref>", where ref is "<lesson>:<index>" or "c<unit>:<index>"). A right answer in review moves
 * the card up one box and pushes its next review further out; a wrong answer sends it back to box 0.
 */

export interface Card {
  /** 0 = new or just missed. */
  box: number;
  /** Next review date, YYYY-MM-DD. */
  due: string;
}

export type Deck = Record<string, Card>;

/** Days until the next review after a right answer, by the box the card moves into. */
export const INTERVALS: readonly number[] = [0, 1, 3, 7, 16, 35, 80, 150];

export const vocabKey = (lesson: number, index: number): string => `v:${lesson}:${index}`;
export const exerciseKey = (ref: string): string => `x:${ref}`;
export const isVocabKey = (key: string): boolean => key.startsWith("v:");

/** Parses "YYYY-MM-DD" as a local date and adds whole days. */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  const date = new Date(y ?? 1970, (m ?? 1) - 1, (d ?? 1) + n);
  const p = (x: number) => String(x).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** Card state after one review. */
export function answer(card: Card, correct: boolean, today: string): Card {
  if (!correct) return { box: 0, due: addDays(today, 1) };
  const box = Math.min(card.box + 1, INTERVALS.length - 1);
  return { box, due: addDays(today, INTERVALS[box] ?? 1) };
}

/** A missed exercise: due today, so it can be practised straight away. */
export function addMistake(deck: Deck, ref: string, today: string): void {
  deck[exerciseKey(ref)] = { box: 0, due: today };
}

/** New vocabulary from a finished lesson: first review tomorrow. Existing cards keep their schedule. */
export function addVocab(deck: Deck, lesson: number, count: number, today: string): void {
  for (let i = 0; i < count; i++) {
    const key = vocabKey(lesson, i);
    if (!deck[key]) deck[key] = { box: 0, due: addDays(today, 1) };
  }
}

/** Keys of all cards due on or before today, most overdue first, then lowest box. */
export function dueKeys(deck: Deck, today: string): string[] {
  return Object.entries(deck)
    .filter(([, c]) => c.due <= today)
    .sort(([, a], [, b]) => (a.due === b.due ? a.box - b.box : a.due < b.due ? -1 : 1))
    .map(([k]) => k);
}
