import type { Exercise } from "../../../types.ts";

/** Hand-written items for checkpoint 1. They mix the grammar of lessons 1 to 5 in one sentence. */
const items: readonly Exercise[] = [
  {
    type: "fill",
    instr: "Konjunktiv II und Passiv: Ergänzen Sie.",
    prompt: "Wenn das Gesetz früher verabschiedet worden ___, ___ viele Mieter ihre Wohnung behalten können.",
    answers: ["wäre", "hätten"],
  },
  {
    type: "mc",
    instr: "Relativsatz mit Präposition: Was passt?",
    prompt: "Das ist die Studie, ___ sich die Ministerin in ihrer Rede berufen hat.",
    options: ["auf die", "auf der", "worauf", "die"],
    answer: 0,
    explain: "<i>sich berufen auf</i> + Akkusativ, Bezugswort feminin → <b>auf die</b>.",
  },
  {
    type: "fill",
    instr: "Passiversatz: Formen Sie um.",
    prompt:
      "Man kann die Folgen noch nicht abschätzen. → Die Folgen lassen ___ noch nicht abschätzen. → Die Folgen sind noch nicht ___.",
    answers: ["sich", "abzuschätzen"],
  },
  {
    type: "mc",
    instr: "Feste Wendung und Relativsatz: Was passt?",
    prompt: "Der Bericht hat eine Debatte ___ Gang gebracht, ___ niemand gerechnet hatte.",
    options: ["in … mit der", "im … mit dem", "in … womit", "in den … mit die"],
    answer: 0,
  },
  {
    type: "fill",
    instr: "Korrelat und Präposition: Ergänzen Sie.",
    prompt: "Ich hätte nie ___ gedacht, dass ich mich einmal ___ eine Auszeit entscheiden würde.",
    answers: ["daran", "für"],
  },
  {
    type: "order",
    words: ["Die", "Wohnung,", "deren", "Miete", "erhöht", "worden", "war,", "wurde", "schließlich", "verkauft."],
  },
  {
    type: "listen",
    instr: "Kurznachricht. Hören Sie die Meldung und beantworten Sie die Fragen.",
    intro: "Eine Meldung aus den Regionalnachrichten.",
    lines: [
      {
        s: "Nachrichtensprecher",
        t: "Die Stadt Kassel hat einen Hitzeschutzplan beschlossen. Er soll schon im kommenden Sommer in Kraft treten. Vorgesehen sind unter anderem kühle Räume in öffentlichen Gebäuden, in denen sich ältere Menschen an heißen Tagen aufhalten können. Außerdem sollen in der Innenstadt bis 2030 rund zweitausend Bäume gepflanzt werden.",
      },
      {
        s: "Nachrichtensprecher",
        t: "Die Bürgermeisterin erklärte, man hätte schon früher handeln müssen. Der Hitzesommer vor zwei Jahren habe gezeigt, wie sehr vor allem Pflegeheime und Krankenhäuser unter den Temperaturen leiden. Sozialverbände begrüßten den Plan, wiesen aber darauf hin, dass viele Maßnahmen noch nicht finanziert seien. Die Kosten lassen sich nach Angaben der Stadt bisher nur grob schätzen.",
      },
    ],
    questions: [
      {
        q: "Wann soll der Hitzeschutzplan gelten?",
        options: ["Ab sofort.", "Ab dem kommenden Sommer.", "Ab 2030.", "In zwei Jahren."],
        answer: 1,
      },
      {
        q: "Was ist für ältere Menschen vorgesehen?",
        options: [
          "Kostenlose Ventilatoren.",
          "Kühle Räume in öffentlichen Gebäuden.",
          "Ein Bus in den Stadtwald.",
          "Ein Notruftelefon.",
        ],
        answer: 1,
      },
      {
        q: "Was sagt die Bürgermeisterin?",
        options: [
          "Der Plan sei übertrieben.",
          "Man hätte schon früher handeln müssen.",
          "Die Pflegeheime seien gut vorbereitet.",
          "Die Bäume seien zu teuer.",
        ],
        answer: 1,
      },
      {
        q: "Was kritisieren die Sozialverbände?",
        options: [
          "Dass viele Maßnahmen noch nicht finanziert sind.",
          "Dass zu wenige Bäume gepflanzt werden.",
          "Dass der Plan zu spät kommt.",
          "Dass die Pflegeheime nicht beteiligt werden.",
        ],
        answer: 0,
      },
    ],
  },
];

export default items;
