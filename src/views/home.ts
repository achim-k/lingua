import { courseHref } from "../engine/active.ts";
import { installButton, installHint, wireInstall } from "../engine/install.ts";
import { coursePath, isPassed, isUnlocked, type Stop, stopHref } from "../engine/path.ts";
import { finishedLessons } from "../engine/runs.ts";
import { availableVoices, speechSupported } from "../engine/speech.ts";
import { dueCounts, store, streak } from "../engine/storage.ts";
import { $, esc } from "../engine/util.ts";
import type { Course } from "../types.ts";

export function ring(pct: number): string {
  const r = 34;
  const c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true">
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--soft)" stroke-width="10"/>
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--sun)" stroke-width="10" stroke-linecap="round"
      stroke-dasharray="${(c * pct) / 100} ${c}" transform="rotate(-90 42 42)"/>
    <text x="42" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">${pct}%</text></svg>`;
}

/** Links to switch between courses. Each course keeps its own progress, streak and review. */
function switcher(courses: readonly Course[], current: Course): string {
  if (courses.length < 2) return "";
  return `<nav class="courses" aria-label="Course">${courses
    .map(
      (c) =>
        `<a class="course-pill${c === current ? " on" : ""}" href="#/${esc(c.id)}" ${
          c === current ? 'aria-current="page"' : ""
        }>${esc(c.short)}</a>`,
    )
    .join("")}</nav>`;
}

export function renderHome(course: Course, courses: readonly Course[] = [course]): void {
  const t = course.ui;
  const path = coursePath(course);
  const lessons = path.filter((s) => s.type === "lesson");
  const done = lessons.filter((s) => isPassed(course, s)).length;
  const pct = Math.round((done / lessons.length) * 100);
  const nextIndex = path.findIndex((s, i) => isUnlocked(course, path, i) && !isPassed(course, s));
  const nextStop = path[nextIndex];
  const bests = Object.values(store.progress.items).map((r) => r.best);
  const avg = bests.length ? Math.round(bests.reduce((a, b) => a + b, 0) / bests.length) : 0;
  const days = streak();
  const due = dueCounts();

  const stopHtml = (stop: Stop): string => {
    const i = path.indexOf(stop);
    const rec = store.progress.items[stop.key];
    const passed = isPassed(course, stop);
    const open = isUnlocked(course, path, i);
    const cls = [
      "stop",
      passed && "done",
      !open && "locked",
      i === nextIndex && "next",
      stop.type !== "lesson" && "test",
    ]
      .filter(Boolean)
      .join(" ");
    let num: string;
    let title: string;
    let sub: string;
    if (stop.type === "lesson") {
      const meta = course.lessons.find((l) => l.id === stop.id);
      num = String(stop.id);
      title = meta?.title ?? "";
      sub = meta ? `${meta.grammar} · ${meta.theme}` : "";
      const saved = store.progress.open[stop.key];
      if (saved) sub = t.inProgress(saved.index + 1, saved.steps);
    } else if (stop.type === "checkpoint") {
      num = "✓";
      title = `${t.checkpoint} ${stop.id}`;
      sub = t.checkpointSub(stop.unit.lessons[0] ?? 0, stop.unit.lessons.at(-1) ?? 0, course.testPass);
    } else {
      num = "★";
      title = t.finalTest;
      sub = t.finalSub(course.testPass);
    }
    const right = rec ? `${rec.best}%` : open ? "" : "🔒︎";
    const link = open ? `href="${stopHref(stop)}"` : 'aria-disabled="true" tabindex="-1"';
    return `<li><a class="${cls}" ${link}><span class="num">${num}</span>
      <span><span class="t">${esc(title)}</span><span class="s">${esc(sub)}</span></span>
      <span class="score">${right}</span></a></li>`;
  };

  let html = `${switcher(courses, course)}<section class="hero">${ring(pct)}<div>
      <h1>${esc(done ? t.welcomeBack : t.letsStart)}</h1>
      <div class="stats"><span><b>${done}</b>/${lessons.length} ${esc(t.lessonsDone)}</span><span><b>${days}</b> ${esc(
        t.dayStreak,
      )}</span>${bests.length ? `<span><b>${avg}%</b> ${esc(t.average)}</span>` : ""}</div>
      <div class="row" style="margin-top:14px">
        ${nextStop ? `<a class="btn sun" href="${stopHref(nextStop)}">${done || store.progress.items[nextStop.key] ? esc(t.continue) : esc(t.startLesson1)}</a>` : ""}
        ${installButton()}
      </div></div></section>`;
  html += installHint();
  if (speechSupported() && !availableVoices().length) {
    html += `<p class="notice">No ${esc(course.lang)} voice found yet. If listening exercises stay silent, add a ${esc(
      t.voiceName,
    )} voice in your device's text-to-speech settings.</p>`;
  }
  // One practice card: the scheduled review when something is due, otherwise a quiz.
  const practice =
    due.words + due.exercises
      ? { sub: t.reviewDue(due.words, due.exercises), href: courseHref("review"), label: t.reviewButton }
      : finishedLessons(course).length
        ? { sub: `${t.reviewNothing} ${t.quizSub}`, href: courseHref("quiz"), label: t.quizButton }
        : null;
  if (practice) {
    html += `<div class="card review-card"><div><b>${esc(t.practice)}</b><div class="muted small">${esc(
      practice.sub,
    )}</div></div><a class="btn small" href="${practice.href}">${esc(practice.label)}</a></div>`;
  }
  const game = (id: "sprint" | "blitz", icon: string, name: string, sub: string): string => {
    const best = store.progress.best[id];
    return `<a class="game-link" href="${courseHref(id)}"><span class="game-icon" aria-hidden="true">${icon}</span>
      <span><b>${esc(name)}</b><span class="muted small">${esc(sub)}</span></span>
      <span class="game-best">${best ? esc(t.gameBest(best)) : ""}</span></a>`;
  };
  html += `<section class="card games-card"><h2>${esc(t.games)}</h2>
    ${course.articles?.length ? game("sprint", "⚡", t.sprint, t.sprintSub) : ""}
    ${game("blitz", "⏱", t.blitz, t.blitzSub)}</section>`;
  for (const unit of course.units) {
    const stops = path.filter((s) => s.type !== "final" && s.unit === unit);
    html += `<section class="unit"><div class="unit-head"><h2>${esc(t.unit)} ${unit.id}: ${esc(unit.title)}</h2>
      <span class="muted small">${esc(unit.subtitle)}</span></div><ol class="path">${stops.map(stopHtml).join("")}</ol></section>`;
  }
  const final = path.at(-1);
  if (final?.type === "final") html += `<section class="unit"><ol class="path">${stopHtml(final)}</ol></section>`;
  $("#view").innerHTML = html;

  wireInstall();
}
