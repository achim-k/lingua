import type {
  Conjugation,
  Dictation,
  Exercise,
  Fill,
  Listening,
  Match,
  MultipleChoice,
  Production,
  Reading,
  WordOrder,
} from "../types.ts";
import { ui } from "./active.ts";
import { firstAnswer, grade, norm, wordDiff } from "./grading.ts";
import {
  dialogueRate,
  estimateSeconds,
  mutedIcon,
  nextSpeed,
  sayButton,
  sayIcon,
  speak,
  speakDialogue,
  stopSpeech,
  wireSay,
} from "./speech.ts";
import { store } from "./storage.ts";
import { $, $$, esc, shuffle } from "./util.ts";

export interface CheckResult {
  /** 0..1 */
  score: number;
  /** Feedback HTML. */
  msg: string;
}

/** An exercise's answer as plain JSON, so an unfinished lesson can be saved and resumed. */
export type AnswerState = unknown;

export interface ExerciseView {
  ready(): boolean;
  check(): CheckResult;
  /** The learner's answer so far. */
  save(): AnswerState;
  /** Puts a saved answer back (before check). Ignores state that doesn't fit. */
  restore(state: AnswerState): void;
  /** True if the exercise has text inputs (shows the accent keys). */
  typing?: boolean;
}

type Renderer<E extends Exercise> = (ex: E, el: HTMLElement, onChange: () => void) => ExerciseView;

const inputAttrs = 'autocomplete="off" autocapitalize="off" spellcheck="false"';
const isNum = (x: unknown): x is number => typeof x === "number" && Number.isInteger(x);
const strings = (x: unknown): string[] => (Array.isArray(x) ? x.map((v) => (typeof v === "string" ? v : "")) : []);
const nums = (x: unknown): number[] => (Array.isArray(x) ? x.filter(isNum) : []);

/** Shows option `i` among `opts` as selected (as a click would, without side effects). */
const selectOpt = (opts: readonly HTMLElement[], i: number): void => {
  for (const [k, x] of opts.entries()) x.classList.toggle("sel", k === i);
};

/** Fills text inputs with saved values and fires their input handlers. */
function fillInputs(inputs: readonly (HTMLInputElement | HTMLTextAreaElement)[], values: readonly string[]): void {
  inputs.forEach((inp, k) => {
    const v = values[k];
    if (!v) return;
    inp.value = v;
    inp.dispatchEvent(new Event("input"));
  });
}

const markInput = (inp: HTMLInputElement | HTMLTextAreaElement, g: number): void => {
  inp.classList.add(g === 1 ? "right" : g > 0 ? "near" : "wrong");
  inp.readOnly = true;
};

const mc: Renderer<MultipleChoice> = (ex, el, onChange) => {
  let sel = -1;
  let done = false;
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.mc}</div>
    <div class="q">${ex.prompt}${ex.say ? ` ${sayButton(ex.say)}` : ""}</div>
    <div class="opts">${ex.options.map((o, i) => `<button type="button" class="opt" data-i="${i}">${o}</button>`).join("")}</div>`;
  const opts = $$<HTMLButtonElement>(".opt", el);
  for (const b of opts) {
    b.onclick = () => {
      if (done) return;
      sel = Number(b.dataset.i);
      for (const x of opts) x.classList.toggle("sel", x === b);
      onChange();
    };
  }
  return {
    ready: () => sel >= 0,
    save: () => sel,
    restore(state) {
      if (isNum(state) && state >= 0 && state < opts.length) {
        sel = state;
        selectOpt(opts, sel);
      }
    },
    check() {
      done = true;
      opts.forEach((b, i) => {
        if (i === ex.answer) b.classList.add("right");
        else if (i === sel) b.classList.add("wrong");
      });
      const ok = sel === ex.answer;
      return { score: ok ? 1 : 0, msg: ok ? "" : `${ui().answer} <b>${ex.options[ex.answer] ?? ""}</b>` };
    },
  };
};

const fill: Renderer<Fill> = (ex, el, onChange) => {
  const parts = ex.prompt.split("___");
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.fill}</div>
    <div class="fill-line">${parts
      .map(
        (p, i) => p + (i < parts.length - 1 ? `<input class="blank" ${inputAttrs} aria-label="Blank ${i + 1}">` : ""),
      )
      .join("")}</div>
    ${ex.hint ? `<p class="muted small">${ex.hint}</p>` : ""}`;
  const inputs = $$<HTMLInputElement>("input", el);
  for (const inp of inputs) {
    inp.oninput = () => {
      inp.style.width = `${Math.max(6, inp.value.length + 2)}ch`;
      onChange();
    };
  }
  return {
    typing: true,
    ready: () => inputs.every((i) => i.value.trim()),
    save: () => inputs.map((i) => i.value),
    restore: (state) => fillInputs(inputs, strings(state)),
    check() {
      let total = 0;
      let accent = false;
      const fixes: string[] = [];
      inputs.forEach((inp, k) => {
        const answer = ex.answers[k] ?? "";
        const g = grade(inp.value, answer);
        total += g;
        if (g === 0.75) accent = true;
        markInput(inp, g);
        if (g < 1) fixes.push(`<b>${esc(firstAnswer(answer))}</b>`);
      });
      let msg = fixes.length ? `${ui().answer} ${fixes.join(", ")}` : "";
      if (accent) msg += ` ${ui().watchAccents}`;
      return { score: total / inputs.length, msg };
    },
  };
};

