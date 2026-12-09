import type { Course, Exercise, Fill, Lesson, MultipleChoice, TestShape, VocabItem } from "../types.ts";
import { ui } from "./active.ts";
import { isListening } from "./exercises.ts";
import { coursePath, isUnlocked, type Stop, stopHref } from "./path.ts";
import { type Step, showResult, startSession } from "./player.ts";
import { exerciseKey } from "./srs.ts";
import { addLessonVocab, dueKeys, record, store } from "./storage.ts";
import { $, esc, pick, shuffle } from "./util.ts";

const loading = (text = ui().loading): void => {
  $("#view").innerHTML = `<p class="loading">${esc(text)}</p>`;
};

const stopTitle = (stop: Stop): string =>
  stop.type === "lesson"
    ? `${ui().lesson} ${stop.id}`
    : stop.type === "checkpoint"
      ? `${ui().checkpoint} ${stop.id}`
      : ui().finalTest;

/** Link to the step after `key` on the course path, if it is open (e.g. after passing). */
function nextAfter(course: Course, key: string): { href: string; label: string } | undefined {
  const path = coursePath(course);
  const i = path.findIndex((s) => s.key === key) + 1;
  const next = path[i];
  if (!i || !next || !isUnlocked(course, path, i)) return undefined;
  return { href: stopHref(next), label: ui().nextStep(stopTitle(next)) };
}

export async function playLesson(course: Course, id: number): Promise<void> {
  loading();
  const lesson = await course.loadLesson(id);
  const steps: Step[] = [
    ...lesson.slides.map((slide): Step => ({ kind: "slide", slide })),
    ...(lesson.vocab.length ? [{ kind: "vocab", words: lesson.vocab } as Step] : []),
    ...lesson.exercises.map((ex, k): Step => ({ kind: "ex", ex, ref: `${id}:${k}` })),
  ];
  const title = `${ui().lesson} ${id} · ${lesson.title}`;
  startSession({
    kicker: title,
    steps,
    saveKey: `l${id}`,
    onFinish: (pct) => {
      record(`l${id}`, pct);
      addLessonVocab(id, lesson.vocab.length);
      showResult({
        pct,
        pass: course.lessonPass,
        title,
        next: nextAfter(course, `l${id}`),
        retry: { label: ui().redoLesson, run: () => void playLesson(course, id) },
      });
    },
  });
}

interface Tagged {
  ex: Exercise;
  ref: string;
}

/** Random mix: some written exercises per lesson plus a few listening tasks and dictations. */
async function buildTest(course: Course, ids: readonly number[], shape: TestShape): Promise<Tagged[]> {
  const lessons = await Promise.all(ids.map((id) => course.loadLesson(id)));
  const written: Tagged[] = [];
  const listening: Tagged[] = [];
  const dictation: Tagged[] = [];
  for (const lesson of lessons) {
    const tagged = lesson.exercises.map((ex, k): Tagged => ({ ex, ref: `${lesson.id}:${k}` }));
    written.push(
      ...pick(
        tagged.filter((t) => !isListening(t.ex) && t.ex.type !== "match"),
        shape.perLesson,
      ),
    );
    listening.push(...tagged.filter((t) => t.ex.type === "listen"));
    dictation.push(...tagged.filter((t) => t.ex.type === "dictation"));
  }
  return [...written, ...pick(listening, shape.listens), ...pick(dictation, shape.dictations)];
}

/** The grammar topic of the lesson behind a ref ("<lesson>:<index>"), for exercises shown out of their lesson. */
function topicOf(course: Course, ref: string | undefined): { topic: string } | Record<string, never> {
  const id = Number(ref?.match(/^(\d+):/)?.[1]);
  const grammar = course.lessons.find((l) => l.id === id)?.grammar;
  return grammar ? { topic: grammar } : {};
}

const toSteps = (course: Course, items: readonly Tagged[]): Step[] =>
  items.map((t): Step => ({ kind: "ex", ex: t.ex, ref: t.ref, ...topicOf(course, t.ref) }));

