/** One accepted answer, or a list of accepted alternatives. */
export type Answer = string | readonly string[];

interface ExerciseBase {
  /** Instruction line shown above the exercise (English). */
  instr?: string;
  /** Shown after checking. May contain simple HTML. */
  explain?: string;
}

export interface MultipleChoice extends ExerciseBase {
  type: "mc";
  prompt: string;
  options: readonly string[];
  /** Index into options. */
  answer: number;
  /** Text in the course language to read aloud with a play button. */
  say?: string;
}

export interface Fill extends ExerciseBase {
  type: "fill";
  /** Each `___` is one blank. */
  prompt: string;
  /** One entry per blank. */
  answers: readonly Answer[];
  hint?: string;
}

export interface Conjugation extends ExerciseBase {
  type: "conj";
  verb: string;
  tense: string;
  /** Person label → correct form. */
  forms: Readonly<Record<string, Answer>>;
}

export interface WordOrder extends ExerciseBase {
  type: "order";
  /** Words in the correct order. */
  words: readonly string[];
  prompt?: string;
  /** Other accepted sentences. */
  alt?: readonly string[];
}

export interface Match extends ExerciseBase {
  type: "match";
  pairs: readonly (readonly [string, string])[];
}

export interface DialogueLine {
  /** Speaker name. */
  s: string;
  /** Text spoken. */
  t: string;
}

export interface Listening extends ExerciseBase {
  type: "listen";
  intro?: string;
  lines: readonly DialogueLine[];
  questions: readonly { q: string; options: readonly string[]; answer: number }[];
  /** Multiplies the normal speech rate, e.g. 1.2 for native-speed practice. The slow button ignores it. */
  speed?: number;
  translation?: string;
  /**
   * Speaker → "f" or "m", for speakers whose gender the engine can't tell from the name, intro or
   * dialogue (see engine/gender.ts). Picks a matching voice.
   */
  genders?: Readonly<Record<string, "f" | "m">>;
}

export interface Dictation extends ExerciseBase {
  type: "dictation";
  text: string;
  translation?: string;
  hint?: string;
}

/** A reading text with multiple-choice questions. */
export interface Reading extends ExerciseBase {
  type: "read";
  title?: string;
  /** Paragraphs of the text. May contain simple HTML. */
  text: readonly string[];
  questions: readonly { q: string; options: readonly string[]; answer: number }[];
}

/**
 * A writing or speaking task the learner marks themselves: they answer, open the model answer,
 * then tick the criteria their answer meets. The score is the share of ticked criteria.
 */
export interface Production extends ExerciseBase {
  type: "write" | "speak";
  /** The task. May contain simple HTML. */
  task: string;
  /** Writing only: words needed before the model answer can be opened. */
  minWords?: number;
  /** Speaking only: suggested preparation time in seconds. */
  prepSeconds?: number;
  /** Model answer. May contain simple HTML. */
  model: string;
  /** Checklist for self-marking. */
  criteria: readonly string[];
}

export type Exercise =
  | MultipleChoice
  | Fill
  | Conjugation
  | WordOrder
  | Match
  | Listening
  | Dictation
  | Reading
  | Production;
export type ExerciseType = Exercise["type"];

export interface Slide {
  title: string;
  /** Trusted, authored HTML. Elements with `data-say` get a play button. */
  html: string;
}

export interface VocabItem {
  /** The word or phrase in the course language (nouns with article). */
  term: string;
  /** Meaning, in English. */
  gloss: string;
  /** Optional example sentence in the course language (gets a play button). */
  example?: string;
  /** Optional group heading, e.g. "Kollokationen". Consecutive items with the same group are shown together. */
  group?: string;
}

export interface Lesson {
  id: number;
  title: string;
  grammar: string;
  theme: string;
  slides: readonly Slide[];
  vocab: readonly VocabItem[];
  exercises: readonly Exercise[];
}

export interface LessonMeta {
  id: number;
  title: string;
  grammar: string;
  theme: string;
}

export interface Unit {
  id: number;
  title: string;
  subtitle: string;
  lessons: readonly number[];
}

