import type { Exercise, Slide, VocabItem } from "../types.ts";
import { activeCourse, courseHref, ui } from "./active.ts";
import { ask } from "./dialog.ts";
import { type CheckResult, type ExerciseView, renderExercise } from "./exercises.ts";
import { sayButton, stopSpeech, wireSay } from "./speech.ts";
import { markToday, type OpenLesson, reviewCard, saveOpen, store, trackMistake } from "./storage.ts";
import { $, $$, $maybe, esc, pick } from "./util.ts";

export type Step =
  | { kind: "slide"; slide: Slide }
  | { kind: "vocab"; words: readonly VocabItem[] }
  /**
   * ref = "<lesson>:<index>" or "c<unit>:<index>": a wrong answer becomes a review card.
   * card = a review card key: the answer moves the card in the review schedule.
   * weight = how much the item counts towards the session score (default 1).
   * topic = the grammar of the lesson it comes from, shown in mixed runs (quiz, review, tests).
   */
  | { kind: "ex"; ex: Exercise; ref?: string; card?: string; weight?: number; topic?: string };

export interface SessionOptions {
  kicker: string;
  steps: Step[];
  onFinish: (percent: number) => void;
  /**
   * Progress key ("l<lesson>"). With it the session is saved as the learner goes, resumes where they
   * left it, and offers "start over".
   */
  saveKey?: string;
  /** false: practice only. Nothing is recorded (no review cards, no streak day). */
  track?: boolean;
}

/** How long the "all right" feedback shows before moving on by itself. */
const AUTO_ADVANCE_MS = 1100;

interface Session extends SessionOptions {
  index: number;
  /** Furthest step reached; the learner can move freely between 0 and this. */
  reached: number;
  /** Score of each checked exercise, by step index. */
  scores: Map<number, { score: number; weight: number }>;
  /** Screens already built, by step index, so going back shows them as they were left. */
  screens: Map<number, { stage: HTMLElement; foot: HTMLElement | null }>;
  /** Exercise views built so far, by step index, to save their answers. */
  views: Map<number, { view: ExerciseView; checked: boolean }>;
  /** Saved answers not yet put back on screen, by step index. */
  pending: OpenLesson["answers"];
}

let session: Session | null = null;
let lastInput: HTMLInputElement | HTMLTextAreaElement | null = null;

document.addEventListener("focusin", (e) => {
  const t = e.target;
  if ((t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) && t.matches(".ans, .blank")) lastInput = t;
});

const view = (): HTMLElement => $("#view");

/** True when leaving now would lose work: a test (lessons are saved) past its first screen. */
export const inSession = (): boolean =>
  session !== null && !session.saveKey && session.track !== false && session.reached > 0;

function clearFooters(): void {
  for (const f of $$(".feedback")) f.remove();
}

/** Saves the position and answers of a lesson session, so it can be resumed. */
function persist(): void {
  const s = session;
  if (!s?.saveKey) return;
  const answers: OpenLesson["answers"] = { ...s.pending };
  for (const [i, { view, checked }] of s.views) {
    const sc = s.scores.get(i);
    answers[i] = checked && sc ? { state: view.save(), score: sc.score, weight: sc.weight } : { state: view.save() };
  }
  const started = s.reached > 0 || Object.keys(answers).length > 0;
  saveOpen(s.saveKey, started ? { steps: s.steps.length, index: s.index, reached: s.reached, answers } : null);
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") persist();
});

export function endSession(): void {
  persist();
  session = null;
  stopSpeech();
  clearFooters();
}

export function startSession(opts: SessionOptions): void {
  const saved = opts.saveKey ? store.progress.open[opts.saveKey] : undefined;
  const fits = !!saved && saved.steps === opts.steps.length && saved.index < opts.steps.length;
  const scores = new Map<number, { score: number; weight: number }>();
  if (fits) {
    for (const [i, a] of Object.entries(saved.answers)) {
      if (a.score !== undefined) scores.set(Number(i), { score: a.score, weight: a.weight ?? 1 });
    }
  }
  session = {
    ...opts,
    index: fits ? saved.index : 0,
    reached: fits ? Math.max(saved.reached, saved.index) : 0,
    scores,
    screens: new Map(),
    views: new Map(),
    pending: fits ? { ...saved.answers } : {},
  };
  renderStep();
}

function footer(label: string, onClick: () => void, opts: { disabled?: boolean; accents?: boolean } = {}): HTMLElement {
  clearFooters();
  const f = document.createElement("div");
  f.className = "feedback";
  const keys = opts.accents
    ? `<div class="row acc">${[...activeCourse().accentKeys].map((c) => `<button type="button" class="chip">${c}</button>`).join("")}</div>`
    : "";
  f.innerHTML = `<div class="inner"><div class="msg" hidden></div>${keys}<button type="button" class="btn main">${label}</button></div>`;
  const btn = $<HTMLButtonElement>(".main", f);
  btn.disabled = !!opts.disabled;
  btn.onclick = onClick;
  for (const key of $$<HTMLButtonElement>(".acc .chip", f)) {
    key.onmousedown = (e) => e.preventDefault();
    key.onclick = () => {
      const inp = lastInput;
      if (!inp || inp.readOnly) return;
      const a = inp.selectionStart ?? inp.value.length;
      const z = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + (key.textContent ?? "") + inp.value.slice(z);
      inp.focus();
      inp.setSelectionRange(a + 1, a + 1);
      inp.dispatchEvent(new Event("input"));
    };
  }
  document.body.append(f);
  return f;
}

