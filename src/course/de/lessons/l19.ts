import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 19,
  title: "Das dürfte sich ändern",
  grammar: "Vermutungen ausdrücken",
  theme: "Zukunft und KI",
  slides: [
    {
      title: "Lektion 19: Das dürfte sich ändern",
      html: "<p>Über die Zukunft kann man nur Vermutungen anstellen. Auf C1-Niveau sollten Sie genau abstufen können, wie sicher Sie sich sind. In dieser Lektion geht es um:</p><ul><li>Futur I und Futur II als Vermutung</li><li><i>dürfte</i> und andere Modalverben</li><li>Modalwörter: <i>vermutlich, wohl, zweifellos …</i></li><li>feste Ausdrücke: <i>Es ist davon auszugehen, dass …</i></li><li>Prognosen in Texten und Debatten</li></ul><div class='tip'>Thema sind Zukunft und künstliche Intelligenz: Arbeit, Bildung und Risiken.</div>",
    },
    {
      title: "Futur als Vermutung",
      html: "<p><b>Futur I</b> drückt oft keine Zukunft, sondern eine Vermutung über die <b>Gegenwart</b> aus, meist mit <i>wohl</i> oder <i>schon</i>:</p><div class='ex'><p><span class='pt' data-say>Sie ist nicht im Büro. Sie wird wohl krank sein.</span></p></div><p><b>Futur II</b> = Vermutung über die <b>Vergangenheit</b>:</p><div class='ex'><p><span class='pt' data-say>Er wird den Termin vergessen haben.</span> (= Wahrscheinlich hat er ihn vergessen.)</p><p><span class='pt' data-say>Bis 2040 werden die meisten Routinejobs verschwunden sein.</span> (= Prognose: abgeschlossen in der Zukunft)</p></div>",
    },
    {
      title: "Modalverben: Grade der Sicherheit",
      html: "<div class='tbl'><table><thead><tr><th>Sicherheit</th><th>Modalverb</th><th>Beispiel</th></tr></thead><tbody><tr><td>fast sicher</td><td>muss</td><td>Das muss ein Fehler der Software sein.</td></tr><tr><td>sehr wahrscheinlich</td><td>dürfte</td><td>Die Kosten dürften weiter sinken.</td></tr><tr><td>möglich</td><td>kann / könnte</td><td>Das könnte den Arbeitsmarkt verändern.</td></tr><tr><td>fast sicher nicht</td><td>kann nicht</td><td>Das kann nicht die ganze Wahrheit sein.</td></tr></tbody></table></div><div class='tip'><b>dürfte</b> (Konjunktiv II von <i>dürfen</i>) ist in Prognosen und Analysen extrem häufig. Es klingt vorsichtig und sachlich.</div>",
    },
    {
      title: "Modalwörter",
      html: "<div class='tbl'><table><thead><tr><th>sicher</th><th>wahrscheinlich</th><th>möglich</th><th>unwahrscheinlich</th></tr></thead><tbody><tr><td>zweifellos, zweifelsohne, mit Sicherheit, gewiss</td><td>vermutlich, wahrscheinlich, wohl, voraussichtlich, aller Voraussicht nach</td><td>möglicherweise, eventuell, vielleicht, unter Umständen</td><td>kaum, wohl kaum, schwerlich</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Die Regelung tritt voraussichtlich im Herbst in Kraft.</span></p><p><span class='pt' data-say>Dass Maschinen bald alles können, ist wohl kaum zu erwarten.</span></p></div><div class='tip'><b>voraussichtlich</b> steht bei geplanten Ereignissen (Termine, Zahlen). <b>vermutlich</b> ist allgemeiner.</div>",
    },
    {
      title: "Feste Ausdrücke",
      html: "<div class='ex'><p><span class='pt' data-say>Es ist davon auszugehen, dass die Nachfrage steigt.</span></p><p><span class='pt' data-say>Es ist anzunehmen, dass die Regulierung strenger wird.</span></p><p><span class='pt' data-say>Alles deutet darauf hin, dass sich das Tempo beschleunigt.</span></p><p><span class='pt' data-say>Ich halte es für wahrscheinlich, dass …</span> · <span class='pt' data-say>Ich gehe davon aus, dass …</span></p><p><span class='pt' data-say>Es spricht einiges dafür, dass …</span> · <span class='pt' data-say>Es ist nicht auszuschließen, dass …</span></p></div><div class='tip'>Im Gespräch: <i>Ich schätze mal, …</i> / <i>Ich könnte mir vorstellen, dass …</i> / <i>Wahrscheinlich ist es so, dass …</i></div>",
    },
    {
      title: "Vorsicht bei Prognosen",
      html: "<p>In Essays und Diskussionen wirkt es überzeugender, Unsicherheit klar zu benennen:</p><div class='ex'><p><span class='pt' data-say>Künstliche Intelligenz wird alle Arbeitsplätze vernichten.</span> (zu absolut)</p><p><span class='pt' data-say>Künstliche Intelligenz dürfte vor allem Routinetätigkeiten verändern; ob dabei unterm Strich Arbeitsplätze verloren gehen, ist umstritten.</span> (abgewogen)</p></div><div class='tip'>Zu viele Abschwächungen hintereinander (<i>möglicherweise könnte eventuell …</i>) klingen dagegen unsicher.</div>",
    },
  ],
  vocab: [
    { group: "Zukunft und KI", term: "die künstliche Intelligenz (KI)", gloss: "artificial intelligence" },
    { group: "Zukunft und KI", term: "der Algorithmus", gloss: "algorithm" },
    { group: "Zukunft und KI", term: "das Sprachmodell", gloss: "language model" },
    { group: "Zukunft und KI", term: "die Automatisierung", gloss: "automation" },
    { group: "Zukunft und KI", term: "der Arbeitsmarkt", gloss: "labour market" },
    { group: "Zukunft und KI", term: "die Routinetätigkeit", gloss: "routine task" },
    { group: "Zukunft und KI", term: "die Regulierung", gloss: "regulation" },
    { group: "Zukunft und KI", term: "der Datenschutz", gloss: "data protection" },
    { group: "Zukunft und KI", term: "die Prognose", gloss: "forecast" },
    { group: "Zukunft und KI", term: "der Fortschritt", gloss: "progress" },
    { group: "Zukunft und KI", term: "die Weiterbildung", gloss: "further training" },
    { group: "Zukunft und KI", term: "die Voreingenommenheit", gloss: "bias" },
    {
      group: "Kollokationen",
      term: "Vermutungen anstellen",
      gloss: "to speculate",
      example: "Über die Folgen kann man nur Vermutungen anstellen.",
    },
    {
      group: "Kollokationen",
      term: "eine Prognose wagen",
      gloss: "to venture a forecast",
      example: "Kaum ein Experte wagt eine Prognose für 2040.",
    },
    {
      group: "Kollokationen",
      term: "Arbeitsplätze vernichten",
      gloss: "to destroy jobs",
      example: "Die Automatisierung könnte viele Arbeitsplätze vernichten.",
    },
    {
      group: "Kollokationen",
      term: "Arbeitsplätze schaffen",
      gloss: "to create jobs",
      example: "Gleichzeitig entstehen neue Berufe und Arbeitsplätze.",
    },
    {
      group: "Kollokationen",
      term: "Schritt halten mit",
      gloss: "to keep pace with (+ Dat.)",
      example: "Die Gesetzgebung kann mit der Technik kaum Schritt halten.",
    },
    {
      group: "Kollokationen",
      term: "an Bedeutung gewinnen",
      gloss: "to gain in importance",
      example: "Soziale Kompetenzen dürften an Bedeutung gewinnen.",
    },
    {
      group: "Kollokationen",
      term: "Risiken abwägen",
      gloss: "to weigh up risks",
      example: "Man muss Chancen und Risiken sorgfältig abwägen.",
    },
    {
      group: "Kollokationen",
      term: "aus dem Ruder laufen",
      gloss: "to get out of hand",
      example: "Kritiker befürchten, die Entwicklung könnte aus dem Ruder laufen.",
    },
    {
      group: "Vermutungen",
      term: "voraussichtlich",
      gloss: "expected(ly), probably (plans, figures)",
      example: "Das Gesetz tritt voraussichtlich 2027 in Kraft.",
    },
    {
      group: "Vermutungen",
      term: "aller Voraussicht nach",
      gloss: "in all likelihood",
      example: "Aller Voraussicht nach wird das Projekt teurer.",
    },
    {
      group: "Vermutungen",
      term: "zweifelsohne",
      gloss: "undoubtedly",
      example: "Das ist zweifelsohne ein Durchbruch.",
    },
    {
      group: "Vermutungen",
      term: "unter Umständen",
      gloss: "possibly, under certain circumstances",
      example: "Unter Umständen lohnt sich eine Umschulung.",
    },
    {
      group: "Vermutungen",
      term: "wohl kaum",
      gloss: "hardly, scarcely",
      example: "Das wird wohl kaum so schnell gehen.",
    },
    {
      group: "Vermutungen",
      term: "davon ausgehen, dass",
      gloss: "to assume that",
      example: "Wir gehen davon aus, dass die Kosten sinken.",
    },
    {
      group: "Vermutungen",
      term: "Es ist nicht auszuschließen, dass",
      gloss: "it cannot be ruled out that",
      example: "Es ist nicht auszuschließen, dass Fehler auftreten.",
    },
    {
      group: "Vermutungen",
      term: "Alles deutet darauf hin, dass",
      gloss: "everything points to",
      example: "Alles deutet darauf hin, dass sich das Tempo beschleunigt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich anpassen an",
      gloss: "to adapt to (+ Akk.)",
      example: "Beschäftigte müssen sich an neue Werkzeuge anpassen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "ersetzen durch",
      gloss: "to replace with (+ Akk.)",
      example: "Viele Tätigkeiten werden durch Software ersetzt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "beruhen auf",
      gloss: "to be based on (+ Dat.)",
      example: "Die Prognose beruht auf veralteten Daten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich verlassen auf",
      gloss: "to rely on (+ Akk.)",
      example: "Man sollte sich nicht blind auf Algorithmen verlassen.",
    },
    { group: "Register", term: "der Hype", gloss: "hype" },
    { group: "Register", term: "die Schwarzmalerei", gloss: "pessimism, doom-mongering" },
    { group: "Register", term: "technikgläubig", gloss: "having blind faith in technology" },
    { group: "Register", term: "ich schätze mal", gloss: "I reckon (umgangssprachlich)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Sie ist nicht im Büro. Sie ___ wohl krank sein.",
      options: ["wird", "würde", "hat", "soll"],
      answer: 0,
      explain: "Futur I + <i>wohl</i> = Vermutung über die Gegenwart.",
    },
    {
      type: "fill",
      instr: "Futur II: Vermutung über die Vergangenheit.",
      prompt: "Wahrscheinlich hat er den Termin vergessen. → Er ___ den Termin ___ ___.",
      answers: ["wird", "vergessen", "haben"],
    },
    {
      type: "mc",
      prompt: "Welches Modalverb drückt »sehr wahrscheinlich« aus?",
      options: ["kann", "dürfte", "soll", "mag"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Formen Sie mit »dürfte« um.",
      prompt: "Wahrscheinlich sinken die Kosten weiter. → Die Kosten ___ weiter ___.",
      answers: ["dürften", "sinken"],
    },
    {
      type: "mc",
      prompt: "Das Gesetz tritt ___ im Herbst in Kraft.",
      options: ["voraussichtlich", "zweifelsohne", "wohl kaum", "schwerlich"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie den festen Ausdruck.",
      prompt: "Es ist davon ___, dass die Nachfrage steigt. Es ist nicht ___, dass Fehler auftreten.",
      answers: ["auszugehen", "auszuschließen"],
    },
    {
      type: "mc",
      instr: "Ordnen Sie nach Sicherheit. Welcher Ausdruck ist am unsichersten?",
      prompt: "Die KI ___ den Arbeitsmarkt verändern.",
      options: ["wird zweifellos", "dürfte", "könnte unter Umständen", "wird aller Voraussicht nach"],
      answer: 2,
    },
    {
      type: "fill",
      instr: "Futur II: Prognose für einen Zeitpunkt in der Zukunft.",
      prompt: "Bis 2040 ___ die meisten Routinejobs ___ ___ (verschwinden).",
      answers: ["werden", "verschwunden", "sein"],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Vermutungen", "anstellen"],
        ["eine Prognose", "wagen"],
        ["Schritt", "halten"],
        ["an Bedeutung", "gewinnen"],
        ["Risiken", "abwägen"],
        ["aus dem Ruder", "laufen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Viele Tätigkeiten werden ___ Software ersetzt. Die Prognose beruht ___ veralteten Daten.",
      answers: ["durch", "auf"],
    },
    {
      type: "mc",
      prompt: "»Das wird wohl kaum so schnell gehen« bedeutet:",
      options: [
        "Es geht sicher schnell.",
        "Es geht wahrscheinlich nicht so schnell.",
        "Es geht vielleicht schnell.",
        "Es geht ganz bestimmt nicht.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Wählen Sie die passende Form: muss, dürfte oder kann nicht.",
      prompt:
        "Alle Tests sind fehlgeschlagen. Das ___ ein Fehler der Software sein. Die Zahlen widersprechen sich. Das ___ die ganze Wahrheit sein.",
      answers: ["muss", "kann nicht"],
    },
    {
      type: "mc",
      prompt: "Welcher Satz klingt in einem Essay am überzeugendsten?",
      options: [
        "KI wird alle Arbeitsplätze vernichten.",
        "KI könnte möglicherweise eventuell Arbeitsplätze verändern.",
        "KI dürfte vor allem Routinetätigkeiten verändern; die Folgen für die Beschäftigung sind umstritten.",
        "KI ist sowieso nur ein Hype.",
      ],
      answer: 2,
    },
    {
      type: "order",
      words: ["Alles", "deutet", "darauf", "hin,", "dass", "sich", "das", "Tempo", "beschleunigt."],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt: "Die Gesetzgebung kann mit der Technik kaum ___ ___.",
      answers: ["Schritt", "halten"],
    },
    {
      type: "listen",
      instr: "Podiumsdiskussion. Hören Sie die Diskussion und beantworten Sie die Fragen.",
      intro:
        "Auf einer Veranstaltung der Volkshochschule diskutieren eine Arbeitsmarktforscherin und ein Softwareentwickler über KI und die Arbeit von morgen.",
      lines: [
        {
          s: "Moderatorin",
          t: "Wie wird künstliche Intelligenz unsere Arbeit in den nächsten zehn Jahren verändern? Frau Professor Lang, Sie forschen zum Arbeitsmarkt. Wagen Sie eine Prognose?",
        },
        {
          s: "Prof. Dr. Eva Lang",
          t: "Vorsichtig, ja. Es ist davon auszugehen, dass vor allem Routinetätigkeiten automatisiert werden, und zwar nicht mehr nur in der Fabrik, sondern auch im Büro: Texte zusammenfassen, Daten erfassen, einfache Anfragen beantworten. Dass dadurch massenhaft Arbeitslosigkeit entsteht, halte ich allerdings für unwahrscheinlich. Bei jeder großen technischen Veränderung sind bisher auch neue Berufe entstanden. Das dürfte diesmal ähnlich sein, aber der Übergang wird für viele schmerzhaft.",
        },
        {
          s: "Moderatorin",
          t: "Herr Okafor, Sie entwickeln solche Systeme. Teilen Sie diese Einschätzung?",
        },
        {
          s: "Daniel Okafor",
          t: "Im Großen und Ganzen ja, aber ich glaube, das Tempo wird unterschätzt. Vor fünf Jahren hätte kaum jemand vorhergesagt, was Sprachmodelle heute können. Ich würde mich nicht darauf verlassen, dass wir zehn Jahre Zeit für die Anpassung haben. Es ist nicht auszuschließen, dass manche Berufe innerhalb von drei, vier Jahren grundlegend anders aussehen.",
        },
        {
          s: "Prof. Dr. Eva Lang",
          t: "Das mag für die Technik gelten. Aber Unternehmen sind langsamer als die Technik. Sie müssen Prozesse umstellen, Mitarbeiter schulen, rechtliche Fragen klären. Unsere Daten zeigen, dass bisher nur jedes fünfte Unternehmen KI wirklich im Alltag nutzt.",
        },
        {
          s: "Moderatorin",
          t: "Was raten Sie jungen Menschen, die jetzt einen Beruf wählen?",
        },
        {
          s: "Daniel Okafor",
          t: "Lernen, mit diesen Werkzeugen umzugehen, aber auch, ihnen nicht blind zu vertrauen. Die Systeme machen Fehler, und sie übernehmen die Voreingenommenheit der Daten, mit denen sie trainiert wurden. Kritisches Denken dürfte also eher an Bedeutung gewinnen.",
        },
        {
          s: "Prof. Dr. Eva Lang",
          t: "Und: Berufe mit viel menschlichem Kontakt, etwa in der Pflege oder in der Bildung, werden aller Voraussicht nach stabil bleiben. Dort wird KI unterstützen, aber kaum ersetzen. Was wir wirklich brauchen, ist eine Weiterbildungskultur für alle Altersgruppen. Wer mit fünfzig noch einmal etwas Neues lernt, sollte dafür nicht belächelt, sondern unterstützt werden.",
        },
      ],
      questions: [
        {
          q: "Was wird laut Prof. Lang vor allem automatisiert?",
          options: ["Kreative Berufe.", "Routinetätigkeiten, auch im Büro.", "Pflegeberufe.", "Nur Fabrikarbeit."],
          answer: 1,
        },
        {
          q: "Wie schätzt Prof. Lang das Risiko massenhafter Arbeitslosigkeit ein?",
          options: ["Als sehr hoch.", "Als unwahrscheinlich.", "Als sicher.", "Sie äußert sich nicht dazu."],
          answer: 1,
        },
        {
          q: "Worin unterscheidet sich Herr Okafors Einschätzung?",
          options: [
            "Er glaubt, das Tempo wird unterschätzt.",
            "Er glaubt, KI wird kaum etwas verändern.",
            "Er hält neue Berufe für unmöglich.",
            "Er glaubt, Unternehmen sind schneller als die Technik.",
          ],
          answer: 0,
        },
        {
          q: "Warum sind Unternehmen laut Prof. Lang langsamer als die Technik?",
          options: [
            "Weil KI zu teuer ist.",
            "Weil sie Prozesse umstellen, schulen und rechtliche Fragen klären müssen.",
            "Weil Mitarbeiter KI ablehnen.",
            "Weil es keine gute Software gibt.",
          ],
          answer: 1,
        },
        {
          q: "Welche Schwäche der Systeme nennt Herr Okafor?",
          options: [
            "Sie sind zu langsam.",
            "Sie machen Fehler und übernehmen die Voreingenommenheit der Daten.",
            "Sie verbrauchen zu viel Energie.",
            "Sie verstehen keine Fremdsprachen.",
          ],
          answer: 1,
        },
        {
          q: "Welche Berufe dürften laut Prof. Lang stabil bleiben?",
          options: [
            "Berufe in der Datenerfassung.",
            "Berufe mit viel menschlichem Kontakt.",
            "Berufe in der Softwareentwicklung.",
            "Berufe im Kundenservice.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Es ist davon auszugehen, dass soziale Kompetenzen in Zukunft deutlich an Bedeutung gewinnen werden.",
    },
  ],
};

export default lesson;
