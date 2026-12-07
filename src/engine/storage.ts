import * as srs from "./srs.ts";
import { dayKey } from "./util.ts";

export interface ItemRecord {
  best: number;
  last: number;
  attempts: number;
  date: string;
}

/** A lesson the learner left before finishing it. */
export interface OpenLesson {
  /** Number of pages when saved; a lesson whose content changed since is started fresh. */
  steps: number;
  index: number;
  reached: number;
  /** Answers by page index. Checked ones carry their score; others are drafts. */
  answers: Record<number, { state: unknown; score?: number; weight?: number }>;
}

export interface Progress {
  /** Keyed by "l<lesson>", "c<unit>" or "final". */
  items: Record<string, ItemRecord>;
  /** Spaced-repetition cards for vocabulary and missed exercises. */
  srs: srs.Deck;
  /** Days practised, YYYY-MM-DD. */
  days: string[];
  /** Unfinished lessons, keyed like items ("l<lesson>"). */
  open: Record<string, OpenLesson>;
  /** Best score per word game ("sprint", "blitz"). */
  best: Record<string, number>;
}

export interface Settings {
  /** Chosen voice per language tag, e.g. { "pt-BR": "<voiceURI>" }. */
  voices: Record<string, string>;
  rate: number;
  slow: number;
  unlockAll: boolean;
  accents: boolean;
  /** Matching exercises read the tapped word aloud. */
  matchAudio: boolean;
  /** Colour theme: follow the system, or always light / dark. */
  theme: "auto" | "light" | "dark";
}

const progressKey = (courseId: string): string => `lingua-progress-${courseId}`;
const SETTINGS_KEY = "lingua-settings";
const COURSE_KEY = "lingua-course";

export const emptyProgress = (): Progress => ({ items: {}, srs: {}, days: [], open: {}, best: {} });
const defaultSettings = (): Settings => ({
  voices: {},
  rate: 0.95,
  slow: 0.7,
  unlockAll: false,
  accents: true,
  matchAudio: false,
  theme: "auto",
});

function read<T extends object>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...(JSON.parse(raw) as Partial<T>) } : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable: keep working in memory */
  }
}

export const store = {
  /** Course whose progress is loaded. */
  courseId: "",
  progress: emptyProgress(),
  settings: read(SETTINGS_KEY, defaultSettings()),
  /** Loads the progress of a course and makes it the active one. */
  useCourse(id: string): void {
    this.courseId = id;
    this.progress = read(progressKey(id), emptyProgress());
    write(COURSE_KEY, { id });
  },
  saveProgress(): void {
    if (this.courseId) write(progressKey(this.courseId), this.progress);
  },
  saveSettings(): void {
    write(SETTINGS_KEY, this.settings);
  },
  replaceProgress(p: Progress): void {
    this.progress = { ...emptyProgress(), ...p };
    this.saveProgress();
  },
};

/** Applies the chosen colour theme to the page (index.html does the same before first paint). */
export function applyTheme(): void {
  const t = store.settings.theme;
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
}

/** Stored progress of any course, without making it the active one. */
export const progressOf = (courseId: string): Progress =>
  courseId === store.courseId ? store.progress : read(progressKey(courseId), emptyProgress());

/** The course chosen last time, if any. */
export const savedCourseId = (): string | null => read<{ id?: string }>(COURSE_KEY, {}).id ?? null;

export function markToday(): void {
  const t = dayKey();
  const p = store.progress;
  if (!p.days.includes(t)) {
    p.days = [...p.days, t].slice(-400);
    store.saveProgress();
  }
}

/** Consecutive days practised in a course (default: the active one), ending today (or yesterday if not yet today). */
export function streak(progress: Progress = store.progress): number {
  const set = new Set(progress.days);
  const d = new Date();
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function record(key: string, pct: number): void {
  const prev = store.progress.items[key];
  store.progress.items[key] = {
    best: Math.max(prev?.best ?? 0, pct),
    last: pct,
    attempts: (prev?.attempts ?? 0) + 1,
    date: dayKey(),
  };
  store.saveProgress();
}

/** Saves (or with null, forgets) where the learner is in an unfinished lesson. */
export function saveOpen(key: string, state: OpenLesson | null): void {
  if (state) store.progress.open[key] = state;
  else delete store.progress.open[key];
  store.saveProgress();
}

/** A wrong answer in a lesson or test becomes a review card due today. Right answers leave the schedule alone. */
export function trackMistake(ref: string | undefined, score: number): void {
  if (!ref || score >= 0.99) return;
  srs.addMistake(store.progress.srs, ref, dayKey());
  store.saveProgress();
}

/** Schedules a lesson's vocabulary for review (first review tomorrow). */
export function addLessonVocab(lesson: number, count: number): void {
  srs.addVocab(store.progress.srs, lesson, count, dayKey());
  store.saveProgress();
}

/** Records one review answer for a card. */
export function reviewCard(key: string, correct: boolean): void {
  const card = store.progress.srs[key];
  if (!card) return;
  store.progress.srs[key] = srs.answer(card, correct, dayKey());
  store.saveProgress();
}

export const dueKeys = (progress: Progress = store.progress): string[] => srs.dueKeys(progress.srs, dayKey());

export function dueCounts(): { words: number; exercises: number } {
  const keys = dueKeys();
  const words = keys.filter(srs.isVocabKey).length;
  return { words, exercises: keys.length - words };
}
