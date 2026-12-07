import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 2. They mix the connectors, infinitive clauses and word order of lessons 6 to 10. */
const items: readonly Exercise[] = [
  {
    type: "mc",
    instr: "Temporal und konzessiv: Was passt?",
    prompt:
      "___ die Verhandlungen abgeschlossen waren, zeigte sich, dass der Vertrag ___ aller Bemühungen Lücken hatte.",
    options: ["Nachdem … trotz", "Als … obwohl", "Seitdem … wegen", "Bevor … trotzdem"],
    answer: 0,
    explain:
      "Vorzeitigkeit mit Plusquamperfekt → <b>nachdem</b>; <b>trotz</b> + Genitiv ist eine Präposition, kein Satzverbinder.",
  },
  {
    type: "fill",
    instr: "Zweiteilige Konnektoren: Ergänzen Sie.",
    prompt:
      "Das Projekt ist ___ zu teuer ___ zu spät geplant worden; ___ mehr Zeit vergeht, ___ schwieriger wird die Finanzierung.",
    answers: ["nicht nur", "sondern auch", "je", "desto"],
  },
  {
    type: "mc",
    instr: "Infinitiv oder dass-Satz: Was ist korrekt?",
    prompt: "Die Ministerin versprach den Bürgern, …",
    options: [
      "die Steuern nicht zu erhöhen.",
      "dass sie die Steuern nicht zu erhöhen.",
      "die Steuern nicht erhöhen zu werden haben.",
      "um die Steuern nicht zu erhöhen.",
    ],
    answer: 0,
    explain: "Subjekt des Infinitivs = Subjekt des Hauptsatzes (die Ministerin) → Infinitiv mit <i>zu</i>.",
  },
  {
    type: "fill",
    instr: "Final und konsekutiv: Ergänzen Sie.",
    prompt:
      "Die Bahn hat die Taktung verdichtet, ___ mehr Pendler umsteigen. Die Züge waren ___ voll, ___ viele Fahrgäste stehen mussten.",
    answers: ["damit", "so", "dass"],
  },
  {
    type: "order",
    instr: "Mittelfeld mit Pronomen: Bringen Sie die Wörter in die richtige Reihenfolge.",
    prompt: "Der Bürgermeister hat der Autorin gestern im Rathaus den Preis überreicht.",
    words: ["Gestern", "hat", "er", "ihn", "ihr", "im", "Rathaus", "überreicht."],
    alt: ["Im Rathaus hat er ihn ihr gestern überreicht.", "Er hat ihn ihr gestern im Rathaus überreicht."],
    explain:
      "Pronomen stehen direkt nach dem Verb in der Reihenfolge Nominativ – Akkusativ – Dativ: <b>er ihn ihr</b>.",
  },
  {
    type: "mc",
    instr: "Konnektor und Wortstellung: Welcher Satz ist korrekt?",
    prompt: "Die Mieten steigen weiter.",
    options: [
      "Deshalb ziehen viele Familien ins Umland.",
      "Deshalb viele Familien ziehen ins Umland.",
      "Denn ziehen viele Familien ins Umland.",
      "Weil ziehen viele Familien ins Umland.",
    ],
    answer: 0,
    explain: "<b>deshalb</b> besetzt das Vorfeld, das Verb folgt direkt an zweiter Stelle.",
  },
  {
    type: "listen",
    instr: "Kurzbericht. Hören Sie den Beitrag und beantworten Sie die Fragen.",
    intro: "Ein Beitrag aus einem Wirtschaftsmagazin im Radio.",
    lines: [
      {
        s: "Reporterin",
        t: "Seit Anfang des Jahres testen in Bremen vierzig Betriebe die Vier-Tage-Woche. Die Beschäftigten arbeiten dabei weniger Stunden, erhalten aber denselben Lohn. Bevor das Projekt startete, hatten viele Unternehmen befürchtet, Aufträge zu verlieren. Nach sechs Monaten zeigt eine Zwischenbilanz jedoch, dass die Produktivität in den meisten Betrieben nicht gesunken ist.",
      },
      {
        s: "Reporterin",
        t: "Ein Handwerksmeister, der zwölf Mitarbeiter beschäftigt, sagt, seine Leute seien zwar ausgeruhter, die Planung sei aber deutlich aufwendiger geworden. Je kleiner der Betrieb, desto schwieriger sei es, Ausfälle aufzufangen. Die Forscher, die das Projekt begleiten, wollen ihre Ergebnisse im Herbst vorlegen, damit die Politik sie bei der Arbeitszeitreform berücksichtigen kann.",
      },
    ],
    questions: [
      {
        q: "Was erhalten die Beschäftigten im Projekt?",
        options: ["Weniger Lohn.", "Denselben Lohn.", "Eine Prämie.", "Mehr Urlaub statt Lohn."],
        answer: 1,
      },
      {
        q: "Was zeigt die Zwischenbilanz?",
        options: [
          "Die Produktivität ist meist nicht gesunken.",
          "Viele Betriebe haben Aufträge verloren.",
          "Die Krankentage sind gestiegen.",
          "Die meisten Betriebe steigen aus.",
        ],
        answer: 0,
      },
      {
        q: "Welches Problem nennt der Handwerksmeister?",
        options: [
          "Seine Leute sind unmotiviert.",
          "Die Planung ist aufwendiger geworden.",
          "Die Kunden beschweren sich.",
          "Er musste Personal entlassen.",
        ],
        answer: 1,
      },
      {
        q: "Warum sollen die Ergebnisse im Herbst vorgelegt werden?",
        options: [
          "Damit die Betriebe Fördergeld bekommen.",
          "Damit die Politik sie bei der Arbeitszeitreform berücksichtigen kann.",
          "Weil das Projekt dann endet.",
          "Weil die Gewerkschaften es verlangen.",
        ],
        answer: 1,
      },
    ],
  },
];

export default items;
