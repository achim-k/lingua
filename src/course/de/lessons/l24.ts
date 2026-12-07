import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 24,
  title: "Auf dem Holzweg",
  grammar: "Redewendungen",
  theme: "Gefühle und Humor",
  slides: [
    {
      title: "Lektion 24: Auf dem Holzweg",
      html: "<p>Redewendungen machen Sprache bildhaft und lebendig. Muttersprachler verwenden sie ständig, oft ohne es zu merken. In dieser Lektion geht es um:</p><ul><li>Redewendungen für Gefühle: Freude, Ärger, Überraschung, Angst</li><li>Redewendungen mit Körperteilen</li><li>Humor und Ironie</li><li>Register: Wann passt eine Redewendung, wann nicht?</li></ul><div class='tip'>Thema sind Gefühle und Humor. Verstehen ist wichtiger als selbst verwenden: Eine falsch eingesetzte Redewendung klingt schnell komisch.</div>",
    },
    {
      title: "Ärger und Frust",
      html: "<div class='ex'><p><span class='pt' data-say>Ich habe die Nase voll!</span> (= Ich habe genug davon.)</p><p><span class='pt' data-say>Das bringt mich auf die Palme.</span> (= Das macht mich wütend.)</p><p><span class='pt' data-say>Mir platzt gleich der Kragen.</span> (= Ich verliere gleich die Geduld.)</p><p><span class='pt' data-say>Er ist mit dem linken Fuß aufgestanden.</span> (= Er hat schlechte Laune.)</p><p><span class='pt' data-say>Das ist ein Tropfen auf den heißen Stein.</span> (= viel zu wenig)</p><p><span class='pt' data-say>Jetzt schlägt's dreizehn!</span> (= Jetzt reicht es wirklich.)</p></div>",
    },
    {
      title: "Freude, Liebe, Überraschung",
      html: "<div class='ex'><p><span class='pt' data-say>Sie ist im siebten Himmel.</span> (= überglücklich)</p><p><span class='pt' data-say>Er hat Schmetterlinge im Bauch.</span> (= Er ist verliebt.)</p><p><span class='pt' data-say>Ich bin aus allen Wolken gefallen.</span> (= völlig überrascht, oft negativ)</p><p><span class='pt' data-say>Mir fiel ein Stein vom Herzen.</span> (= große Erleichterung)</p><p><span class='pt' data-say>Da bleibt kein Auge trocken.</span> (= Alle weinen oder lachen sehr.)</p><p><span class='pt' data-say>Das ist mir ein Rätsel.</span> (= Ich verstehe es nicht.)</p></div>",
    },
    {
      title: "Irrtum, Täuschung, Humor",
      html: "<div class='ex'><p><span class='pt' data-say>Da bist du auf dem Holzweg.</span> (= Du irrst dich.)</p><p><span class='pt' data-say>Er hat mir einen Bären aufgebunden.</span> (= Er hat mich angelogen, zum Spaß.)</p><p><span class='pt' data-say>Willst du mich auf den Arm nehmen?</span> (= Machst du dich über mich lustig?)</p><p><span class='pt' data-say>Hast du Tomaten auf den Augen?</span> (= Siehst du das nicht?)</p><p><span class='pt' data-say>Sie ist ins Fettnäpfchen getreten.</span> (= Sie hat etwas Peinliches gesagt.)</p><p><span class='pt' data-say>Das ist nicht mein Bier.</span> (= Das ist nicht meine Sache.)</p></div>",
    },
    {
      title: "Körperteile",
      html: "<div class='tbl'><table><thead><tr><th>Redewendung</th><th>Bedeutung</th></tr></thead><tbody><tr><td>jemandem auf der Nase herumtanzen</td><td>jemanden nicht respektieren</td></tr><tr><td>sich etwas aus dem Kopf schlagen</td><td>einen Plan aufgeben</td></tr><tr><td>die Ohren steif halten</td><td>durchhalten, nicht aufgeben</td></tr><tr><td>Hals über Kopf</td><td>überstürzt, sehr schnell</td></tr><tr><td>jemandem die kalte Schulter zeigen</td><td>jemanden ignorieren</td></tr><tr><td>etwas auf die leichte Schulter nehmen</td><td>etwas nicht ernst nehmen</td></tr><tr><td>kein Blatt vor den Mund nehmen</td><td>offen seine Meinung sagen</td></tr></tbody></table></div>",
    },
    {
      title: "Register und Vorsicht",
      html: "<ul><li>Die meisten Redewendungen sind <b>umgangssprachlich</b>. In einer Bewerbung oder einem wissenschaftlichen Text haben sie nichts zu suchen.</li><li>In Zeitungskommentaren und Reden werden sie gern für Pointen genutzt: <i>Die Reform ist ein Tropfen auf den heißen Stein.</i></li><li>Redewendungen sind fest: nicht <i>Ich habe die Nase ganz voll</i> umbauen, ohne den Effekt zu kennen.</li><li>Manche sind regional oder veraltet: <i>Jetzt schlägt's dreizehn</i> klingt etwas altmodisch.</li></ul><div class='tip'>Ironie erkennen: <i>Na, das hast du ja toll hinbekommen!</i> bedeutet oft genau das Gegenteil.</div>",
    },
  ],
  vocab: [
    { group: "Gefühle", term: "die Erleichterung", gloss: "relief" },
    { group: "Gefühle", term: "die Wut", gloss: "rage, anger" },
    { group: "Gefühle", term: "die Schadenfreude", gloss: "pleasure at others' misfortune" },
    { group: "Gefühle", term: "die Verlegenheit", gloss: "embarrassment" },
    { group: "Gefühle", term: "die Sehnsucht", gloss: "longing" },
    { group: "Gefühle", term: "gerührt", gloss: "moved, touched" },
    { group: "Gefühle", term: "gekränkt", gloss: "hurt, offended" },
    { group: "Gefühle", term: "schlagfertig", gloss: "quick-witted" },
    { group: "Gefühle", term: "die Ironie", gloss: "irony" },
    { group: "Gefühle", term: "die Pointe", gloss: "punchline" },
    { group: "Ärger", term: "die Nase voll haben", gloss: "to be fed up" },
    { group: "Ärger", term: "auf die Palme bringen", gloss: "to drive up the wall" },
    { group: "Ärger", term: "der Kragen platzt", gloss: "to lose one's temper" },
    { group: "Ärger", term: "mit dem linken Fuß aufstehen", gloss: "to get out of bed on the wrong side" },
    { group: "Ärger", term: "ein Tropfen auf den heißen Stein", gloss: "a drop in the ocean" },
    { group: "Ärger", term: "Jetzt schlägt's dreizehn!", gloss: "That's the last straw! (altmodisch)" },
    { group: "Freude und Überraschung", term: "im siebten Himmel sein", gloss: "to be on cloud nine" },
    { group: "Freude und Überraschung", term: "Schmetterlinge im Bauch haben", gloss: "to have butterflies (in love)" },
    { group: "Freude und Überraschung", term: "aus allen Wolken fallen", gloss: "to be stunned" },
    { group: "Freude und Überraschung", term: "ein Stein fällt vom Herzen", gloss: "a weight off one's mind" },
    { group: "Freude und Überraschung", term: "kein Auge bleibt trocken", gloss: "there wasn't a dry eye" },
    { group: "Freude und Überraschung", term: "Das ist mir ein Rätsel.", gloss: "It's a mystery to me." },
    { group: "Irrtum und Humor", term: "auf dem Holzweg sein", gloss: "to be barking up the wrong tree" },
    { group: "Irrtum und Humor", term: "einen Bären aufbinden", gloss: "to pull someone's leg (tell a tall tale)" },
    { group: "Irrtum und Humor", term: "auf den Arm nehmen", gloss: "to tease, make fun of" },
    { group: "Irrtum und Humor", term: "Tomaten auf den Augen haben", gloss: "to be blind to the obvious" },
    { group: "Irrtum und Humor", term: "ins Fettnäpfchen treten", gloss: "to put one's foot in it" },
    { group: "Irrtum und Humor", term: "Das ist nicht mein Bier.", gloss: "That's not my business." },
    { group: "Körperteile", term: "auf der Nase herumtanzen", gloss: "to walk all over someone" },
    { group: "Körperteile", term: "sich etwas aus dem Kopf schlagen", gloss: "to give up an idea" },
    { group: "Körperteile", term: "die Ohren steif halten", gloss: "to keep one's chin up" },
    { group: "Körperteile", term: "Hals über Kopf", gloss: "head over heels, hastily" },
    { group: "Körperteile", term: "die kalte Schulter zeigen", gloss: "to give the cold shoulder" },
    { group: "Körperteile", term: "auf die leichte Schulter nehmen", gloss: "to take lightly" },
    { group: "Körperteile", term: "kein Blatt vor den Mund nehmen", gloss: "not to mince one's words" },
    { group: "Körperteile", term: "jemandem unter die Arme greifen", gloss: "to help someone out" },
    {
      group: "Verben mit Präpositionen",
      term: "sich lustig machen über",
      gloss: "to make fun of (+ Akk.)",
      example: "Macht euch nicht über ihn lustig!",
    },
    {
      group: "Verben mit Präpositionen",
      term: "lachen über",
      gloss: "to laugh about (+ Akk.)",
      example: "Über diesen Witz lacht niemand mehr.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich ärgern über",
      gloss: "to be annoyed about (+ Akk.)",
      example: "Ärgere dich nicht über Kleinigkeiten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich sehnen nach",
      gloss: "to long for (+ Dat.)",
      example: "Im Winter sehne ich mich nach dem Meer.",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Ich habe die ___ voll von diesem Lärm!",
      options: ["Nase", "Tasche", "Hand", "Ohren"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Redewendung.",
      prompt:
        "Als ich hörte, dass ich bestanden hatte, fiel mir ein ___ vom Herzen. Seit sie verliebt ist, ist sie im siebten ___.",
      answers: ["Stein", "Himmel"],
    },
    {
      type: "mc",
      prompt: "»Da bist du auf dem Holzweg« bedeutet:",
      options: ["Du bist im Wald.", "Du irrst dich.", "Du bist auf dem richtigen Weg.", "Du bist sehr langsam."],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie das Verb.",
      prompt: "Er hat mir einen Bären ___. Willst du mich auf den Arm ___?",
      answers: ["aufgebunden", "nehmen"],
    },
    {
      type: "mc",
      prompt: "Sie hat ihren Chef nach seinem Alter gefragt. Damit ist sie ___.",
      options: [
        "ins Fettnäpfchen getreten",
        "aus allen Wolken gefallen",
        "im siebten Himmel",
        "auf die Palme gebracht",
      ],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie den Körperteil.",
      prompt: "Halt die ___ steif! Sie hat kein Blatt vor den ___ genommen.",
      answers: ["Ohren", "Mund"],
    },
    {
      type: "mc",
      prompt: "Zehn neue Lehrerstellen für die ganze Stadt? Das ist doch nur ein Tropfen ___!",
      options: ["auf den heißen Stein", "im kalten Wasser", "auf die leichte Schulter", "vom Herzen"],
      answer: 0,
    },
    {
      type: "match",
      instr: "Ordnen Sie die Redewendungen ihrer Bedeutung zu.",
      pairs: [
        ["Hals über Kopf", "überstürzt"],
        ["die kalte Schulter zeigen", "ignorieren"],
        ["auf der Nase herumtanzen", "nicht respektieren"],
        ["unter die Arme greifen", "helfen"],
        ["Tomaten auf den Augen haben", "etwas Offensichtliches nicht sehen"],
        ["aus allen Wolken fallen", "völlig überrascht sein"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Macht euch nicht ___ ihn lustig! Im Winter sehne ich mich ___ dem Meer.",
      answers: ["über", "nach"],
    },
    {
      type: "mc",
      prompt: "»Na, das hast du ja toll hinbekommen!« (nach einem Missgeschick) ist:",
      options: ["ein Kompliment", "ironisch gemeint", "eine Frage", "eine Entschuldigung"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt:
        "Den Plan mit der Weltreise kannst du dir aus dem ___ schlagen. Er ist heute wohl mit dem linken ___ aufgestanden.",
      answers: ["Kopf", "Fuß"],
    },
    {
      type: "mc",
      prompt: "In welchem Text passt die Redewendung »Das bringt mich auf die Palme« am besten?",
      options: [
        "In einer Bewerbung.",
        "In einer Nachricht an eine Freundin.",
        "In einem Gutachten.",
        "In einem Vertrag.",
      ],
      answer: 1,
    },
    {
      type: "order",
      words: ["Die", "Krankheit", "solltest", "du", "nicht", "auf", "die", "leichte", "Schulter", "nehmen."],
    },
    {
      type: "mc",
      prompt: "Was ist »Schadenfreude«?",
      options: [
        "Freude über ein Geschenk.",
        "Freude über das Unglück anderer.",
        "Ärger über einen Schaden.",
        "Angst vor Schaden.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt: "Wer immer eine witzige Antwort parat hat, ist ___. Der Höhepunkt eines Witzes ist die ___.",
      answers: ["schlagfertig", "Pointe"],
    },
    {
      type: "listen",
      instr: "Radiogespräch. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro:
        "In der Sendung »Sprachlabor« spricht ein Moderator mit der Kabarettistin Jana Vogt über Humor und Redewendungen.",
      lines: [
        {
          s: "Moderator",
          t: "Frau Vogt, man sagt den Deutschen nach, sie hätten keinen Humor. Wollen Sie mich auf den Arm nehmen, wenn Sie sagen, Sie verdienen damit Ihr Geld?",
        },
        {
          s: "Jana Vogt",
          t: "Ach, das Klischee. Da sind viele auf dem Holzweg. Die Deutschen haben sehr wohl Humor, er ist nur oft trockener und indirekter, als man denkt. Und er lebt stark von der Sprache. Redewendungen sind dafür eine Goldgrube. Wenn ich auf der Bühne sage, mein Mann habe Tomaten auf den Augen, und dann tatsächlich eine Tomate aus der Tasche ziehe, lacht das ganze Publikum.",
        },
        {
          s: "Moderator",
          t: "Sie spielen also mit der wörtlichen Bedeutung.",
        },
        {
          s: "Jana Vogt",
          t: "Genau. Das ist das Schöne an Redewendungen: Sie sind Bilder, die wir gar nicht mehr als Bilder wahrnehmen. Niemand denkt an eine echte Palme, wenn er sagt, etwas bringe ihn auf die Palme. Erst wenn man das Bild wieder sichtbar macht, wird es komisch.",
        },
        {
          s: "Moderator",
          t: "Sie haben auch lange mit Menschen gearbeitet, die Deutsch lernen. Was ist für sie besonders schwer?",
        },
        {
          s: "Jana Vogt",
          t: "Die Ironie. Wenn jemand nach einem Missgeschick sagt: »Na, das hast du ja toll gemacht«, dann verstehen Lernende das oft wörtlich und bedanken sich. Und Redewendungen werden gern ein bisschen verändert. Eine Kursteilnehmerin hat mir einmal erzählt, sie habe »Schmetterlinge im Magen«. Das klang eher nach Arztbesuch als nach Verliebtsein. Wir haben beide Tränen gelacht. Da blieb wirklich kein Auge trocken.",
        },
        {
          s: "Moderator",
          t: "Was raten Sie Lernenden?",
        },
        {
          s: "Jana Vogt",
          t: "Erst einmal verstehen, dann vorsichtig ausprobieren, am besten unter Freunden. Und keine Angst vor Fettnäpfchen. Wer ab und zu hineintritt, hat am Ende die besten Geschichten zu erzählen. Humor ist ja auch eine Form, mit Fehlern umzugehen. Und wer über sich selbst lachen kann, dem verzeiht man fast alles, auch eine schiefe Redewendung. Ich jedenfalls habe von meinen Kursteilnehmern mindestens so viel gelernt wie sie von mir.",
        },
      ],
      questions: [
        {
          q: "Wie beschreibt Frau Vogt den deutschen Humor?",
          options: [
            "Er existiert nicht.",
            "Er ist oft trockener und indirekter, als man denkt.",
            "Er ist laut und derb.",
            "Er funktioniert nur im Fernsehen.",
          ],
          answer: 1,
        },
        {
          q: "Womit bringt sie das Publikum zum Lachen?",
          options: [
            "Sie erzählt politische Witze.",
            "Sie macht die wörtliche Bedeutung einer Redewendung sichtbar.",
            "Sie imitiert Prominente.",
            "Sie singt Lieder.",
          ],
          answer: 1,
        },
        {
          q: "Warum sind Redewendungen laut Frau Vogt normalerweise nicht komisch?",
          options: [
            "Weil sie veraltet sind.",
            "Weil wir die Bilder darin gar nicht mehr wahrnehmen.",
            "Weil sie zu kompliziert sind.",
            "Weil man sie nur schriftlich verwendet.",
          ],
          answer: 1,
        },
        {
          q: "Was ist für Lernende besonders schwer?",
          options: ["Die Aussprache.", "Die Ironie.", "Die Grammatik.", "Die Schrift."],
          answer: 1,
        },
        {
          q: "Was war an »Schmetterlinge im Magen« komisch?",
          options: [
            "Es klang eher nach Arztbesuch als nach Verliebtsein.",
            "Es ist eine besonders poetische Variante.",
            "Es bedeutet auf Deutsch Hunger.",
            "Es ist ein Schimpfwort.",
          ],
          answer: 0,
        },
        {
          q: "Was rät Frau Vogt Lernenden?",
          options: [
            "Redewendungen ganz zu vermeiden.",
            "Erst verstehen, dann vorsichtig unter Freunden ausprobieren.",
            "Möglichst viele Redewendungen in Prüfungen zu verwenden.",
            "Nur mit Muttersprachlern zu üben.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Als ich von seiner Kündigung hörte, bin ich aus allen Wolken gefallen, aber er hat die Ohren steif gehalten.",
    },
  ],
};

export default lesson;