function renderExerciseStep(s: Session, step: Extract<Step, { kind: "ex" }>, stage: HTMLElement): void {
  const exTotal = s.steps.filter((x) => x.kind === "ex").length;
  const n = s.steps.slice(0, s.index + 1).filter((x) => x.kind === "ex").length;
  const topic = step.topic ? ` <span class="topic">${esc(step.topic)}</span>` : "";
  stage.innerHTML = `<p class="muted small ex-meta">${ui().exerciseOf(n, exTotal)}${topic}</p><div class="ex-body"></div>`;
  const body = $(".ex-body", stage);
  let btn: HTMLButtonElement | null = null;
  const exView = renderExercise(step.ex, body, () => {
    if (btn) btn.disabled = !exView.ready();
    // Choice exercises check themselves once answered: no extra tap on Check.
    if (exView.instant && exView.ready() && !entry.checked) btn?.click();
  });
  wireSay(body);
  const entry = { view: exView, checked: false };
  const index = s.index;
  s.views.set(index, entry);
  const showFeedback = (res: CheckResult): void => {
    const good = res.score >= 0.99;
    const ok = res.score >= 0.6;
    foot.className = `feedback ${good ? "ok" : ok ? "warn" : "bad"}`;
    const praise = pick(ui().praise, 1)[0] ?? "";
    const msg = $(".msg", foot);
    msg.innerHTML = `<b>${good ? praise : ok ? ui().almost : ui().wrong}</b> ${res.msg}${
      step.ex.explain ? `<div>${step.ex.explain}</div>` : ""
    }`;
    msg.hidden = false;
    $maybe(".acc", foot)?.remove();
    if (btn) {
      btn.textContent = ui().continue;
      btn.disabled = false;
    }
    wireSay(foot);
  };
  const foot = footer(
    ui().check,
    () => {
      if (entry.checked) {
        go(1);
        return;
      }
      if (!exView.ready()) return;
      entry.checked = true;
      const res = exView.check();
      s.scores.set(index, { score: res.score, weight: step.weight ?? 1 });
      if (s.track !== false) {
        if (step.card) reviewCard(step.card, res.score >= 0.99);
        else trackMistake(step.ref, res.score);
      }
      showFeedback(res);
      persist();
      // All right: show the praise briefly, then move on. Self-marked tasks and listening (whose
      // transcript is worth a look) wait for the button.
      if (res.score >= 0.99 && !["write", "speak", "listen"].includes(step.ex.type)) {
        // An explanation needs a moment longer to read.
        const wait = AUTO_ADVANCE_MS + (step.ex.explain ? 900 : 0);
        foot.style.setProperty("--auto-ms", `${wait}ms`);
        foot.classList.add("auto");
        setTimeout(() => {
          if (session === s && s.index === index) go(1);
        }, wait);
      }
    },
    { disabled: true, accents: !!exView.typing && store.settings.accents },
  );
  btn = $<HTMLButtonElement>(".main", foot);
  // A resumed lesson: put the saved answer back; an answer that was checked shows its feedback again.
  const saved = s.pending[index];
  if (saved) {
    delete s.pending[index];
    exView.restore(saved.state);
    if (saved.score !== undefined) {
      entry.checked = true;
      showFeedback(exView.check());
    } else {
      btn.disabled = !exView.ready();
      if (exView.instant && exView.ready()) btn.click();
    }
  }
}

/** Vocabulary list, split into groups when items carry a group name. */
function vocabList(words: readonly VocabItem[]): string {
  let html = "";
  let group: string | undefined;
  let open = false;
  for (const v of words) {
    if (!open || v.group !== group) {
      if (open) html += "</ul>";
      if (v.group) html += `<h3 class="vocab-group">${esc(v.group)}</h3>`;
      html += '<ul class="vocab">';
      group = v.group;
      open = true;
    }
    const example = v.example ? `<div class="vx"><span>${esc(v.example)}</span>${sayButton(v.example)}</div>` : "";
    html += `<li><div><div class="pt">${esc(v.term)}</div><div class="en">${esc(v.gloss)}</div>${example}</div>${sayButton(
      v.term,
    )}</li>`;
  }
  return open ? `${html}</ul>` : html;
}