/** Words the engine shows around the content. Each course supplies its own. */
export interface UiStrings {
  /** Short name shown in the header after "Lingua - ", e.g. "Português B1". */
  brand: string;
  loading: string;
  preparingTest: string;
  start: string;
  continue: string;
  check: string;
  startExercises: string;
  backToCourse: string;
  /** Result screen: repeat the lesson / retake the test. */
  redoLesson: string;
  redoTest: string;
  /** Result screen: go straight to the next step, e.g. "Next: Lição 2". */
  nextStep: (title: string) => string;
  /** Word games: the home card, the two games, and their shared words. */
  games: string;
  sprint: string;
  sprintSub: string;
  sprintWords: (n: number) => string;
  blitz: string;
  blitzSub: string;
  blitzResult: (right: number, total: number) => string;
  gamePlay: string;
  gameKeys: string;
  gameStreak: string;
  gameOver: string;
  gameBest: (n: number) => string;
  gameNewBest: string;
  gameNoWords: string;
  playAgain: string;
  /** Heading of the home screen card for review or quiz. */
  practice: string;
  /** Quiz of exercises from finished lessons (nothing is saved). */
  quiz: string;
  quizSub: string;
  quizButton: string;
  newQuiz: string;
  exerciseOf: (n: number, total: number) => string;
  praise: readonly string[];
  almost: string;
  wrong: string;
  answer: string;
  watchAccents: string;
  accentSlips: string;
  wordsRight: (pct: number) => string;
  wrongMatches: (n: number) => string;
  listenRight: (ok: number, n: number) => string;
  transcript: string;
  correctText: string;
  play: string;
  slow: string;
  stop: string;
  vocabTitle: string;
  vocabHint: string;
  lesson: string;
  unit: string;
  checkpoint: string;
  checkpointSub: (from: number, to: number, pass: number) => string;
  finalTest: string;
  finalSub: (pass: number) => string;
  review: string;
  reviewDue: (words: number, exercises: number) => string;
  reviewButton: string;
  reviewNothing: string;
  reviewLeft: (n: number) => string;
  resultPassed: string;
  resultAlmost: string;
  resultDone: string;
  resultPassedNote: string;
  resultFailedNote: (pass: number) => string;
  welcomeBack: string;
  letsStart: string;
  startLesson1: string;
  /** Restarts a lesson that was saved half-way. */
  startOver: string;
  /** Home screen note on a lesson left half-way. */
  inProgress: (page: number, pages: number) => string;
  lessonsDone: string;
  dayStreak: string;
  average: string;
  days: (n: number) => string;
  instr: Readonly<Record<ExerciseType, string>>;
  vocabQuizMeaning: string;
  vocabQuizType: (gloss: string) => string;
  /** Self-marked writing and speaking tasks. */
  showModel: string;
  modelAnswer: string;
  selfCheck: string;
  wordCount: (n: number, min: number) => string;
  speakHint: (prepSeconds: number) => string;
  criteriaMet: (ok: number, n: number) => string;
  /** Sentence read by "Test voice" in Settings. */
  testPhrase: string;
  /** How the voice is named in the device's settings, e.g. "Portuguese (Brazil)". */
  voiceName: string;
}

export interface TestShape {
  /** Written exercises drawn from each lesson. */
  perLesson: number;
  listens: number;
  dictations: number;
}

export interface Course {
  id: string;
  title: string;
  /** Short label for the course switcher. */
  short: string;
  /** Level shown on the landing page, e.g. "A2 → B1+". */
  level: string;
  /** One or two sentences (English) introducing the course on the landing page. */
  blurb: string;
  /** Header colour, also used as the browser theme colour. Must match the course's CSS. */
  themeColor: string;
  /** BCP 47 language tag used for speech synthesis, e.g. "pt-BR". */
  lang: string;
  /** Score (percent) needed to unlock the next lesson. */
  lessonPass: number;
  /** Score (percent) needed to pass a checkpoint or the final test. */
  testPass: number;
  units: readonly Unit[];
  lessons: readonly LessonMeta[];
  /** Articles of singular nouns, for the article sprint (e.g. der, die, das). */
  articles?: readonly string[];
  /** Extra keys shown above text inputs (accented letters). */
  accentKeys: string;
  /** Shape of the generated checkpoint and final tests. */
  checkpointShape: TestShape;
  finalShape: TestShape;
  ui: UiStrings;
  /** Whether the course path ends with a final test. Default true. */
  final?: boolean;
  /** Lazily loads one lesson. */
  loadLesson: (id: number) => Promise<Lesson>;
  /** Optional hand-written items added to a unit's checkpoint. */
  loadCheckpoint?: (unitId: number) => Promise<readonly Exercise[]>;
  /**
   * Optional hand-written items for the final test (reading, listening, writing, speaking).
   * With them the final test runs in exam order and each part counts equally.
   */
  loadFinal?: () => Promise<readonly Exercise[]>;
}
