import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 18,
  title: "Er soll es gewesen sein",
  grammar: "Subjektive Modalverben",
  theme: "Kriminalität und Justiz",
  slides: [
    {
      title: "Lektion 18: Er soll es gewesen sein",
      html: "<p>Modalverben haben zwei Gesichter. <i>Er muss arbeiten</i> beschreibt eine Pflicht. <i>Er muss der Täter sein</i> beschreibt eine Einschätzung des Sprechers. In dieser Lektion geht es um:</p><ul><li>objektiver und subjektiver Gebrauch</li><li><b>sollen</b>: Andere sagen es.</li><li><b>wollen</b>: Die Person selbst sagt es.</li><li><b>müssen, können, dürfen, mögen</b>: Grad der Sicherheit</li><li>Vergangenheit: <i>Er soll es gewesen sein.</i></li></ul><div class='tip'>Thema sind Kriminalität und Justiz: Ermittlungen, Zeugen und Prozesse.</div>",
    },
    {
      title: "sollen: Hörensagen",
      html: "<p><b>sollen</b> gibt eine Information wieder, die man von anderen gehört hat. Der Sprecher übernimmt keine Garantie.</p><div class='ex'><p><span class='pt' data-say>Der Verdächtige soll sich im Ausland aufhalten.</span> (= Man sagt, dass er sich im Ausland aufhält.)</p><p><span class='pt' data-say>Die Beute soll mehrere Millionen Euro wert sein.</span></p></div><div class='tip'>In Nachrichten sehr häufig, besonders wenn die Quelle unsicher ist: <i>Der Täter soll ein Messer bei sich gehabt haben.</i></div>",
    },
    {
      title: "wollen: Behauptung über sich selbst",
      html: "<p><b>wollen</b> gibt wieder, was jemand über <b>sich selbst</b> behauptet. Der Sprecher zweifelt oft daran.</p><div class='ex'><p><span class='pt' data-say>Der Angeklagte will zur Tatzeit zu Hause gewesen sein.</span> (= Er behauptet, dass er zu Hause war.)</p><p><span class='pt' data-say>Die Zeugin will den Täter genau gesehen haben.</span></p></div><div class='tip'>Unterschied: <i>Er soll reich sein</i> (andere sagen es) / <i>Er will reich sein</i> (er sagt es selbst, oder: Er wünscht es sich. Der Kontext entscheidet).</div>",
    },
    {
      title: "Skala der Sicherheit",
      html: "<div class='tbl'><table><thead><tr><th>Modalverb</th><th>Sicherheit</th><th>Beispiel</th></tr></thead><tbody><tr><td>muss</td><td>fast sicher (logischer Schluss)</td><td>Er muss den Code gekannt haben.</td></tr><tr><td>dürfte</td><td>wahrscheinlich</td><td>Der Schaden dürfte hoch sein.</td></tr><tr><td>kann / könnte</td><td>möglich</td><td>Es könnte ein Insider gewesen sein.</td></tr><tr><td>mag</td><td>zugegeben, möglich (gehoben)</td><td>Das mag stimmen, aber …</td></tr><tr><td>kann nicht</td><td>fast sicher nicht</td><td>Er kann es nicht gewesen sein.</td></tr></tbody></table></div><div class='tip'><i>kann nicht</i> ist das Gegenteil von <i>muss</i>. Nicht: <i>Er muss es nicht gewesen sein</i> (= Es ist nicht zwingend, dass er es war).</div>",
    },
    {
      title: "Vergangenheit",
      html: "<p>Subjektive Modalverben stehen meist im Präsens. Die Vergangenheit steckt im <b>Infinitiv Perfekt</b>: Partizip II + <i>haben/sein</i>.</p><div class='ex'><p><span class='pt' data-say>Er soll das Geld gestohlen haben.</span></p><p><span class='pt' data-say>Sie will die ganze Nacht im Büro gewesen sein.</span></p><p><span class='pt' data-say>Der Einbrecher muss durch das Fenster gekommen sein.</span></p></div><div class='tbl'><table><thead><tr><th>objektiv (Vergangenheit)</th><th>subjektiv (über Vergangenheit)</th></tr></thead><tbody><tr><td>Er hat gehen müssen. (Pflicht)</td><td>Er muss gegangen sein. (Schluss)</td></tr><tr><td>Er sollte aussagen. (Auftrag)</td><td>Er soll ausgesagt haben. (Gerücht)</td></tr></tbody></table></div>",
    },
    {
      title: "Passiv und Ersatzformen",
      html: "<div class='ex'><p><span class='pt' data-say>Das Auto soll gestohlen worden sein.</span> (Passiv Perfekt)</p><p><span class='pt' data-say>Die Akten müssen vernichtet worden sein.</span></p></div><p>Ohne Modalverb drückt man dasselbe so aus:</p><ul><li>sollen → <i>angeblich, Berichten zufolge, es heißt, dass</i></li><li>wollen → <i>er behauptet, dass …</i></li><li>muss → <i>sicher, zweifellos, bestimmt</i></li><li>kann nicht → <i>unmöglich, ausgeschlossen</i></li></ul>",
    },
  ],
  vocab: [
    { group: "Kriminalität und Justiz", term: "der/die Verdächtige", gloss: "suspect" },
    { group: "Kriminalität und Justiz", term: "die Ermittlung", gloss: "investigation" },
    { group: "Kriminalität und Justiz", term: "die Staatsanwaltschaft", gloss: "public prosecutor's office" },
    { group: "Kriminalität und Justiz", term: "die Tatzeit", gloss: "time of the crime" },
    { group: "Kriminalität und Justiz", term: "der Tatort", gloss: "crime scene" },
    { group: "Kriminalität und Justiz", term: "das Alibi", gloss: "alibi" },
    { group: "Kriminalität und Justiz", term: "die Beute", gloss: "loot, booty" },
    { group: "Kriminalität und Justiz", term: "der Einbruch", gloss: "burglary" },
    { group: "Kriminalität und Justiz", term: "der Betrug", gloss: "fraud" },
    { group: "Kriminalität und Justiz", term: "die Untersuchungshaft", gloss: "pre-trial detention" },
    { group: "Kriminalität und Justiz", term: "das Beweismittel", gloss: "piece of evidence" },
    { group: "Kriminalität und Justiz", term: "der Freispruch", gloss: "acquittal" },
    { group: "Kriminalität und Justiz", term: "die Bewährung", gloss: "probation" },
    { group: "Kriminalität und Justiz", term: "die Unschuldsvermutung", gloss: "presumption of innocence" },
    {
      group: "Kollokationen",
      term: "Ermittlungen aufnehmen",
      gloss: "to open an investigation",
      example: "Die Staatsanwaltschaft hat Ermittlungen aufgenommen.",
    },
    {
      group: "Kollokationen",
      term: "Anklage erheben",
      gloss: "to bring charges",
      example: "Gegen drei Männer wurde Anklage wegen Betrugs erhoben.",
    },
    {
      group: "Kollokationen",
      term: "eine Aussage machen",
      gloss: "to give a statement",
      example: "Die Zeugin hat bei der Polizei eine Aussage gemacht.",
    },
    {
      group: "Kollokationen",
      term: "die Aussage verweigern",
      gloss: "to refuse to testify",
      example: "Der Angeklagte verweigerte die Aussage.",
    },
    {
      group: "Kollokationen",
      term: "auf frischer Tat ertappen",
      gloss: "to catch red-handed",
      example: "Die Einbrecher wurden auf frischer Tat ertappt.",
    },
    {
      group: "Kollokationen",
      term: "Spuren sichern",
      gloss: "to secure evidence",
      example: "Am Tatort wurden Fingerabdrücke und DNA-Spuren gesichert.",
    },
    {
      group: "Kollokationen",
      term: "eine Strafe verhängen",
      gloss: "to impose a sentence",
      example: "Das Gericht verhängte eine Strafe von drei Jahren.",
    },
    {
      group: "Kollokationen",
      term: "in Untersuchungshaft sitzen",
      gloss: "to be held in pre-trial detention",
      example: "Der Verdächtige sitzt seit Mai in Untersuchungshaft.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "verurteilen zu",
      gloss: "to sentence to (+ Dat.)",
      example: "Er wurde zu zwei Jahren auf Bewährung verurteilt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "ermitteln gegen",
      gloss: "to investigate (someone) (+ Akk.)",
      example: "Die Polizei ermittelt gegen einen Bankangestellten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "verdächtigen",
      gloss: "to suspect (+ Gen. of crime)",
      example: "Man verdächtigt ihn des Betrugs.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "freisprechen von",
      gloss: "to acquit of (+ Dat.)",
      example: "Sie wurde vom Vorwurf der Bestechung freigesprochen.",
    },
    { group: "Modalverben subjektiv", term: "soll … haben", gloss: "is said to have" },
    { group: "Modalverben subjektiv", term: "will … haben", gloss: "claims to have" },
    { group: "Modalverben subjektiv", term: "muss … gewesen sein", gloss: "must have been" },
    { group: "Modalverben subjektiv", term: "kann nicht … sein", gloss: "can't be" },
    { group: "Modalverben subjektiv", term: "dürfte", gloss: "is probably" },
    { group: "Modalverben subjektiv", term: "mag sein", gloss: "may be (concessive)" },
    { group: "Modalverben subjektiv", term: "es heißt, dass", gloss: "it is said that" },
    { group: "Modalverben subjektiv", term: "ausgeschlossen", gloss: "out of the question, impossible" },
    { group: "Register", term: "der Krimi", gloss: "crime novel / thriller (umgangssprachlich)" },
    { group: "Register", term: "der Ganove", gloss: "crook (umgangssprachlich)" },
    { group: "Register", term: "der Bulle", gloss: "cop (derb)" },
    { group: "Register", term: "dingfest machen", gloss: "to apprehend, arrest" },
  ],
  exercises: [
    {
      type: "mc",
      prompt:
        "Man sagt, dass sich der Verdächtige im Ausland aufhält. → Der Verdächtige ___ sich im Ausland aufhalten.",
      options: ["will", "soll", "muss", "darf"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Formen Sie mit »wollen« um.",
      prompt:
        "Der Angeklagte behauptet, dass er zur Tatzeit zu Hause war. → Der Angeklagte ___ zur Tatzeit zu Hause ___ ___.",
      answers: ["will", "gewesen", "sein"],
    },
    {
      type: "mc",
      prompt: "Die Tür war nicht aufgebrochen. Der Täter ___ einen Schlüssel gehabt haben.",
      options: ["soll", "will", "muss", "mag"],
      answer: 2,
      explain: "Ein logischer Schluss aus den Fakten → <b>muss</b>.",
    },
    {
      type: "fill",
      instr: "Formen Sie mit »sollen« um.",
      prompt: "Berichten zufolge wurde das Auto gestohlen. → Das Auto ___ gestohlen ___ ___.",
      answers: ["soll", "worden", "sein"],
    },
    {
      type: "mc",
      prompt: "Er war zur Tatzeit in Hamburg. Er ___ der Täter gewesen sein.",
      options: ["muss nicht", "kann nicht", "soll nicht", "will nicht"],
      answer: 1,
    },
    {
      type: "mc",
      instr: "Objektiv oder subjektiv?",
      prompt: "»Er soll ausgesagt haben.« bedeutet:",
      options: [
        "Er hatte den Auftrag auszusagen.",
        "Man sagt, dass er ausgesagt hat.",
        "Er behauptet, ausgesagt zu haben.",
        "Er musste aussagen.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie den Infinitiv Perfekt.",
      prompt: "Der Einbrecher muss durch das Fenster ___ ___ (kommen). Er soll das Geld ___ ___ (stehlen).",
      answers: ["gekommen", "sein", "gestohlen", "haben"],
    },
    {
      type: "mc",
      prompt: "Welcher Satz drückt die geringste Sicherheit aus?",
      options: [
        "Es muss ein Insider gewesen sein.",
        "Es dürfte ein Insider gewesen sein.",
        "Es könnte ein Insider gewesen sein.",
        "Es war zweifellos ein Insider.",
      ],
      answer: 2,
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Ermittlungen", "aufnehmen"],
        ["Anklage", "erheben"],
        ["die Aussage", "verweigern"],
        ["Spuren", "sichern"],
        ["eine Strafe", "verhängen"],
        ["auf frischer Tat", "ertappen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Er wurde ___ zwei Jahren auf Bewährung verurteilt. Die Polizei ermittelt ___ einen Bankangestellten.",
      answers: ["zu", "gegen"],
    },
    {
      type: "mc",
      prompt: "Man verdächtigt ihn ___.",
      options: ["des Betrugs", "dem Betrug", "für Betrug", "wegen den Betrug"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Formen Sie ohne Modalverb um.",
      prompt: "Die Beute soll mehrere Millionen wert sein. → ___ ist die Beute mehrere Millionen wert.",
      answers: [["Angeblich", "Berichten zufolge"]],
    },
    {
      type: "mc",
      prompt: "»Das mag stimmen, aber …« drückt aus:",
      options: ["einen Wunsch", "ein Zugeständnis", "eine Pflicht", "eine Erlaubnis"],
      answer: 1,
    },
    {
      type: "order",
      words: ["Die", "Zeugin", "will", "den", "Täter", "genau", "gesehen", "haben."],
    },
    {
      type: "conj",
      instr: "Subjektiv über die Vergangenheit: Ergänzen Sie Modalverb und Infinitiv Perfekt.",
      verb: "sollen, wollen, müssen",
      tense: "Infinitiv Perfekt",
      forms: {
        "Man sagt, er hat gelogen. → Er …": "soll gelogen haben",
        "Sie behauptet, sie war im Kino. → Sie …": "will im Kino gewesen sein",
        "Sicher ist er geflohen. → Er …": "muss geflohen sein",
      },
    },
    {
      type: "listen",
      instr: "Gerichtsreportage. Hören Sie den Bericht und beantworten Sie die Fragen.",
      intro: "Ein Bericht aus dem Landgericht über den Prozess um einen Kunstdiebstahl.",
      lines: [
        {
          s: "Moderator",
          t: "Vor zwei Jahren verschwanden aus dem Stadtmuseum drei Gemälde aus dem 17. Jahrhundert. Ihr Wert soll bei rund vier Millionen Euro liegen. Seit Montag stehen zwei Männer vor Gericht. Unsere Gerichtsreporterin Anna Fischer war beim Prozessauftakt dabei.",
        },
        {
          s: "Anna Fischer",
          t: "Die Anklage ist eindeutig: Der ältere der beiden, ein ehemaliger Wachmann des Museums, soll dem jüngeren die Codes der Alarmanlage verraten haben. Der jüngere soll in der Nacht durch ein Fenster im Keller eingestiegen sein und die Bilder in weniger als zehn Minuten aus den Rahmen geschnitten haben. Die Staatsanwaltschaft stützt sich vor allem auf DNA-Spuren, die am Fensterrahmen gesichert wurden.",
        },
        {
          s: "Anna Fischer",
          t: "Beide Angeklagten bestreiten die Vorwürfe. Der ehemalige Wachmann will die Codes nie gekannt haben, weil er nur für den Tagdienst eingeteilt gewesen sei. Der jüngere Angeklagte will in der Tatnacht bei seiner Freundin gewesen sein. Diese hat das Alibi zunächst bestätigt, dann aber vor Gericht die Aussage verweigert.",
        },
        {
          s: "Moderator",
          t: "Wie überzeugend ist die Verteidigung?",
        },
        {
          s: "Anna Fischer",
          t: "Schwer zu sagen. Ein Sachverständiger erklärte heute, die Alarmanlage könne nicht von außen ausgeschaltet worden sein. Der Täter müsse also den Code gekannt haben. Wer ihn verraten hat, ist aber offen. Laut Dienstplänen hatten mindestens sieben Mitarbeiter Zugang. Die Verteidigung argumentiert, die DNA-Spuren könnten auch bei einem früheren Besuch entstanden sein. Der junge Mann habe dort einmal als Handwerker gearbeitet. Das mag stimmen, erklärt aber nicht, warum die Spuren an der Innenseite des Fensters gefunden wurden.",
        },
        {
          s: "Moderator",
          t: "Und was weiß man über die Bilder selbst?",
        },
        {
          s: "Anna Fischer",
          t: "Die sind bis heute verschwunden. Ermittler vermuten, dass sie im Auftrag eines privaten Sammlers gestohlen wurden. Ein Bild soll vor einem Jahr in Belgien aufgetaucht sein, die Spur verlor sich jedoch. Das Gericht hat zwölf Verhandlungstage angesetzt, ein Urteil wird im März erwartet. Bis zum Urteil gilt für beide Angeklagten die Unschuldsvermutung.",
        },
      ],
      questions: [
        {
          q: "Was soll der ehemalige Wachmann getan haben?",
          options: [
            "Die Bilder selbst gestohlen haben.",
            "Die Codes der Alarmanlage verraten haben.",
            "Die Bilder verkauft haben.",
            "Den Keller aufgebrochen haben.",
          ],
          answer: 1,
        },
        {
          q: "Worauf stützt sich die Staatsanwaltschaft vor allem?",
          options: [
            "Auf Videoaufnahmen.",
            "Auf DNA-Spuren am Fensterrahmen.",
            "Auf ein Geständnis.",
            "Auf Zeugenaussagen von Nachbarn.",
          ],
          answer: 1,
        },
        {
          q: "Was behauptet der jüngere Angeklagte?",
          options: [
            "Er habe die Bilder gekauft.",
            "Er sei in der Tatnacht bei seiner Freundin gewesen.",
            "Er habe nie im Museum gearbeitet.",
            "Er sei zur Tatzeit im Ausland gewesen.",
          ],
          answer: 1,
        },
        {
          q: "Was sagt der Sachverständige?",
          options: [
            "Die Alarmanlage war defekt.",
            "Die Alarmanlage kann nicht von außen ausgeschaltet worden sein.",
            "Sieben Mitarbeiter kannten den Code.",
            "Die DNA-Spuren sind alt.",
          ],
          answer: 1,
        },
        {
          q: "Was spricht gegen die Erklärung der Verteidigung zu den DNA-Spuren?",
          options: [
            "Die Spuren wurden an der Innenseite des Fensters gefunden.",
            "Der Mann hat nie als Handwerker gearbeitet.",
            "Die Spuren sind ganz frisch.",
            "Die Freundin hat ausgesagt.",
          ],
          answer: 0,
        },
        {
          q: "Was weiß man über die Bilder?",
          options: [
            "Sie wurden in Belgien sichergestellt.",
            "Sie sind bis heute verschwunden.",
            "Sie wurden zerstört.",
            "Sie hängen wieder im Museum.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Der Angeklagte will in der Tatnacht bei seiner Freundin gewesen sein, doch diese verweigerte später die Aussage.",
    },
  ],
};

export default lesson;
