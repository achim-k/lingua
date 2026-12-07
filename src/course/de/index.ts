import type { Course, Exercise, Lesson, LessonMeta, Unit } from "../../types.ts";
import { deUi } from "./ui.ts";

const modules = import.meta.glob<{ default: Lesson }>("./lessons/l*.ts");
const checkpoints = import.meta.glob<{ default: readonly Exercise[] }>("./checkpoints/c*.ts");
const lessonFile = (id: number): string => `./lessons/l${String(id).padStart(2, "0")}.ts`;
const hasLesson = (id: number): boolean => lessonFile(id) in modules;

/** The full plan. Lessons appear in the app as soon as their file exists. */
const plannedUnits: Unit[] = [
  { id: 1, title: "Grundlagen", subtitle: "B2-Wiederholung", lessons: [1, 2, 3, 4, 5] },
  { id: 2, title: "Komplexe Sätze", subtitle: "Konnektoren, Infinitivsätze, Wortstellung", lessons: [6, 7, 8, 9, 10] },
  {
    id: 3,
    title: "Nominalstil",
    subtitle: "Nominalisierung, Partizipien, Funktionsverbgefüge",
    lessons: [11, 12, 13, 14, 15],
  },
  {
    id: 4,
    title: "Indirekte Rede und Modalität",
    subtitle: "Konjunktiv I, Modalverben, Partikeln",
    lessons: [16, 17, 18, 19, 20],
  },
  {
    id: 5,
    title: "Wortschatz in der Tiefe",
    subtitle: "Wortbildung, Kollokationen, Register",
    lessons: [21, 22, 23, 24, 25],
  },
  {
    id: 6,
    title: "C1+ Synthese",
    subtitle: "Wissenschaft, Argumentation, gesprochene Sprache",
    lessons: [26, 27, 28, 29, 30],
  },
];

