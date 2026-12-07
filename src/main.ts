import "./styles.css";
import { courses } from "./course/index.ts";
import { courseHref, setActiveCourse } from "./engine/active.ts";
import { ask } from "./engine/dialog.ts";
import { endSession, inSession } from "./engine/player.ts";
import { playCheckpoint, playFinal, playLesson, playQuiz, playReview } from "./engine/runs.ts";
import { setSpeechLang } from "./engine/speech.ts";
import { applyTheme, savedCourseId, store, streak } from "./engine/storage.ts";
import { watchForUpdates } from "./engine/update.ts";
import { $ } from "./engine/util.ts";
import type { Course } from "./types.ts";
import { playBlitz } from "./views/games/blitz.ts";
import { playSprint } from "./views/games/sprint.ts";
import { renderHome } from "./views/home.ts";
import { renderLanding } from "./views/landing.ts";
import { renderSettings } from "./views/settings.ts";

if (!courses.length) throw new Error("No courses");

/** Colour of the landing page header. Must match :root[data-course="home"] in styles.css. */
const HOME_COLOR = "#155e63";

let course: Course | null = null;

function updateStreak(): void {
  const n = course ? streak() : 0;
  $("#streak").textContent = n && course ? course.ui.days(n) : "";
}

function setTheme(id: string, color: string, lang: string, title: string, brand: string): void {
  document.documentElement.dataset.course = id;
  document.documentElement.lang = lang;
  document.title = title;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  $(".brand").textContent = brand;
}

/** Switches the whole app to a course (its progress, review deck, voice, words and colours), or to none. */
function activate(next: Course | null): void {
  if (next === course && next) return;
  course = next;
  const settings = $<HTMLAnchorElement>("#settings-link");
  if (next) {
    setActiveCourse(next);
    store.useCourse(next.id);
    setSpeechLang(next.lang);
    setTheme(next.id, next.themeColor, next.lang, `Lingua - ${next.ui.brand}`, `Lingua - ${next.ui.brand}`);
    settings.href = courseHref("settings");
    settings.hidden = false;
  } else {
    setTheme("home", HOME_COLOR, "en", "Lingua", "Lingua");
    settings.hidden = true;
  }
  updateStreak();
}

/** Pages inside a course. "#/l/3" style links from before course routes are redirected. */
const PAGES = new Set(["l", "c", "final", "review", "quiz", "sprint", "blitz", "settings"]);

/**
 * Routes: #/ landing page, #/<course> course home (e.g. #/pt-BR, #/de-DE), and inside a course
 * #/<course>/l/<id> lesson, /c/<unit> checkpoint, /final, /review, /quiz, /sprint, /blitz, /settings.
 */
async function route(): Promise<void> {
  endSession();
  const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
  const [first, page, arg] = parts;
  const found = courses.find((c) => c.id.toLowerCase() === first?.toLowerCase());

  if (!found) {
    if (first && PAGES.has(first)) {
      const legacy = courses.find((c) => c.id === savedCourseId()) ?? courses[0];
      history.replaceState(null, "", `#/${legacy?.id}/${parts.join("/")}`);
      return route();
    }
    if (first) history.replaceState(null, "", "#/");
    activate(null);
    $("#back").hidden = true;
    renderLanding(courses);
    return;
  }

  activate(found);
  $("#back").hidden = false;
  const id = Number(arg);
  try {
    switch (page) {
      case "l":
        if (found.lessons.some((l) => l.id === id)) return await playLesson(found, id);
        break;
      case "c":
        if (found.units.some((u) => u.id === id)) return await playCheckpoint(found, id);
        break;
      case "final":
        return await playFinal(found);
      case "review":
        if (await playReview(found)) return;
        break;
      case "quiz":
        if (await playQuiz(found)) return;
        break;
      case "sprint":
        return await playSprint(found);
      case "blitz":
        return await playBlitz(found);
      case "settings":
        return renderSettings();
    }
    if (page) history.replaceState(null, "", courseHref());
    renderHome(found, courses);
  } catch (err) {
    console.error(err);
    $("#view").innerHTML =
      `<p class="notice">Something went wrong loading this page. Check your connection and try again.</p><a class="btn" href="${courseHref()}">Back to course</a>`;
  }
}

$("#back").onclick = async () => {
  if (inSession() && !(await ask("Leave this lesson? Your progress in it will be lost."))) return;
  // From a page inside a course back to the course; from a course home back to the landing page.
  const inCourse = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).length > 1;
  location.hash = course && inCourse ? courseHref() : "#/";
};
window.addEventListener("hashchange", () => void route());
document.addEventListener("progress-changed", updateStreak);
applyTheme();
void route();

// Save an open lesson before reloading into the new version.
if (import.meta.env.PROD) watchForUpdates(endSession);