const arrow = (d: string): string =>
  `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** Builds the screen of the current step (slide, word list or exercise) into a fresh stage. */
function buildStep(s: Session, step: Step): HTMLElement {
  const stage = document.createElement("div");
  stage.className = "stage";
  $("#stage-host").append(stage);
  if (step.kind === "slide") {
    stage.innerHTML = `<article class="slide"><h2>${step.slide.title}</h2>${step.slide.html}</article>`;
    wireSay(stage);
    footer(s.index === 0 ? ui().start : ui().continue, () => go(1));
  } else if (step.kind === "vocab") {
    stage.innerHTML = `<article class="slide"><h2>${esc(ui().vocabTitle)}</h2><p class="muted small">${esc(
      ui().vocabHint,
    )}</p>${vocabList(step.words)}</article>`;
    footer(ui().startExercises, () => go(1));
  } else {
    renderExerciseStep(s, step, stage);
  }
  return stage;
}

function renderStep(): void {
  const s = session;
  if (!s) return;
  stopSpeech();
  const step = s.steps[s.index];
  if (!step) {
    finish();
    return;
  }
  const pct = Math.round((s.reached / s.steps.length) * 100);
  view().innerHTML = `<div class="stepnav">
      <button type="button" class="nav-btn" id="prev" aria-label="Previous page" ${s.index === 0 ? "disabled" : ""}>${arrow("M15 5l-7 7 7 7")}</button>
      <div class="progress" aria-hidden="true"><i style="width:${pct}%"></i><b style="left:${(s.index / s.steps.length) * 100}%"></b></div>
      <button type="button" class="nav-btn" id="fwd" aria-label="Next page" ${s.index >= s.reached ? "disabled" : ""}>${arrow("M9 5l7 7-7 7")}</button>
    </div>
    <div class="kicker-row"><div class="kicker">${esc(s.kicker)}</div>${
      s.saveKey && s.reached > 0
        ? `<button type="button" class="link-btn" id="restart">${esc(ui().startOver)}</button>`
        : ""
    }</div><div id="stage-host"></div>`;
  $("#prev").onclick = () => go(-1);
  const restart = $maybe("#restart");
  if (restart) {
    restart.onclick = async () => {
      if (!(await ask("Start this lesson over? Your answers in it will be cleared."))) return;
      if (s !== session || !s.saveKey) return;
      saveOpen(s.saveKey, null);
      startSession({ kicker: s.kicker, steps: s.steps, onFinish: s.onFinish, saveKey: s.saveKey });
    };
  }
  $("#fwd").onclick = () => go(1);
  const saved = s.screens.get(s.index);
  clearFooters();
  if (saved) {
    $("#stage-host").append(saved.stage);
    if (saved.foot) document.body.append(saved.foot);
  } else {
    const stage = buildStep(s, step);
    s.screens.set(s.index, { stage, foot: $maybe(".feedback") });
  }
  view().focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

/**
 * Moves one page back or forward. Forward goes past the furthest page only through the page's own
 * button (after an exercise is checked); the arrow only revisits pages already seen.
 */
function go(delta: 1 | -1): void {
  const s = session;
  if (!s) return;
  const target = s.index + delta;
  if (target < 0) return;
  s.index = target;
  s.reached = Math.max(s.reached, target);
  if (target < s.steps.length) persist();
  renderStep();
}

function finish(): void {
  const s = session;
  if (!s) return;
  endSession();
  if (s.saveKey) saveOpen(s.saveKey, null);
  const scores = [...s.scores.values()];
  const total = scores.reduce((a, b) => a + b.weight, 0);
  const pct = total ? Math.round((scores.reduce((a, b) => a + b.score * b.weight, 0) / total) * 100) : 100;
  if (s.track !== false) markToday();
  document.dispatchEvent(new CustomEvent("progress-changed"));
  s.onFinish(pct);
}

export function showResult(opts: {
  pct: number;
  pass: number | null;
  title: string;
  /** Repeat button and its label. */
  retry?: { label: string; run: () => void };
  /** Link to the next step of the course, shown when it is open. */
  next?: { href: string; label: string };
  extra?: string;
}): void {
  const { pct, pass, title, retry, next, extra = "" } = opts;
  const passed = pass === null || pct >= pass;
  const t = ui();
  const heading = pass === null ? t.resultDone : passed ? t.resultPassed : t.resultAlmost;
  const note = pass === null ? "" : passed ? t.resultPassedNote : t.resultFailedNote(pass);
  view().innerHTML = `<div class="result">
    <p class="kicker">${esc(title)}</p>
    <div class="big">${pct}%</div>
    <h1>${heading}</h1>
    <p class="muted">${note}</p>
    ${extra}
    <div class="row"><a class="btn" href="${courseHref()}">${esc(t.backToCourse)}</a>${
      next ? `<a class="btn ghost" href="${next.href}">${esc(next.label)}</a>` : ""
    }${retry ? `<button type="button" class="btn ghost" id="retry">${esc(retry.label)}</button>` : ""}</div></div>`;
  if (retry) $("#retry").onclick = retry.run;
}
