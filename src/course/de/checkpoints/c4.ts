import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 4. They mix reported speech, modality and particles from lessons 16 to 20. */
const items: readonly Exercise[] = [
  {
    type: "fill",
    instr: "Indirekte Rede mit Ersatzform: Ergänzen Sie.",
    prompt:
      "»Wir haben nichts gewusst und werden alles aufklären.« → Die Vorstände erklärten, sie ___ nichts gewusst und ___ alles aufklären.",
    answers: ["hätten", "würden"],
  },
  {
    type: "mc",
    instr: "Quelle und Distanz: Welcher Satz drückt den stärksten Zweifel des Journalisten aus?",
    prompt: "»Ich war zur Tatzeit im Kino«, sagt der Verdächtige.",
    options: [
      "Der Verdächtige will zur Tatzeit im Kino gewesen sein.",
      "Der Verdächtige soll zur Tatzeit im Kino gewesen sein.",
      "Der Verdächtige muss zur Tatzeit im Kino gewesen sein.",
      "Der Verdächtige stellte fest, er sei im Kino gewesen.",
    ],
    answer: 0,
    explain: "<b>wollen</b> gibt eine Behauptung über sich selbst wieder, oft mit Zweifel.",
  },
  {
    type: "fill",
    instr: "sollen oder Futur II? Ergänzen Sie.",
    prompt:
      "Man sagt, der Minister hat gelogen. → Der Minister ___ gelogen ___. Wahrscheinlich hat er es vergessen. → Er ___ es vergessen ___.",
    answers: ["soll", "haben", "wird", "haben"],
  },
  {
    type: "mc",
    instr: "Vermutung: Was passt?",
    prompt: "Die Bilanz liegt noch nicht vor, aber die Verluste ___ deutlich höher ausfallen als erwartet.",
    options: ["dürften", "sollten gewesen", "wollen", "müssten haben"],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Modalpartikeln: Ergänzen Sie (ja, doch, mal, eben).",
    prompt: "Das habe ich dir ___ schon dreimal gesagt! Na gut, dann machen wir es ___ anders. Hör ___ zu!",
    answers: [
      ["doch", "ja"],
      ["eben", "halt"],
      ["mal", "doch mal"],
    ],
  },
  {
    type: "order",
    instr: "Bilden Sie den Satz aus einer Nachrichtenmeldung.",
    words: ["Dem", "Bericht", "zufolge", "soll", "der", "Schaden", "bereits", "behoben", "worden", "sein."],
  },
  {
    type: "listen",
    instr: "Kurzmeldung. Hören Sie die Nachricht und beantworten Sie die Fragen.",
    intro: "Eine Meldung aus den Regionalnachrichten.",
    lines: [
      {
        s: "Nachrichtensprecher",
        t: "Nach dem Ausfall des Stellwerks am Hauptbahnhof hat die Bahn erste Angaben zur Ursache gemacht. Ein Sprecher sagte, ein Kabelbrand habe die Störung ausgelöst. Ob es sich um Brandstiftung handle, sei noch unklar. Augenzeugen wollen in der Nacht zwei Personen an den Gleisen gesehen haben. Die Polizei hat Ermittlungen aufgenommen.",
      },
      {
        s: "Nachrichtensprecher",
        t: "Der Zugverkehr dürfte nach Einschätzung der Bahn noch bis Donnerstag eingeschränkt bleiben. Fahrgäste sollten sich vor Reiseantritt im Internet informieren. Der Fahrgastverband kritisierte, die Bahn habe viel zu spät über Ersatzbusse informiert. Tausende Pendler hätten am Morgen ohne Information auf den Bahnsteigen gestanden.",
      },
    ],
    questions: [
      {
        q: "Was hat die Störung laut Bahn ausgelöst?",
        options: ["Ein Stromausfall.", "Ein Kabelbrand.", "Ein Unwetter.", "Ein Softwarefehler."],
        answer: 1,
      },
      {
        q: "Was behaupten Augenzeugen?",
        options: [
          "Sie hätten das Feuer gelöscht.",
          "Sie hätten zwei Personen an den Gleisen gesehen.",
          "Sie hätten einen Knall gehört.",
          "Sie hätten die Polizei gerufen.",
        ],
        answer: 1,
      },
      {
        q: "Wie lange bleibt der Verkehr voraussichtlich eingeschränkt?",
        options: ["Bis zum Abend.", "Bis Donnerstag.", "Eine Woche.", "Das ist völlig unklar."],
        answer: 1,
      },
      {
        q: "Was kritisiert der Fahrgastverband?",
        options: [
          "Die hohen Fahrpreise.",
          "Die späte Information über Ersatzbusse.",
          "Die Ermittlungen der Polizei.",
          "Den Zustand der Bahnsteige.",
        ],
        answer: 1,
      },
    ],
  },
];

export default items;
