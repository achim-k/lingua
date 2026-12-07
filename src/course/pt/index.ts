import type { Course, Lesson, LessonMeta, Unit } from "../../types.ts";
import { ptUi } from "./ui.ts";

const modules = import.meta.glob<{ default: Lesson }>("./lessons/l*.ts");

const units: Unit[] = [
  {
    id: 1,
    title: "Fundamentos",
    subtitle: "A2 review",
    lessons: [1, 2, 3, 4, 5],
  },
  {
    id: 2,
    title: "Contando histórias",
    subtitle: "Telling stories",
    lessons: [6, 7, 8, 9, 10],
  },
  {
    id: 3,
    title: "Nuances",
    subtitle: "Nuance",
    lessons: [11, 12, 13, 14, 15],
  },
  {
    id: 4,
    title: "Presente do subjuntivo",
    subtitle: "Present subjunctive",
    lessons: [16, 17, 18, 19, 20],
  },
  {
    id: 5,
    title: "Imperfeito e futuro do subjuntivo",
    subtitle: "Imperfect and future subjunctive",
    lessons: [21, 22, 23, 24, 25],
  },
  {
    id: 6,
    title: "Juntando tudo",
    subtitle: "B1+",
    lessons: [26, 27, 28, 29, 30],
  },
];

const lessons: LessonMeta[] = [
  {
    id: 1,
    title: "A rotina",
    grammar: "Present tense",
    theme: "Daily routine",
  },
  {
    id: 2,
    title: "Ser, estar e ficar",
    grammar: "Ser, estar, ficar",
    theme: "People and places",
  },
  {
    id: 3,
    title: "O fim de semana",
    grammar: "Preterite, regular",
    theme: "The weekend",
  },
  {
    id: 4,
    title: "Viagens",
    grammar: "Preterite, irregular",
    theme: "Travel",
  },
  {
    id: 5,
    title: "Quando eu era criança",
    grammar: "Imperfect",
    theme: "Childhood memories",
  },
  {
    id: 6,
    title: "Era uma vez…",
    grammar: "Preterite vs. imperfect",
    theme: "Telling a story",
  },
  {
    id: 7,
    title: "Ao telefone",
    grammar: "Estar + gerund",
    theme: "On the phone",
  },
  {
    id: 8,
    title: "Planos para o futuro",
    grammar: "Future tenses",
    theme: "Plans and predictions",
  },
  {
    id: 9,
    title: "Na cozinha",
    grammar: "Imperative",
    theme: "Recipes and directions",
  },
  {
    id: 10,
    title: "Eu te ligo depois",
    grammar: "Object pronouns",
    theme: "Everyday conversations",
  },
  {
    id: 11,
    title: "Você poderia…?",
    grammar: "Conditional",
    theme: "Polite requests",
  },
  {
    id: 12,
    title: "Quando cheguei, já tinham saído",
    grammar: "Pluperfect",
    theme: "Before that happened",
  },
  {
    id: 13,
    title: "Ultimamente tenho…",
    grammar: "Present perfect",
    theme: "Recent habits",
  },
  {
    id: 14,
    title: "Saúde e corpo",
    grammar: "Reflexive verbs",
    theme: "Health and body",
  },
  {
    id: 15,
    title: "No trabalho",
    grammar: "Por vs. para",
    theme: "Work",
  },
  {
    id: 16,
    title: "Espero que…",
    grammar: "Present subjunctive",
    theme: "Wishes",
  },
  {
    id: 17,
    title: "Acho que… / Duvido que…",
    grammar: "Subjunctive of emotion and doubt",
    theme: "Opinions",
  },
  {
    id: 18,
    title: "Embora, para que, antes que",
    grammar: "Subjunctive after conjunctions",
    theme: "Making plans",
  },
  {
    id: 19,
    title: "Procuro um apartamento que…",
    grammar: "Subjunctive in relative clauses",
    theme: "Flat or job hunting",
  },
  {
    id: 20,
    title: "É importante que…",
    grammar: "Impersonal expressions",
    theme: "The city",
  },
  {
    id: 21,
    title: "Se eu tivesse…",
    grammar: "Imperfect subjunctive",
    theme: "Dreams",
  },
  {
    id: 22,
    title: "Minha mãe queria que…",
    grammar: "Imperfect subjunctive after past verbs",
    theme: "Family",
  },
  {
    id: 23,
    title: "Quando eu puder…",
    grammar: "Future subjunctive",
    theme: "Promises",
  },
  {
    id: 24,
    title: "Ele disse que…",
    grammar: "Reported speech",
    theme: "News and gossip",
  },
  {
    id: 25,
    title: "Para nós irmos",
    grammar: "Personal infinitive",
    theme: "Work instructions",
  },
  {
    id: 26,
    title: "Vende-se",
    grammar: "Passive voice",
    theme: "Ads and announcements",
  },
  {
    id: 27,
    title: "Se eu tivesse sabido…",
    grammar: "Compound subjunctives",
    theme: "Regrets",
  },
  {
    id: 28,
    title: "E se…?",
    grammar: "Conditional sentences",
    theme: "Debates",
  },
  {
    id: 29,
    title: "Tá, né, a gente",
    grammar: "Spoken Brazilian Portuguese",
    theme: "Informal chat",
  },
  {
    id: 30,
    title: "Minha vida no Brasil",
    grammar: "Grand review",
    theme: "Talking about your life",
  },
];

export const portuguese: Course = {
  id: "pt-BR",
  title: "Português (Brasil)",
  short: "Português",
  level: "A2 → B1+",
  blurb:
    "Brazilian Portuguese for learners who know the basics: 30 lessons of everyday dialogues, from the past tenses to the subjunctive, with a Brazilian voice.",
  themeColor: "#0b5fa5",
  lang: "pt-BR",
  lessonPass: 60,
  testPass: 70,
  units,
  lessons,
  articles: ["o", "a"],
  accentKeys: "áâãàéêíóôõúç",
  checkpointShape: { perLesson: 3, listens: 2, dictations: 1 },
  finalShape: { perLesson: 1, listens: 4, dictations: 2 },
  ui: ptUi,
  async loadLesson(id) {
    const load = modules[`./lessons/l${String(id).padStart(2, "0")}.ts`];
    if (!load) throw new Error(`Lesson ${id} not found`);
    return (await load()).default;
  },
};