export async function playCheckpoint(course: Course, unitId: number): Promise<void> {
  const unit = course.units.find((u) => u.id === unitId);
  if (!unit) throw new Error(`Unit ${unitId} not found`);
  loading(ui().preparingTest);
  const drawn = await buildTest(course, unit.lessons, course.checkpointShape);
  const own = ((await course.loadCheckpoint?.(unitId)) ?? []).map((ex, k): Tagged => ({ ex, ref: `c${unitId}:${k}` }));
  // Hand-written checkpoint items come first (they are the unit's own test), then the mixed lesson items.
  const steps = toSteps(course, [...own, ...shuffle(drawn)]);
  const title = `${ui().checkpoint} ${unitId} · ${unit.title}`;
  startSession({
    kicker: title,
    steps,
    onFinish: (pct) => {
      record(`c${unitId}`, pct);
      showResult({
        pct,
        pass: course.testPass,
        title,
        next: nextAfter(course, `c${unitId}`),
        retry: { label: ui().redoTest, run: () => void playCheckpoint(course, unitId) },
      });
    },
  });
}

/** Exam order of the final test: reading, language in use, listening, writing, speaking. */
const finalPart = (ex: Exercise): number =>
  ex.type === "read" ? 0 : isListening(ex) ? 2 : ex.type === "write" ? 3 : ex.type === "speak" ? 4 : 1;

export async function playFinal(course: Course): Promise<void> {
  loading(ui().preparingTest);
  const drawn = shuffle(
    await buildTest(
      course,
      course.lessons.map((l) => l.id),
      course.finalShape,
    ),
  );
  const own = (await course.loadFinal?.()) ?? [];
  let steps: Step[];
  if (!own.length) {
    steps = toSteps(course, drawn);
  } else {
    // Hand-written exam parts plus drawn lesson items, grouped by part. Each part counts equally.
    const parts: Step[][] = [[], [], [], [], []];
    for (const ex of own) parts[finalPart(ex)]?.push({ kind: "ex", ex });
    for (const t of drawn)
      parts[finalPart(t.ex)]?.push({ kind: "ex", ex: t.ex, ref: t.ref, ...topicOf(course, t.ref) });
    steps = parts.flatMap((p) => p.map((step): Step => ({ ...step, weight: 1 / p.length }) as Step));
  }
  const title = ui().finalTest;
  startSession({
    kicker: title,
    steps,
    onFinish: (pct) => {
      record("final", pct);
      showResult({
        pct,
        pass: course.testPass,
        title,
        retry: { label: ui().redoTest, run: () => void playFinal(course) },
      });
    },
  });
}

/** Finds the exercise behind a ref: "<lesson>:<index>" or "c<unit>:<index>". */
async function exerciseForRef(course: Course, ref: string): Promise<Exercise | undefined> {
  const m = ref.match(/^(c?)(\d+):(\d+)$/);
  if (!m) return undefined;
  const id = Number(m[2]);
  const k = Number(m[3]);
  if (m[1]) {
    if (!course.units.some((u) => u.id === id)) return undefined;
    return (await course.loadCheckpoint?.(id))?.[k];
  }
  if (!course.lessons.some((l) => l.id === id)) return undefined;
  return (await course.loadLesson(id)).exercises[k];
}

/**
 * A quiz item for one vocabulary card. New cards (box 0 and 1) ask for the meaning;
 * later boxes ask the learner to type the word from its meaning.
 */
export function vocabExercise(item: VocabItem, box: number, pool: readonly VocabItem[]): Exercise {
  if (box < 2) {
    const others = pick([...new Set(pool.filter((v) => v.gloss !== item.gloss).map((v) => v.gloss))], 3);
    const options = shuffle([item.gloss, ...others]);
    const ex: MultipleChoice = {
      type: "mc",
      instr: ui().vocabQuizMeaning,
      prompt: esc(item.term),
      say: item.term,
      options: options.map(esc),
      answer: options.indexOf(item.gloss),
      ...(item.example ? { explain: esc(item.example) } : {}),
    };
    return ex;
  }
  const ex: Fill = {
    type: "fill",
    instr: ui().vocabQuizType(esc(item.gloss)),
    prompt: "___",
    answers: [item.term],
    ...(item.example ? { explain: esc(item.example) } : {}),
  };
  return ex;
}

