import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 20,
  title: "Das ist ja doch nicht so schlimm",
  grammar: "Modalpartikeln",
  theme: "Alltag und Beziehungen",
  slides: [
    {
      title: "Lektion 20: Das ist ja doch nicht so schlimm",
      html: "<p>Kleine Wörter wie <i>ja, doch, mal, eben, halt, wohl, schon</i> verändern nicht den Inhalt eines Satzes, aber seinen Ton. Ohne sie klingt gesprochenes Deutsch steif. In dieser Lektion geht es um:</p><ul><li>die wichtigsten Modalpartikeln und ihre Wirkung</li><li>ihre Position im Satz</li><li>Partikeln in Fragen, Aufforderungen und Ausrufen</li><li>Kombinationen: <i>doch mal, ja wohl, halt eben</i></li></ul><div class='tip'>Thema sind Alltag und Beziehungen: Freundschaft, Familie und Konflikte im Zusammenleben.</div>",
    },
    {
      title: "ja, doch, eben, halt",
      html: "<div class='tbl'><table><thead><tr><th>Partikel</th><th>Wirkung</th><th>Beispiel</th></tr></thead><tbody><tr><td>ja</td><td>Das wissen wir beide.</td><td>Du hast ja recht.</td></tr><tr><td>ja (betont)</td><td>Warnung</td><td>Komm JA nicht zu spät!</td></tr><tr><td>doch</td><td>Erinnerung, leichter Widerspruch</td><td>Das habe ich dir doch gesagt!</td></tr><tr><td>eben / halt</td><td>Das ist nun mal so, nicht zu ändern.</td><td>Dann nehmen wir eben den Bus. So ist das halt.</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Du kennst ihn ja.</span></p><p><span class='pt' data-say>Wir waren doch verabredet!</span></p><p><span class='pt' data-say>Er ist halt so, da kann man nichts machen.</span></p></div><div class='tip'><i>halt</i> ist eher süddeutsch und umgangssprachlich, <i>eben</i> neutraler.</div>",
    },
    {
      title: "mal, doch mal, schon",
      html: "<p>In Aufforderungen machen Partikeln den Ton weicher oder drängender:</p><div class='ex'><p><span class='pt' data-say>Komm mal her.</span> (beiläufig, freundlich)</p><p><span class='pt' data-say>Komm doch mal vorbei!</span> (freundliche Einladung)</p><p><span class='pt' data-say>Nun mach schon!</span> (ungeduldig)</p><p><span class='pt' data-say>Hör doch endlich auf!</span> (genervt)</p></div><p><b>schon</b> im Aussagesatz beruhigt oder schränkt ein:</p><div class='ex'><p><span class='pt' data-say>Das wird schon klappen.</span> · <span class='pt' data-say>Das ist schon richtig, aber …</span></p></div>",
    },
    {
      title: "Partikeln in Fragen",
      html: "<div class='tbl'><table><thead><tr><th>Partikel</th><th>Wirkung</th><th>Beispiel</th></tr></thead><tbody><tr><td>denn</td><td>freundliches Interesse, auch Vorwurf</td><td>Wie geht's dir denn? Was machst du denn da?</td></tr><tr><td>eigentlich</td><td>Themenwechsel, beiläufig</td><td>Wo wohnst du eigentlich?</td></tr><tr><td>etwa</td><td>Man erwartet ein »Nein«, Überraschung</td><td>Hast du etwa schon gegessen?</td></tr><tr><td>wohl</td><td>Vermutung, auch Drohung</td><td>Du bist wohl müde? Du spinnst wohl!</td></tr></tbody></table></div><div class='tip'><i>Was machst du denn da?</i> kann freundlich oder vorwurfsvoll klingen. Der Ton entscheidet.</div>",
    },
    {
      title: "Ausrufe und Kombinationen",
      html: "<div class='ex'><p><span class='pt' data-say>Das ist aber schön!</span> (Überraschung)</p><p><span class='pt' data-say>Ist das vielleicht kalt heute!</span> (Verstärkung)</p><p><span class='pt' data-say>Das ist ja wohl nicht dein Ernst!</span> (Empörung)</p><p><span class='pt' data-say>Mach das doch einfach mal!</span> (Ermutigung)</p></div><p>Typische Reihenfolge bei mehreren Partikeln: <b>ja → denn/doch → eben/halt → mal</b></p><div class='ex'><p><span class='pt' data-say>Ruf ihn doch einfach mal an.</span></p><p><span class='pt' data-say>Das ist ja eben das Problem.</span></p></div>",
    },
    {
      title: "Position im Satz",
      html: "<p>Modalpartikeln stehen im <b>Mittelfeld</b>, nie auf Position 1. Meist nach Pronomen, vor der neuen Information:</p><div class='ex'><p><span class='pt' data-say>Ich habe dir doch gestern die Nachricht geschickt.</span></p><p><span class='pt' data-say>Das hat er mir ja nie erzählt.</span></p></div><div class='tip'>Modalpartikeln sind unbetont. Betont haben dieselben Wörter oft eine andere Bedeutung: <i>Er ist DOCH gekommen</i> (entgegen der Erwartung), <i>Das ist EBEN</i> (gerade eben) passiert.</div>",
    },
  ],
  vocab: [
    { group: "Alltag und Beziehungen", term: "die Beziehung", gloss: "relationship" },
    { group: "Alltag und Beziehungen", term: "die Partnerschaft", gloss: "partnership" },
    { group: "Alltag und Beziehungen", term: "die Wohngemeinschaft (WG)", gloss: "shared flat" },
    { group: "Alltag und Beziehungen", term: "der Haushalt", gloss: "household; housework" },
    { group: "Alltag und Beziehungen", term: "die Eifersucht", gloss: "jealousy" },
    { group: "Alltag und Beziehungen", term: "das Vertrauen", gloss: "trust" },
    { group: "Alltag und Beziehungen", term: "die Rücksicht", gloss: "consideration" },
    { group: "Alltag und Beziehungen", term: "die Vereinbarung", gloss: "agreement, arrangement" },
    { group: "Alltag und Beziehungen", term: "der Vorwurf", gloss: "reproach" },
    { group: "Alltag und Beziehungen", term: "die Versöhnung", gloss: "reconciliation" },
    { group: "Alltag und Beziehungen", term: "die Fernbeziehung", gloss: "long-distance relationship" },
    { group: "Alltag und Beziehungen", term: "nachtragend", gloss: "unforgiving, resentful" },
    {
      group: "Kollokationen",
      term: "sich Zeit nehmen für",
      gloss: "to make time for (+ Akk.)",
      example: "Nimm dir doch mal Zeit für deine Freunde!",
    },
    {
      group: "Kollokationen",
      term: "einen Streit beilegen",
      gloss: "to settle a dispute",
      example: "Nach drei Tagen haben sie den Streit endlich beigelegt.",
    },
    {
      group: "Kollokationen",
      term: "auf die Nerven gehen",
      gloss: "to get on someone's nerves",
      example: "Das ständige Gemecker geht mir echt auf die Nerven.",
    },
    {
      group: "Kollokationen",
      term: "ein offenes Ohr haben",
      gloss: "to be a good listener",
      example: "Sie hat immer ein offenes Ohr für ihre Freunde.",
    },
    {
      group: "Kollokationen",
      term: "jemandem etwas übel nehmen",
      gloss: "to hold something against someone",
      example: "Nimm es mir bitte nicht übel.",
    },
    {
      group: "Kollokationen",
      term: "Schluss machen",
      gloss: "to break up",
      example: "Nach fünf Jahren hat sie Schluss gemacht.",
    },
    {
      group: "Kollokationen",
      term: "sich aus dem Weg gehen",
      gloss: "to avoid each other",
      example: "Seit dem Streit gehen sie sich aus dem Weg.",
    },
    {
      group: "Kollokationen",
      term: "die Wogen glätten",
      gloss: "to calm the waters",
      example: "Mit einer Entschuldigung ließen sich die Wogen glätten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich streiten über / um",
      gloss: "to argue about (+ Akk.)",
      example: "Sie streiten sich ständig über den Abwasch.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich versöhnen mit",
      gloss: "to make up with (+ Dat.)",
      example: "Hast du dich mit deiner Schwester versöhnt?",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich kümmern um",
      gloss: "to take care of (+ Akk.)",
      example: "Wer kümmert sich eigentlich um die Pflanzen?",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich beklagen über",
      gloss: "to complain about (+ Akk.)",
      example: "Er beklagt sich über mangelnde Unterstützung.",
    },
    { group: "Modalpartikeln", term: "ja", gloss: "as we both know; (betont) warning" },
    { group: "Modalpartikeln", term: "doch", gloss: "reminder, mild contradiction; softens requests" },
    { group: "Modalpartikeln", term: "eben", gloss: "that's just how it is" },
    { group: "Modalpartikeln", term: "halt", gloss: "that's just how it is (umgangssprachlich)" },
    { group: "Modalpartikeln", term: "mal", gloss: "softens requests, casual" },
    { group: "Modalpartikeln", term: "schon", gloss: "reassurance; concession; impatience" },
    { group: "Modalpartikeln", term: "denn", gloss: "interest in questions; reproach" },
    { group: "Modalpartikeln", term: "etwa", gloss: "in questions: surprise, expecting 'no'" },
    { group: "Modalpartikeln", term: "wohl", gloss: "assumption; (in exclamations) indignation" },
    { group: "Modalpartikeln", term: "eigentlich", gloss: "by the way, actually (topic shift)" },
    { group: "Modalpartikeln", term: "aber", gloss: "surprise in exclamations" },
    { group: "Modalpartikeln", term: "einfach", gloss: "simply, just (encouraging)" },
    { group: "Register", term: "das Gemecker", gloss: "moaning, grumbling (umgangssprachlich)" },
    { group: "Register", term: "zicken", gloss: "to be difficult, act up (umgangssprachlich)" },
    { group: "Register", term: "Na und?", gloss: "So what?" },
    { group: "Register", term: "Schwamm drüber!", gloss: "Let's forget it!" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "A: Ich habe den Schlüssel vergessen. B: Das habe ich dir ___ gesagt!",
      options: ["doch", "denn", "etwa", "mal"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie eine Partikel: Das ist nun mal so.",
      prompt: "Der Zug fällt aus? Dann nehmen wir ___ den Bus.",
      answers: [["eben", "halt"]],
    },
    {
      type: "mc",
      prompt: "Welche Frage drückt Überraschung aus und erwartet eher ein »Nein«?",
      options: [
        "Hast du denn schon gegessen?",
        "Hast du etwa schon gegessen?",
        "Hast du eigentlich schon gegessen?",
        "Hast du mal schon gegessen?",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Machen Sie die Einladung freundlicher.",
      prompt: "Komm vorbei! → Komm ___ ___ vorbei!",
      answers: ["doch", "mal"],
    },
    {
      type: "mc",
      prompt: "»Das ist ja wohl nicht dein Ernst!« drückt aus:",
      options: ["Freude", "Empörung", "Zweifel", "Mitleid"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie eine Partikel, die beruhigt.",
      prompt: "Mach dir keine Sorgen, das wird ___ klappen.",
      answers: ["schon"],
    },
    {
      type: "mc",
      prompt: "Welche Partikel passt für einen beiläufigen Themenwechsel? »Wo wohnst du ___?«",
      options: ["etwa", "eigentlich", "ja", "halt"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Wo steht die Partikel richtig?",
      options: [
        "Doch ich habe dir gestern die Nachricht geschickt.",
        "Ich habe dir doch gestern die Nachricht geschickt.",
        "Ich habe dir gestern die Nachricht geschickt doch.",
        "Ich doch habe dir gestern die Nachricht geschickt.",
      ],
      answer: 1,
    },
    {
      type: "match",
      instr: "Was drückt die Partikel aus?",
      pairs: [
        ["Du kennst ihn ja.", "Das wissen wir beide."],
        ["Er ist halt so.", "Das ist nicht zu ändern."],
        ["Nun mach schon!", "Ungeduld"],
        ["Das ist aber schön!", "Überraschung"],
        ["Du bist wohl müde?", "Vermutung"],
        ["Komm JA nicht zu spät!", "Warnung"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Sie streiten sich ständig ___ den Abwasch. Hast du dich ___ deiner Schwester versöhnt?",
      answers: [["über", "um"], "mit"],
    },
    {
      type: "mc",
      prompt: "Seit dem Streit gehen sie sich aus dem ___.",
      options: ["Weg", "Haus", "Sinn", "Blick"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Kollokation.",
      prompt: "Nimm es mir bitte nicht ___. Sie hat immer ein offenes ___ für ihre Freunde.",
      answers: [["übel"], "Ohr"],
    },
    {
      type: "order",
      instr: "Bringen Sie die Partikeln in die übliche Reihenfolge.",
      words: ["Ruf", "ihn", "doch", "einfach", "mal", "an."],
      alt: ["Ruf ihn doch mal einfach an."],
    },
    {
      type: "mc",
      prompt: "»Er ist DOCH gekommen.« (betont) bedeutet:",
      options: [
        "Er ist, wie wir beide wissen, gekommen.",
        "Er ist entgegen der Erwartung gekommen.",
        "Er ist vielleicht gekommen.",
        "Er soll kommen.",
      ],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Welche Reaktion beendet einen Streit versöhnlich?",
      options: ["Na und?", "Schwamm drüber!", "Du spinnst wohl!", "Das ist ja wohl nicht dein Ernst!"],
      answer: 1,
    },
    {
      type: "listen",
      instr: "Alltagsgespräch. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro: "Lea und Jonas wohnen seit einem Jahr zusammen in einer WG. Am Abend kommt Lea nach Hause.",
      lines: [
        {
          s: "Lea",
          t: "Hallo! Sag mal, was ist denn hier los? Die Küche sieht ja aus wie nach einer Party.",
        },
        {
          s: "Jonas",
          t: "Ach, das war halt Malte. Der hat mittags für seine Freunde gekocht und ist dann direkt zur Arbeit. Er räumt das bestimmt nachher auf.",
        },
        {
          s: "Lea",
          t: "Nachher! Das sagt er doch jedes Mal. Und wer macht es am Ende? Ich. Wir hatten doch vereinbart, dass jeder sein Geschirr sofort spült. Das steht sogar auf dem Plan am Kühlschrank.",
        },
        {
          s: "Jonas",
          t: "Ja, ich weiß. Du hast ja recht. Aber du kennst ihn ja, er meint es nicht böse. Er ist eben ein bisschen chaotisch.",
        },
        {
          s: "Lea",
          t: "Chaotisch ist ja nett gesagt. Ehrlich, das geht mir langsam echt auf die Nerven. Ich habe den ganzen Tag gearbeitet und will jetzt einfach nur kochen. Und du verteidigst ihn auch noch? Du bist wohl mit ihm verbündet.",
        },
        {
          s: "Jonas",
          t: "Quatsch, ich verteidige ihn doch gar nicht. Ich sage nur, dass Streit nichts bringt. Weißt du was? Ich helfe dir schnell, dann ist das in zehn Minuten erledigt. Und heute Abend reden wir alle drei mal in Ruhe darüber.",
        },
        {
          s: "Lea",
          t: "Hm. Das ist nett von dir. Aber eigentlich geht es mir nicht um die zehn Minuten. Es geht ums Prinzip. Wenn wir das jetzt wieder einfach wegmachen, lernt er es nie.",
        },
        {
          s: "Jonas",
          t: "Okay, das verstehe ich schon. Dann lassen wir es stehen, und du sagst es ihm heute Abend selbst. Aber bitte nicht gleich mit einem Vortrag, sonst macht er sofort dicht.",
        },
        {
          s: "Lea",
          t: "Keine Sorge. Ich bin ja nicht nachtragend. Ich will einfach, dass wir eine Lösung finden, mit der alle leben können. Vielleicht brauchen wir eine Regel: Wer kocht, räumt am selben Tag auf, egal was ist. Und wer das dreimal vergisst, putzt eine Woche lang das Bad.",
        },
        {
          s: "Jonas",
          t: "Das ist eine gute Idee. Und jetzt komm, lass uns doch erst mal Pizza bestellen. Die Küche ist ja eh blockiert.",
        },
        {
          s: "Lea",
          t: "Na gut, überredet. Aber du zahlst!",
        },
      ],
      questions: [
        {
          q: "Warum ist Lea verärgert?",
          options: [
            "Jonas hat ihr Essen gegessen.",
            "Malte hat die Küche nach dem Kochen nicht aufgeräumt.",
            "Die WG hat eine Party gefeiert.",
            "Der Kühlschrank ist kaputt.",
          ],
          answer: 1,
        },
        {
          q: "Was war in der WG vereinbart?",
          options: [
            "Dass jeder sein Geschirr sofort spült.",
            "Dass Lea am Wochenende putzt.",
            "Dass niemand Gäste einlädt.",
            "Dass Malte immer kocht.",
          ],
          answer: 0,
        },
        {
          q: "Wie beschreibt Jonas Malte?",
          options: ["Als faul.", "Als ein bisschen chaotisch.", "Als unhöflich.", "Als nachtragend."],
          answer: 1,
        },
        {
          q: "Warum will Lea Jonas' Hilfe zunächst nicht annehmen?",
          options: [
            "Weil sie lieber allein arbeitet.",
            "Weil es ihr ums Prinzip geht und Malte es sonst nie lernt.",
            "Weil Jonas schlecht aufräumt.",
            "Weil sie keine Zeit hat.",
          ],
          answer: 1,
        },
        {
          q: "Welche Regel schlägt Lea vor?",
          options: [
            "Malte darf nicht mehr kochen.",
            "Wer kocht, räumt am selben Tag auf.",
            "Jeder kocht nur noch für sich.",
            "Sie stellen eine Putzhilfe ein.",
          ],
          answer: 1,
        },
        {
          q: "Wie endet das Gespräch?",
          options: [
            "Lea zieht aus.",
            "Sie räumen die Küche gemeinsam auf.",
            "Sie bestellen Pizza, und Jonas soll zahlen.",
            "Sie rufen Malte an.",
          ],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Wir hatten doch vereinbart, dass jeder sein Geschirr sofort spült, aber er ist halt ein bisschen chaotisch.",
    },
  ],
};

export default lesson;
