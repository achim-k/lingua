/** What the word games share: their word pool, best scores, and the start / game-over screens. */
import { courseHref, ui } from "../../engine/active.ts";
import { store } from "../../engine/storage.ts";
import { $, esc, shuffle } from "../../engine/util.ts";
import type { Course, VocabItem } from "../../types.ts";

export type GameId = "sprint" | "blitz";

/**
 * Words from the finished lessons plus the first unfinished one, so the games work from day one.
 * If that gives too few (`enough` says no), later lessons are added one by one.
 * One entry per term and per meaning, so a decoy can never also be right.
 */
export async function gameWords(
  course: Course,
  enough: (words: VocabItem[]) => boolean = () => true,
): Promise<VocabItem[]> {
  const seen = new Set<string>();
  const words: VocabItem[] = [];
  let reachedOpen = false;
  for (const l of course.lessons) {
    if (reachedOpen && enough(words)) break;
    if (!store.progress.items[`l${l.id}`]) reachedOpen = true;
    for (const v of (await course.loadLesson(l.id)).vocab) {
      const gloss = `g:${v.gloss.toLowerCase()}`;
      const term = `t:${v.term.toLowerCase()}`;
      if (seen.has(gloss) || seen.has(term)) continue;
      seen.add(gloss);
      seen.add(term);
      words.push(v);
    }
  }
  return words;
}

export const bestScore = (id: GameId): number => store.progress.best[id] ?? 0;

/** Stores the score if it beats the best one. Returns true for a new best. */
export function saveScore(id: GameId, score: number): boolean {
  if (score <= bestScore(id)) return false;
  store.progress.best[id] = score;
  store.saveProgress();
  return true;
}

/** Draws items in shuffled rounds, never the same item twice in a row. */
export function deck<T>(items: readonly T[]): () => T {
  let pile: T[] = [];
  let last: T | undefined;
  return () => {
    if (!pile.length) {
      pile = shuffle(items);
      if (pile.length > 1 && pile.at(-1) === last) pile.unshift(pile.pop() as T);
    }
    last = pile.pop() as T;
    return last;
  };
}

/** Points multiplier for a streak: x1, then one step up every `every` right answers, at most x5. */
export const multiplier = (streak: number, every: number): number => Math.min(5, 1 + Math.floor(streak / every));

export interface GameScreen {
  /** The play field. */
  field: HTMLElement;
  hud: HTMLElement;
  showStart(onStart: () => void): void;
  showEnd(opts: { score: number; lines: string[]; onAgain: () => void }): void;
  hideOverlay(): void;
}

/** Renders the game page: HUD row, play field, and an overlay for the start and end screens. */
export function gameScreen(opts: { id: GameId; title: string; intro: string; icon: string }): GameScreen {
  const t = ui();
  $("#view").innerHTML = `<div class="game">
      <div class="game-hud"></div>
      <div class="game-field"></div>
      <div class="game-overlay" hidden></div>
    </div>`;
  const overlay = $(".game-overlay");
  const show = (html: string) => {
    overlay.innerHTML = html;
    overlay.hidden = false;
    window.scrollTo(0, 0);
  };
  return {
    field: $(".game-field"),
    hud: $(".game-hud"),
    hideOverlay: () => {
      overlay.hidden = true;
    },
    showStart(onStart) {
      const best = bestScore(opts.id);
      show(`<div class="game-logo" aria-hidden="true">${opts.icon}</div><h2>${esc(opts.title)}</h2>
        <p>${esc(opts.intro)}</p>
        ${best ? `<p class="muted">${esc(t.gameBest(best))}</p>` : ""}
        <button type="button" class="btn sun" id="go">${esc(t.gamePlay)}</button>
        <p class="muted small">${esc(t.gameKeys)}</p>`);
      const go = $<HTMLButtonElement>("#go", overlay);
      go.onclick = onStart;
      go.focus();
    },
    showEnd({ score, lines, onAgain }) {
      const newBest = saveScore(opts.id, score);
      show(`<h2>${esc(t.gameOver)}</h2>
        <div class="big">${score}</div>
        <p class="muted">${esc(newBest ? t.gameNewBest : t.gameBest(bestScore(opts.id)))}</p>
        ${lines.map((l) => `<p>${l}</p>`).join("")}
        <div class="row"><button type="button" class="btn sun" id="again">${esc(t.playAgain)}</button>
        <a class="btn ghost" href="${courseHref()}">${esc(t.backToCourse)}</a></div>`);
      const again = $<HTMLButtonElement>("#again", overlay);
      again.onclick = onAgain;
      again.focus();
    },
  };
}

/**
 * Number keys (1, 2, 3…) press the answer buttons while the game's field is on screen.
 * Removes itself when the page changes.
 */
export function numberKeys(field: HTMLElement, buttons: () => HTMLButtonElement[]): void {
  const onKey = (e: KeyboardEvent) => {
    if (!field.isConnected) {
      document.removeEventListener("keydown", onKey);
      return;
    }
    const n = Number(e.key);
    if (!Number.isInteger(n) || n < 1 || e.metaKey || e.ctrlKey || e.altKey) return;
    const b = buttons()[n - 1];
    if (b && !b.disabled) {
      e.preventDefault();
      b.click();
    }
  };
  document.addEventListener("keydown", onKey);
}