const conj: Renderer<Conjugation> = (ex, el, onChange) => {
  const persons = Object.keys(ex.forms);
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.conj}</div>
    <div class="q"><span data-say="${esc(ex.verb)}">${ex.verb}</span> <span class="muted">· ${ex.tense}</span></div>
    <div class="conj">${persons
      .map((p, i) => `<label for="cj${i}">${p}</label><input id="cj${i}" class="ans" ${inputAttrs}>`)
      .join("")}</div>`;
  wireSay(el);
  const inputs = $$<HTMLInputElement>("input", el);
  for (const i of inputs) i.oninput = onChange;
  return {
    typing: true,
    ready: () => inputs.every((i) => i.value.trim()),
    save: () => inputs.map((i) => i.value),
    restore: (state) => fillInputs(inputs, strings(state)),
    check() {
      let total = 0;
      const fixes: string[] = [];
      inputs.forEach((inp, k) => {
        const person = persons[k] ?? "";
        const answer = ex.forms[person] ?? "";
        const g = grade(inp.value, answer);
        total += g;
        markInput(inp, g);
        if (g < 1) fixes.push(`${person} <b>${esc(firstAnswer(answer))}</b>`);
      });
      return { score: total / inputs.length, msg: fixes.join(" · ") };
    },
  };
};

const order: Renderer<WordOrder> = (ex, el, onChange) => {
  interface Chip {
    w: string;
    i: number;
  }
  const words: Chip[] = ex.words.map((w, i) => ({ w, i }));
  const pool = shuffle(words);
  const built: Chip[] = [];
  let done = false;
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.order}</div>
    ${ex.prompt ? `<div class="q">${ex.prompt}</div>` : ""}
    <div class="chips built" aria-label="Your sentence"></div><div class="chips pool"></div>`;
  const builtEl = $(".built", el);
  const poolEl = $(".pool", el);
  const draw = (): void => {
    builtEl.innerHTML = built
      .map((o, k) => `<button type="button" class="chip" data-k="${k}">${esc(o.w)}</button>`)
      .join("");
    poolEl.innerHTML = pool
      .map(
        (o) =>
          `<button type="button" class="chip ${built.includes(o) ? "used" : ""}" data-i="${o.i}">${esc(o.w)}</button>`,
      )
      .join("");
    for (const b of $$<HTMLButtonElement>("button", builtEl)) {
      b.onclick = () => {
        if (done) return;
        built.splice(Number(b.dataset.k), 1);
        draw();
        onChange();
      };
    }
    for (const b of $$<HTMLButtonElement>("button", poolEl)) {
      b.onclick = () => {
        if (done) return;
        const chip = pool.find((x) => x.i === Number(b.dataset.i));
        if (chip && !built.includes(chip)) built.push(chip);
        draw();
        onChange();
      };
    }
  };
  draw();
  return {
    ready: () => built.length === words.length,
    save: () => built.map((o) => o.i),
    restore(state) {
      built.length = 0;
      for (const i of nums(state)) {
        const chip = words[i];
        if (chip && !built.includes(chip)) built.push(chip);
      }
      draw();
    },
    check() {
      done = true;
      const sentence = norm(built.map((o) => o.w).join(" "));
      const ok = [ex.words.join(" "), ...(ex.alt ?? [])].some((a) => norm(a) === sentence);
      return { score: ok ? 1 : 0, msg: ok ? "" : `${ui().answer} <b>${esc(ex.words.join(" "))}</b>` };
    },
  };
};

