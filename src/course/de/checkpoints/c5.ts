import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 5. They mix the vocabulary work of lessons 21 to 25. */
const items: readonly Exercise[] = [
  {
    type: "fill",
    instr: "Untrennbar oder trennbar? Ergänzen Sie das Partizip II.",
    prompt: "Sie hat mich völlig ___ (missverstehen). Der Bus hat ein Verkehrsschild ___ (umfahren, = umgestoßen).",
    answers: ["missverstanden", "umgefahren"],
  },
  {
    type: "mc",
    instr: "Kollokation: Was passt?",
    prompt:
      "Die Stadt will endlich Maßnahmen gegen die Wohnungsnot ___ und damit einen Beitrag zum sozialen Frieden ___.",
    options: ["ergreifen … leisten", "nehmen … machen", "machen … geben", "treffen … tun"],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Redewendung und Register: Ergänzen Sie.",
    prompt: "Wenn du glaubst, dass er sich ändert, bist du auf dem ___. Ich habe wirklich die ___ voll.",
    answers: ["Holzweg", "Nase"],
  },
  {
    type: "mc",
    instr: "Falsche Freunde: Welcher Satz ist korrekt?",
    prompt: "»We will possibly meet next week.«",
    options: [
      "Wir treffen uns eventuell nächste Woche.",
      "Wir treffen uns schließlich nächste Woche.",
      "Wir treffen uns aktuell nächste Woche.",
      "Wir treffen uns konsequent nächste Woche.",
    ],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Doppelförmige Verben: Ergänzen Sie im Präsens.",
    prompt: "Die Dolmetscherin ___ die Rede simultan. Die Fähre ___ die Autos ans andere Ufer ___.",
    answers: ["übersetzt", "setzt", "über"],
  },
  {
    type: "match",
    instr: "Register: Ordnen Sie zu.",
    pairs: [
      ["kriegen", "erhalten"],
      ["abhauen", "sich entfernen"],
      ["klauen", "entwenden"],
      ["kapieren", "nachvollziehen"],
    ],
  },
  {
    type: "listen",
    instr: "Kurzbeitrag. Hören Sie den Beitrag und beantworten Sie die Fragen.",
    intro: "Ein Kommentar aus einer Kultursendung.",
    lines: [
      {
        s: "Kommentator",
        t: "Alle paar Jahre geht ein Aufschrei durchs Land: Das Deutsche sei bedroht, durch Anglizismen, durch Jugendsprache, durch das Internet. Ich halte das für einen Holzweg. Sprachen haben sich schon immer verändert, und das Deutsche hat Wörter aus dem Lateinischen, dem Französischen und dem Italienischen aufgenommen, ohne dabei unterzugehen.",
      },
      {
        s: "Kommentator",
        t: "Natürlich kann man darüber lachen, wenn jemand sagt, er habe ein Meeting gecancelt. Aber wer daraus den Untergang der Kultur ableitet, nimmt das Thema zu ernst und gleichzeitig auf die leichte Schulter. Denn das eigentliche Problem ist ein anderes: Immer weniger Menschen können zwischen den Registern wechseln. Wer im Bewerbungsschreiben klingt wie im Chat, hat ein Problem, und zwar egal, ob mit oder ohne englische Wörter.",
      },
    ],
    questions: [
      {
        q: "Wie bewertet der Kommentator die Angst vor dem Untergang des Deutschen?",
        options: ["Als berechtigt.", "Als Irrweg.", "Als neues Phänomen.", "Er äußert sich nicht dazu."],
        answer: 1,
      },
      {
        q: "Womit begründet er seine Meinung?",
        options: [
          "Das Deutsche hat schon immer Wörter aus anderen Sprachen aufgenommen.",
          "Anglizismen werden bald wieder verschwinden.",
          "Jugendliche sprechen besser als früher.",
          "Das Internet fördert die Sprache.",
        ],
        answer: 0,
      },
      {
        q: "Was ist für ihn das eigentliche Problem?",
        options: [
          "Zu viele Anglizismen.",
          "Dass immer weniger Menschen zwischen Registern wechseln können.",
          "Die Rechtschreibung.",
          "Fehlender Literaturunterricht.",
        ],
        answer: 1,
      },
    ],
  },
];

export default items;
