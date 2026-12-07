import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 10,
  title: "Alles an seinem Platz",
  grammar: "Wortstellung und Mittelfeld",
  theme: "Kultur und Literatur",
  slides: [
    {
      title: "Lektion 10: Alles an seinem Platz",
      html: "<p>Auf C1-Niveau ist ein Satz nicht nur richtig oder falsch. Die Wortstellung bestimmt auch, was betont wird und wie flüssig ein Text klingt. In dieser Lektion geht es um:</p><ul><li>das Feldermodell: Vorfeld, Mittelfeld, Nachfeld</li><li>die Reihenfolge von Pronomen und Nomen im Mittelfeld</li><li>Angaben: <b>TeKaMoLo</b></li><li>die Stellung von <b>nicht</b></li><li>bekannte vor neuen Informationen</li></ul>",
    },
    {
      title: "Das Feldermodell",
      html: "<div class='tbl'><table><thead><tr><th>Vorfeld</th><th>linke Klammer</th><th>Mittelfeld</th><th>rechte Klammer</th><th>Nachfeld</th></tr></thead><tbody><tr><td>Gestern</td><td>hat</td><td>die Kritikerin den Roman</td><td>gelobt,</td><td>der im Herbst erschienen ist.</td></tr><tr><td>Die Lesung</td><td>wird</td><td>wegen des Streiks</td><td>verschoben.</td><td></td></tr></tbody></table></div><ul><li>Ins <b>Vorfeld</b> passt genau ein Satzglied. Meist ist es das Thema oder etwas Betontes.</li><li>Im <b>Mittelfeld</b> steht fast alles andere.</li><li>Ins <b>Nachfeld</b> kommen Nebensätze, Vergleiche mit <i>als / wie</i> und manchmal lange Präpositionalgruppen.</li></ul>",
    },
    {
      title: "Pronomen und Nomen im Mittelfeld",
      html: "<ol><li><b>Pronomen vor Nomen.</b></li><li>Bei zwei Pronomen: <b>Nominativ, Akkusativ, Dativ</b>: <span class='pt' data-say>Ich habe es ihr gegeben.</span></li><li>Bei zwei Nomen: meist <b>Dativ vor Akkusativ</b>: <span class='pt' data-say>Der Verlag schickt der Autorin den Vertrag.</span></li><li>Pronomen + Nomen: das Pronomen zuerst: <span class='pt' data-say>Ich habe ihn meinem Bruder empfohlen.</span></li></ol><div class='tip'>Das Reflexivpronomen steht möglichst weit vorn: <i>Gestern hat <b>sich</b> der Autor bei seinen Lesern entschuldigt.</i></div>",
    },
    {
      title: "Angaben: TeKaMoLo",
      html: "<p>Als Faustregel stehen Angaben in dieser Reihenfolge: <b>te</b>mporal, <b>ka</b>usal, <b>mo</b>dal, <b>lo</b>kal.</p><div class='ex'><p><span class='pt' data-say>Wir sind gestern wegen des Regens mit der Bahn nach Leipzig gefahren.</span></p></div><p>Das ist eine Tendenz, keine feste Regel. Was neu und wichtig ist, rückt nach hinten:</p><div class='ex'><p><span class='pt' data-say>Die Lesung findet im Literaturhaus erst um zwanzig Uhr statt.</span></p></div>",
    },
    {
      title: "Wo steht nicht?",
      html: "<p><b>Satznegation:</b> <i>nicht</i> steht möglichst weit hinten im Mittelfeld, aber <b>vor</b> Teilen, die eng zum Verb gehören: Präpositionalobjekt, Richtung, Prädikativ, trennbarer Teil.</p><div class='ex'><p><span class='pt' data-say>Ich kenne den Autor nicht.</span></p><p><span class='pt' data-say>Sie interessiert sich nicht für Lyrik.</span></p><p><span class='pt' data-say>Das Buch ist nicht spannend.</span></p></div><p><b>Teilnegation:</b> <i>nicht</i> steht direkt vor dem verneinten Teil, oft mit <i>sondern</i>:</p><div class='ex'><p><span class='pt' data-say>Er hat den Preis nicht für seinen ersten Roman bekommen, sondern für den zweiten.</span></p></div>",
    },
    {
      title: "Das Vorfeld nutzen",
      html: "<p>Das Vorfeld verbindet Sätze und setzt Akzente. Gute Texte beginnen nicht jeden Satz mit dem Subjekt.</p><div class='ex'><p><span class='pt' data-say>Goethe lebte über fünfzig Jahre in Weimar. Dort schrieb er auch den zweiten Teil des Faust.</span></p><p><span class='pt' data-say>In Weimar hat Goethe die meiste Zeit seines Lebens verbracht.</span> (Betonung auf dem Ort)</p></div><div class='tip'>Bekanntes steht eher vorn, Neues eher hinten. Darum steht ein bestimmter Artikel oft vor einem unbestimmten: <i>Sie hat <b>dem</b> Verlag <b>einen</b> neuen Roman angeboten.</i></div>",
    },
    {
      title: "Das Nachfeld",
      html: "<p>Lange Elemente ins Nachfeld zu stellen, macht den Satz leichter verständlich:</p><div class='ex'><p><span class='pt' data-say>Ich habe gestern das Buch gelesen, das du mir geschenkt hast.</span></p><p><span class='pt' data-say>Der Roman ist spannender, als ich gedacht hatte.</span></p><p><span class='pt' data-say>Sie hat mehr Bücher gelesen als ich.</span></p></div><div class='tip'>Ein einzelnes Objekt kommt nicht ins Nachfeld. Falsch: <i>Ich habe gestern gelesen das Buch.</i></div>",
    },
  ],
  vocab: [
    { group: "Kultur und Literatur", term: "der Roman", gloss: "novel" },
    { group: "Kultur und Literatur", term: "die Erzählung", gloss: "story, narrative" },
    { group: "Kultur und Literatur", term: "die Neuerscheinung", gloss: "new release" },
    { group: "Kultur und Literatur", term: "der Verlag", gloss: "publishing house" },
    { group: "Kultur und Literatur", term: "die Lesung", gloss: "reading (event)" },
    { group: "Kultur und Literatur", term: "die Rezension", gloss: "review" },
    { group: "Kultur und Literatur", term: "der Erzähler", gloss: "narrator" },
    { group: "Kultur und Literatur", term: "die Handlung", gloss: "plot" },
    { group: "Kultur und Literatur", term: "die Figur", gloss: "character" },
    { group: "Kultur und Literatur", term: "der Schauplatz", gloss: "setting, scene" },
    { group: "Kultur und Literatur", term: "das Feuilleton", gloss: "arts and culture section" },
    { group: "Kultur und Literatur", term: "der Bestseller", gloss: "bestseller" },
    {
      group: "Kollokationen",
      term: "einen Preis verleihen",
      gloss: "to award a prize",
      example: "Der Preis wird jedes Jahr im Oktober verliehen.",
    },
    {
      group: "Kollokationen",
      term: "eine Lesung halten",
      gloss: "to give a reading",
      example: "Die Autorin hält am Freitag eine Lesung.",
    },
    {
      group: "Kollokationen",
      term: "die Spannung halten",
      gloss: "to maintain suspense",
      example: "Der Roman hält die Spannung bis zur letzten Seite.",
    },
    {
      group: "Kollokationen",
      term: "ein Werk interpretieren",
      gloss: "to interpret a work",
      example: "Man kann das Werk auf verschiedene Weise interpretieren.",
    },
    {
      group: "Kollokationen",
      term: "den Leser fesseln",
      gloss: "to captivate the reader",
      example: "Schon der erste Satz fesselt den Leser.",
    },
    {
      group: "Kollokationen",
      term: "einen Nerv treffen",
      gloss: "to strike a chord",
      example: "Das Buch hat offensichtlich einen Nerv getroffen.",
    },
    {
      group: "Kollokationen",
      term: "Maßstäbe setzen",
      gloss: "to set standards",
      example: "Mit diesem Roman hat sie Maßstäbe gesetzt.",
    },
    {
      group: "Kollokationen",
      term: "auf Resonanz stoßen",
      gloss: "to meet with a response",
      example: "Die Neuerscheinung stieß auf große Resonanz.",
    },
    {
      group: "Kollokationen",
      term: "zum Nachdenken anregen",
      gloss: "to make one think",
      example: "Das Ende regt zum Nachdenken an.",
    },
    {
      group: "Kollokationen",
      term: "ein Buch verschlingen",
      gloss: "to devour a book",
      example: "Ich habe den Krimi an einem Wochenende verschlungen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "handeln von",
      gloss: "to be about (+ Dat.)",
      example: "Der Roman handelt von einer Familie in Dresden.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich beziehen auf",
      gloss: "to refer to (+ Akk.)",
      example: "Der Titel bezieht sich auf ein Gedicht von Rilke.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "anspielen auf",
      gloss: "to allude to (+ Akk.)",
      example: "Die Szene spielt auf die Wendezeit an.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "gelten als",
      gloss: "to be regarded as",
      example: "Sie gilt als wichtigste Stimme ihrer Generation.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich lösen von",
      gloss: "to break away from (+ Dat.)",
      example: "Die Heldin löst sich von ihrer Familie.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "wirken auf",
      gloss: "to have an effect on (+ Akk.)",
      example: "Das Ende wirkt auf viele Leser verstörend.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zurückgreifen auf",
      gloss: "to draw on (+ Akk.)",
      example: "Der Autor greift auf Tagebücher seines Großvaters zurück.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich hineinversetzen in",
      gloss: "to put oneself in someone's shoes (+ Akk.)",
      example: "Man kann sich gut in die Hauptfigur hineinversetzen.",
    },
    { group: "Bewerten und Register", term: "fesselnd", gloss: "gripping" },
    { group: "Bewerten und Register", term: "packend", gloss: "thrilling" },
    { group: "Bewerten und Register", term: "langatmig", gloss: "long-winded" },
    { group: "Bewerten und Register", term: "vielschichtig", gloss: "multi-layered, complex" },
    { group: "Bewerten und Register", term: "gelungen", gloss: "successful, well done" },
    { group: "Bewerten und Register", term: "kitschig", gloss: "kitschy, sentimental" },
    { group: "Bewerten und Register", term: "tiefgründig", gloss: "profound" },
    { group: "Bewerten und Register", term: "schwer verdaulich", gloss: "hard going, heavy" },
    { group: "Bewerten und Register", term: "der Schinken", gloss: "doorstop of a book (ugs.)" },
    { group: "Bewerten und Register", term: "der Schmöker", gloss: "light, entertaining read (ugs.)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Hast du deiner Schwester das Buch gegeben? – Ja, ich habe ___ gegeben.",
      options: ["ihr es", "es ihr", "ihr das", "sie ihm"],
      answer: 1,
      explain: "Zwei Pronomen: Akkusativ vor Dativ.",
    },
    {
      type: "mc",
      prompt: "Den neuen Roman? Ich habe ___ empfohlen.",
      options: ["meinem Bruder ihn", "ihn meinem Bruder", "ihn mein Bruder", "meinem Bruder es"],
      answer: 1,
    },
    {
      type: "order",
      words: ["Sie", "interessiert", "sich", "nicht", "für", "Lyrik."],
    },
    {
      type: "order",
      instr: "Ordnen Sie die Angaben nach TeKaMoLo.",
      words: ["Wir", "sind", "gestern", "wegen", "des", "Regens", "mit", "der", "Bahn", "nach", "Leipzig", "gefahren."],
      alt: ["Gestern sind wir wegen des Regens mit der Bahn nach Leipzig gefahren."],
    },
    {
      type: "mc",
      prompt: "Welcher Satz ist NICHT korrekt?",
      options: [
        "Ich habe gestern das Buch gelesen, das du mir geschenkt hast.",
        "Ich habe das Buch, das du mir geschenkt hast, gestern gelesen.",
        "Ich habe gestern gelesen das Buch, das du mir geschenkt hast.",
        "Das Buch, das du mir geschenkt hast, habe ich gestern gelesen.",
      ],
      answer: 2,
    },
    {
      type: "mc",
      prompt: "Welcher Satz betont den Ort?",
      options: [
        "Goethe hat die meiste Zeit seines Lebens in Weimar verbracht.",
        "In Weimar hat Goethe die meiste Zeit seines Lebens verbracht.",
        "Die meiste Zeit seines Lebens hat Goethe in Weimar verbracht.",
        "Verbracht hat Goethe die meiste Zeit seines Lebens in Weimar.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Kannst du mir den Roman leihen? – Klar, ich leihe ___ ___ gern.",
      answers: ["ihn", "dir"],
    },
    {
      type: "fill",
      prompt: "Er hat den Preis ___ für seinen ersten Roman bekommen, sondern für den zweiten.",
      answers: ["nicht"],
    },
    {
      type: "order",
      words: ["Die", "Kritikerin", "hat", "dem", "Autor", "gestern", "einen", "langen", "Brief", "geschrieben."],
      alt: ["Gestern hat die Kritikerin dem Autor einen langen Brief geschrieben."],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["einen Preis", "verleihen"],
        ["eine Lesung", "halten"],
        ["einen Nerv", "treffen"],
        ["Maßstäbe", "setzen"],
        ["auf Resonanz", "stoßen"],
        ["zum Nachdenken", "anregen"],
      ],
    },
    {
      type: "match",
      instr: "Welche Beschreibung passt?",
      pairs: [
        ["fesselnd", "Man kann nicht aufhören zu lesen."],
        ["langatmig", "zu lang und ohne Tempo"],
        ["vielschichtig", "mit vielen Ebenen"],
        ["kitschig", "übertrieben gefühlvoll"],
        ["tiefgründig", "regt zum Nachdenken an"],
        ["gelungen", "gut gemacht"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Der Roman handelt ___ einer Familie in Dresden und spielt immer wieder ___ die Wendezeit an.",
      answers: ["von", "auf"],
    },
    {
      type: "mc",
      prompt: "»Puh, der neue Roman ist ein echter Schinken.« Was bedeutet das?",
      options: ["Er ist sehr dick.", "Er ist sehr lustig.", "Er ist sehr kitschig.", "Er ist sehr teuer."],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Hat die Buchhandlung dir die Bestellung geschickt? – Ja, sie hat ___ ___ gestern geschickt.",
      answers: ["sie", "mir"],
    },
    {
      type: "listen",
      instr: "Literaturkritik im Radio. Hören Sie den Beitrag und beantworten Sie die Fragen.",
      intro:
        "In der Sendung »Neue Bücher« bespricht ein Kritikerduo den Debütroman »Die Stunde der Stare« von Lea Hartmann.",
      lines: [
        {
          s: "Moderator",
          t: "Unser erstes Buch heute ist ein Debüt, über das im Feuilleton schon viel geschrieben wurde: »Die Stunde der Stare« von Lea Hartmann. Petra, worum geht es?",
        },
        {
          s: "Petra Simon",
          t: "Der Roman handelt von drei Generationen einer Familie in einem Dorf an der Oder. Erzählt wird aus der Sicht der jüngsten Tochter, Mira, die nach dem Tod ihrer Großmutter in das alte Haus zurückkehrt. Beim Ausräumen findet sie Briefe, die nie abgeschickt wurden, und langsam setzt sich eine Geschichte zusammen, über die in der Familie jahrzehntelang geschwiegen wurde.",
        },
        {
          s: "Moderator",
          t: "Das klingt nach einem bekannten Muster.",
        },
        {
          s: "Petra Simon",
          t: "Das Muster ist bekannt, ja. Aber was Hartmann daraus macht, ist erstaunlich. Sie schreibt sehr genau und ohne jeden Kitsch. Die Figuren werden nicht erklärt, sie handeln einfach, und man muss sich selbst in sie hineinversetzen. Mich hat das Buch von der ersten Seite an gefesselt.",
        },
        {
          s: "Moderator",
          t: "Thomas, du warst weniger begeistert.",
        },
        {
          s: "Thomas Brandl",
          t: "Ich will das Buch nicht schlechtreden. Die Sprache ist zweifellos gelungen, und einzelne Szenen, etwa die Beerdigung am Anfang, sind großartig. Aber im Mittelteil verliert der Roman an Tempo. Es gibt sehr viele Naturbeschreibungen, und irgendwann habe ich mich gefragt, wohin die Geschichte eigentlich will. Für mich war das stellenweise langatmig.",
        },
        {
          s: "Petra Simon",
          t: "Ich sehe die Naturbeschreibungen nicht als Pause, sondern als Teil der Geschichte. Die Stare, die jedes Jahr zurückkommen, spielen ja auf die Familie an, die immer wieder an denselben Ort zurückkehrt.",
        },
        {
          s: "Thomas Brandl",
          t: "Das verstehe ich, aber ein Symbol allein trägt noch keine dreihundert Seiten. Trotzdem: Das Ende ist stark, und es regt zum Nachdenken an. Ich bin gespannt, was diese Autorin als Nächstes schreibt.",
        },
        {
          s: "Moderator",
          t: "Also eine Empfehlung mit kleinen Einschränkungen. »Die Stunde der Stare« ist bei einem kleinen Leipziger Verlag erschienen und kostet dreiundzwanzig Euro. Vielen Dank Ihnen beiden für das Gespräch.",
        },
      ],
      questions: [
        {
          q: "Wovon handelt der Roman?",
          options: [
            "Von einer Reise an die Ostsee.",
            "Von drei Generationen einer Familie und einem Familiengeheimnis.",
            "Von einer Vogelforscherin.",
            "Von einem Streit um ein Erbe in Leipzig.",
          ],
          answer: 1,
        },
        {
          q: "Was findet Mira im Haus ihrer Großmutter?",
          options: ["Fotos.", "Ein Tagebuch.", "Nie abgeschickte Briefe.", "Ein Testament."],
          answer: 2,
        },
        {
          q: "Was lobt Petra Simon besonders?",
          options: [
            "Die genaue Sprache ohne Kitsch.",
            "Die vielen Dialoge.",
            "Die überraschende Handlung.",
            "Den Humor.",
          ],
          answer: 0,
        },
        {
          q: "Was kritisiert Thomas Brandl?",
          options: ["Die Sprache.", "Das Ende.", "Den langsamen Mittelteil.", "Die Figuren."],
          answer: 2,
        },
        {
          q: "Wie deutet Petra Simon die Stare?",
          options: [
            "Als Zeichen für den Tod.",
            "Als Anspielung auf die Familie, die immer wieder zurückkehrt.",
            "Als reine Dekoration.",
            "Als Symbol für die Freiheit.",
          ],
          answer: 1,
        },
        {
          q: "Wie lautet das Fazit der Sendung?",
          options: [
            "Ein misslungenes Debüt.",
            "Eine Empfehlung mit kleinen Einschränkungen.",
            "Ein Meisterwerk ohne Schwächen.",
            "Ein Buch nur für Fachleute.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Obwohl der Roman im Mittelteil an Tempo verliert, hat mich die Geschichte bis zur letzten Seite nicht mehr losgelassen.",
    },
  ],
};

export default lesson;