const match: Renderer<Match> = (ex, el, onChange) => {
  const left = ex.pairs.map((p, i) => ({ t: p[0], i }));
  const right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
  let selected: HTMLElement | null = null;
  let errors = 0;
  let paired = 0;
  const chip = (side: string, o: { t: string; i: number }) =>
    `<button type="button" class="chip" data-side="${side}" data-i="${o.i}">${esc(o.t)}</button>`;
  el.innerHTML = `<div class="instr-row"><div class="instr">${ex.instr ?? ui().instr.match}</div>
      <button type="button" class="sound-toggle" aria-label="Read words aloud when tapped"></button></div>
    <div class="match"><div class="opts">${left.map((o) => chip("l", o)).join("")}</div>
    <div class="opts">${right.map((o) => chip("r", o)).join("")}</div></div>`;
  // Reading the tapped word aloud is off unless the learner turns it on (shared setting).
  const toggle = $<HTMLButtonElement>(".sound-toggle", el);
  const drawToggle = () => {
    const on = store.settings.matchAudio;
    toggle.innerHTML = on ? sayIcon : mutedIcon;
    toggle.setAttribute("aria-pressed", String(on));
    toggle.title = on ? "Reading words aloud: on" : "Reading words aloud: off";
  };
  drawToggle();
  toggle.onclick = () => {
    store.settings.matchAudio = !store.settings.matchAudio;
    store.saveSettings();
    drawToggle();
  };
  el.onclick = (e) => {
    const b = (e.target as Element).closest<HTMLElement>(".chip");
    if (!b || b.classList.contains("paired")) return;
    if (b.dataset.side === "l") {
      for (const x of $$("[data-side=l]", el)) x.classList.remove("sel");
      b.classList.add("sel");
      selected = b;
      if (store.settings.matchAudio) void speak(b.textContent ?? "");
      return;
    }
    if (!selected) return;
    if (selected.dataset.i === b.dataset.i) {
      selected.classList.replace("sel", "paired");
      b.classList.add("paired");
      selected = null;
      paired++;
      onChange();
    } else {
      errors++;
      b.classList.add("shake");
      setTimeout(() => b.classList.remove("shake"), 350);
    }
  };
  const pairedIds = (): number[] => $$("[data-side=l].paired", el).map((b) => Number(b.dataset.i));
  return {
    ready: () => paired === left.length,
    save: () => ({ errors, paired: pairedIds() }),
    restore(state) {
      const st = (state ?? {}) as { errors?: unknown; paired?: unknown };
      errors = isNum(st.errors) ? st.errors : 0;
      for (const i of nums(st.paired)) {
        const chips = $$(`[data-i="${i}"]`, el);
        if (chips.length !== 2 || chips[0]?.classList.contains("paired")) continue;
        for (const c of chips) c.classList.add("paired");
        paired++;
      }
    },
    check: () => ({
      score: left.length / (left.length + errors),
      msg: errors ? ui().wrongMatches(errors) : "",
    }),
  };
};

const playerHtml = (): string => `<div class="player">
    <button type="button" class="btn small" data-play="normal">${sayIcon} ${esc(ui().play)}</button>
    <button type="button" class="btn small ghost" data-play="slow">${esc(ui().slow)}</button>
    <button type="button" class="btn small ghost" data-play="stop">${esc(ui().stop)}</button>
    <button type="button" class="btn small ghost speed" aria-label="Playback speed" title="Playback speed"></button>
    <span class="clock" hidden><span class="clock-bar"><i></i></span><span class="time"></span></span></div>`;

