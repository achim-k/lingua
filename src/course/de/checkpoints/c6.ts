import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 6. They mix academic style, argumentation and spoken German from lessons 26 to 30. */
const items: readonly Exercise[] = [
  {
    type: "fill",
    instr: "Wissenschaftssprache: Formulieren Sie unpersönlich.",
    prompt:
      "Wir sehen in der Grafik, dass die Zahl gestiegen ist. → Aus der Grafik ___ ___, dass die Zahl gestiegen ist.",
    answers: ["geht", "hervor"],
  },
  {
    type: "mc",
    instr: "Grafik: Was ist korrekt?",
    prompt: "Der Anteil stieg von 20 % auf 30 %.",
    options: [
      "Er stieg um 10 Prozentpunkte.",
      "Er stieg um 10 Prozent.",
      "Er hat sich verdoppelt.",
      "Er stieg um 30 Prozentpunkte.",
    ],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Argumentieren: Ergänzen Sie.",
    prompt:
      "___ ist der Ausbau teuer. ___ überwiegen meines Erachtens die Vorteile. Kritiker ___ ein, dass die Kosten unterschätzt werden.",
    answers: ["Zwar", ["Dennoch", "Trotzdem", "Allerdings"], "wenden"],
  },
  {
    type: "mc",
    instr: "Gesprochenes Deutsch: Was bedeutet der Satz?",
    prompt: "»Weißte, ich hab echt keinen Bock mehr auf den Stress.«",
    options: [
      "Ich habe wirklich keine Lust mehr auf den Stress.",
      "Ich weiß nicht, was Stress ist.",
      "Ich habe den Stress fast überwunden.",
      "Ich habe keine Angst vor Stress.",
    ],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Vorsichtig formulieren: Ergänzen Sie.",
    prompt:
      "Die Ergebnisse legen ___, dass ein Zusammenhang besteht. Dies ___ darauf hin, dass weitere Forschung nötig ist.",
    answers: ["nahe", "deutet"],
  },
  {
    type: "order",
    instr: "Bilden Sie den Schlusssatz einer Erörterung.",
    words: ["Wägt", "man", "die", "Argumente", "ab,", "so", "überwiegen", "die", "Vorteile."],
  },
  {
    type: "listen",
    instr: "Kurzvortrag in Originalgeschwindigkeit. Hören Sie und beantworten Sie die Fragen.",
    intro: "Ausschnitt aus einem Fachvortrag über Lesegewohnheiten.",
    speed: 1.15,
    lines: [
      {
        s: "Referentin",
        t: "Im Folgenden möchte ich Ihnen die zentralen Ergebnisse unserer Erhebung zum Leseverhalten vorstellen. Befragt wurden zweitausend Personen zwischen vierzehn und neunundsiebzig Jahren. Zunächst das Überraschende: Der Anteil derjenigen, die angeben, regelmäßig Bücher zu lesen, ist seit unserer letzten Erhebung nicht gesunken, sondern weitgehend stabil geblieben. Verändert hat sich allerdings das Medium.",
      },
      {
        s: "Referentin",
        t: "Bei den unter Dreißigjährigen hat sich der Anteil der Hörbuchnutzer nahezu verdoppelt. Ob Hören dasselbe ist wie Lesen, ist in der Forschung umstritten. Unsere Daten legen nahe, dass das Textverständnis beim Hören bei Sachtexten etwas geringer ausfällt, bei Romanen dagegen kaum. Zusammenfassend lässt sich festhalten: Das Ende des Lesens, das seit Jahren vorhergesagt wird, ist nicht in Sicht.",
      },
    ],
    questions: [
      {
        q: "Was ist das überraschende Ergebnis?",
        options: [
          "Der Anteil regelmäßiger Leser ist stark gesunken.",
          "Der Anteil regelmäßiger Leser ist weitgehend stabil geblieben.",
          "Niemand liest mehr Bücher.",
          "Ältere Menschen lesen weniger.",
        ],
        answer: 1,
      },
      {
        q: "Was hat sich bei den unter Dreißigjährigen verändert?",
        options: [
          "Sie lesen mehr Zeitungen.",
          "Der Anteil der Hörbuchnutzer hat sich nahezu verdoppelt.",
          "Sie lesen keine Romane mehr.",
          "Sie kaufen mehr gedruckte Bücher.",
        ],
        answer: 1,
      },
      {
        q: "Was legen die Daten zum Textverständnis nahe?",
        options: [
          "Beim Hören ist es immer gleich gut.",
          "Bei Sachtexten fällt es beim Hören etwas geringer aus, bei Romanen kaum.",
          "Beim Hören ist es immer besser.",
          "Es gibt dazu keine Daten.",
        ],
        answer: 1,
      },
    ],
  },
];

export default items;
