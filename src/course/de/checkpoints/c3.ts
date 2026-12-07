import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 3. They mix the nominal style of lessons 11 to 15. */
const items: readonly Exercise[] = [
  {
    type: "fill",
    instr: "Nominalisierung: Formen Sie den Nebensatz um.",
    prompt: "Nachdem der Stadtrat den Haushalt beschlossen hatte, … → Nach dem ___ des ___ durch den Stadtrat …",
    answers: ["Beschluss", "Haushalts"],
  },
  {
    type: "mc",
    instr: "Nebensatz und Genitivpräposition: Was passt?",
    prompt:
      "Obwohl die Kosten stark gestiegen sind, hält die Stadt an dem Projekt fest. → ___ hält die Stadt an dem Projekt fest.",
    options: [
      "Trotz der stark gestiegenen Kosten",
      "Trotz die stark gestiegene Kosten",
      "Wegen der stark gestiegenen Kosten",
      "Trotz den stark steigenden Kosten",
    ],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Partizipialattribut und Gerundivum: Ergänzen Sie.",
    prompt: "die seit Jahren an der Klinik ___ (forschen) Ärztin / die noch ___ ___ (klären) Fragen",
    answers: ["forschende", "zu", "klärenden"],
  },
  {
    type: "mc",
    instr: "Funktionsverbgefüge: Was passt?",
    prompt: "Die Ergebnisse der Studie stellen die bisherige Therapie ___ und kamen auch im Ausschuss ___.",
    options: [
      "in Frage … zur Sprache",
      "zur Frage … in Sprache",
      "in Frage … zum Ausdruck gebracht",
      "zur Diskussion … in Frage",
    ],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Genitiv und Partizip: Ergänzen Sie die Endungen.",
    prompt: "Angesichts d___ von der Regierung geplant___ Reform …",
    answers: ["er", "en"],
  },
  {
    type: "order",
    instr: "Bilden Sie den Satz im Nominalstil.",
    words: ["Infolge", "der", "anhaltenden", "Inflation", "geriet", "der", "Einzelhandel", "unter", "Druck."],
  },
  {
    type: "listen",
    instr: "Kurzmeldung. Hören Sie die Nachricht und beantworten Sie die Fragen.",
    intro: "Eine Meldung aus den Abendnachrichten.",
    lines: [
      {
        s: "Nachrichtensprecherin",
        t: "Der Verfassungsgerichtshof des Landes hat die Reform der Grundsteuer in Teilen für verfassungswidrig erklärt. Nach Auffassung der Richter verstößt die vorgesehene Berechnung gegen den Grundsatz der Gleichbehandlung, weil Eigentümer in Großstädten gegenüber denen auf dem Land benachteiligt würden. Der Gesetzgeber muss die beanstandeten Regelungen innerhalb von zwei Jahren überarbeiten.",
      },
      {
        s: "Nachrichtensprecherin",
        t: "Bis zur Neuregelung findet das bisherige Verfahren weiterhin Anwendung. Seitens der Landesregierung hieß es, man nehme das Urteil zur Kenntnis und werde zügig einen neuen Entwurf vorlegen. Die Opposition übte scharfe Kritik an der Koalition, die vor den Mängeln der Reform frühzeitig gewarnt worden sei. Kommunale Spitzenverbände forderten, die Einnahmen der Gemeinden während der Übergangszeit zu sichern.",
      },
    ],
    questions: [
      {
        q: "Was hat das Gericht entschieden?",
        options: [
          "Die Reform ist vollständig gültig.",
          "Die Reform ist in Teilen verfassungswidrig.",
          "Die Grundsteuer wird abgeschafft.",
          "Das Verfahren wird ausgesetzt.",
        ],
        answer: 1,
      },
      {
        q: "Wer würde laut Gericht benachteiligt?",
        options: ["Mieter auf dem Land.", "Eigentümer in Großstädten.", "Die Gemeinden.", "Unternehmen."],
        answer: 1,
      },
      {
        q: "Was gilt bis zur Neuregelung?",
        options: [
          "Es wird keine Grundsteuer erhoben.",
          "Das bisherige Verfahren.",
          "Eine vorläufige Pauschale.",
          "Die neue Reform ohne Änderungen.",
        ],
        answer: 1,
      },
      {
        q: "Was fordern die kommunalen Spitzenverbände?",
        options: [
          "Eine schnellere Entscheidung des Gerichts.",
          "Die Sicherung der Einnahmen der Gemeinden.",
          "Den Rücktritt der Regierung.",
          "Eine Senkung der Grundsteuer.",
        ],
        answer: 1,
      },
    ],
  },
];

export default items;