/** Audio this long (estimated seconds) or longer gets a time indicator. */
const CLOCK_MIN_SECONDS = 15;

const mmss = (sec: number): string => {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/**
 * Wires the play / slow / stop buttons. `texts` are the parts spoken one after another; for longer
 * audio a clock shows elapsed and (estimated) total time, refined after each part.
 */
function wirePlayer(
  el: HTMLElement,
  texts: readonly string[],
  rateFor: (slow: boolean) => number,
  play: (slow: boolean, onPart: (done: number) => void) => Promise<void>,
): void {
  const clock = $(".clock", el);
  const time = $(".time", clock);
  const fill = $(".clock-bar i", clock);
  const total = (slow: boolean, from = 0): number => estimateSeconds(texts.slice(from), rateFor(slow));
  const show = (elapsed: number | null, slow = false, estimate = total(slow)) => {
    time.textContent = elapsed === null ? mmss(estimate) : `${mmss(elapsed)} / ${mmss(Math.max(estimate, elapsed))}`;
    fill.style.width = `${elapsed === null ? 0 : Math.min(100, (elapsed / Math.max(estimate, 1)) * 100)}%`;
  };
  // Speed button: cycles the normal speed (0.75× … 2×); during playback it applies from the next line.
  const speedBtn = $<HTMLButtonElement>(".speed", el);
  const fmt = (x: number) => `${Number(x.toFixed(2))}×`;
  speedBtn.textContent = fmt(store.settings.rate);
  speedBtn.onclick = () => {
    speedBtn.textContent = fmt(nextSpeed());
  };
  const long = total(false) >= CLOCK_MIN_SECONDS;
  clock.hidden = !long;
  if (long) show(null);
  let run = 0;
  let timer = 0;
  const halt = () => {
    clearInterval(timer);
    run++;
  };
  for (const b of $$<HTMLButtonElement>("[data-play]", el)) {
    b.onclick = () => {
      halt();
      if (b.dataset.play === "stop") {
        stopSpeech();
        if (long) show(null);
        return;
      }
      const slow = b.dataset.play === "slow";
      const mine = run;
      const start = performance.now();
      let estimate = total(slow);
      const elapsed = () => (performance.now() - start) / 1000;
      if (long) {
        show(0, slow, estimate);
        timer = window.setInterval(() => {
          if (!el.isConnected || mine !== run) return;
          show(elapsed(), slow, estimate);
        }, 250);
      }
      void play(slow, (done) => {
        // Measured time so far plus the estimate for what is left.
        if (mine === run) estimate = elapsed() + total(slow, done);
      }).then(() => {
        if (mine !== run) return;
        clearInterval(timer);
        if (long) show(null, slow, elapsed());
      });
    };
  }
}

const listen: Renderer<Listening> = (ex, el, onChange) => {
  const sel = ex.questions.map(() => -1);
  let done = false;
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.listen}</div>
    ${ex.intro ? `<div class="q">${ex.intro}</div>` : ""}
    ${playerHtml()}
    ${ex.questions
      .map(
        (q, k) =>
          `<div class="subq" data-k="${k}"><div class="q">${q.q}</div><div class="opts">${q.options
            .map((o, i) => `<button type="button" class="opt" data-i="${i}">${o}</button>`)
            .join("")}</div></div>`,
      )
      .join("")}
    <div class="transcript" hidden></div>`;
  wirePlayer(
    el,
    ex.lines.map((l) => l.t),
    (slow) => dialogueRate(slow, ex.speed),
    (slow, onLine) =>
      speakDialogue(ex.lines, {
        slow,
        ...(ex.speed ? { speed: ex.speed } : {}),
        intro: ex.intro ?? "",
        genders: ex.genders ?? {},
        onLine,
      }),
  );
  const groups = $$(".subq", el);
  groups.forEach((group, k) => {
    const opts = $$<HTMLButtonElement>(".opt", group);
    for (const b of opts) {
      b.onclick = () => {
        if (done) return;
        sel[k] = Number(b.dataset.i);
        for (const x of opts) x.classList.toggle("sel", x === b);
        onChange();
      };
    }
  });
  return {
    ready: () => sel.every((s) => s >= 0),
    save: () => [...sel],
    restore(state) {
      nums(state).forEach((v, k) => {
        const group = groups[k];
        const opts = group ? $$(".opt", group) : [];
        if (v < 0 || v >= opts.length) return;
        sel[k] = v;
        selectOpt(opts, v);
      });
    },
    check() {
      done = true;
      let ok = 0;
      groups.forEach((group, k) => {
        const answer = ex.questions[k]?.answer;
        if (sel[k] === answer) ok++;
        $$(".opt", group).forEach((b, i) => {
          if (i === answer) b.classList.add("right");
          else if (i === sel[k]) b.classList.add("wrong");
        });
      });
      const tr = $(".transcript", el);
      tr.hidden = false;
      tr.innerHTML =
        `<h3>${esc(ui().transcript)}</h3>` +
        ex.lines.map((l) => `<p><b>${esc(l.s)}:</b> ${esc(l.t)} ${sayButton(l.t)}</p>`).join("") +
        (ex.translation ? `<p class="en">${ex.translation}</p>` : "");
      const n = ex.questions.length;
      return { score: ok / n, msg: ok < n ? ui().listenRight(ok, n) : "" };
    },
  };
};

const dictation: Renderer<Dictation> = (ex, el, onChange) => {
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.dictation}</div>
    ${playerHtml()}
    <textarea class="ans" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="What you heard"></textarea>
    ${ex.hint ? `<p class="muted small">${ex.hint}</p>` : ""}
    <div class="diff transcript" hidden></div>`;
  wirePlayer(
    el,
    [ex.text],
    (slow) => (slow ? store.settings.slow : store.settings.rate),
    (slow) => speak(ex.text, slow),
  );
  const ta = $<HTMLTextAreaElement>("textarea", el);
  ta.oninput = onChange;
  return {
    typing: true,
    ready: () => ta.value.trim().length > 0,
    save: () => ta.value,
    restore: (state) => fillInputs([ta], [typeof state === "string" ? state : ""]),
    check() {
      ta.readOnly = true;
      const d = wordDiff(ex.text, ta.value);
      const box = $(".diff", el);
      box.hidden = false;
      box.innerHTML = `<h3>${esc(ui().correctText)} ${sayButton(ex.text)}</h3><p>${d.html}</p>${
        ex.translation ? `<p class="en">${ex.translation}</p>` : ""
      }`;
      return {
        score: d.score,
        msg: `${ui().wordsRight(Math.round(d.score * 100))}${d.accentSlips ? ` ${ui().accentSlips}` : ""}`,
      };
    },
  };
};

