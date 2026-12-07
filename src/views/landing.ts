import { installButton, installHint, wireInstall } from "../engine/install.ts";
import { coursePath, isPassed } from "../engine/path.ts";
import { dueKeys, progressOf, streak } from "../engine/storage.ts";
import { $, esc } from "../engine/util.ts";
import type { Course } from "../types.ts";
import { ring } from "./home.ts";

const FEATURES: readonly [string, string][] = [
  ["Short lessons", "Grammar slides with audio, a word list, then exercises that check what you just learned."],
  ["Real listening", "Dialogues and dictations read aloud by your device's voices, at normal or slow speed."],
  ["Smart review", "Words and mistakes come back for review just before you would forget them."],
  ["Works offline", "Install it on your phone or computer. Your progress stays on your device."],
];

function courseCard(course: Course): string {
  const progress = progressOf(course.id);
  const lessons = coursePath(course).filter((s) => s.type === "lesson");
  const done = lessons.filter((s) => isPassed(course, s, progress)).length;
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const days = streak(progress);
  const due = dueKeys(progress).length;
  const started = Object.keys(progress.items).length > 0;
  const stats = [
    `<span><b>${done}</b>/${lessons.length} lessons</span>`,
    days ? `<span><b>${days}</b> day streak</span>` : "",
    due ? `<span><b>${due}</b> to review</span>` : "",
  ].join("");
  return `<a class="lang-card" href="#/${esc(course.id)}" data-course="${esc(course.id)}" lang="${esc(course.lang)}">
      <span class="lang-head"><span class="lang-level">${esc(course.level)}</span>${ring(pct)}</span>
      <span class="lang-title">${esc(course.title)}</span>
      <span class="lang-blurb" lang="en">${esc(course.blurb)}</span>
      <span class="stats" lang="en">${stats}</span>
      <span class="btn ${started ? "sun" : ""}" lang="en">${started ? "Continue" : "Start"} ${esc(course.short)}</span>
    </a>`;
}

/** The landing page: what the app is, and a card per course with its progress. */
export function renderLanding(courses: readonly Course[]): void {
  $("#view").innerHTML = `<section class="intro">
      <h1>Learn a language, one lesson at a time</h1>
      <p class="lead">Lingua is a small, focused course app. Each lesson explains one topic, lets you hear it,
        and practises it until it sticks. Pick a course to start.</p>
    </section>
    <section class="lang-grid" aria-label="Courses">${courses.map(courseCard).join("")}</section>
    <ul class="features">${FEATURES.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join("")}</ul>
    <div class="row install-row">${installButton("btn")}</div>
    ${installHint()}`;
  wireInstall();
}