const REVIEW_SIZE = 20;

/** Spaced-repetition review: due vocabulary and missed exercises, mixed. Returns false if nothing is due. */
export async function playReview(course: Course): Promise<boolean> {
  const keys = dueKeys().slice(0, REVIEW_SIZE);
  if (!keys.length) return false;
  loading();
  const lessonCache = new Map<number, Lesson>();
  const lessonOf = async (id: number): Promise<Lesson | undefined> => {
    if (!course.lessons.some((l) => l.id === id)) return undefined;
    let l = lessonCache.get(id);
    if (!l) {
      l = await course.loadLesson(id);
      lessonCache.set(id, l);
    }
    return l;
  };
  const steps: Step[] = [];
  for (const key of shuffle(keys)) {
    const card = store.progress.srs[key];
    if (!card) continue;
    if (key.startsWith("v:")) {
      const [, l, i] = key.split(":").map(Number);
      const lesson = await lessonOf(l ?? -1);
      const item = lesson?.vocab[i ?? -1];
      if (lesson && item) steps.push({ kind: "ex", ex: vocabExercise(item, card.box, lesson.vocab), card: key });
    } else {
      const ex = await exerciseForRef(course, key.slice(2));
      if (ex) steps.push({ kind: "ex", ex, card: key, ...topicOf(course, key.slice(2)) });
    }
  }
  if (!steps.length) return false;
  const title = ui().review;
  startSession({
    kicker: title,
    steps,
    onFinish: (pct) => {
      const left = dueKeys().length;
      showResult({ pct, pass: null, title, extra: `<p class="muted">${esc(ui().reviewLeft(left))}</p>` });
    },
  });
  return true;
}

const QUIZ_SIZE = 20;
/** At most this many quiz items come from past mistakes; the rest are drawn at random. */
const QUIZ_MISTAKES = 14;

/** Lessons the learner has finished at least once. */
export const finishedLessons = (course: Course): number[] =>
  course.lessons.filter((l) => store.progress.items[`l${l.id}`]).map((l) => l.id);

/**
 * Practice quiz: up to 20 exercises from finished lessons, mistakes first (most recent misses
 * first), then random ones. Nothing is recorded. Returns false if no lesson is finished yet.
 */
export async function playQuiz(course: Course): Promise<boolean> {
  const ids = finishedLessons(course);
  if (!ids.length) return false;
  loading(ui().preparingTest);
  const lessons = await Promise.all(ids.map((id) => course.loadLesson(id)));
  const all = lessons.flatMap((l) =>
    l.exercises
      .map((ex, k): Tagged => ({ ex, ref: `${l.id}:${k}` }))
      // Self-marked writing and speaking tasks are too long for a quick quiz.
      .filter((t) => t.ex.type !== "write" && t.ex.type !== "speak"),
  );
  const deck = store.progress.srs;
  const box = (t: Tagged): number => deck[exerciseKey(t.ref)]?.box ?? Number.POSITIVE_INFINITY;
  // Shuffle first, then a stable sort: random order among cards in the same box.
  const missed = shuffle(all.filter((t) => deck[exerciseKey(t.ref)])).sort((a, b) => box(a) - box(b));
  const mistakes = missed.slice(0, QUIZ_MISTAKES);
  const others = pick(
    all.filter((t) => !mistakes.includes(t)),
    QUIZ_SIZE - mistakes.length,
  );
  const items = shuffle([...mistakes, ...others]).slice(0, QUIZ_SIZE);
  const title = ui().quiz;
  startSession({
    kicker: title,
    steps: toSteps(course, items),
    track: false,
    onFinish: (pct) => {
      showResult({ pct, pass: null, title, retry: { label: ui().newQuiz, run: () => void playQuiz(course) } });
    },
  });
  return true;
}
