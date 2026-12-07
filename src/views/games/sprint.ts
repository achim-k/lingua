/**
 * Article sprint: a noun without its article; tap der / die / das (o / a) before the time bar runs
 * out. Every right answer shortens the time a little; a streak multiplies the points. One mistake or
 * running out of time ends the run.
 */
import { ui } from "../../engine/active.ts";
import { $, $$, esc } from "../../engine/util.ts";
import type { Course } from "../../types.ts";
import { nounsFor } from "./nouns.ts";
import { deck, gameScreen, gameWords, multiplier, numberKeys } from "./shared.ts";

/** Seconds per word: at the start, at the fastest, and the factor after each right answer. */
const TIME = { start: 4, min: 1.3, factor: 0.95 };
/** Streak length per multiplier step. */
const STEP = 5;
/** Fewer nouns than this from the lessons so far: take the next lessons' nouns too. */
const MIN_NOUNS = 12;

export async function playSprint(course: Course): Promise<void> {
  const t = ui();
  const articles = course.articles ?? [];
  $("#view").innerHTML = `<p class="loading">${esc(t.loading)}</p>`;
  const nouns = nounsFor(await gameWords(course, (w) => nounsFor(w, articles).length >= MIN_NOUNS), articles);
  const screen = gameScreen({ id: "sprint", title: t.sprint, intro: t.sprintSub, icon: "⚡" });
  const { field, hud } = screen;
  if (nouns.length < 2 || articles.length < 2) {
    field.innerHTML = `<p class="notice">${esc(t.gameNoWords)}</p>`;
    return;
  }

  field.innerHTML = `<div class="sprint-card">
      <div class="sprint-noun" lang="${esc(course.lang)}"></div>
      <div class="sprint-gloss muted"></div>
      <div class="timebar" aria-hidden="true"><i></i></div>
    </div>
    <div class="game-answers cols-${articles.length}">${articles
      .map((a, i) => `<button type="button" class="game-btn" data-a="${esc(a)}"><kbd>${i + 1}</kbd>${esc(a)}</button>`)
      .join("")}</div>`;
  const nounEl = $(".sprint-noun", field);
  const glossEl = $(".sprint-gloss", field);
  const bar = $<HTMLElement>(".timebar i", field);
  const buttons = $$<HTMLButtonElement>(".game-btn", field);
  numberKeys(field, () => buttons);

  const next = deck(nouns);
  let current = next();
  let score = 0;
  let streak = 0;
  let words = 0;
  let limit = TIME.start;
  let started = 0;
  let frame = 0;
  let running = false;
  /** Between a right answer and the next word: the clock is paused. */
  let waiting = false;

  const drawHud = () => {
    const m = multiplier(streak, STEP);
    hud.innerHTML = `<span class="hud-streak">${esc(t.gameStreak)} <b>${streak}</b>${m > 1 ? ` <span class="mult">x${m}</span>` : ""}</span>
      <span class="score">${score}</span>`;
  };

  const showWord = () => {
    current = next();
    nounEl.textContent = current.noun;
    glossEl.textContent = current.gloss;
    for (const b of buttons) {
      b.className = "game-btn";
      b.disabled = false;
    }
    started = performance.now();
    waiting = false;
  };

  const end = (reason: "wrong" | "time") => {
    running = false;
    cancelAnimationFrame(frame);
    for (const b of buttons) {
      b.disabled = true;
      if (b.dataset.a === current.article) b.classList.add("right");
    }
    if (reason === "time") nounEl.classList.add("timeout");
    // A moment to see the right article before the result.
    setTimeout(() => {
      nounEl.classList.remove("timeout");
      screen.showEnd({
        score,
        lines: [
          `${esc(t.answer)} <b lang="${esc(course.lang)}">${esc(current.article)} ${esc(current.noun)}</b>`,
          esc(t.sprintWords(words)),
        ],
        onAgain: start,
      });
    }, 1100);
  };

  const tick = (now: number) => {
    if (!running || !field.isConnected) return;
    if (waiting) {
      frame = requestAnimationFrame(tick);
      return;
    }
    const left = Math.max(0, limit - (now - started) / 1000);
    bar.style.width = `${(left / limit) * 100}%`;
    bar.classList.toggle("low", left / limit < 0.3);
    if (left <= 0) {
      end("time");
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  for (const b of buttons) {
    b.onclick = () => {
      if (!running || waiting) return;
      if (b.dataset.a !== current.article) {
        b.classList.add("wrong");
        end("wrong");
        return;
      }
      // Points: base x streak multiplier, plus a bonus for answering fast.
      const left = Math.max(0, limit - (performance.now() - started) / 1000);
      score += 10 * multiplier(streak, STEP) + Math.round((left / limit) * 5);
      streak++;
      words++;
      limit = Math.max(TIME.min, limit * TIME.factor);
      drawHud();
      b.classList.add("right");
      waiting = true;
      for (const x of buttons) x.disabled = true;
      setTimeout(() => running && showWord(), 160);
    };
  }

  function start(): void {
    screen.hideOverlay();
    score = 0;
    streak = 0;
    words = 0;
    limit = TIME.start;
    running = true;
    drawHud();
    showWord();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  drawHud();
  screen.showStart(start);
}
