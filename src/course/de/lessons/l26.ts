import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 26,
  title: "Es lässt sich feststellen",
  grammar: "Wissenschaftssprache",
  theme: "Hochschule und Forschung",
  slides: [
    {
      title: "Lektion 26: Es lässt sich feststellen",
      html: "<p>Wissenschaftliche Texte folgen eigenen Regeln: unpersönlich, präzise, vorsichtig in den Aussagen. Für TestDaF und Goethe C1 müssen Sie solche Texte verstehen und kurze Passagen selbst schreiben können. In dieser Lektion geht es um:</p><ul><li>unpersönliche Formulierungen: Passiv, <i>man</i>, <i>sich lassen</i>, <i>es</i></li><li>Redemittel für Gliederung, Quellen und Ergebnisse</li><li>Grafiken beschreiben</li><li>vorsichtig formulieren (Hedging)</li></ul><div class='tip'>Thema sind Hochschule und Forschung: Studium, Wissenschaftsbetrieb und Forschungsergebnisse.</div>",
    },
    {
      title: "Unpersönlich schreiben",
      html: "<p>In deutschen Fachtexten tritt die Autorin meist hinter den Gegenstand zurück:</p><div class='tbl'><table><thead><tr><th>persönlich</th><th>unpersönlich</th></tr></thead><tbody><tr><td>Ich untersuche …</td><td>Untersucht wird … / Im Folgenden wird … untersucht.</td></tr><tr><td>Wir können feststellen, dass …</td><td>Es lässt sich feststellen, dass … / Es ist festzustellen, dass …</td></tr><tr><td>Ich glaube, dass …</td><td>Es ist davon auszugehen, dass …</td></tr><tr><td>Wir sehen in Tabelle 2 …</td><td>Aus Tabelle 2 geht hervor, dass …</td></tr></tbody></table></div><div class='tip'>Die <i>ich</i>-Form ist inzwischen in vielen Fächern erlaubt, besonders in Einleitung und Fazit. Fragen Sie im Zweifel nach den Konventionen Ihres Fachs.</div>",
    },
    {
      title: "Gliederung und Verweise",
      html: "<div class='ex'><p><b>Einleitung:</b> <span class='pt' data-say>Die vorliegende Arbeit befasst sich mit der Frage, inwiefern …</span></p><p><b>Aufbau:</b> <span class='pt' data-say>Zunächst wird der Forschungsstand skizziert. Anschließend werden die Ergebnisse dargestellt.</span></p><p><b>Quellen:</b> <span class='pt' data-say>Wie Müller (2021) zeigt, …</span> · <span class='pt' data-say>In Anlehnung an Schmidt …</span> · <span class='pt' data-say>Laut einer Studie des Instituts …</span></p><p><b>Verweis:</b> <span class='pt' data-say>wie oben erwähnt</span> · <span class='pt' data-say>wie im Folgenden gezeigt wird</span> · <span class='pt' data-say>vgl. Kapitel 3</span></p><p><b>Fazit:</b> <span class='pt' data-say>Zusammenfassend lässt sich festhalten, dass …</span></p></div>",
    },
    {
      title: "Grafiken beschreiben",
      html: "<div class='ex'><p><span class='pt' data-say>Die Grafik gibt Auskunft über die Entwicklung der Studierendenzahlen zwischen 2010 und 2024.</span></p><p><span class='pt' data-say>Der Anteil internationaler Studierender ist um vier Prozentpunkte gestiegen.</span></p><p><span class='pt' data-say>Die Zahl der Erstsemester hat sich nahezu verdoppelt.</span></p><p><span class='pt' data-say>Den höchsten Wert erreicht die Kurve im Jahr 2020.</span></p></div><div class='tbl'><table><thead><tr><th>Anstieg</th><th>Rückgang</th><th>Stabilität</th></tr></thead><tbody><tr><td>steigen, zunehmen, wachsen, sich verdoppeln</td><td>sinken, abnehmen, zurückgehen, sich halbieren</td><td>gleich bleiben, stagnieren, sich stabilisieren</td></tr></tbody></table></div><div class='tip'><b>Prozent</b> vs. <b>Prozentpunkt</b>: Von 10 % auf 15 % ist ein Anstieg um 5 Prozentpunkte, aber um 50 Prozent.</div>",
    },
    {
      title: "Vorsichtig formulieren",
      html: "<p>Wissenschaftliche Aussagen sind selten absolut. Vorsicht zeigt man durch:</p><ul><li>Modalverben: <i>dürfte, könnte</i></li><li>Adverbien: <i>vermutlich, tendenziell, weitgehend, in der Regel</i></li><li>Verben: <i>scheinen, deuten auf, nahelegen</i></li></ul><div class='ex'><p><span class='pt' data-say>Die Ergebnisse legen nahe, dass …</span></p><p><span class='pt' data-say>Dies deutet darauf hin, dass …</span></p><p><span class='pt' data-say>Es scheint ein Zusammenhang zu bestehen.</span></p></div><div class='tip'>Korrelation ist nicht Kausalität: <i>Es besteht ein Zusammenhang</i> ist etwas anderes als <i>A verursacht B</i>.</div>",
    },
  ],
  vocab: [
    { group: "Hochschule und Forschung", term: "die Hausarbeit", gloss: "term paper" },
    { group: "Hochschule und Forschung", term: "die Abschlussarbeit", gloss: "thesis (final)" },
    { group: "Hochschule und Forschung", term: "der Forschungsstand", gloss: "state of research" },
    { group: "Hochschule und Forschung", term: "die Fragestellung", gloss: "research question" },
    { group: "Hochschule und Forschung", term: "die Hypothese", gloss: "hypothesis" },
    { group: "Hochschule und Forschung", term: "die Erhebung", gloss: "survey, data collection" },
    { group: "Hochschule und Forschung", term: "die Stichprobe", gloss: "sample" },
    { group: "Hochschule und Forschung", term: "der Zusammenhang", gloss: "correlation, connection" },
    { group: "Hochschule und Forschung", term: "das Plagiat", gloss: "plagiarism" },
    { group: "Hochschule und Forschung", term: "die Fußnote", gloss: "footnote" },
    { group: "Hochschule und Forschung", term: "das Literaturverzeichnis", gloss: "bibliography" },
    { group: "Hochschule und Forschung", term: "das Erstsemester", gloss: "first-year student" },
    { group: "Hochschule und Forschung", term: "die Drittmittel", gloss: "third-party funding (Pl.)" },
    { group: "Hochschule und Forschung", term: "der Prozentpunkt", gloss: "percentage point" },
    { group: "Redemittel", term: "sich befassen mit", gloss: "to deal with (+ Dat.)" },
    { group: "Redemittel", term: "inwiefern", gloss: "to what extent" },
    { group: "Redemittel", term: "hervorgehen aus", gloss: "to emerge from, be evident from (+ Dat.)" },
    { group: "Redemittel", term: "zusammenfassend", gloss: "in summary" },
    { group: "Redemittel", term: "festhalten", gloss: "to state, note (as a result)" },
    { group: "Redemittel", term: "nahelegen", gloss: "to suggest" },
    { group: "Redemittel", term: "darauf hindeuten", gloss: "to indicate" },
    { group: "Redemittel", term: "in Anlehnung an", gloss: "following, based on (+ Akk.)" },
    { group: "Redemittel", term: "im Folgenden", gloss: "below, in what follows" },
    { group: "Redemittel", term: "tendenziell", gloss: "tendentially, by and large" },
    { group: "Redemittel", term: "weitgehend", gloss: "largely" },
    { group: "Redemittel", term: "Auskunft geben über", gloss: "to provide information on (+ Akk.)" },
    {
      group: "Kollokationen",
      term: "eine Hypothese aufstellen",
      gloss: "to formulate a hypothesis",
      example: "Zu Beginn wird eine Hypothese aufgestellt.",
    },
    {
      group: "Kollokationen",
      term: "Daten erheben",
      gloss: "to collect data",
      example: "Die Daten wurden mithilfe eines Fragebogens erhoben.",
    },
    {
      group: "Kollokationen",
      term: "eine These belegen",
      gloss: "to support a thesis with evidence",
      example: "Diese These lässt sich mit mehreren Studien belegen.",
    },
    {
      group: "Kollokationen",
      term: "eine Arbeit einreichen",
      gloss: "to submit a paper",
      example: "Die Hausarbeit muss bis Ende März eingereicht werden.",
    },
    {
      group: "Kollokationen",
      term: "eine Quelle angeben",
      gloss: "to cite a source",
      example: "Jedes Zitat muss mit Quelle angegeben werden.",
    },
    {
      group: "Kollokationen",
      term: "zu dem Schluss kommen",
      gloss: "to come to the conclusion",
      example: "Die Autoren kommen zu dem Schluss, dass weitere Forschung nötig ist.",
    },
    {
      group: "Kollokationen",
      term: "eine Forschungslücke schließen",
      gloss: "to fill a research gap",
      example: "Die Studie soll eine Forschungslücke schließen.",
    },
    {
      group: "Kollokationen",
      term: "Ergebnisse auswerten",
      gloss: "to analyse results",
      example: "Die Ergebnisse wurden statistisch ausgewertet.",
    },
    { group: "Grafik", term: "sich verdoppeln", gloss: "to double" },
    { group: "Grafik", term: "sich halbieren", gloss: "to halve" },
    { group: "Grafik", term: "stagnieren", gloss: "to stagnate" },
    { group: "Grafik", term: "den Höchststand erreichen", gloss: "to reach a peak" },
    { group: "Grafik", term: "der Anteil", gloss: "share, proportion" },
    { group: "Grafik", term: "nahezu", gloss: "almost, nearly" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Wir können feststellen, dass … → Es ___ sich feststellen, dass …",
      options: ["lässt", "ist", "wird", "kann"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Formulieren Sie unpersönlich.",
      prompt: "Wir sehen in Tabelle 2, dass … → Aus Tabelle 2 ___ ___, dass …",
      answers: ["geht", "hervor"],
    },
    {
      type: "mc",
      prompt:
        "Die vorliegende Arbeit befasst sich ___ der Frage, inwiefern soziale Herkunft den Studienerfolg beeinflusst.",
      options: ["mit", "über", "an", "für"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Redemittel zur Gliederung.",
      prompt: "___ wird der Forschungsstand skizziert. ___ werden die Ergebnisse dargestellt.",
      answers: [
        ["Zunächst", "Zuerst"],
        ["Anschließend", "Danach", "Dann"],
      ],
    },
    {
      type: "mc",
      prompt: "Der Anteil steigt von 10 % auf 15 %. Das ist ein Anstieg um …",
      options: ["5 Prozent", "5 Prozentpunkte", "15 Prozentpunkte", "50 Prozentpunkte"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Beschreiben Sie die Grafik.",
      prompt: "Die Zahl stieg von 20 000 auf 40 000. Sie hat sich ___. Von 40 000 auf 20 000: Sie hat sich ___.",
      answers: ["verdoppelt", "halbiert"],
    },
    {
      type: "mc",
      instr: "Welche Formulierung ist wissenschaftlich vorsichtig?",
      prompt: "Die Ergebnisse …",
      options: [
        "beweisen eindeutig, dass …",
        "legen nahe, dass …",
        "zeigen ganz klar, dass …",
        "sind der Beweis dafür, dass …",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Kollokation.",
      prompt: "Die Daten wurden mithilfe eines Fragebogens ___. Zu Beginn wird eine Hypothese ___.",
      answers: ["erhoben", "aufgestellt"],
    },
    {
      type: "match",
      instr: "Ordnen Sie zu.",
      pairs: [
        ["eine These", "belegen"],
        ["eine Arbeit", "einreichen"],
        ["eine Quelle", "angeben"],
        ["Ergebnisse", "auswerten"],
        ["eine Forschungslücke", "schließen"],
        ["zu dem Schluss", "kommen"],
      ],
    },
    {
      type: "mc",
      prompt: "»Es besteht ein Zusammenhang zwischen A und B« bedeutet:",
      options: [
        "A verursacht B.",
        "A und B treten gemeinsam auf, eine Ursache ist nicht bewiesen.",
        "B verursacht A.",
        "A und B sind identisch.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie das Fazit.",
      prompt: "___ lässt sich festhalten, dass die Hypothese weitgehend bestätigt wurde.",
      answers: ["Zusammenfassend"],
    },
    {
      type: "mc",
      prompt: "Welches Wort bedeutet »fast«?",
      options: ["nahezu", "tendenziell", "inwiefern", "weitgehend"],
      answer: 0,
    },
    {
      type: "order",
      words: ["Die", "Grafik", "gibt", "Auskunft", "über", "die", "Entwicklung", "der", "Studierendenzahlen."],
    },
    {
      type: "fill",
      instr: "Formen Sie ins Passiv um.",
      prompt: "Im Folgenden untersuche ich drei Modelle. → Im Folgenden ___ drei Modelle ___.",
      answers: ["werden", "untersucht"],
    },
    {
      type: "mc",
      prompt: "Was ist ein »Plagiat«?",
      options: [
        "Eine Zusammenfassung.",
        "Die Übernahme fremder Texte ohne Quellenangabe.",
        "Eine Fußnote.",
        "Eine Prüfungsform.",
      ],
      answer: 1,
    },
    {
      type: "listen",
      instr: "Vorlesung. Hören Sie den Ausschnitt und beantworten Sie die Fragen.",
      intro: "Ausschnitt aus einer Vorlesung im Fach Bildungssoziologie zum Thema Studienabbruch.",
      lines: [
        {
          s: "Professorin",
          t: "Guten Morgen, meine Damen und Herren. In der heutigen Sitzung befassen wir uns mit der Frage, warum Studierende ihr Studium abbrechen. Zunächst werde ich kurz den Forschungsstand skizzieren, anschließend stelle ich Ihnen die Ergebnisse einer aktuellen Erhebung vor, und zum Schluss diskutieren wir, welche Schlüsse sich daraus ziehen lassen.",
        },
        {
          s: "Professorin",
          t: "Beginnen wir mit den Zahlen. In Deutschland bricht etwa jeder vierte Bachelorstudierende das Studium ohne Abschluss ab. Dieser Anteil ist in den letzten zehn Jahren weitgehend stabil geblieben. Allerdings gibt es große Unterschiede zwischen den Fächern. In Mathematik und den Naturwissenschaften liegt die Quote deutlich höher als in der Medizin oder im Lehramt.",
        },
        {
          s: "Professorin",
          t: "Lange ging man davon aus, dass vor allem mangelnde Leistung der Grund sei. Die neuere Forschung zeichnet ein differenzierteres Bild. In der Erhebung, die ich Ihnen gleich zeige, wurden rund sechstausend ehemalige Studierende befragt. Leistungsprobleme spielen zwar eine Rolle, werden aber nur von etwa einem Drittel als Hauptgrund genannt. Ebenso häufig werden fehlende Motivation und falsche Erwartungen an das Fach angegeben. An dritter Stelle stehen finanzielle Schwierigkeiten.",
        },
        {
          s: "Professorin",
          t: "Besonders interessant ist ein Befund, der auf den ersten Blick überrascht: Studierende, deren Eltern nicht studiert haben, brechen häufiger ab, und zwar auch dann, wenn ihre Schulnoten genauso gut sind. Das legt nahe, dass nicht nur Leistung, sondern auch soziale Faktoren eine Rolle spielen, etwa das Wissen darüber, wie eine Universität funktioniert. Ich betone: Wir sprechen hier von einem Zusammenhang. Eine direkte Ursache lässt sich aus diesen Daten nicht ableiten.",
        },
        {
          s: "Professorin",
          t: "Zusammenfassend lässt sich festhalten: Studienabbruch ist selten das Ergebnis eines einzigen Problems. Meist kommen mehrere Faktoren zusammen, und genau deshalb greifen einfache Lösungen wie strengere Eingangstests zu kurz. Für die nächste Sitzung lesen Sie bitte den Aufsatz von Heublein, den Sie auf der Lernplattform finden.",
        },
      ],
      questions: [
        {
          q: "Wie ist die Vorlesung aufgebaut?",
          options: [
            "Ergebnisse, Diskussion, Forschungsstand.",
            "Forschungsstand, Ergebnisse einer Erhebung, Diskussion.",
            "Nur Diskussion.",
            "Lektüre und Referate.",
          ],
          answer: 1,
        },
        {
          q: "Wie viele Bachelorstudierende brechen etwa ab?",
          options: ["Jeder zehnte.", "Jeder vierte.", "Die Hälfte.", "Jeder dritte."],
          answer: 1,
        },
        {
          q: "Wie hat sich die Abbruchquote in den letzten zehn Jahren entwickelt?",
          options: [
            "Sie ist stark gestiegen.",
            "Sie hat sich halbiert.",
            "Sie ist weitgehend stabil geblieben.",
            "Sie ist unbekannt.",
          ],
          answer: 2,
        },
        {
          q: "Welche Gründe werden ebenso häufig genannt wie Leistungsprobleme?",
          options: [
            "Krankheit und Familie.",
            "Fehlende Motivation und falsche Erwartungen.",
            "Schlechte Professoren.",
            "Zu wenig Freizeit.",
          ],
          answer: 1,
        },
        {
          q: "Was gilt für Studierende, deren Eltern nicht studiert haben?",
          options: [
            "Sie haben schlechtere Schulnoten.",
            "Sie brechen auch bei gleichen Noten häufiger ab.",
            "Sie brechen seltener ab.",
            "Sie studieren meist Medizin.",
          ],
          answer: 1,
        },
        {
          q: "Was betont die Professorin zu diesem Befund?",
          options: [
            "Es handelt sich um einen eindeutigen Kausalzusammenhang.",
            "Es ist ein Zusammenhang, keine nachgewiesene Ursache.",
            "Die Daten sind unzuverlässig.",
            "Der Befund ist nicht überraschend.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Zusammenfassend lässt sich festhalten, dass die Ergebnisse auf einen Zusammenhang zwischen sozialer Herkunft und Studienerfolg hindeuten.",
    },
  ],
};

export default lesson;
