import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 8,
  title: "Je mehr, desto besser?",
  grammar: "Zweiteilige Konnektoren",
  theme: "Medien und Digitalisierung",
  slides: [
    {
      title: "Lektion 8: Je mehr, desto besser?",
      html: "<p>Zweiteilige Konnektoren strukturieren Argumente: Sie zählen auf, schließen aus, schränken ein und stellen gegenüber.</p><ul><li><b>sowohl … als auch</b>, <b>weder … noch</b>, <b>entweder … oder</b></li><li><b>nicht nur … sondern auch</b>, <b>zwar … aber</b></li><li><b>je … desto / umso</b></li><li><b>einerseits … andererseits</b>, <b>teils … teils</b></li></ul><div class='tip'>Thema sind soziale Netzwerke, Algorithmen und die Frage, wie viel Bildschirm gut für uns ist.</div>",
    },
    {
      title: "Aufzählen und ausschließen",
      html: "<div class='ex'><p><span class='pt' data-say>Soziale Netzwerke haben sowohl Vorteile als auch Nachteile.</span></p><p><span class='pt' data-say>Er hat weder ein Smartphone noch einen Computer.</span></p><p><span class='pt' data-say>Entweder du legst jetzt das Handy weg, oder es gibt heute kein Fernsehen mehr.</span></p></div><div class='tip'><b>Verb:</b> Nach <i>sowohl … als auch</i> steht meist der Plural. Nach <i>weder … noch</i> und <i>entweder … oder</i> richtet sich das Verb oft nach dem nächsten Subjekt: <i>Weder der Lehrer noch die Schüler <b>haben</b> es bemerkt.</i></div>",
    },
    {
      title: "Verstärken und einschränken",
      html: "<p><b>nicht nur … sondern auch</b> fügt etwas Wichtigeres hinzu:</p><div class='ex'><p><span class='pt' data-say>Desinformation schadet nicht nur Einzelnen, sondern auch der ganzen Gesellschaft.</span></p></div><p><b>zwar … aber</b> gibt etwas zu und schränkt dann ein:</p><div class='ex'><p><span class='pt' data-say>Die App ist zwar kostenlos, aber sie sammelt viele Daten.</span></p></div><div class='tip'>Nach <i>aber</i> ist die Wortstellung normal (Position 0). Mit <i>doch</i> oder <i>dennoch</i> statt <i>aber</i> ändert sich die Stellung: <i>…, dennoch sammelt sie viele Daten.</i></div>",
    },
    {
      title: "je … desto / umso",
      html: "<p>Der <b>je</b>-Teil ist ein Nebensatz (Verb am Ende). Der <b>desto / umso</b>-Teil ist ein Hauptsatz, das Verb folgt direkt auf das Komparativ-Wort.</p><div class='ex'><p><span class='pt' data-say>Je länger Jugendliche online sind, desto schlechter schlafen sie.</span></p><p><span class='pt' data-say>Je mehr Follower jemand hat, umso größer ist seine Reichweite.</span></p><p><span class='pt' data-say>Je früher, desto besser.</span></p></div><div class='tip'>Häufiger Fehler: <i>…, desto sie schlafen schlechter.</i> Richtig: <i>desto schlechter schlafen sie</i>.</div>",
    },
    {
      title: "Gegenüberstellen",
      html: "<div class='ex'><p><span class='pt' data-say>Einerseits ist das Netz eine wichtige Informationsquelle, andererseits verbreiten sich dort Falschmeldungen sehr schnell.</span></p><p><span class='pt' data-say>Die Kommentare waren teils sachlich, teils beleidigend.</span></p></div><p><b>einerseits</b> und <b>andererseits</b> sind Adverbien: Sie stehen auf Position 1 (dann folgt das Verb) oder im Mittelfeld.</p><div class='ex'><p><span class='pt' data-say>Das Verbot klingt einerseits vernünftig. Es lässt sich andererseits kaum kontrollieren.</span></p></div>",
    },
    {
      title: "Kommas",
      html: "<ul><li><b>Kein Komma</b> bei <i>sowohl … als auch, weder … noch, entweder … oder</i>, wenn sie nur Satzteile verbinden.</li><li><b>Komma</b> vor <i>sondern</i>, <i>aber</i>, <i>desto</i> und <i>andererseits</i>.</li><li>Verbinden die Konnektoren ganze Sätze, steht ein Komma: <i>Entweder du kommst mit, oder du bleibst hier.</i></li></ul>",
    },
    {
      title: "Register",
      html: "<p>In der Umgangssprache hört man rund ums Smartphone viele lockere Wörter:</p><ul><li><span class='pt' data-say>zocken</span>: Computerspiele spielen</li><li><span class='pt' data-say>daddeln</span>: ziellos am Handy spielen</li><li><span class='pt' data-say>am Handy hängen</span>: viel Zeit mit dem Smartphone verbringen</li></ul><p>In einem Bericht schreibt man neutral: <i>Jugendliche verbringen durchschnittlich vier Stunden täglich mit digitalen Medien.</i></p>",
    },
  ],
  vocab: [
    { group: "Medien und Digitalisierung", term: "das soziale Netzwerk", gloss: "social network" },
    { group: "Medien und Digitalisierung", term: "der Algorithmus", gloss: "algorithm" },
    { group: "Medien und Digitalisierung", term: "die Bildschirmzeit", gloss: "screen time" },
    { group: "Medien und Digitalisierung", term: "die Reichweite", gloss: "reach, audience" },
    { group: "Medien und Digitalisierung", term: "der Datenschutz", gloss: "data protection" },
    { group: "Medien und Digitalisierung", term: "die Desinformation", gloss: "disinformation" },
    { group: "Medien und Digitalisierung", term: "die Filterblase", gloss: "filter bubble" },
    { group: "Medien und Digitalisierung", term: "die Medienkompetenz", gloss: "media literacy" },
    { group: "Medien und Digitalisierung", term: "die Plattform", gloss: "platform" },
    { group: "Medien und Digitalisierung", term: "der Nutzer", gloss: "user" },
    { group: "Medien und Digitalisierung", term: "die Mediensucht", gloss: "media addiction" },
    { group: "Medien und Digitalisierung", term: "der Beitrag", gloss: "post, contribution" },
    {
      group: "Kollokationen",
      term: "Daten preisgeben",
      gloss: "to disclose data",
      example: "Viele geben im Netz zu viele persönliche Daten preis.",
    },
    {
      group: "Kollokationen",
      term: "Inhalte teilen",
      gloss: "to share content",
      example: "Inhalte werden oft geteilt, ohne sie zu prüfen.",
    },
    {
      group: "Kollokationen",
      term: "Kommentare verfassen",
      gloss: "to write comments",
      example: "Er verfasst jeden Tag Dutzende Kommentare.",
    },
    {
      group: "Kollokationen",
      term: "Falschmeldungen verbreiten",
      gloss: "to spread fake news",
      example: "Bots verbreiten gezielt Falschmeldungen.",
    },
    {
      group: "Kollokationen",
      term: "sich ein Bild machen",
      gloss: "to form an impression",
      example: "Lesen Sie mehrere Quellen, um sich ein Bild zu machen.",
    },
    {
      group: "Kollokationen",
      term: "eine Debatte anstoßen",
      gloss: "to spark a debate",
      example: "Das Video hat eine heftige Debatte angestoßen.",
    },
    {
      group: "Kollokationen",
      term: "ins Netz stellen",
      gloss: "to put online",
      example: "Sie hat die Fotos ohne Erlaubnis ins Netz gestellt.",
    },
    {
      group: "Kollokationen",
      term: "Regeln aufstellen",
      gloss: "to set rules",
      example: "Die Familie hat Regeln für die Handynutzung aufgestellt.",
    },
    {
      group: "Kollokationen",
      term: "in die Irre führen",
      gloss: "to mislead",
      example: "Die Überschrift führt die Leser in die Irre.",
    },
    {
      group: "Kollokationen",
      term: "Aufmerksamkeit erregen",
      gloss: "to attract attention",
      example: "Mit Provokation erregt man im Netz schnell Aufmerksamkeit.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich informieren über",
      gloss: "to find out about (+ Akk.)",
      example: "Junge Leute informieren sich vor allem über soziale Netzwerke.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zugreifen auf",
      gloss: "to access (+ Akk.)",
      example: "Die App greift auf das Adressbuch zu.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "reagieren auf",
      gloss: "to react to (+ Akk.)",
      example: "Die Plattform reagierte nicht auf die Beschwerden.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich austauschen über",
      gloss: "to exchange views on (+ Akk.)",
      example: "In Foren tauschen sich Eltern über Erfahrungen aus.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "umgehen mit",
      gloss: "to deal with, handle (+ Dat.)",
      example: "Kinder müssen lernen, mit Kritik im Netz umzugehen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich beschränken auf",
      gloss: "to limit oneself to (+ Akk.)",
      example: "Er beschränkt sich auf eine Stunde am Tag.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "aufmerksam machen auf",
      gloss: "to draw attention to (+ Akk.)",
      example: "Die Kampagne macht auf die Gefahren aufmerksam.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "schützen vor",
      gloss: "to protect from (+ Dat.)",
      example: "Wie schützt man Kinder vor Cybermobbing?",
    },
    { group: "Konnektoren und Register", term: "sowohl … als auch", gloss: "both … and" },
    { group: "Konnektoren und Register", term: "weder … noch", gloss: "neither … nor" },
    { group: "Konnektoren und Register", term: "entweder … oder", gloss: "either … or" },
    { group: "Konnektoren und Register", term: "nicht nur … sondern auch", gloss: "not only … but also" },
    { group: "Konnektoren und Register", term: "zwar … aber", gloss: "admittedly … but" },
    { group: "Konnektoren und Register", term: "je … desto", gloss: "the more … the more" },
    { group: "Konnektoren und Register", term: "einerseits … andererseits", gloss: "on the one hand … on the other" },
    { group: "Konnektoren und Register", term: "teils … teils", gloss: "partly … partly" },
    { group: "Konnektoren und Register", term: "zocken", gloss: "to play computer games (ugs.)" },
    { group: "Konnektoren und Register", term: "daddeln", gloss: "to play aimlessly on a device (ugs.)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Soziale Netzwerke haben ___ Vorteile ___ Nachteile.",
      options: ["weder … oder", "sowohl … als auch", "entweder … noch", "nicht nur … aber"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Mein Großvater hat ___ ein Smartphone ___ einen Computer.",
      answers: ["weder", "noch"],
    },
    {
      type: "mc",
      prompt: "Welcher Satz ist richtig?",
      options: [
        "Je länger sind Jugendliche online, desto schlechter sie schlafen.",
        "Je länger Jugendliche online sind, desto schlechter schlafen sie.",
        "Je länger Jugendliche online sind, desto sie schlafen schlechter.",
        "Je Jugendliche länger online sind, desto schlechter schlafen sie.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Je mehr Follower jemand hat, ___ größer ist seine Reichweite.",
      answers: [["desto", "umso"]],
    },
    {
      type: "fill",
      prompt: "Die App ist ___ kostenlos, ___ sie sammelt sehr viele Daten.",
      answers: ["zwar", "aber"],
    },
    {
      type: "mc",
      prompt: "Desinformation schadet nicht nur Einzelnen, ___ der ganzen Gesellschaft.",
      options: ["aber auch", "sondern auch", "als auch", "oder auch"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ du legst jetzt das Handy weg, ___ es gibt heute kein Fernsehen mehr.",
      answers: ["Entweder", "oder"],
    },
    {
      type: "mc",
      prompt: "Weder der Lehrer noch die Schüler ___ das Problem bemerkt.",
      options: ["hat", "haben", "habe", "hätte"],
      answer: 1,
      explain: "Das Verb richtet sich nach dem nächsten Subjekt: <i>die Schüler</i> → Plural.",
    },
    {
      type: "order",
      words: ["Einerseits", "informiert", "das", "Netz,", "andererseits", "führt", "es", "oft", "in", "die", "Irre."],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Daten", "preisgeben"],
        ["Falschmeldungen", "verbreiten"],
        ["sich ein Bild", "machen"],
        ["eine Debatte", "anstoßen"],
        ["Regeln", "aufstellen"],
        ["Aufmerksamkeit", "erregen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt:
        "Viele Eltern wissen nicht, wie sie ___ der Bildschirmzeit ihrer Kinder umgehen sollen. Eine Kampagne macht jetzt ___ das Problem aufmerksam.",
      answers: ["mit", "auf"],
    },
    {
      type: "mc",
      prompt: "»Mein Bruder zockt den ganzen Tag.« Was bedeutet das?",
      options: [
        "Er spielt den ganzen Tag Computerspiele.",
        "Er arbeitet den ganzen Tag am Computer.",
        "Er schläft den ganzen Tag.",
        "Er streitet den ganzen Tag im Netz.",
      ],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Die Kommentare unter dem Video waren ___ sachlich, ___ beleidigend.",
      answers: ["teils", "teils"],
    },
    {
      type: "mc",
      prompt: "Je früher Kinder Medienkompetenz lernen, …",
      options: [
        "desto besser können sie Falschmeldungen erkennen.",
        "desto sie können Falschmeldungen besser erkennen.",
        "umso besser sie Falschmeldungen erkennen können.",
        "desto können sie besser Falschmeldungen erkennen.",
      ],
      answer: 0,
    },
    {
      type: "listen",
      genders: { "Dr. Schuster": "m" },
      instr: "Pro und Contra. Hören Sie die Diskussion und beantworten Sie die Fragen.",
      intro:
        "Im Jugendmagazin des Radios streiten ein Kinderarzt und eine Medienpädagogin: Sollen soziale Netzwerke erst ab 16 erlaubt sein?",
      lines: [
        {
          s: "Moderatorin",
          t: "Australien hat es vorgemacht, und auch in Europa wird diskutiert: ein Mindestalter für soziale Netzwerke. Dr. Schuster, Sie sind dafür.",
        },
        {
          s: "Dr. Schuster",
          t: "Ja, und zwar aus medizinischer Sicht. In meiner Praxis sehe ich immer mehr Kinder, die weder richtig schlafen noch sich konzentrieren können. Je mehr Zeit sie am Handy verbringen, desto häufiger klagen sie über Kopfschmerzen und Unruhe. Die Plattformen sind so gebaut, dass man nicht aufhören möchte. Ein Zwölfjähriger kann sich dagegen kaum wehren.",
        },
        {
          s: "Moderatorin",
          t: "Frau Aydemir, Sie halten ein Verbot für den falschen Weg.",
        },
        {
          s: "Frau Aydemir",
          t: "Ich teile zwar die Sorge, aber ein Verbot löst das Problem nicht. Erstens lässt es sich kaum kontrollieren. Jugendliche finden immer einen Weg, das wissen wir alle. Zweitens nehmen wir ihnen damit nicht nur Risiken, sondern auch Chancen. Viele Jugendliche informieren sich über soziale Netzwerke, tauschen sich mit Gleichaltrigen aus oder finden dort Hilfe, wenn es ihnen schlecht geht.",
        },
        {
          s: "Dr. Schuster",
          t: "Das bestreite ich nicht. Aber bei Alkohol akzeptieren wir doch auch ein Mindestalter, obwohl es ebenfalls umgangen wird. Ein Gesetz setzt ein Signal, und es gibt den Eltern ein Argument.",
        },
        {
          s: "Frau Aydemir",
          t: "Ein Signal reicht mir nicht. Ich würde lieber die Plattformen in die Pflicht nehmen: Sie sollten entweder endlos scrollende Feeds für Minderjährige abschalten oder empfindliche Strafen zahlen. Und wir brauchen Medienkompetenz als festes Schulfach, und zwar ab der Grundschule.",
        },
        {
          s: "Moderatorin",
          t: "Gibt es einen Punkt, in dem Sie sich einig sind?",
        },
        {
          s: "Dr. Schuster",
          t: "Ich denke, in einem: Die Eltern sind Vorbilder. Wer selbst beim Abendessen ständig aufs Handy schaut, kann von seinen Kindern schlecht etwas anderes verlangen.",
        },
        {
          s: "Frau Aydemir",
          t: "Da haben Sie völlig recht. Familienregeln wirken oft mehr als jedes Gesetz. Bei uns zu Hause gibt es zum Beispiel eine einfache Regel: Beim Essen und im Schlafzimmer liegt kein Handy, und zwar für alle, auch für die Erwachsenen. Das klappt nicht immer, aber erstaunlich oft.",
        },
      ],
      questions: [
        {
          q: "Welche Beobachtung macht Dr. Schuster in seiner Praxis?",
          options: [
            "Kinder lesen weniger Bücher.",
            "Kinder haben Probleme mit Schlaf und Konzentration.",
            "Kinder bewegen sich mehr.",
            "Kinder haben weniger Freunde.",
          ],
          answer: 1,
        },
        {
          q: "Was ist Frau Aydemirs erstes Argument gegen ein Verbot?",
          options: [
            "Es ist zu teuer.",
            "Es lässt sich kaum kontrollieren.",
            "Es verletzt den Datenschutz.",
            "Die Eltern sind dagegen.",
          ],
          answer: 1,
        },
        {
          q: "Welche Chancen sozialer Netzwerke nennt sie?",
          options: [
            "Geld verdienen und berühmt werden.",
            "Informationen, Austausch und Hilfe finden.",
            "Fremdsprachen lernen.",
            "Neue Spiele entdecken.",
          ],
          answer: 1,
        },
        {
          q: "Womit vergleicht Dr. Schuster das Mindestalter?",
          options: ["Mit dem Führerschein.", "Mit Alkohol.", "Mit Rauchen.", "Mit dem Wahlrecht."],
          answer: 1,
        },
        {
          q: "Was schlägt Frau Aydemir stattdessen vor?",
          options: [
            "Handys an Schulen verbieten.",
            "Plattformen stärker verpflichten und Medienkompetenz unterrichten.",
            "Eltern bestrafen.",
            "Nur noch bestimmte Apps erlauben.",
          ],
          answer: 1,
        },
        {
          q: "Worin sind sich beide einig?",
          options: [
            "Dass ein Gesetz nötig ist.",
            "Dass Eltern Vorbilder sind.",
            "Dass soziale Netzwerke harmlos sind.",
            "Dass Australien ein schlechtes Beispiel ist.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Je früher Kinder lernen, Quellen kritisch zu prüfen, desto seltener lassen sie sich von Falschmeldungen in die Irre führen.",
    },
  ],
};

export default lesson;
