import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 30,
  title: "Rückblick",
  grammar: "Gesamtwiederholung",
  theme: "Alle Einheiten",
  slides: [
    {
      title: "Lektion 30: Rückblick",
      html: "<p>Sie haben 29 Lektionen hinter sich. Diese letzte Lektion verbindet alles: Jede Übung kombiniert Strukturen aus mehreren Einheiten, so wie echte Texte es auch tun. Danach wartet der Abschlusstest.</p><ul><li>Einheit 1: Konjunktiv II, Passiv, Relativsätze, Verben mit Präpositionen</li><li>Einheit 2: Konnektoren, Infinitivsätze, Wortstellung</li><li>Einheit 3: Nominalstil, Partizipialattribute, Funktionsverbgefüge, Genitiv</li><li>Einheit 4: Konjunktiv I, Modalität, Modalpartikeln</li><li>Einheit 5: Wortbildung, Kollokationen, Redewendungen, Register</li><li>Einheit 6: Wissenschaftssprache, Argumentieren, gesprochene Sprache, Hörstrategien</li></ul>",
    },
    {
      title: "Satzbau auf C1-Niveau",
      html: "<p>Ein typischer C1-Satz kombiniert mehrere Strukturen:</p><div class='ex'><p><span class='pt' data-say>Hätte die Regierung die von Experten seit Jahren geforderten Maßnahmen früher ergriffen, wäre es nicht zu dieser Krise gekommen.</span></p></div><ul><li><i>Hätte … ergriffen, wäre … gekommen</i>: Konjunktiv II der Vergangenheit (L1)</li><li><i>die von Experten seit Jahren geforderten Maßnahmen</i>: Partizipialattribut (L13)</li><li><i>Maßnahmen ergreifen</i>: Kollokation (L23)</li><li><i>zu einer Krise kommen</i>: Funktionsverbgefüge (L14)</li></ul>",
    },
    {
      title: "Von der Struktur zum Stil",
      html: "<p>Dieselbe Information, drei Register:</p><div class='ex'><p><b>gesprochen:</b> <span class='pt' data-say>Die haben ja ewig nix gemacht, und jetzt haben wir halt den Salat.</span></p><p><b>neutral:</b> <span class='pt' data-say>Die Regierung hat lange nichts unternommen. Deshalb haben wir jetzt Probleme.</span></p><p><b>schriftlich-formell:</b> <span class='pt' data-say>Infolge der langjährigen Untätigkeit der Regierung ist eine kritische Lage entstanden.</span></p></div><div class='tip'>C1 heißt nicht, immer kompliziert zu sprechen. C1 heißt, das passende Register zu wählen.</div>",
    },
    {
      title: "Typische Fehler auf C1-Niveau",
      html: "<ul><li><b>nachdem</b> + falsches Tempus: <i>Nachdem er ankam</i> → <i>Nachdem er angekommen war</i></li><li><b>wegen</b> + Dativ im Schriftlichen → Genitiv</li><li><b>Konjunktiv I</b> mit Indikativform: <i>sie haben</i> → <i>sie hätten</i></li><li>Partizip bei doppelförmigen Verben: <i>übergesetzt</i> vs. <i>übersetzt</i></li><li>Falsche Freunde: <i>eventuell</i> ≠ <i>eventually</i></li><li>Kollokationen übersetzt: <i>eine Entscheidung machen</i> → <i>treffen</i></li></ul>",
    },
    {
      title: "Wie geht es weiter?",
      html: "<ul><li>Die <b>Wiederholung</b> in der App zeigt Ihnen täglich fällige Wörter und frühere Fehler. Bleiben Sie dran, auch nach dem Abschlusstest.</li><li><b>Hören:</b> täglich 15 Minuten Radio oder Podcast in Originalgeschwindigkeit.</li><li><b>Lesen:</b> eine Zeitung, ein Sachbuch, ein Roman. Notieren Sie Kollokationen, nicht einzelne Wörter.</li><li><b>Schreiben und Sprechen:</b> Suchen Sie Gelegenheiten, Stellung zu nehmen, im Tandem, im Kurs, im Alltag.</li></ul><div class='tip'>Viel Erfolg beim Abschlusstest!</div>",
    },
  ],
  vocab: [
    { group: "Einheit 1", term: "in Erwägung ziehen", gloss: "to consider" },
    { group: "Einheit 1", term: "sich berufen auf", gloss: "to refer to, invoke (+ Akk.)" },
    { group: "Einheit 1", term: "es kommt darauf an", gloss: "it depends" },
    { group: "Einheit 1", term: "sich abzeichnen", gloss: "to emerge, become apparent" },
    { group: "Einheit 1", term: "die Nachhaltigkeit", gloss: "sustainability" },
    { group: "Einheit 1", term: "lässt sich … abschätzen", gloss: "can be estimated" },
    { group: "Einheit 2", term: "Fuß fassen", gloss: "to settle in" },
    { group: "Einheit 2", term: "je … desto", gloss: "the … the" },
    { group: "Einheit 2", term: "sodass", gloss: "so that (result)" },
    { group: "Einheit 2", term: "anstatt … zu", gloss: "instead of" },
    { group: "Einheit 2", term: "sowohl … als auch", gloss: "both … and" },
    { group: "Einheit 2", term: "die Weichen stellen", gloss: "to set the course" },
    { group: "Einheit 3", term: "in Kraft treten", gloss: "to come into force" },
    { group: "Einheit 3", term: "zur Sprache bringen", gloss: "to raise (a topic)" },
    { group: "Einheit 3", term: "angesichts", gloss: "in view of (+ Gen.)" },
    { group: "Einheit 3", term: "infolge", gloss: "as a result of (+ Gen.)" },
    { group: "Einheit 3", term: "die Umsetzung", gloss: "implementation" },
    { group: "Einheit 3", term: "in Frage stellen", gloss: "to call into question" },
    { group: "Einheit 4", term: "einräumen", gloss: "to concede" },
    { group: "Einheit 4", term: "zufolge", gloss: "according to (nachgestellt + Dat.)" },
    { group: "Einheit 4", term: "angeblich", gloss: "allegedly" },
    { group: "Einheit 4", term: "dürfte", gloss: "is probably" },
    { group: "Einheit 4", term: "voraussichtlich", gloss: "expected(ly)" },
    { group: "Einheit 4", term: "halt", gloss: "(particle) that's just how it is" },
    { group: "Einheit 5", term: "missverstehen", gloss: "to misunderstand" },
    { group: "Einheit 5", term: "einen Beitrag leisten", gloss: "to make a contribution" },
    { group: "Einheit 5", term: "auf dem Holzweg sein", gloss: "to be on the wrong track" },
    { group: "Einheit 5", term: "eventuell", gloss: "possibly" },
    { group: "Einheit 5", term: "erhalten", gloss: "to receive (formell)" },
    { group: "Einheit 5", term: "eine Debatte anstoßen", gloss: "to spark a debate" },
    { group: "Einheit 6", term: "hervorgehen aus", gloss: "to be evident from (+ Dat.)" },
    { group: "Einheit 6", term: "nahelegen", gloss: "to suggest" },
    { group: "Einheit 6", term: "einwenden", gloss: "to object" },
    { group: "Einheit 6", term: "abwägen", gloss: "to weigh up" },
    { group: "Einheit 6", term: "meines Erachtens", gloss: "in my view" },
    { group: "Einheit 6", term: "unterm Strich", gloss: "all things considered" },
    { group: "Abschluss", term: "die Untätigkeit", gloss: "inaction" },
    { group: "Abschluss", term: "den Salat haben", gloss: "to be in a mess (umgangssprachlich)" },
    { group: "Abschluss", term: "dranbleiben", gloss: "to keep at it" },
    { group: "Abschluss", term: "der Rückblick", gloss: "review, retrospective" },
  ],
  exercises: [
    {
      type: "fill",
      instr: "Konjunktiv II der Vergangenheit und Partizipialattribut.",
      prompt:
        "___ die Regierung die von Experten ___ (fordern) Maßnahmen früher ergriffen, ___ es nicht zu dieser Krise gekommen.",
      answers: ["Hätte", "geforderten", "wäre"],
    },
    {
      type: "mc",
      instr: "Passiv und Relativsatz.",
      prompt: "Das ist das Gesetz, ___ seit Monaten gestritten ___.",
      options: ["um das … wird", "das … wird", "worum … werden", "um dem … wurde"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Konnektoren und Zeitenfolge.",
      prompt: "___ sie ihr Studium abgeschlossen ___, zog sie nach Leipzig.",
      answers: ["Nachdem", "hatte"],
    },
    {
      type: "mc",
      instr: "Nominalisierung.",
      prompt: "Weil die Zinsen steigen, kaufen weniger Menschen Wohnungen. → ___ kaufen weniger Menschen Wohnungen.",
      options: [
        "Wegen steigender Zinsen",
        "Wegen steigenden Zinsen",
        "Trotz steigender Zinsen",
        "Wegen gestiegen Zinsen",
      ],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Funktionsverbgefüge und Genitiv.",
      prompt: "___ (in view of) der Kritik brachte die Ministerin das Thema im Kabinett zur ___.",
      answers: ["Angesichts", "Sprache"],
    },
    {
      type: "mc",
      instr: "Indirekte Rede.",
      prompt:
        "»Wir haben alle Regeln beachtet«, sagten die Organisatoren. → Die Organisatoren sagten, sie ___ alle Regeln beachtet.",
      options: ["haben", "hätten", "habe", "würden"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Subjektive Modalverben.",
      prompt: "Man sagt, der Bürgermeister hat das Geld veruntreut. → Der Bürgermeister ___ das Geld veruntreut ___.",
      answers: ["soll", "haben"],
    },
    {
      type: "mc",
      instr: "Modalpartikel.",
      prompt: "A: Ich finde meinen Schlüssel nicht! B: Der liegt ___ auf dem Tisch, direkt vor dir!",
      options: ["doch", "etwa", "denn", "mal"],
      answer: 0,
    },
    {
      type: "match",
      instr: "Ordnen Sie Ausdruck und Lektion zu.",
      pairs: [
        ["eine Entscheidung treffen", "Funktionsverbgefüge"],
        ["auf dem Holzweg sein", "Redewendung"],
        ["Er will es gesehen haben.", "subjektives Modalverb"],
        ["die zu prüfende Studie", "Gerundivum"],
        ["Es lässt sich feststellen, dass …", "Wissenschaftssprache"],
        ["Haste mal 'ne Minute?", "gesprochenes Deutsch"],
      ],
    },
    {
      type: "fill",
      instr: "Doppelförmige Verben und falsche Freunde.",
      prompt: "Der Text wurde ins Englische ___ (übersetzen). Wir treffen uns ___ (possibly) morgen.",
      answers: ["übersetzt", "eventuell"],
    },
    {
      type: "mc",
      instr: "Register.",
      prompt: "Welcher Satz passt in eine Hausarbeit?",
      options: [
        "Die haben ja ewig nix gemacht.",
        "Infolge der langjährigen Untätigkeit ist eine kritische Lage entstanden.",
        "Die Regierung hat halt lange gepennt.",
        "Weil … die haben nichts gemacht.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Argumentieren.",
      prompt: "___ ist die Methode teuer, ___ lohnt sie sich langfristig.",
      answers: ["Zwar", ["aber", "doch", "dennoch"]],
    },
    {
      type: "mc",
      instr: "Vermutung.",
      prompt: "Er ist nicht ans Telefon gegangen. Er ___ schon schlafen.",
      options: ["wird", "soll", "will", "hat"],
      answer: 0,
    },
    {
      type: "order",
      instr: "Bringen Sie den Satz in die richtige Reihenfolge.",
      words: ["Je", "länger", "man", "wartet,", "desto", "teurer", "wird", "die", "Sanierung."],
    },
    {
      type: "fill",
      instr: "Kollokationen.",
      prompt: "Ehrenamtliche ___ einen wichtigen Beitrag. Der Bericht hat eine Debatte ___.",
      answers: ["leisten", "angestoßen"],
    },
    {
      type: "listen",
      instr: "Podcast. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro:
        "Im Podcast »Sprachreise« erzählt die Übersetzerin Mira Lindqvist, wie sie als Erwachsene Deutsch bis zum C2-Niveau gelernt hat.",
      lines: [
        {
          s: "Moderator",
          t: "Mira, du bist in Schweden aufgewachsen und übersetzt heute deutsche Romane. Wann hast du angefangen, Deutsch zu lernen?",
        },
        {
          s: "Mira Lindqvist",
          t: "Ernsthaft erst mit sechsundzwanzig. In der Schule hatte ich zwar Deutsch, aber ich hätte damals nie gedacht, dass ich einmal davon leben würde. Dann bekam ich ein Stipendium für Freiburg, und plötzlich musste ich Vorlesungen verstehen, Hausarbeiten schreiben und mit meiner Vermieterin über die Nebenkosten diskutieren.",
        },
        {
          s: "Moderator",
          t: "Was war am schwierigsten?",
        },
        {
          s: "Mira Lindqvist",
          t: "Ehrlich gesagt nicht die Grammatik. Die kann man lernen, auch wenn der Konjunktiv I mich lange verfolgt hat. Schwieriger war es, das Gesprochene zu verstehen. In der ersten Woche saß ich in der Mensa und habe kein Wort verstanden, weil alle so schnell und so locker gesprochen haben. »Haste mal« und »weißte« standen in keinem Lehrbuch.",
        },
        {
          s: "Moderator",
          t: "Und wie hast du den Sprung zu C1 und später C2 geschafft?",
        },
        {
          s: "Mira Lindqvist",
          t: "Drei Dinge. Erstens habe ich jeden Tag Radio gehört, am Anfang nur zehn Minuten, später eine Stunde. Zweitens habe ich aufgehört, einzelne Wörter zu lernen, und stattdessen ganze Wendungen notiert: nicht nur »Entscheidung«, sondern »eine Entscheidung treffen«. Das klingt banal, hat aber unterm Strich am meisten gebracht. Und drittens habe ich mir einen Tandempartner gesucht, der mich konsequent korrigiert hat, auch wenn das manchmal wehgetan hat.",
        },
        {
          s: "Moderator",
          t: "Gibt es etwas, das du heute anders machen würdest?",
        },
        {
          s: "Mira Lindqvist",
          t: "Ich würde früher anfangen, Fehler zu machen. Ich war lange zu perfektionistisch und habe lieber geschwiegen, als etwas Falsches zu sagen. Dabei lernt man gerade durch die Fettnäpfchen. Mein Lieblingsfehler war übrigens, dass ich einem Professor gesagt habe, ich würde die Arbeit eventuell abgeben. Ich meinte natürlich: schließlich. Er hat gelacht und gesagt: »Hoffentlich nicht nur eventuell!«",
        },
        {
          s: "Moderator",
          t: "Was rätst du allen, die gerade auf dem Weg zu C1 sind?",
        },
        {
          s: "Mira Lindqvist",
          t: "Dranbleiben, auch wenn man das Gefühl hat, auf einem Plateau zu stehen. Das ist ganz normal. Der Fortschritt wird ab einem gewissen Niveau leiser, aber er ist da.",
        },
      ],
      questions: [
        {
          q: "Wann hat Mira ernsthaft angefangen, Deutsch zu lernen?",
          options: ["In der Grundschule.", "Mit sechsundzwanzig.", "Nach dem Studium in Schweden.", "Mit vierzig."],
          answer: 1,
        },
        {
          q: "Was war für sie am schwierigsten?",
          options: [
            "Die Grammatik.",
            "Das gesprochene Deutsch zu verstehen.",
            "Die Rechtschreibung.",
            "Das Schreiben von Hausarbeiten.",
          ],
          answer: 1,
        },
        {
          q: "Was hat ihr laut eigener Aussage am meisten gebracht?",
          options: [
            "Grammatikbücher.",
            "Ganze Wendungen statt einzelner Wörter zu notieren.",
            "Fernsehserien mit Untertiteln.",
            "Ein Sprachkurs in Schweden.",
          ],
          answer: 1,
        },
        {
          q: "Was würde sie heute anders machen?",
          options: [
            "Weniger Radio hören.",
            "Früher anfangen, Fehler zu machen.",
            "Mehr Grammatik lernen.",
            "Keinen Tandempartner suchen.",
          ],
          answer: 1,
        },
        {
          q: "Was war ihr »Lieblingsfehler«?",
          options: [
            "Sie hat »eventuell« statt »schließlich« gesagt.",
            "Sie hat den Professor geduzt.",
            "Sie hat den Konjunktiv I verwechselt.",
            "Sie hat die Arbeit zu spät abgegeben.",
          ],
          answer: 0,
        },
        {
          q: "Was rät sie Lernenden auf dem Weg zu C1?",
          options: [
            "Eine Pause zu machen.",
            "Dranzubleiben, auch auf einem Plateau.",
            "Nur noch Romane zu lesen.",
            "Ins Ausland zu ziehen.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Hätte ich früher angefangen, Fehler zu machen, wäre ich wahrscheinlich schneller vorangekommen.",
    },
  ],
};

export default lesson;