const reading: Renderer<Reading> = (ex, el, onChange) => {
  const sel = ex.questions.map(() => -1);
  let done = false;
  el.innerHTML = `<div class="instr">${ex.instr ?? ui().instr.read}</div>
    <article class="reading">${ex.title ? `<h3>${ex.title}</h3>` : ""}${ex.text.map((p) => `<p>${p}</p>`).join("")}</article>
    ${ex.questions
      .map(
        (q, k) =>
          `<div class="subq" data-k="${k}"><div class="q">${q.q}</div><div class="opts">${q.options
            .map((o, i) => `<button type="button" class="opt" data-i="${i}">${o}</button>`)
            .join("")}</div></div>`,
      )
      .join("")}`;
  const groups = $$(".subq", el);
  groups.forEach((group, k) => {
    const opts = $$<HTMLButtonElement>(".opt", group);
    for (const b of opts) {
      b.onclick = () => {
        if (done) return;
        sel[k] = Number(b.dataset.i);
        for (const x of opts) x.classList.toggle("sel", x === b);
        onChange();
      };
    }
  });
  return {
    ready: () => sel.every((s) => s >= 0),
    save: () => [...sel],
    restore(state) {
      nums(state).forEach((v, k) => {
        const group = groups[k];
        const opts = group ? $$(".opt", group) : [];
        if (v < 0 || v >= opts.length) return;
        sel[k] = v;
        selectOpt(opts, v);
      });
    },
    check() {
      done = true;
      let ok = 0;
      groups.forEach((group, k) => {
        const answer = ex.questions[k]?.answer;
        if (sel[k] === answer) ok++;
        $$(".opt", group).forEach((b, i) => {
          if (i === answer) b.classList.add("right");
          else if (i === sel[k]) b.classList.add("wrong");
        });
      });
      const n = ex.questions.length;
      return { score: ok / n, msg: ok < n ? ui().listenRight(ok, n) : "" };
    },
  };
};