const plannedLessons: LessonMeta[] = [
  { id: 1, title: "Was wäre, wenn …", grammar: "Konjunktiv II", theme: "Arbeit und Lebensentwürfe" },
  { id: 2, title: "Es wird geforscht", grammar: "Passiv und Passiversatz", theme: "Wissenschaft und Technik" },
  { id: 3, title: "Das Viertel, in dem ich wohne", grammar: "Relativsätze", theme: "Stadt und Wohnen" },
  { id: 4, title: "Worauf es ankommt", grammar: "Verben mit Präpositionen", theme: "Gesundheit und Psyche" },
  { id: 5, title: "Unter Druck", grammar: "Wechselpräpositionen", theme: "Umwelt und Klima" },
  { id: 6, title: "Nachdem alles anders wurde", grammar: "Temporale Konnektoren", theme: "Biografien und Migration" },
  {
    id: 7,
    title: "Obwohl, damit, sodass",
    grammar: "Kausal-, Konzessiv-, Final- und Konsekutivsätze",
    theme: "Bildung und Schule",
  },
  { id: 8, title: "Je mehr, desto besser?", grammar: "Zweiteilige Konnektoren", theme: "Medien und Digitalisierung" },
  { id: 9, title: "Ohne lange zu zögern", grammar: "Infinitivsätze", theme: "Beruf und Bewerbung" },
  { id: 10, title: "Alles an seinem Platz", grammar: "Wortstellung und Mittelfeld", theme: "Kultur und Literatur" },
  { id: 11, title: "Die Umsetzung der Reform", grammar: "Nominalisierung", theme: "Politik und Verwaltung" },
  {
    id: 12,
    title: "Wegen steigender Preise",
    grammar: "Nominalisierung von Nebensätzen",
    theme: "Wirtschaft und Konsum",
  },
  {
    id: 13,
    title: "Die zu prüfende Studie",
    grammar: "Erweiterte Partizipialattribute",
    theme: "Medizin und Forschung",
  },
  { id: 14, title: "Zur Sprache bringen", grammar: "Funktionsverbgefüge", theme: "Recht und Gesellschaft" },
  {
    id: 15,
    title: "Angesichts der Geschichte",
    grammar: "Genitiv und Genitivpräpositionen",
    theme: "Geschichte und Erinnerungskultur",
  },
  { id: 16, title: "Wie es heißt …", grammar: "Konjunktiv I", theme: "Nachrichten und Journalismus" },
  {
    id: 17,
    title: "Laut Angaben der Ministerin",
    grammar: "Indirekte Rede in den Medien",
    theme: "Politik und Wahlkampf",
  },
  { id: 18, title: "Er soll es gewesen sein", grammar: "Subjektive Modalverben", theme: "Kriminalität und Justiz" },
  { id: 19, title: "Das dürfte sich ändern", grammar: "Vermutungen ausdrücken", theme: "Zukunft und KI" },
  { id: 20, title: "Das ist ja doch nicht so schlimm", grammar: "Modalpartikeln", theme: "Alltag und Beziehungen" },
  {
    id: 21,
    title: "Verstehen und missverstehen",
    grammar: "Untrennbare Präfixe",
    theme: "Kommunikation und Konflikte",
  },
  {
    id: 22,
    title: "Umfahren oder umfahren?",
    grammar: "Trennbare und doppelförmige Verben",
    theme: "Reisen und Mobilität",
  },
  { id: 23, title: "Maßnahmen ergreifen", grammar: "Kollokationen", theme: "Gesellschaft und sozialer Wandel" },
  { id: 24, title: "Auf dem Holzweg", grammar: "Redewendungen", theme: "Gefühle und Humor" },
  {
    id: 25,
    title: "Kriegen, bekommen, erhalten",
    grammar: "Register und falsche Freunde",
    theme: "Sprache und Identität",
  },
  { id: 26, title: "Es lässt sich feststellen", grammar: "Wissenschaftssprache", theme: "Hochschule und Forschung" },
  { id: 27, title: "Einerseits, andererseits", grammar: "Argumentieren", theme: "Ethik und Technologie" },
  { id: 28, title: "Haste mal 'ne Minute?", grammar: "Gesprochenes Deutsch", theme: "Alltag in Deutschland" },
  { id: 29, title: "In Originalgeschwindigkeit", grammar: "Hörverstehen", theme: "Ein Thema, viele Perspektiven" },
  { id: 30, title: "Rückblick", grammar: "Gesamtwiederholung", theme: "Alle Einheiten" },
];

const units = plannedUnits
  .map((u) => ({ ...u, lessons: u.lessons.filter(hasLesson) }))
  .filter((u) => u.lessons.length === 5);
const lessons = plannedLessons.filter((l) => hasLesson(l.id));

export const german: Course = {
  id: "de-DE",
  title: "Deutsch (C1+)",
  short: "Deutsch",
  level: "C1+",
  blurb:
    "Advanced German, taught in German: 30 lessons in six units with checkpoints, and a final test modelled on Goethe C1 and TestDaF.",
  themeColor: "#24324a",
  lang: "de-DE",
  lessonPass: 70,
  testPass: 70,
  units,
  lessons,
  // The final test is added once all 30 lessons exist.
  final: lessons.length === plannedLessons.length,
  articles: ["der", "die", "das"],
  accentKeys: "äöüßÄÖÜ",
  checkpointShape: { perLesson: 3, listens: 2, dictations: 1 },
  finalShape: { perLesson: 1, listens: 5, dictations: 2 },
  ui: deUi,
  async loadLesson(id) {
    const load = modules[lessonFile(id)];
    if (!load) throw new Error(`Lesson ${id} not found`);
    return (await load()).default;
  },
  async loadFinal() {
    return (await import("./final.ts")).default;
  },
  async loadCheckpoint(unitId) {
    const load = checkpoints[`./checkpoints/c${unitId}.ts`];
    return load ? (await load()).default : [];
  },
};
