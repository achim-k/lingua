import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 7,
  title: "Obwohl, damit, sodass",
  grammar: "Kausal-, Konzessiv-, Final- und Konsekutivsätze",
  theme: "Bildung und Schule",
  slides: [
    {
      title: "Lektion 7: Obwohl, damit, sodass",
      html: "<p>Wer argumentiert, muss Gründe, Gegengründe, Ziele und Folgen klar verbinden. In dieser Lektion geht es um:</p><ul><li><b>kausal</b>: weil, da, zumal</li><li><b>konzessiv</b>: obwohl, obgleich, wenngleich</li><li><b>konsekutiv</b>: sodass, so … dass</li><li><b>final</b>: damit, um … zu</li><li><b>modal</b>: indem, ohne dass, (an)statt dass</li><li><b>konditional</b>: falls, sofern</li></ul><p>Zu jedem Konnektor lernen Sie die passende Präposition und das passende Adverb.</p>",
    },
    {
      title: "Gründe: weil, da, zumal",
      html: "<ul><li><b>weil</b>: der neutrale Grund, oft nachgestellt</li><li><b>da</b>: ein bekannter Grund, oft am Satzanfang</li><li><b>zumal</b>: ein zusätzlicher, verstärkender Grund</li></ul><div class='ex'><p><span class='pt' data-say>Da die Schule saniert wird, findet der Unterricht in Containern statt.</span></p><p><span class='pt' data-say>Ein Auslandsjahr lohnt sich, zumal man dort eine Sprache lernt.</span></p></div><p>Präposition: <b>wegen, aufgrund</b> + Gen. Adverb: <b>deshalb, daher, darum</b>. Und <b>nämlich</b> steht nach dem Verb im zweiten Satz:</p><div class='ex'><p><span class='pt' data-say>Ich konnte nicht kommen. Ich war nämlich krank.</span></p></div>",
    },
    {
      title: "Gegengründe: obwohl und seine Partner",
      html: "<div class='tbl'><table><thead><tr><th>Konnektor</th><th>Präposition</th><th>Adverb</th></tr></thead><tbody><tr><td>obwohl, obgleich, wenngleich</td><td>trotz + Gen.</td><td>trotzdem, dennoch</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Obwohl er fleißig gelernt hatte, fiel er durch die Prüfung.</span></p><p><span class='pt' data-say>Trotz intensiver Vorbereitung fiel er durch.</span></p><p><span class='pt' data-say>Er hatte fleißig gelernt. Dennoch fiel er durch.</span></p></div><div class='tip'><i>obgleich</i> und <i>wenngleich</i> sind gehoben und schriftlich. <i>wenngleich</i> leitet oft eine Einschränkung ein: <i>ein gutes, wenngleich teures Programm</i>.</div>",
    },
    {
      title: "Folgen: sodass und so … dass",
      html: "<div class='ex'><p><span class='pt' data-say>Der Lehrer war krank, sodass der Unterricht ausfiel.</span></p><p><span class='pt' data-say>Die Klasse war so laut, dass niemand etwas verstand.</span></p></div><p>Bei <b>so … dass</b> steht <i>so</i> vor einem Adjektiv oder Adverb und betont es.</p><p>Adverbien: <b>folglich, also, infolgedessen</b> (formell).</p><div class='ex'><p><span class='pt' data-say>Es fehlen Lehrkräfte. Folglich fallen viele Stunden aus.</span></p></div>",
    },
    {
      title: "Ziele: damit oder um … zu?",
      html: "<p><b>um … zu</b> nur, wenn das Subjekt in beiden Teilen gleich ist. Sonst <b>damit</b>.</p><div class='ex'><p><span class='pt' data-say>Er spart Geld, um später studieren zu können.</span></p><p><span class='pt' data-say>Sie nimmt Nachhilfe, damit ihre Noten besser werden.</span></p></div><p>Präposition: <b>zu</b> + Dat., <b>für</b> + Akk., in der Amtssprache <b>zwecks</b> + Gen.</p><div class='ex'><p><span class='pt' data-say>Zur Vorbereitung auf das Abitur gibt es Zusatzkurse.</span></p></div>",
    },
    {
      title: "Wie? indem, ohne dass, statt dass",
      html: "<div class='ex'><p><span class='pt' data-say>Man lernt eine Sprache am besten, indem man sie täglich benutzt.</span></p><p><span class='pt' data-say>Er verließ den Raum, ohne sich zu verabschieden.</span></p><p><span class='pt' data-say>Sie bestand die Prüfung, ohne dass ihre Eltern davon wussten.</span></p><p><span class='pt' data-say>Statt sich zu beschweren, sollte man Vorschläge machen.</span></p></div><div class='tip'>Gleiches Subjekt: <b>ohne zu / statt zu</b>. Verschiedene Subjekte: <b>ohne dass / statt dass</b>.</div>",
    },
    {
      title: "Bedingungen: falls, sofern",
      html: "<div class='ex'><p><span class='pt' data-say>Falls der Unterricht ausfällt, bekommen Sie eine Nachricht.</span></p><p><span class='pt' data-say>Sofern genug Anmeldungen vorliegen, findet der Kurs statt.</span></p><p><span class='pt' data-say>Vorausgesetzt, dass die Finanzierung steht, beginnt das Projekt im Herbst.</span></p></div><div class='tip'><i>falls</i> betont, dass etwas vielleicht passiert. <i>sofern</i> ist formeller und bedeutet <i>unter der Bedingung, dass</i>.</div>",
    },
  ],
  vocab: [
    { group: "Bildung und Schule", term: "das Bildungssystem", gloss: "education system" },
    { group: "Bildung und Schule", term: "die Chancengleichheit", gloss: "equal opportunities" },
    { group: "Bildung und Schule", term: "die Bildungsgerechtigkeit", gloss: "fairness in education" },
    { group: "Bildung und Schule", term: "die Ganztagsschule", gloss: "all-day school" },
    { group: "Bildung und Schule", term: "der Lehrermangel", gloss: "teacher shortage" },
    { group: "Bildung und Schule", term: "die Lehrkraft", gloss: "teacher (formal)" },
    { group: "Bildung und Schule", term: "der Lehrplan", gloss: "curriculum" },
    { group: "Bildung und Schule", term: "die Inklusion", gloss: "inclusion (of pupils with disabilities)" },
    { group: "Bildung und Schule", term: "die Förderung", gloss: "support, funding" },
    { group: "Bildung und Schule", term: "der Bildungsabschluss", gloss: "educational qualification" },
    { group: "Bildung und Schule", term: "die Schulpflicht", gloss: "compulsory schooling" },
    { group: "Bildung und Schule", term: "der Schulabbrecher", gloss: "school dropout" },
    {
      group: "Kollokationen",
      term: "eine Prüfung ablegen",
      gloss: "to take an exam",
      example: "Die Prüfung wird vor einer Kommission abgelegt.",
    },
    {
      group: "Kollokationen",
      term: "einen Abschluss erwerben",
      gloss: "to obtain a qualification",
      example: "Auf dem zweiten Bildungsweg erwarb er das Abitur.",
    },
    {
      group: "Kollokationen",
      term: "Wissen vermitteln",
      gloss: "to impart knowledge",
      example: "Gute Lehrkräfte vermitteln Wissen mit Begeisterung.",
    },
    {
      group: "Kollokationen",
      term: "Kompetenzen fördern",
      gloss: "to develop skills",
      example: "Der neue Lehrplan soll digitale Kompetenzen fördern.",
    },
    {
      group: "Kollokationen",
      term: "den Unterricht gestalten",
      gloss: "to design lessons",
      example: "Sie gestaltet ihren Unterricht sehr abwechslungsreich.",
    },
    {
      group: "Kollokationen",
      term: "Nachhilfe nehmen",
      gloss: "to have private tutoring",
      example: "Fast jedes dritte Kind nimmt Nachhilfe.",
    },
    {
      group: "Kollokationen",
      term: "eine Klasse wiederholen",
      gloss: "to repeat a school year (neutral)",
      example: "Er musste die neunte Klasse wiederholen.",
    },
    {
      group: "Kollokationen",
      term: "sitzen bleiben",
      gloss: "to repeat a year (ugs.)",
      example: "In der Siebten ist sie sitzen geblieben.",
    },
    {
      group: "Kollokationen",
      term: "die Schule schwänzen",
      gloss: "to skip school (ugs.)",
      example: "Er hat die Schule geschwänzt, um ins Kino zu gehen.",
    },
    {
      group: "Kollokationen",
      term: "Defizite ausgleichen",
      gloss: "to make up for deficits",
      example: "Förderkurse sollen sprachliche Defizite ausgleichen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich vorbereiten auf",
      gloss: "to prepare for (+ Akk.)",
      example: "Sie bereitet sich auf das Abitur vor.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "teilnehmen an",
      gloss: "to take part in (+ Dat.)",
      example: "Alle Schüler nehmen am Austausch teil.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich eignen für",
      gloss: "to be suitable for (+ Akk.)",
      example: "Diese Methode eignet sich besonders für große Klassen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "scheitern an",
      gloss: "to fail because of (+ Dat.)",
      example: "Viele scheitern an der Mathematik.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich unterscheiden von",
      gloss: "to differ from (+ Dat.)",
      example: "Das Schulsystem in Bayern unterscheidet sich von dem in Berlin.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "abraten von",
      gloss: "to advise against (+ Dat.)",
      example: "Die Lehrerin rät ihm vom Schulwechsel ab.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zählen zu",
      gloss: "to be among (+ Dat.)",
      example: "Finnland zählt zu den erfolgreichsten Bildungsländern.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich bemühen um",
      gloss: "to strive for (+ Akk.)",
      example: "Die Schule bemüht sich um mehr Chancengleichheit.",
    },
    { group: "Konnektoren und Register", term: "zumal", gloss: "especially since" },
    { group: "Konnektoren und Register", term: "obgleich", gloss: "although (gehoben)" },
    { group: "Konnektoren und Register", term: "wenngleich", gloss: "albeit, although (gehoben)" },
    { group: "Konnektoren und Register", term: "dennoch", gloss: "nevertheless" },
    { group: "Konnektoren und Register", term: "folglich", gloss: "consequently" },
    { group: "Konnektoren und Register", term: "infolgedessen", gloss: "as a result (formal)" },
    { group: "Konnektoren und Register", term: "zwecks", gloss: "for the purpose of (Amtssprache, + Gen.)" },
    { group: "Konnektoren und Register", term: "indem", gloss: "by (doing)" },
    { group: "Konnektoren und Register", term: "sofern", gloss: "provided that" },
    { group: "Konnektoren und Register", term: "anstatt", gloss: "instead of" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Viele Eltern wählen das Gymnasium, ___ sie sich bessere Chancen für ihre Kinder erhoffen.",
      options: ["obwohl", "weil", "damit", "sodass"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ er fleißig gelernt hatte, fiel er durch die Prüfung. Er hat ___ nicht aufgegeben.",
      answers: ["Obwohl", ["trotzdem", "dennoch"]],
    },
    {
      type: "mc",
      prompt: "Sie nimmt Nachhilfe, ___ ihre Noten besser werden.",
      options: ["damit", "um", "indem", "obwohl"],
      answer: 0,
      explain: "Zwei verschiedene Subjekte (<i>sie</i>, <i>ihre Noten</i>) → <b>damit</b>.",
    },
    {
      type: "fill",
      prompt: "Er spart Geld, ___ später studieren ___ können.",
      answers: ["um", "zu"],
    },
    {
      type: "mc",
      prompt: "Man lernt eine Sprache am besten, ___ man sie täglich benutzt.",
      options: ["damit", "sodass", "indem", "ohne dass"],
      answer: 2,
    },
    {
      type: "fill",
      prompt: "Die Lehrerin war krank, ___ der Unterricht ausfiel.",
      answers: [["sodass", "so dass"]],
    },
    {
      type: "fill",
      prompt: "Er verließ den Raum, ___ sich zu verabschieden. Sie bestand die Prüfung, ___ ihre Eltern davon wussten.",
      answers: ["ohne", "ohne dass"],
    },
    {
      type: "mc",
      prompt: "Ich konnte gestern nicht kommen. Ich war ___ krank.",
      options: ["denn", "nämlich", "weil", "deshalb"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Ein Auslandsjahr lohnt sich, ___ man dort auch eine neue Sprache lernt.",
      options: ["obgleich", "zumal", "sodass", "anstatt"],
      answer: 1,
    },
    {
      type: "match",
      instr: "Was drückt der Konnektor aus?",
      pairs: [
        ["obwohl", "Gegengrund"],
        ["damit", "Ziel"],
        ["sodass", "Folge"],
        ["weil", "Grund"],
        ["indem", "Art und Weise"],
        ["falls", "Bedingung"],
      ],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["eine Prüfung", "ablegen"],
        ["einen Abschluss", "erwerben"],
        ["Wissen", "vermitteln"],
        ["Nachhilfe", "nehmen"],
        ["die Schule", "schwänzen"],
        ["Defizite", "ausgleichen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Viele Schüler scheitern ___ der Mathematik. Die Lehrerin rät ihm ___ einem Schulwechsel ab.",
      answers: ["an", "von"],
    },
    {
      type: "mc",
      prompt: "Was passt in einen Brief vom Amt? »___ Prüfung Ihres Antrags benötigen wir weitere Unterlagen.«",
      options: ["Damit", "Zwecks", "Um", "Indem"],
      answer: 1,
    },
    {
      type: "order",
      words: ["Statt", "sich", "zu", "beschweren,", "sollte", "man", "konkrete", "Vorschläge", "machen."],
    },
    {
      type: "listen",
      instr: "Radiodebatte. Hören Sie die Diskussion und beantworten Sie die Fragen.",
      intro: "In der Sendung »Klartext« geht es um die Frage: Sollen Kinder länger gemeinsam lernen?",
      lines: [
        {
          s: "Moderatorin",
          t: "In den meisten Bundesländern werden Kinder nach der vierten Klasse auf verschiedene Schulformen verteilt. Kritiker halten das für zu früh. Herr Professor Wendt, Sie fordern sechs gemeinsame Jahre. Warum?",
        },
        {
          s: "Prof. Wendt",
          t: "Weil mit zehn Jahren noch kaum vorherzusagen ist, wie sich ein Kind entwickelt. Studien zeigen, dass die Empfehlung für das Gymnasium stark vom Elternhaus abhängt, und zwar auch dann, wenn die Leistungen gleich sind. Wir sortieren also nicht nach Begabung, sondern zu einem großen Teil nach Herkunft. Das widerspricht dem Ziel der Chancengleichheit.",
        },
        {
          s: "Moderatorin",
          t: "Frau Berger, Sie sind Schulleiterin eines Gymnasiums und sehen das skeptisch.",
        },
        {
          s: "Frau Berger",
          t: "Ich bestreite die Zahlen nicht. Aber längeres gemeinsames Lernen allein löst das Problem nicht, zumal uns überall Lehrkräfte fehlen. Wenn in einer Klasse dreißig Kinder sitzen, die sehr unterschiedlich weit sind, und es gibt nur eine Lehrerin, dann werden weder die schwächeren noch die stärkeren ausreichend gefördert.",
        },
        {
          s: "Prof. Wendt",
          t: "Da stimme ich Ihnen zu. Gemeinsames Lernen funktioniert nur, wenn man genug Personal hat. Aber Länder wie Finnland zeigen, dass es geht. Dort lernen alle Kinder neun Jahre zusammen, und trotzdem gehören die Ergebnisse zu den besten in Europa.",
        },
        {
          s: "Frau Berger",
          t: "Finnland hat allerdings ein ganz anderes Ansehen des Lehrerberufs. Dort bewerben sich zehnmal mehr Leute um einen Studienplatz, als es Plätze gibt. Bei uns müssen wir froh sein, wenn die Stellen überhaupt besetzt werden.",
        },
        {
          s: "Moderatorin",
          t: "Was wäre denn Ihr Vorschlag, Frau Berger?",
        },
        {
          s: "Frau Berger",
          t: "Mehr Durchlässigkeit. Ein Kind, das nach der vierten Klasse auf der Realschule landet, muss später ohne große Hürden wechseln können. Und wir sollten viel früher fördern, also schon im Kindergarten, damit die Unterschiede gar nicht erst so groß werden. Wer mit fünf Jahren kaum Deutsch spricht, hat es mit zehn schwer, egal auf welcher Schule. Daran scheitern wir im Moment, nicht an der Schulform.",
        },
      ],
      questions: [
        {
          q: "Was kritisiert Prof. Wendt am heutigen System?",
          options: [
            "Die Klassen sind zu groß.",
            "Die Aufteilung nach der vierten Klasse hängt stark von der Herkunft ab.",
            "Gymnasien sind zu anspruchsvoll.",
            "Es gibt zu wenig Ganztagsschulen.",
          ],
          answer: 1,
        },
        {
          q: "Was ist Frau Bergers wichtigstes Gegenargument?",
          options: [
            "Längeres gemeinsames Lernen ist zu teuer.",
            "Ohne genug Lehrkräfte hilft längeres gemeinsames Lernen nicht.",
            "Die Eltern wollen keine Veränderung.",
            "Die Studien sind falsch.",
          ],
          answer: 1,
        },
        {
          q: "Worin stimmen beide überein?",
          options: [
            "Dass Finnland kein gutes Beispiel ist.",
            "Dass gemeinsames Lernen genug Personal braucht.",
            "Dass das Gymnasium abgeschafft werden sollte.",
            "Dass Kinder früher eingeschult werden sollten.",
          ],
          answer: 1,
        },
        {
          q: "Wie lange lernen Kinder in Finnland zusammen?",
          options: ["Vier Jahre.", "Sechs Jahre.", "Neun Jahre.", "Zehn Jahre."],
          answer: 2,
        },
        {
          q: "Warum ist Finnland laut Frau Berger schwer vergleichbar?",
          options: [
            "Weil die Klassen dort kleiner sind.",
            "Weil der Lehrerberuf dort ein viel höheres Ansehen hat.",
            "Weil es dort keine Privatschulen gibt.",
            "Weil die Schulpflicht dort kürzer ist.",
          ],
          answer: 1,
        },
        {
          q: "Was schlägt Frau Berger vor?",
          options: [
            "Sechs Jahre Grundschule für alle.",
            "Leichtere Wechsel zwischen Schulformen und frühere Förderung.",
            "Mehr Gymnasien.",
            "Kleinere Klassen nur auf dem Gymnasium.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Obwohl viele Schulen digital besser ausgestattet sind, fehlen Lehrkräfte, sodass der Unterricht immer wieder ausfallen muss.",
    },
  ],
};

export default lesson;
