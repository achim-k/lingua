/**
 * 60-second blitz: an English meaning and four words. A right answer adds 2 seconds, a wrong one
 * takes 5 away; a streak multiplies the points. The longer the run, the more the decoys look like
 * the right word (same start, same article, similar length).
 */
import { ui } from "../../engine/active.ts";
import { $, $$, esc, shuffle } from "../../engine/util.ts";
import type { Course, VocabItem } from "../../types.ts";
import { decoys } from "./nouns.ts";
import { deck, gameScreen, gameWords, multiplier, numberKeys } from "./shared.ts";

const CLOCK = { start: 60, right: 2, wrong: 5 };
const OPTIONS = 4;
/** Streak length per multiplier step. */
const STEP = 4;
/** Right answers until the decoys are as similar as they get. */
const HARDEST_AT = 20;
/** Fewer words than this from the lessons so far: take the next lessons' words too. */
const MIN_WORDS = 16;

/** Whole seconds left, rounded up, as m:ss. */
const clock = (s: number): string => {
  const whole = Math.ceil(s);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

export async function playBlitz(course: Course): Promise<void> {
  const t = ui();
  $("#view").innerHTML = `<p class="loading">${esc(t.loading)}</p>`;
  const words = await gameWords(course, (w) => w.length >= MIN_WORDS);
  const screen = gameScreen({ id: "blitz", title: t.blitz, intro: t.blitzSub, icon: "⏱" });
  const { field, hud } = screen;
  if (words.length < OPTIONS + 2) {
    field.innerHTML = `<p class="notice">${esc(t.gameNoWords)}</p>`;
    return;
  }

  field.innerHTML = `<div class="blitz-card">
      <div class="timebar" aria-hidden="true"><i></i></div>
      <div class="blitz-gloss"></div>
      <div class="blitz-delta" aria-hidden="true"></div>
    </div>
    <div class="game-answers cols-1" lang="${esc(course.lang)}"></div>`;
  const glossEl = $(".blitz-gloss", field);
  const delta = $(".blitz-delta", field);
  const bar = $<HTMLElement>(".timebar i", field);
  const answers = $(".game-answers", field);
  numberKeys(field, () => $$<HTMLButtonElement>(".game-btn", answers));

  const next = deck(words);
  let target: VocabItem = next();
  let score = 0;
  let streak = 0;
  let right = 0;
  let wrong = 0;
  let timeLeft: number = CLOCK.start;
  let last = 0;
  let frame = 0;
  let running = false;
  let waiting = false;

  const drawHud = () => {
    const m = multiplier(streak, STEP);
    hud.innerHTML = `<span class="hud-clock${timeLeft < 10 ? " low" : ""}">⏱ ${clock(timeLeft)}</span>
      <span class="hud-streak">${esc(t.gameStreak)} <b>${streak}</b>${m > 1 ? ` <span class="mult">x${m}</span>` : ""}</span>
      <span class="score">${score}</span>`;
  };

  const flash = (text: string, good: boolean) => {
    delta.textContent = text;
    delta.className = `blitz-delta show ${good ? "good" : "bad"}`;
    setTimeout(() => {
      delta.className = "blitz-delta";
    }, 600);
  };

  const showRound = () => {
    waiting = false;
    target = next();
    glossEl.textContent = target.gloss;
    const options = shuffle([target, ...decoys(target, words, right / HARDEST_AT, OPTIONS - 1)]);
    answers.innerHTML = options
      .map(
        (w, i) =>
          `<button type="button" class="game-btn"${w === target ? " data-ok" : ""}><kbd>${i + 1}</kbd>${esc(w.term)}</button>`,
      )
      .join("");
    $$<HTMLButtonElement>(".game-btn", answers).forEach((b, i) => {
      const w = options[i];
      b.onclick = () => w && answer(b, w);
    });
  };

  const answer = (b: HTMLButtonElement, w: VocabItem) => {
    if (!running || waiting) return;
    waiting = true;
    const buttons = $$<HTMLButtonElement>(".game-btn", answers);
    for (const x of buttons) x.disabled = true;
    if (w === target) {
      score += 10 * multiplier(streak, STEP);
      streak++;
      right++;
      timeLeft += CLOCK.right;
      b.classList.add("right");
      flash(`+${CLOCK.right}s`, true);
      drawHud();
      setTimeout(() => running && showRound(), 220);
    } else {
      streak = 0;
      wrong++;
      timeLeft -= CLOCK.wrong;
      b.classList.add("wrong");
      // Show the right one, then move on.
      for (const x of buttons) if (x.hasAttribute("data-ok")) x.classList.add("right");
      flash(`−${CLOCK.wrong}s`, false);
      drawHud();
      setTimeout(() => running && showRound(), 900);
    }
  };

  const tick = (now: number) => {
    if (!running || !field.isConnected) return;
    // Clamp the step so a hidden tab doesn't eat the clock in one go.
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    timeLeft -= dt;
    bar.style.width = `${Math.min(100, (timeLeft / CLOCK.start) * 100)}%`;
    bar.classList.toggle("low", timeLeft < 10);
    if (timeLeft <= 0) {
      timeLeft = 0;
      running = false;
      drawHud();
      for (const x of $$<HTMLButtonElement>(".game-btn", answers)) x.disabled = true;
      const total = right + wrong;
      screen.showEnd({
        score,
        lines: [esc(t.blitzResult(right, total))],
        onAgain: start,
      });
      return;
    }
    // Redraw the clock once per second.
    if (Math.ceil(timeLeft) !== Math.ceil(timeLeft + dt)) drawHud();
    frame = requestAnimationFrame(tick);
  };

  function start(): void {
    screen.hideOverlay();
    score = 0;
    streak = 0;
    right = 0;
    wrong = 0;
    timeLeft = CLOCK.start;
    last = 0;
    running = true;
    drawHud();
    showRound();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  drawHud();
  screen.showStart(start);
}