const countWords = (text: string): number => text.split(/\s+/).filter(Boolean).length;

/** Writing and speaking: answer, open the model answer, tick the criteria met. */
const production: Renderer<Production> = (ex, el, onChange) => {
  const t = ui();
  const writing = ex.type === "write";
  const min = ex.minWords ?? 0;
  el.innerHTML = `<div class="instr">${ex.instr ?? t.instr[ex.type]}</div>
    <div class="q task">${ex.task}</div>
    ${
      writing
        ? `<textarea class="ans essay" rows="10" autocapitalize="sentences" spellcheck="false" aria-label="${esc(t.instr.write)}"></textarea>
           <p class="muted small count">${esc(t.wordCount(0, min))}</p>`
        : `<p class="muted small">${esc(t.speakHint(ex.prepSeconds ?? 0))}</p>`
    }
    <button type="button" class="btn small ghost show-model"${writing ? " disabled" : ""}>${esc(t.showModel)}</button>
    <div class="model" hidden>
      <h3>${esc(t.modelAnswer)}</h3><div class="model-text">${ex.model}</div>
      <p class="muted small">${esc(t.selfCheck)}</p>
      <ul class="criteria">${ex.criteria
        .map((c, i) => `<li><label><input type="checkbox" data-i="${i}"> <span>${c}</span></label></li>`)
        .join("")}</ul>
    </div>`;
  const show = $<HTMLButtonElement>(".show-model", el);
  const model = $(".model", el);
  const ta = writing ? $<HTMLTextAreaElement>("textarea", el) : null;
  let opened = false;
  if (ta) {
    const count = $(".count", el);
    ta.oninput = () => {
      const n = countWords(ta.value);
      count.textContent = t.wordCount(n, min);
      show.disabled = n < Math.max(min, 1);
    };
  }
  show.onclick = () => {
    opened = true;
    model.hidden = false;
    show.hidden = true;
    if (ta) ta.readOnly = true;
    wireSay(model);
    onChange();
  };
  const boxes = $$<HTMLInputElement>(".criteria input", el);
  return {
    typing: writing,
    ready: () => opened,
    save: () => ({ text: ta?.value ?? "", opened, ticks: boxes.map((b) => b.checked) }),
    restore(state) {
      const st = (state ?? {}) as { text?: unknown; opened?: unknown; ticks?: unknown };
      if (ta && typeof st.text === "string") fillInputs([ta], [st.text]);
      if (st.opened === true) show.click();
      const ticks = Array.isArray(st.ticks) ? st.ticks : [];
      boxes.forEach((b, i) => {
        b.checked = ticks[i] === true;
      });
    },
    check() {
      for (const b of boxes) b.disabled = true;
      const ok = boxes.filter((b) => b.checked).length;
      return { score: boxes.length ? ok / boxes.length : 1, msg: t.criteriaMet(ok, boxes.length) };
    },
  };
};

export function renderExercise(ex: Exercise, el: HTMLElement, onChange: () => void): ExerciseView {
  switch (ex.type) {
    case "mc":
      return mc(ex, el, onChange);
    case "fill":
      return fill(ex, el, onChange);
    case "conj":
      return conj(ex, el, onChange);
    case "order":
      return order(ex, el, onChange);
    case "match":
      return match(ex, el, onChange);
    case "listen":
      return listen(ex, el, onChange);
    case "dictation":
      return dictation(ex, el, onChange);
    case "read":
      return reading(ex, el, onChange);
    case "write":
    case "speak":
      return production(ex, el, onChange);
  }
}

export const isListening = (ex: Exercise): boolean => ex.type === "listen" || ex.type === "dictation";
