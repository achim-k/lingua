import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 25,
  title: "Kriegen, bekommen, erhalten",
  grammar: "Register und falsche Freunde",
  theme: "Sprache und Identität",
  slides: [
    {
      title: "Lektion 25: Kriegen, bekommen, erhalten",
      html: "<p>Drei Verben, eine Bedeutung, drei Register: <i>Ich habe den Brief gekriegt / bekommen / erhalten.</i> Auf C1-Niveau müssen Sie wählen können, welches Wort in welche Situation passt. In dieser Lektion geht es um:</p><ul><li>Registerebenen: umgangssprachlich, neutral, gehoben, formell</li><li>Synonymreihen für häufige Verben</li><li>falsche Freunde aus dem Englischen</li><li>Anglizismen im Deutschen</li></ul><div class='tip'>Thema sind Sprache und Identität: Mehrsprachigkeit, Sprachwandel und die Frage, was Sprache über uns verrät.</div>",
    },
    {
      title: "Registerebenen",
      html: "<div class='tbl'><table><thead><tr><th>umgangssprachlich</th><th>neutral</th><th>gehoben / formell</th></tr></thead><tbody><tr><td>kriegen</td><td>bekommen</td><td>erhalten</td></tr><tr><td>abhauen</td><td>weggehen</td><td>sich entfernen</td></tr><tr><td>kapieren</td><td>verstehen</td><td>begreifen, nachvollziehen</td></tr><tr><td>quatschen</td><td>reden</td><td>sich unterhalten, erörtern</td></tr><tr><td>klauen</td><td>stehlen</td><td>entwenden</td></tr><tr><td>pennen</td><td>schlafen</td><td>ruhen, nächtigen</td></tr><tr><td>kriegen (Kinder)</td><td>bekommen</td><td>zur Welt bringen</td></tr></tbody></table></div><div class='tip'>Gehoben ist nicht automatisch besser: Wer am Küchentisch <i>nächtigen</i> sagt, wirkt komisch. Passend ist besser als vornehm.</div>",
    },
    {
      title: "Register im Text erkennen",
      html: "<p>Register zeigt sich nicht nur an Wörtern, sondern auch an Grammatik:</p><ul><li><b>umgangssprachlich:</b> Verkürzungen (<i>'ne, haste, isses</i>), <i>weil</i> mit Hauptsatz, <i>wegen</i> + Dativ, Modalpartikeln</li><li><b>neutral:</b> Perfekt, einfache Satzstruktur</li><li><b>formell:</b> Präteritum, Passiv, Nominalstil, Konjunktiv I, Genitiv</li></ul><div class='ex'><p><span class='pt' data-say>Haste das kapiert? Der Chef hat 'ne neue Regel gemacht.</span></p><p><span class='pt' data-say>Die Geschäftsleitung hat eine neue Regelung erlassen.</span></p></div>",
    },
    {
      title: "Falsche Freunde",
      html: "<div class='tbl'><table><thead><tr><th>Deutsch</th><th>bedeutet</th><th>nicht</th></tr></thead><tbody><tr><td>bekommen</td><td>to get, receive</td><td>to become (= werden)</td></tr><tr><td>eventuell</td><td>possibly</td><td>eventually (= schließlich)</td></tr><tr><td>aktuell</td><td>current</td><td>actual (= tatsächlich)</td></tr><tr><td>sensibel</td><td>sensitive</td><td>sensible (= vernünftig)</td></tr><tr><td>konsequent</td><td>consistent, rigorous</td><td>consequently (= folglich)</td></tr><tr><td>also</td><td>so, therefore</td><td>also (= auch)</td></tr><tr><td>das Gift</td><td>poison</td><td>gift (= Geschenk)</td></tr><tr><td>die Rente</td><td>pension</td><td>rent (= Miete)</td></tr><tr><td>der Chef</td><td>boss</td><td>chef (= Koch)</td></tr><tr><td>überhören</td><td>to fail to hear, ignore</td><td>to overhear (= zufällig mithören)</td></tr></tbody></table></div>",
    },
    {
      title: "Anglizismen",
      html: "<p>Viele englische Wörter sind im Deutschen fest etabliert, manche mit eigener Bedeutung oder Form:</p><ul><li>Scheinanglizismen: <b>das Handy</b> (mobile phone), <b>der Beamer</b> (projector), <b>das Public Viewing</b> (gemeinsames Fußballschauen)</li><li>Deutsche Grammatik: <i>ich habe es gedownloadet / heruntergeladen</i>, <i>gelikt</i>, <i>gecancelt</i></li><li>Genus: <i>die E-Mail, das Meeting, der Laptop, die Deadline</i></li></ul><div class='tip'>In formellen Texten wirken viele Anglizismen salopp. <i>Wir müssen das Meeting canceln</i> → <i>Wir müssen die Besprechung absagen.</i></div>",
    },
  ],
  vocab: [
    { group: "Sprache und Identität", term: "die Muttersprache", gloss: "native language" },
    { group: "Sprache und Identität", term: "die Herkunftssprache", gloss: "heritage language" },
    { group: "Sprache und Identität", term: "der Akzent", gloss: "accent" },
    { group: "Sprache und Identität", term: "der Dialekt", gloss: "dialect" },
    { group: "Sprache und Identität", term: "der Sprachwandel", gloss: "language change" },
    { group: "Sprache und Identität", term: "der Anglizismus", gloss: "anglicism" },
    { group: "Sprache und Identität", term: "das Register", gloss: "register (language)" },
    { group: "Sprache und Identität", term: "die Zugehörigkeit", gloss: "belonging" },
    { group: "Sprache und Identität", term: "zweisprachig", gloss: "bilingual" },
    { group: "Sprache und Identität", term: "das Sprachgefühl", gloss: "feel for language" },
    {
      group: "Kollokationen",
      term: "den richtigen Ton treffen",
      gloss: "to strike the right tone",
      example: "In einer Bewerbung den richtigen Ton zu treffen, ist nicht leicht.",
    },
    {
      group: "Kollokationen",
      term: "zwischen den Sprachen wechseln",
      gloss: "to switch between languages",
      example: "Zu Hause wechseln wir ständig zwischen den Sprachen.",
    },
    {
      group: "Kollokationen",
      term: "eine Sprache beherrschen",
      gloss: "to master a language",
      example: "Sie beherrscht vier Sprachen fließend.",
    },
    {
      group: "Kollokationen",
      term: "sich verständlich machen",
      gloss: "to make oneself understood",
      example: "Mit Händen und Füßen kann man sich überall verständlich machen.",
    },
    { group: "Registerpaare", term: "kriegen", gloss: "to get (umgangssprachlich)" },
    { group: "Registerpaare", term: "erhalten", gloss: "to receive (formell)" },
    { group: "Registerpaare", term: "kapieren", gloss: "to get it (umgangssprachlich)" },
    { group: "Registerpaare", term: "nachvollziehen", gloss: "to comprehend, follow (gehoben)" },
    { group: "Registerpaare", term: "klauen", gloss: "to nick, steal (umgangssprachlich)" },
    { group: "Registerpaare", term: "entwenden", gloss: "to purloin (formell)" },
    { group: "Registerpaare", term: "abhauen", gloss: "to clear off (umgangssprachlich)" },
    { group: "Registerpaare", term: "quatschen", gloss: "to chat, natter (umgangssprachlich)" },
    { group: "Registerpaare", term: "erörtern", gloss: "to discuss in detail (formell)" },
    { group: "Registerpaare", term: "pennen", gloss: "to kip, sleep (umgangssprachlich)" },
    { group: "Falsche Freunde", term: "eventuell", gloss: "possibly (not: eventually)" },
    { group: "Falsche Freunde", term: "aktuell", gloss: "current (not: actual)" },
    { group: "Falsche Freunde", term: "sensibel", gloss: "sensitive (not: sensible)" },
    { group: "Falsche Freunde", term: "vernünftig", gloss: "sensible" },
    { group: "Falsche Freunde", term: "konsequent", gloss: "consistent, rigorous" },
    { group: "Falsche Freunde", term: "tatsächlich", gloss: "actual(ly)" },
    { group: "Falsche Freunde", term: "schließlich", gloss: "eventually, finally" },
    { group: "Falsche Freunde", term: "das Gift", gloss: "poison" },
    { group: "Falsche Freunde", term: "die Rente", gloss: "pension" },
    { group: "Falsche Freunde", term: "überhören", gloss: "to not hear, ignore" },
    { group: "Falsche Freunde", term: "das Handy", gloss: "mobile phone (pseudo-anglicism)" },
    { group: "Falsche Freunde", term: "der Beamer", gloss: "projector (pseudo-anglicism)" },
    {
      group: "Verben mit Präpositionen",
      term: "sich identifizieren mit",
      gloss: "to identify with (+ Dat.)",
      example: "Viele identifizieren sich stark mit ihrer Region.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "übersetzen in",
      gloss: "to translate into (+ Akk.)",
      example: "Das Buch wurde in dreißig Sprachen übersetzt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich gewöhnen an",
      gloss: "to get used to (+ Akk.)",
      example: "An den Dialekt musste ich mich erst gewöhnen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "stammen aus",
      gloss: "to come from (+ Dat.)",
      example: "Das Wort stammt aus dem Französischen.",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Welches Verb passt in ein offizielles Schreiben? »Wir haben Ihre Unterlagen ___.«",
      options: ["gekriegt", "erhalten", "abgekriegt", "kapiert"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ersetzen Sie das umgangssprachliche Wort durch ein neutrales.",
      prompt:
        "Jemand hat mein Fahrrad geklaut. → Jemand hat mein Fahrrad ___. Ich habe das nicht kapiert. → Ich habe das nicht ___.",
      answers: ["gestohlen", "verstanden"],
    },
    {
      type: "mc",
      prompt: "»I want to become a doctor« heißt auf Deutsch:",
      options: [
        "Ich will Arzt bekommen.",
        "Ich will Arzt werden.",
        "Ich will einen Arzt bekommen.",
        "Ich will Arzt kriegen.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie das richtige deutsche Wort.",
      prompt: "»Eventually he agreed« → ___ stimmte er zu. »The actual problem« → das ___ Problem.",
      answers: [
        ["Schließlich", "Letztendlich", "Am Ende"],
        ["eigentliche", "tatsächliche"],
      ],
    },
    {
      type: "mc",
      prompt: "»Das ist eine sensible Frage« bedeutet:",
      options: [
        "Das ist eine vernünftige Frage.",
        "Das ist eine heikle, empfindliche Frage.",
        "Das ist eine dumme Frage.",
        "Das ist eine einfache Frage.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Falsche Freunde: Ergänzen Sie.",
      prompt: "Mit 67 geht man in ___ (pension). Die ___ (rent) für die Wohnung ist gestiegen.",
      answers: ["Rente", "Miete"],
    },
    {
      type: "mc",
      prompt: "Welcher Satz ist am formellsten?",
      options: [
        "Haste das Problem mal gecheckt?",
        "Hast du dir das Problem angesehen?",
        "Haben Sie das Problem bereits geprüft?",
        "Isses klar mit dem Problem?",
      ],
      answer: 2,
    },
    {
      type: "match",
      instr: "Ordnen Sie das umgangssprachliche Wort dem formellen zu.",
      pairs: [
        ["kriegen", "erhalten"],
        ["klauen", "entwenden"],
        ["kapieren", "nachvollziehen"],
        ["quatschen", "erörtern"],
        ["abhauen", "sich entfernen"],
        ["pennen", "nächtigen"],
      ],
    },
    {
      type: "fill",
      instr: "Ersetzen Sie den Anglizismus in einer formellen E-Mail.",
      prompt: "Wir müssen das Meeting canceln. → Wir müssen die ___ ___.",
      answers: ["Besprechung", "absagen"],
    },
    {
      type: "mc",
      prompt: "Was ist ein »Handy«?",
      options: ["Ein Werkzeug.", "Ein Mobiltelefon.", "Ein Handschuh.", "Ein praktisches Gerät allgemein."],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt: "An den Dialekt musste ich mich erst ___. Das Wort stammt ___ dem Französischen.",
      answers: ["gewöhnen", "aus"],
    },
    {
      type: "mc",
      prompt: "»Er ist sehr konsequent« bedeutet:",
      options: [
        "Er handelt folgerichtig und hält an seinen Prinzipien fest.",
        "Er ist die Folge von etwas.",
        "Er ist sehr empfindlich.",
        "Er ist sehr vernünftig.",
      ],
      answer: 0,
    },
    {
      type: "order",
      words: ["Sie", "beherrscht", "vier", "Sprachen", "fließend", "und", "wechselt", "mühelos", "zwischen", "ihnen."],
    },
    {
      type: "mc",
      prompt: "»Ich habe ihre Bemerkung überhört« bedeutet:",
      options: [
        "Ich habe sie zufällig mitgehört.",
        "Ich habe sie nicht gehört oder bewusst ignoriert.",
        "Ich habe sie zu oft gehört.",
        "Ich habe sie falsch verstanden.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie den Artikel.",
      prompt: "___ E-Mail, ___ Meeting, ___ Laptop",
      answers: ["die", "das", "der"],
    },
    {
      type: "listen",
      genders: { "Deniz Arslan": "m" },
      instr: "Radiofeature. Hören Sie den Beitrag und beantworten Sie die Fragen.",
      intro: "Ein Feature aus der Reihe »Sprachwelten« über Menschen, die mit mehreren Sprachen aufwachsen.",
      lines: [
        {
          s: "Sprecherin",
          t: "Mehr als ein Drittel aller Kinder in deutschen Großstädten wächst heute mit mehr als einer Sprache auf. Was bedeutet das für die Identität? Wir haben mit drei Menschen gesprochen, die zwischen den Sprachen leben.",
        },
        {
          s: "Deniz Arslan",
          t: "Ich bin in Duisburg geboren. Zu Hause haben wir Türkisch gesprochen, in der Schule Deutsch, und mit meinen Freunden eine Mischung aus beidem. Lange habe ich mich dafür geschämt, weil Lehrer das als schlechtes Deutsch bezeichnet haben. Heute weiß ich: Das ist kein Defizit. Ich wechsle die Sprache je nach Situation, so wie andere zwischen Dialekt und Hochdeutsch wechseln.",
        },
        {
          s: "Sprecherin",
          t: "Die Sprachwissenschaftlerin Prof. Claudia Neumann bestätigt das.",
        },
        {
          s: "Prof. Claudia Neumann",
          t: "Mehrsprachige Menschen haben in der Regel ein besonders feines Gespür für Register. Sie wissen genau, welche Sprache und welcher Ton in welche Situation passt. Das Problem liegt eher in der Gesellschaft: Englisch oder Französisch als zweite Sprache gilt als Bildungsvorteil, Türkisch oder Arabisch wird oft als Hindernis gesehen. Das ist wissenschaftlich nicht haltbar.",
        },
        {
          s: "Sprecherin",
          t: "Auch Menschen, die als Erwachsene nach Deutschland gekommen sind, erleben ihre Sprache als Teil ihrer Identität.",
        },
        {
          s: "Lucía Romero",
          t: "Ich lebe seit fünfzehn Jahren in Leipzig und spreche fast akzentfrei. Trotzdem fühle ich mich auf Deutsch manchmal wie eine etwas andere Person: sachlicher, vielleicht auch ein bisschen distanzierter. Wenn ich wütend bin oder verliebt, wechsle ich automatisch ins Spanische. Gefühle haben bei mir eine Muttersprache.",
        },
        {
          s: "Sprecherin",
          t: "Und dann gibt es die Frage, wie viel Englisch das Deutsche verträgt. Für den Studenten Jonas Weber ist das kein Thema.",
        },
        {
          s: "Jonas Weber",
          t: "Ich sage Meeting, Deadline und gecancelt, das ist einfach normal. Aber in meiner Bachelorarbeit schreibe ich Besprechung und Frist. Das ist kein Widerspruch. Sprache ist wie Kleidung: Man zieht an, was zum Anlass passt. In Jogginghose zum Vorstellungsgespräch geht ja auch niemand, und im Anzug auf die Couch legt sich auch keiner.",
        },
      ],
      questions: [
        {
          q: "Wie viele Kinder in deutschen Großstädten wachsen mehrsprachig auf?",
          options: ["Etwa jedes zehnte.", "Mehr als ein Drittel.", "Fast alle.", "Etwa die Hälfte."],
          answer: 1,
        },
        {
          q: "Warum hat sich Deniz lange für seine Sprache geschämt?",
          options: [
            "Weil seine Eltern es verboten haben.",
            "Weil Lehrer seine Mischsprache als schlechtes Deutsch bezeichnet haben.",
            "Weil er kein Türkisch konnte.",
            "Weil seine Freunde ihn ausgelacht haben.",
          ],
          answer: 1,
        },
        {
          q: "Was sagt Prof. Neumann über mehrsprachige Menschen?",
          options: [
            "Sie haben ein besonders feines Gespür für Register.",
            "Sie sprechen keine Sprache richtig.",
            "Sie lernen langsamer.",
            "Sie bevorzugen Englisch.",
          ],
          answer: 0,
        },
        {
          q: "Was kritisiert Prof. Neumann an der Gesellschaft?",
          options: [
            "Dass zu wenig Englisch gelernt wird.",
            "Dass manche Sprachen als Vorteil, andere als Hindernis gelten.",
            "Dass Dialekte aussterben.",
            "Dass Schulen keinen Sprachunterricht anbieten.",
          ],
          answer: 1,
        },
        {
          q: "Wann wechselt Lucía ins Spanische?",
          options: ["Bei der Arbeit.", "Wenn sie wütend oder verliebt ist.", "Beim Einkaufen.", "Nie."],
          answer: 1,
        },
        {
          q: "Womit vergleicht Jonas die Sprache?",
          options: ["Mit Musik.", "Mit Kleidung.", "Mit einem Werkzeug.", "Mit einer Brücke."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Mehrsprachige Menschen haben oft ein feines Gespür dafür, welcher Ton in welche Situation passt.",
    },
  ],
};

export default lesson;
