import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 28,
  title: "Haste mal 'ne Minute?",
  grammar: "Gesprochenes Deutsch",
  theme: "Alltag in Deutschland",
  slides: [
    {
      title: "Lektion 28: Haste mal 'ne Minute?",
      html: "<p>Gesprochenes Deutsch folgt anderen Regeln als geschriebenes. Wer nur Lehrbuchdeutsch kennt, versteht im Alltag oft wenig. In dieser Lektion geht es um:</p><ul><li>Verschleifungen: <i>haste, isses, 'ne, nich</i></li><li>Ellipsen und Satzabbrüche</li><li>Herausstellung: <i>Der Chef, der ist heute schlecht drauf.</i></li><li><i>weil</i> und <i>obwohl</i> mit Hauptsatz</li><li>Gesprächssignale: <i>ne?, genau, ach so, echt?</i></li></ul><div class='tip'>Thema ist der Alltag in Deutschland: Nachbarn, Behörden, Feierabend. Ziel ist Verstehen, nicht Nachahmen um jeden Preis.</div>",
    },
    {
      title: "Verschleifungen",
      html: "<div class='tbl'><table><thead><tr><th>gesprochen</th><th>geschrieben</th></tr></thead><tbody><tr><td>haste, biste, kannste</td><td>hast du, bist du, kannst du</td></tr><tr><td>isses, gibt's, geht's</td><td>ist es, gibt es, geht es</td></tr><tr><td>'n, 'ne, 'nen</td><td>ein, eine, einen</td></tr><tr><td>nich, nix, was</td><td>nicht, nichts, etwas</td></tr><tr><td>ham, wolln</td><td>haben, wollen</td></tr><tr><td>aufm, inner, zum</td><td>auf dem, in der, zu dem</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Haste mal 'ne Minute?</span></p><p><span class='pt' data-say>Ich hab nix gesagt.</span></p><p><span class='pt' data-say>Kannste mir mal was leihen?</span></p></div><div class='tip'>In Chats werden diese Formen auch geschrieben. In E-Mails an Fremde, Bewerbungen und Prüfungstexten nicht.</div>",
    },
    {
      title: "Ellipsen und Herausstellung",
      html: "<p><b>Ellipsen</b>: Was aus dem Kontext klar ist, fällt weg.</p><div class='ex'><p><span class='pt' data-say>Kaffee? – Gern. – Mit Milch? – Nee, schwarz.</span></p><p><span class='pt' data-say>Weiß ich nicht.</span> (statt: Das weiß ich nicht.)</p><p><span class='pt' data-say>Kommst du mit? – Mal sehen.</span></p></div><p><b>Herausstellung</b>: Ein Thema wird nach vorn gestellt und mit einem Pronomen wieder aufgenommen.</p><div class='ex'><p><span class='pt' data-say>Der Typ von oben, der hat gestern wieder bis drei Musik gehört.</span></p><p><span class='pt' data-say>Die Steuererklärung, die mach ich am Wochenende.</span></p></div>",
    },
    {
      title: "weil, obwohl, wobei mit Hauptsatz",
      html: "<p>Im Gespräch steht nach <b>weil</b>, <b>obwohl</b> und <b>wobei</b> oft ein Hauptsatz, meist nach einer kleinen Pause:</p><div class='ex'><p><span class='pt' data-say>Ich komm heute nicht, weil … ich hab echt keine Zeit.</span></p><p><span class='pt' data-say>Das Restaurant ist super. Obwohl, teuer ist es schon.</span></p><p><span class='pt' data-say>Wir könnten ins Kino gehen. Wobei, der Film soll nicht so gut sein.</span></p></div><div class='tip'>Diese Konstruktion ist im Gesprochenen völlig normal. In schriftlichen Prüfungen gilt sie als Fehler.</div>",
    },
    {
      title: "Gesprächssignale",
      html: "<div class='tbl'><table><thead><tr><th>Signal</th><th>Funktion</th></tr></thead><tbody><tr><td>ne? / oder? / gell? (südd.)</td><td>Bestätigung suchen</td></tr><tr><td>genau / eben / ja, ja</td><td>Zustimmung</td></tr><tr><td>ach so / aha</td><td>Jetzt verstehe ich.</td></tr><tr><td>echt? / im Ernst?</td><td>Überraschung</td></tr><tr><td>na ja / tja</td><td>Zögern, Resignation</td></tr><tr><td>also / sozusagen / irgendwie</td><td>Füllwörter, Zeit gewinnen</td></tr><tr><td>hm / mhm</td><td>Ich höre zu.</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Das war echt anstrengend, ne?</span> – <span class='pt' data-say>Ja, total.</span></p><p><span class='pt' data-say>Ach so, du meinst den anderen Termin!</span></p></div>",
    },
  ],
  vocab: [
    { group: "Alltag in Deutschland", term: "der Feierabend", gloss: "end of the working day" },
    { group: "Alltag in Deutschland", term: "der Späti", gloss: "late-night shop (Berlin)" },
    { group: "Alltag in Deutschland", term: "die Hausordnung", gloss: "house rules" },
    { group: "Alltag in Deutschland", term: "die Mülltrennung", gloss: "waste separation" },
    { group: "Alltag in Deutschland", term: "das Pfand", gloss: "deposit (bottles)" },
    { group: "Alltag in Deutschland", term: "die Ruhezeit", gloss: "quiet hours" },
    { group: "Alltag in Deutschland", term: "der Hausmeister", gloss: "caretaker" },
    { group: "Alltag in Deutschland", term: "das Bürgeramt", gloss: "citizens' office" },
    { group: "Alltag in Deutschland", term: "die Steuererklärung", gloss: "tax return" },
    { group: "Alltag in Deutschland", term: "der Stammtisch", gloss: "regulars' table" },
    { group: "Umgangssprache", term: "Haste mal 'ne Minute?", gloss: "Got a minute?" },
    { group: "Umgangssprache", term: "nix", gloss: "nothing" },
    { group: "Umgangssprache", term: "nee", gloss: "no" },
    { group: "Umgangssprache", term: "der Typ", gloss: "guy, bloke" },
    { group: "Umgangssprache", term: "schlecht drauf sein", gloss: "to be in a bad mood" },
    { group: "Umgangssprache", term: "keinen Bock haben", gloss: "not to feel like it" },
    { group: "Umgangssprache", term: "Das ist mir wurscht.", gloss: "I don't care." },
    { group: "Umgangssprache", term: "total", gloss: "totally" },
    { group: "Umgangssprache", term: "krass", gloss: "extreme, wild, amazing" },
    { group: "Umgangssprache", term: "Mal sehen.", gloss: "We'll see." },
    { group: "Umgangssprache", term: "Passt schon.", gloss: "It's fine." },
    { group: "Umgangssprache", term: "Na ja.", gloss: "Well..." },
    { group: "Umgangssprache", term: "Ach so!", gloss: "Oh, I see!" },
    { group: "Umgangssprache", term: "Echt?", gloss: "Really?" },
    { group: "Umgangssprache", term: "Genau.", gloss: "Exactly. / Right." },
    { group: "Umgangssprache", term: "Tja.", gloss: "Oh well." },
    {
      group: "Kollokationen",
      term: "Feierabend machen",
      gloss: "to finish work for the day",
      example: "Komm, lass uns Feierabend machen.",
    },
    {
      group: "Kollokationen",
      term: "jemandem Bescheid sagen",
      gloss: "to let someone know",
      example: "Sag mir Bescheid, wenn du da bist.",
    },
    {
      group: "Kollokationen",
      term: "einen Termin ausmachen",
      gloss: "to arrange an appointment",
      example: "Hast du schon einen Termin beim Bürgeramt ausgemacht?",
    },
    {
      group: "Kollokationen",
      term: "auf ein Bier gehen",
      gloss: "to go for a beer",
      example: "Gehen wir nach der Arbeit noch auf ein Bier?",
    },
    {
      group: "Kollokationen",
      term: "die Nachtruhe stören",
      gloss: "to disturb the night's peace",
      example: "Der Nachbar stört ständig die Nachtruhe.",
    },
    {
      group: "Kollokationen",
      term: "sich die Beine vertreten",
      gloss: "to stretch one's legs",
      example: "Ich geh mal kurz raus, mir die Beine vertreten.",
    },
    {
      group: "Kollokationen",
      term: "über die Runden kommen",
      gloss: "to make ends meet",
      example: "Mit dem Gehalt kommt man kaum über die Runden.",
    },
    {
      group: "Kollokationen",
      term: "einen Zettel aufhängen",
      gloss: "to put up a note",
      example: "Jemand hat einen Zettel im Treppenhaus aufgehängt.",
    },
    {
      group: "Verschleifungen",
      term: "haste / biste / kannste",
      gloss: "hast du / bist du / kannst du",
    },
    { group: "Verschleifungen", term: "isses / gibt's", gloss: "ist es / gibt es" },
    { group: "Verschleifungen", term: "'n / 'ne / 'nen", gloss: "ein / eine / einen" },
    { group: "Verschleifungen", term: "aufm / inner", gloss: "auf dem / in der" },
    { group: "Verschleifungen", term: "ham / wolln", gloss: "haben / wollen" },
    { group: "Verschleifungen", term: "nich", gloss: "nicht" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "»Haste mal 'ne Minute?« bedeutet:",
      options: [
        "Hast du mal eine Minute?",
        "Hasst du mal eine Minute?",
        "Hast du nie eine Minute?",
        "Hattest du eine Minute?",
      ],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Schreiben Sie die Standardform.",
      prompt: "Kannste mir mal was leihen? → ___ ___ mir mal etwas leihen? Isses noch weit? → ___ ___ noch weit?",
      answers: ["Kannst", "du", "Ist", "es"],
    },
    {
      type: "mc",
      prompt: "»Die Steuererklärung, die mach ich am Wochenende.« Wie heißt diese Konstruktion?",
      options: ["Ellipse", "Herausstellung", "Passiv", "Verschleifung"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ellipse: Ergänzen Sie, was weggelassen wurde.",
      prompt: "»Weiß ich nicht.« → ___ weiß ich nicht.",
      answers: ["Das"],
    },
    {
      type: "mc",
      prompt: "In welchem Kontext ist »weil« mit Hauptsatz akzeptabel?",
      options: [
        "In einer Bewerbung.",
        "In einem Gespräch unter Freunden.",
        "In einer Hausarbeit.",
        "In einem Vertrag.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Formen Sie in Schriftsprache um.",
      prompt: "Ich komm nicht, weil … ich hab keine Zeit. → Ich komme nicht, weil ich keine Zeit ___.",
      answers: ["habe"],
    },
    {
      type: "mc",
      prompt: "Welches Signal zeigt: »Jetzt verstehe ich«?",
      options: ["Echt?", "Ach so!", "Tja.", "Ne?"],
      answer: 1,
    },
    {
      type: "match",
      instr: "Ordnen Sie die Ausdrücke ihrer Bedeutung zu.",
      pairs: [
        ["keinen Bock haben", "keine Lust haben"],
        ["schlecht drauf sein", "schlechte Laune haben"],
        ["Das ist mir wurscht.", "Das ist mir egal."],
        ["Passt schon.", "Das ist in Ordnung."],
        ["Mal sehen.", "Vielleicht."],
        ["über die Runden kommen", "genug Geld zum Leben haben"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Kollokation.",
      prompt: "Sag mir ___, wenn du da bist. Komm, lass uns ___ machen, es ist schon sieben.",
      answers: ["Bescheid", "Feierabend"],
    },
    {
      type: "mc",
      prompt: "»Das Restaurant ist super. Obwohl, teuer ist es schon.« Was drückt »obwohl« hier aus?",
      options: ["Einen Grund.", "Eine nachträgliche Einschränkung.", "Eine Bedingung.", "Eine Zeitangabe."],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Schreiben Sie die Standardform.",
      prompt: "Wir ham nix gekauft. → Wir ___ ___ gekauft. Ich war aufm Markt. → Ich war ___ ___ Markt.",
      answers: ["haben", "nichts", "auf", "dem"],
    },
    {
      type: "mc",
      prompt: "Was ist ein »Späti«?",
      options: [
        "Ein verspäteter Zug.",
        "Ein Laden, der bis spät abends geöffnet hat.",
        "Eine Spätschicht.",
        "Ein Abendessen.",
      ],
      answer: 1,
    },
    {
      type: "order",
      words: ["Der", "Typ", "von", "oben,", "der", "hat", "wieder", "bis", "drei", "Musik", "gehört."],
    },
    {
      type: "mc",
      prompt: "»Das war anstrengend, ne?« – Das »ne« am Ende …",
      options: ["verneint den Satz.", "sucht Bestätigung.", "drückt Ärger aus.", "ist ein Fehler."],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt:
        "Zwischen 22 und 6 Uhr gilt im Haus die ___. Für leere Flaschen bekommt man im Supermarkt das ___ zurück.",
      answers: [["Nachtruhe", "Ruhezeit"], "Pfand"],
    },
    {
      type: "listen",
      instr: "Alltagsgespräch. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro: "Zwei Nachbarn, Kai und Frau Petrović, treffen sich abends im Treppenhaus.",
      lines: [
        {
          s: "Kai",
          t: "Ah, Frau Petrović, n'Abend! Haste … äh, haben Sie mal 'ne Minute?",
        },
        {
          s: "Frau Petrović",
          t: "Klar, Kai, und du kannst ruhig du sagen. Was gibt's denn?",
        },
        {
          s: "Kai",
          t: "Also, es geht um den Typen aus dem Dritten. Der hört ja jetzt schon seit Wochen jede Nacht bis um drei Musik. Ich hab echt nix gegen Musik, aber ich muss um sechs raus, und ich bin nur noch müde. Hast du das nicht gehört?",
        },
        {
          s: "Frau Petrović",
          t: "Doch, doch. Also, nicht jede Nacht, mein Schlafzimmer geht ja nach hinten raus. Aber am Wochenende, ja, das war schon krass. Hast du schon mal mit ihm geredet?",
        },
        {
          s: "Kai",
          t: "Na ja, ich hab einmal geklingelt, aber er hat nicht aufgemacht. Dann hab ich 'nen Zettel an seine Tür gehängt. Ganz freundlich, wirklich. Hat nix gebracht. Und jetzt überleg ich, ob ich zur Hausverwaltung gehe. Obwohl, irgendwie will ich auch keinen Streit im Haus.",
        },
        {
          s: "Frau Petrović",
          t: "Verstehe ich. Weißt du was, ich kenn den ein bisschen. Der heißt Marco, der ist eigentlich ganz nett. Ich glaub, der hat gerade 'ne schwere Zeit, der hat seinen Job verloren, und seitdem ist er halt nachts wach. Das entschuldigt nix, ne? Aber vielleicht hilft's, wenn wir mal zusammen bei ihm klingeln. Nicht als Beschwerde, eher so … mal Hallo sagen.",
        },
        {
          s: "Kai",
          t: "Ach so, das wusste ich nicht. Hm. Ja, das ist vielleicht besser als gleich zur Verwaltung. Wann passt es dir denn?",
        },
        {
          s: "Frau Petrović",
          t: "Morgen nach Feierabend? So gegen sieben? Ich bring Kuchen mit, das macht's leichter.",
        },
        {
          s: "Kai",
          t: "Genau, gute Idee. Und wenn's nix bringt, dann geh ich halt doch zur Verwaltung. Aber erst mal probieren wir's so. Danke dir, echt.",
        },
        {
          s: "Frau Petrović",
          t: "Passt schon. Dafür sind Nachbarn ja da. Sag mir Bescheid, falls es heute Nacht wieder laut wird, dann klopf ich auch mal.",
        },
      ],
      questions: [
        {
          q: "Worüber beschwert sich Kai?",
          options: [
            "Über den Müll im Treppenhaus.",
            "Über laute Musik bis spät in die Nacht.",
            "Über einen Hund im Haus.",
            "Über die Miete.",
          ],
          answer: 1,
        },
        {
          q: "Warum stört es Frau Petrović weniger?",
          options: [
            "Weil sie selbst laut ist.",
            "Weil ihr Schlafzimmer nach hinten geht.",
            "Weil sie nachts arbeitet.",
            "Weil sie schwerhörig ist.",
          ],
          answer: 1,
        },
        {
          q: "Was hat Kai schon versucht?",
          options: [
            "Er hat die Polizei gerufen.",
            "Er hat geklingelt und einen Zettel an die Tür gehängt.",
            "Er hat an die Wand geklopft.",
            "Er hat nichts unternommen.",
          ],
          answer: 1,
        },
        {
          q: "Was erfährt Kai über Marco?",
          options: [
            "Er ist Musiker.",
            "Er hat seinen Job verloren und hat eine schwere Zeit.",
            "Er zieht bald aus.",
            "Er ist neu im Haus.",
          ],
          answer: 1,
        },
        {
          q: "Was schlägt Frau Petrović vor?",
          options: [
            "Sofort zur Hausverwaltung zu gehen.",
            "Zusammen bei Marco zu klingeln und Hallo zu sagen.",
            "Einen Anwalt einzuschalten.",
            "Die Musik einfach zu ignorieren.",
          ],
          answer: 1,
        },
        {
          q: "Was bringt Frau Petrović morgen mit?",
          options: ["Wein.", "Kuchen.", "Einen Brief.", "Ohrstöpsel."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Der Typ aus dem dritten Stock, der hört jede Nacht bis um drei Musik, und ich muss um sechs raus.",
    },
  ],
};

export default lesson;
