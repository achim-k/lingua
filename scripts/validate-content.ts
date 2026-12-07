/**
 * Checks every lesson and checkpoint file of every course for authoring mistakes the type checker
 * can't see: blank counts, answer indexes, duplicate options, missing listening/dictation tasks, and
 * each course's size rules (the German course asks for ~40 words and ~16 exercises per lesson).
 * Run with: npm run validate
 */
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { speakerGenders } from "../src/engine/gender.ts";
import type { Exercise, Lesson } from "../src/types.ts";

interface Rules {
  minVocab: number;
  minExercises: number;
  /** Minimum words in the longest listening text of each lesson. */
  minListeningWords: number;
  minQuestions: number;
}

const RULES: Record<string, Rules> = {
  pt: { minVocab: 1, minExercises: 1, minListeningWords: 0, minQuestions: 1 },
  de: { minVocab: 36, minExercises: 15, minListeningWords: 280, minQuestions: 5 },
};

const root = fileURLToPath(new URL("../src/course/", import.meta.url));
const errors: string[] = [];
let lessonCount = 0;
let exerciseCount = 0;

function checkExercise(ex: Exercise, where: string): void {
  exerciseCount++;
  switch (ex.type) {
    case "mc":
      if (!(ex.answer >= 0 && ex.answer < ex.options.length)) errors.push(`${where}: answer index out of range`);
      if (new Set(ex.options).size !== ex.options.length) errors.push(`${where}: duplicate options`);
      break;
    case "fill": {
      const blanks = ex.prompt.split("___").length - 1;
      if (blanks !== ex.answers.length) errors.push(`${where}: ${blanks} blanks but ${ex.answers.length} answers`);
      break;
    }
    case "listen":
    case "read":
      if (ex.type === "listen")
        for (const [s, g] of speakerGenders(ex.lines, ex.intro, ex.genders))
          if (!g) errors.push(`${where}: can't tell whether "${s}" is female or male; add it to genders`);
      ex.questions.forEach((q, k) => {
        if (!(q.answer >= 0 && q.answer < q.options.length)) errors.push(`${where} question ${k + 1}: bad answer`);
        if (new Set(q.options).size !== q.options.length) errors.push(`${where} question ${k + 1}: duplicate options`);
      });
      break;
    case "match":
      if (new Set(ex.pairs.map((p) => p[0])).size !== ex.pairs.length) errors.push(`${where}: duplicate left items`);
      if (new Set(ex.pairs.map((p) => p[1])).size !== ex.pairs.length) errors.push(`${where}: duplicate right items`);
      break;
    case "order":
      if (ex.words.length < 2) errors.push(`${where}: too few words`);
      break;
    case "write":
    case "speak":
      if (!ex.criteria.length) errors.push(`${where}: no criteria`);
      if (!ex.model.trim()) errors.push(`${where}: no model answer`);
      break;
    case "conj":
    case "dictation":
      break;
  }
}

const words = (ex: Exercise): number =>
  ex.type === "listen" ? ex.lines.reduce((n, l) => n + l.t.split(/\s+/).length, 0) : 0;

for (const course of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const rules = RULES[course.name];
  if (!rules) {
    errors.push(`${course.name}: no validation rules`);
    continue;
  }
  const dir = `${root}${course.name}/lessons/`;
  const files = readdirSync(dir)
    .filter((f) => /^l\d+\.ts$/.test(f))
    .sort();
  for (const file of files) {
    lessonCount++;
    const name = `${course.name}/${file}`;
    const lesson = ((await import(`file://${dir}${file}`)) as { default: Lesson }).default;
    if (`l${String(lesson.id).padStart(2, "0")}.ts` !== file)
      errors.push(`${name}: id ${lesson.id} does not match file name`);
    if (!lesson.exercises.some((e) => e.type === "listen")) errors.push(`${name}: no listening exercise`);
    if (!lesson.exercises.some((e) => e.type === "dictation")) errors.push(`${name}: no dictation`);
    if (lesson.vocab.length < rules.minVocab)
      errors.push(`${name}: ${lesson.vocab.length} words, need ${rules.minVocab}`);
    if (new Set(lesson.vocab.map((v) => v.term)).size !== lesson.vocab.length) errors.push(`${name}: duplicate words`);
    if (lesson.exercises.length < rules.minExercises)
      errors.push(`${name}: ${lesson.exercises.length} exercises, need ${rules.minExercises}`);
    const longest = Math.max(0, ...lesson.exercises.map(words));
    if (longest < rules.minListeningWords)
      errors.push(`${name}: longest listening text has ${longest} words, need ${rules.minListeningWords}`);
    for (const ex of lesson.exercises)
      if (ex.type === "listen" && ex.questions.length < rules.minQuestions && words(ex) >= rules.minListeningWords)
        errors.push(`${name}: long listening task needs ${rules.minQuestions} questions`);
    for (const [i, ex] of lesson.exercises.entries()) checkExercise(ex, `${name} exercise ${i + 1}`);
  }
  const cdir = `${root}${course.name}/checkpoints/`;
  if (existsSync(cdir)) {
    for (const file of readdirSync(cdir).filter((f) => /^c\d+\.ts$/.test(f))) {
      const items = ((await import(`file://${cdir}${file}`)) as { default: readonly Exercise[] }).default;
      for (const [i, ex] of items.entries()) checkExercise(ex, `${course.name}/checkpoints/${file} item ${i + 1}`);
    }
  }
}

for (const course of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const file = `${root}${course.name}/final.ts`;
  if (!existsSync(file)) continue;
  const items = ((await import(`file://${file}`)) as { default: readonly Exercise[] }).default;
  for (const [i, ex] of items.entries()) checkExercise(ex, `${course.name}/final.ts item ${i + 1}`);
  for (const type of ["read", "listen", "write", "speak"] as const)
    if (!items.some((e) => e.type === type)) errors.push(`${course.name}/final.ts: no ${type} part`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${lessonCount} lessons, ${exerciseCount} exercises`);
