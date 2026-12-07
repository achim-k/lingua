import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 13,
  title: "Die zu prüfende Studie",
  grammar: "Erweiterte Partizipialattribute",
  theme: "Medizin und Forschung",
  slides: [
    {
      title: "Lektion 13: Die zu prüfende Studie",
      html: "<p>Fachtexte packen viel Information vor das Nomen: <i>die seit Jahren in Deutschland zugelassene Therapie</i>. Solche <b>erweiterten Partizipialattribute</b> sind typisch für C1-Lesetexte. In dieser Lektion geht es um:</p><ul><li>Partizip I und Partizip II als Attribut</li><li>wie man Attribute erweitert</li><li>Umformung in Relativsätze und zurück</li><li>das Gerundivum: <i>die zu prüfende Studie</i></li><li>Strategien zum Lesen langer Nominalgruppen</li></ul><div class='tip'>Thema ist Medizin und Forschung: Studien, Medikamente und Gesundheitssystem.</div>",
    },
    {
      title: "Partizip I und Partizip II",
      html: "<div class='tbl'><table><thead><tr><th></th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody><tr><td>Partizip I</td><td>aktiv, gleichzeitig</td><td>der <b>behandelnde</b> Arzt (= der Arzt, der behandelt)</td></tr><tr><td>Partizip II (transitiv)</td><td>passiv, abgeschlossen</td><td>die <b>behandelte</b> Patientin (= die Patientin, die behandelt wurde)</td></tr><tr><td>Partizip II (intransitiv, mit sein)</td><td>aktiv, abgeschlossen</td><td>die <b>gestiegenen</b> Kosten (= die Kosten, die gestiegen sind)</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Der behandelnde Arzt hat die Diagnose bestätigt.</span></p><p><span class='pt' data-say>Die gestiegenen Kosten belasten die Krankenkassen.</span></p></div><div class='tip'>Partizipien als Attribut bekommen normale Adjektivendungen.</div>",
    },
    {
      title: "Das Attribut erweitern",
      html: "<p>Alles, was im Relativsatz vor dem Verb steht, kann vor das Partizip wandern. Die Reihenfolge bleibt gleich wie im Mittelfeld.</p><div class='ex'><p><span class='pt' data-say>die Therapie, die seit Jahren in Deutschland zugelassen ist</span></p><p>→ <span class='pt' data-say>die seit Jahren in Deutschland zugelassene Therapie</span></p><p><span class='pt' data-say>die Forscher, die an dem Projekt beteiligt sind</span></p><p>→ <span class='pt' data-say>die an dem Projekt beteiligten Forscher</span></p></div><div class='tip'>Klammerprinzip: Artikel und Nomen bilden einen Rahmen. Dazwischen steht das ganze Attribut: <b>die</b> … <b>Therapie</b>.</div>",
    },
    {
      title: "Lesestrategie",
      html: "<ol><li>Artikel finden: <i>die</i></li><li>Zum passenden Nomen springen: <i>… Studie</i></li><li>Partizip direkt vor dem Nomen finden: <i>veröffentlichte</i></li><li>Den Rest als Relativsatz lesen: <i>die Studie, die im Frühjahr von einem Team der Charité veröffentlicht wurde</i></li></ol><div class='ex'><p><span class='pt' data-say>Die im Frühjahr von einem Team der Charité veröffentlichte Studie hat großes Aufsehen erregt.</span></p></div><div class='tip'>Vorsicht: Nicht jeder Artikel gehört zum ersten Nomen. In <i>die von der Ärztin verschriebenen Medikamente</i> gehört <i>der</i> zu <i>Ärztin</i>, <i>die</i> zu <i>Medikamente</i>.</div>",
    },
    {
      title: "Das Gerundivum: zu + Partizip I",
      html: "<p><b>zu + Partizip I</b> drückt eine Notwendigkeit oder Möglichkeit im Passiv aus:</p><div class='ex'><p><span class='pt' data-say>die zu prüfende Studie = die Studie, die geprüft werden muss</span></p><p><span class='pt' data-say>ein nicht zu unterschätzendes Risiko = ein Risiko, das man nicht unterschätzen darf</span></p><p><span class='pt' data-say>die noch zu klärenden Fragen = die Fragen, die noch geklärt werden müssen</span></p></div><div class='tip'>Das Gerundivum entspricht dem Passiversatz <i>sein + zu + Infinitiv</i> aus Lektion 2: <i>Die Studie ist zu prüfen.</i></div>",
    },
    {
      title: "Wann Partizip, wann Relativsatz?",
      html: "<ul><li>Partizipialattribute: Fachtexte, Nachrichten, Gutachten. Kompakt, aber schwer zu lesen.</li><li>Relativsätze: gesprochene Sprache, Erklärungen, Reportagen.</li></ul><div class='ex'><p><b>schriftlich:</b> <span class='pt' data-say>Die von der Kommission empfohlenen Maßnahmen wurden umgesetzt.</span></p><p><b>mündlich:</b> <span class='pt' data-say>Die Maßnahmen, die die Kommission empfohlen hat, sind umgesetzt worden.</span></p></div><div class='tip'>In Prüfungen wird oft verlangt, ein Partizipialattribut in einen Relativsatz umzuformen. Achten Sie dabei auf Tempus und Aktiv/Passiv.</div>",
    },
  ],
  vocab: [
    { group: "Medizin und Forschung", term: "die Studie", gloss: "study" },
    { group: "Medizin und Forschung", term: "die Wirksamkeit", gloss: "efficacy" },
    { group: "Medizin und Forschung", term: "die Nebenwirkung", gloss: "side effect" },
    { group: "Medizin und Forschung", term: "der Wirkstoff", gloss: "active ingredient" },
    { group: "Medizin und Forschung", term: "die Zulassung", gloss: "approval, licensing" },
    { group: "Medizin und Forschung", term: "die Probandin", gloss: "(female) test subject" },
    { group: "Medizin und Forschung", term: "das Placebo", gloss: "placebo" },
    { group: "Medizin und Forschung", term: "die Vorsorge", gloss: "preventive care" },
    { group: "Medizin und Forschung", term: "die Krankenkasse", gloss: "health insurance fund" },
    { group: "Medizin und Forschung", term: "der Befund", gloss: "medical finding, results" },
    { group: "Medizin und Forschung", term: "die Erkrankung", gloss: "illness, disease" },
    { group: "Medizin und Forschung", term: "chronisch", gloss: "chronic" },
    { group: "Medizin und Forschung", term: "die Ethikkommission", gloss: "ethics committee" },
    { group: "Medizin und Forschung", term: "die Fachzeitschrift", gloss: "specialist journal" },
    {
      group: "Kollokationen",
      term: "eine Studie durchführen",
      gloss: "to conduct a study",
      example: "Die Studie wurde an drei Universitätskliniken durchgeführt.",
    },
    {
      group: "Kollokationen",
      term: "eine Diagnose stellen",
      gloss: "to make a diagnosis",
      example: "Die Diagnose wurde erst nach Monaten gestellt.",
    },
    {
      group: "Kollokationen",
      term: "ein Medikament verschreiben",
      gloss: "to prescribe a drug",
      example: "Die Ärztin hat ihm ein neues Medikament verschrieben.",
    },
    {
      group: "Kollokationen",
      term: "Aufsehen erregen",
      gloss: "to cause a stir",
      example: "Die veröffentlichten Ergebnisse haben großes Aufsehen erregt.",
    },
    {
      group: "Kollokationen",
      term: "zu einem Ergebnis kommen",
      gloss: "to reach a conclusion",
      example: "Die Forscher kamen zu einem überraschenden Ergebnis.",
    },
    {
      group: "Kollokationen",
      term: "Nebenwirkungen auftreten",
      gloss: "side effects occur",
      example: "Bei zehn Prozent der Probanden traten Nebenwirkungen auf.",
    },
    {
      group: "Kollokationen",
      term: "in der Fachwelt",
      gloss: "among experts",
      example: "Die Methode ist in der Fachwelt umstritten.",
    },
    {
      group: "Kollokationen",
      term: "auf dem Prüfstand stehen",
      gloss: "to be under scrutiny",
      example: "Die bisherige Therapie steht nun auf dem Prüfstand.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "leiden an",
      gloss: "to suffer from (an illness) (+ Dat.)",
      example: "Etwa fünf Prozent der Bevölkerung leiden an Migräne.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "anschlagen bei",
      gloss: "to take effect, work (on) (+ Dat.)",
      example: "Die Therapie schlägt nicht bei allen Patienten an.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "forschen an",
      gloss: "to do research on (+ Dat.)",
      example: "Das Team forscht seit Jahren an einem Impfstoff.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich stützen auf",
      gloss: "to be based on (+ Akk.)",
      example: "Die Empfehlung stützt sich auf drei große Studien.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "warnen vor",
      gloss: "to warn against (+ Dat.)",
      example: "Experten warnen vor voreiligen Schlüssen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "aufklären über",
      gloss: "to inform about (+ Akk.)",
      example: "Die Probanden wurden über alle Risiken aufgeklärt.",
    },
    { group: "Partizipien", term: "behandelnd", gloss: "treating (der behandelnde Arzt)" },
    { group: "Partizipien", term: "zugelassen", gloss: "approved, licensed" },
    { group: "Partizipien", term: "beteiligt", gloss: "involved, participating" },
    { group: "Partizipien", term: "veröffentlicht", gloss: "published" },
    { group: "Partizipien", term: "zunehmend", gloss: "increasing(ly)" },
    { group: "Partizipien", term: "vorliegend", gloss: "present, at hand (die vorliegende Studie)" },
    { group: "Partizipien", term: "nicht zu unterschätzend", gloss: "not to be underestimated" },
    { group: "Partizipien", term: "bahnbrechend", gloss: "groundbreaking" },
    { group: "Register", term: "die Doppelblindstudie", gloss: "double-blind study" },
    { group: "Register", term: "signifikant", gloss: "significant (statistically)" },
    { group: "Register", term: "evidenzbasiert", gloss: "evidence-based" },
    { group: "Register", term: "die Schulmedizin", gloss: "conventional medicine" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "der Arzt, der den Patienten behandelt → der ___ Arzt",
      options: ["behandelte", "behandelnde", "behandelten", "zu behandelnde"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Bilden Sie das Partizipialattribut.",
      prompt: "die Kosten, die gestiegen sind → die ___ Kosten / die Patientin, die operiert wurde → die ___ Patientin",
      answers: ["gestiegenen", "operierte"],
    },
    {
      type: "mc",
      prompt: "die Therapie, die seit Jahren in Deutschland zugelassen ist → …",
      options: [
        "die seit Jahren in Deutschland zugelassene Therapie",
        "die zugelassene seit Jahren in Deutschland Therapie",
        "die seit Jahren zugelassen in Deutschland Therapie",
        "die in Deutschland zugelassene seit Jahren Therapie",
      ],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Formen Sie in einen Relativsatz um.",
      prompt: "die an dem Projekt beteiligten Forscher → die Forscher, ___ an dem Projekt ___ ___",
      answers: ["die", "beteiligt", "sind"],
    },
    {
      type: "mc",
      prompt: "die zu prüfende Studie bedeutet:",
      options: [
        "die Studie, die prüft",
        "die Studie, die geprüft wurde",
        "die Studie, die geprüft werden muss",
        "die Studie, die gerade geprüft wird",
      ],
      answer: 2,
    },
    {
      type: "fill",
      instr: "Bilden Sie das Gerundivum.",
      prompt: "die Fragen, die noch geklärt werden müssen → die noch ___ ___ Fragen",
      answers: ["zu", "klärenden"],
    },
    {
      type: "mc",
      instr: "Welches Nomen gehört zum ersten Artikel?",
      prompt: "Die von der Ärztin verschriebenen Medikamente wirken gut.",
      options: ["Ärztin", "Medikamente", "beide", "keines"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Formen Sie in einen Relativsatz um. Achten Sie auf das Tempus.",
      prompt: "die im Frühjahr veröffentlichte Studie → die Studie, die im Frühjahr ___ ___",
      answers: ["veröffentlicht", "wurde"],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["eine Studie", "durchführen"],
        ["eine Diagnose", "stellen"],
        ["ein Medikament", "verschreiben"],
        ["Aufsehen", "erregen"],
        ["auf dem Prüfstand", "stehen"],
        ["über Risiken", "aufklären"],
      ],
    },
    {
      type: "mc",
      prompt: "ein Risiko, das man nicht unterschätzen darf → ein nicht zu ___ Risiko",
      options: ["unterschätzendes", "unterschätzende", "unterschätztes", "unterschätzen"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Sie leidet ___ einer chronischen Erkrankung. Die Therapie schlägt nicht ___ allen Patienten an.",
      answers: ["an", "bei"],
    },
    {
      type: "mc",
      prompt: "Die Empfehlung stützt sich ___ drei große Studien.",
      options: ["an", "auf", "über", "mit"],
      answer: 1,
    },
    {
      type: "order",
      instr: "Bilden Sie die Nominalgruppe mit Partizipialattribut.",
      words: ["die", "seit", "Jahren", "an", "Migräne", "leidenden", "Patienten"],
      alt: ["die an Migräne seit Jahren leidenden Patienten"],
    },
    {
      type: "fill",
      instr: "Partizip I oder II? Ergänzen Sie mit Endung.",
      prompt: "die ___ (zunehmen) Zahl der Allergien / die bei der Studie ___ (auftreten) Nebenwirkungen",
      answers: ["zunehmende", "aufgetretenen"],
    },
    {
      type: "mc",
      prompt: "Was bedeutet »evidenzbasiert«?",
      options: [
        "auf wissenschaftlichen Belegen beruhend",
        "offensichtlich und klar",
        "von Behörden genehmigt",
        "auf Erfahrung von Patienten beruhend",
      ],
      answer: 0,
    },
    {
      type: "listen",
      instr: "Wissenschaftsmagazin. Hören Sie das Interview und beantworten Sie die Fragen.",
      intro:
        "Die Sendung »Forschung aktuell« spricht mit der Pharmakologin Dr. Leonie Brandt über eine neue Migränestudie.",
      lines: [
        {
          s: "Moderator",
          t: "Frau Dr. Brandt, eine im Frühjahr veröffentlichte Studie hat in der Fachwelt großes Aufsehen erregt. Worum geht es?",
        },
        {
          s: "Leonie Brandt",
          t: "Es geht um einen Wirkstoff, der eigentlich gegen Bluthochdruck entwickelt wurde. Ein Team aus Heidelberg hat untersucht, ob er auch Migräneanfälle verhindern kann. An der Doppelblindstudie haben rund achthundert an chronischer Migräne leidende Patientinnen und Patienten teilgenommen. Die Hälfte bekam den Wirkstoff, die andere Hälfte ein Placebo.",
        },
        {
          s: "Moderator",
          t: "Und das Ergebnis?",
        },
        {
          s: "Leonie Brandt",
          t: "In der Wirkstoffgruppe ging die Zahl der Migränetage im Durchschnitt um vierzig Prozent zurück, in der Placebogruppe um fünfzehn Prozent. Das ist statistisch signifikant. Besonders interessant ist, dass das Medikament bereits seit Jahrzehnten zugelassen und sehr günstig ist.",
        },
        {
          s: "Moderator",
          t: "Das klingt fast zu schön, um wahr zu sein. Wo ist der Haken?",
        },
        {
          s: "Leonie Brandt",
          t: "Es gibt einige noch zu klärende Fragen. Erstens traten bei etwa zwölf Prozent der Probanden Nebenwirkungen auf, vor allem Schwindel und Müdigkeit. Zweitens dauerte die Studie nur sechs Monate. Über die Langzeitwirkung wissen wir also wenig. Und drittens hat die Therapie nicht bei allen gleich gut angeschlagen. Bei etwa einem Drittel der Teilnehmenden zeigte sich praktisch keine Wirkung.",
        },
        {
          s: "Moderator",
          t: "Sollten Betroffene jetzt ihre Ärztin um ein Rezept bitten?",
        },
        {
          s: "Leonie Brandt",
          t: "Ich warne vor voreiligen Schlüssen. Es handelt sich um eine einzelne Studie. Bevor die Fachgesellschaften ihre Leitlinien ändern, muss das Ergebnis von einem unabhängigen Team bestätigt werden. Eine solche Folgestudie ist bereits geplant. Wer unter Migräne leidet, sollte mit dem behandelnden Arzt sprechen, aber keine falschen Hoffnungen haben.",
        },
        {
          s: "Moderator",
          t: "Warum hat bisher niemand an diesen Wirkstoff gedacht?",
        },
        {
          s: "Leonie Brandt",
          t: "Weil sich mit einem alten, patentfreien Medikament kaum Geld verdienen lässt. Für die Pharmaindustrie lohnt sich eine teure Studie nicht. Diese hier wurde mit öffentlichen Mitteln finanziert. Das zeigt, wie wichtig unabhängige Forschung ist. Ich hoffe, dass diese Studie auch in dieser Hinsicht ein Signal setzt.",
        },
      ],
      questions: [
        {
          q: "Wofür wurde der Wirkstoff ursprünglich entwickelt?",
          options: ["Gegen Migräne.", "Gegen Bluthochdruck.", "Gegen Schlafstörungen.", "Gegen Allergien."],
          answer: 1,
        },
        {
          q: "Um wie viel ging die Zahl der Migränetage in der Wirkstoffgruppe zurück?",
          options: ["Um fünfzehn Prozent.", "Um zwölf Prozent.", "Um vierzig Prozent.", "Um ein Drittel."],
          answer: 2,
        },
        {
          q: "Welche Nebenwirkungen werden genannt?",
          options: [
            "Kopfschmerzen und Übelkeit.",
            "Schwindel und Müdigkeit.",
            "Schlaflosigkeit.",
            "Es wurden keine Nebenwirkungen beobachtet.",
          ],
          answer: 1,
        },
        {
          q: "Warum ist über die Langzeitwirkung wenig bekannt?",
          options: [
            "Weil die Studie nur sechs Monate dauerte.",
            "Weil zu wenige Patienten teilnahmen.",
            "Weil die Daten nicht veröffentlicht wurden.",
            "Weil das Medikament neu ist.",
          ],
          answer: 0,
        },
        {
          q: "Was rät Dr. Brandt Betroffenen?",
          options: [
            "Sofort ein Rezept zu verlangen.",
            "Mit dem behandelnden Arzt zu sprechen, ohne falsche Hoffnungen.",
            "Auf die Folgestudie zu verzichten.",
            "Das Medikament im Ausland zu kaufen.",
          ],
          answer: 1,
        },
        {
          q: "Warum hat die Pharmaindustrie diese Studie nicht finanziert?",
          options: [
            "Weil der Wirkstoff zu gefährlich ist.",
            "Weil sich mit einem patentfreien Medikament kaum Geld verdienen lässt.",
            "Weil die Ethikkommission sie abgelehnt hat.",
            "Weil Migräne zu selten ist.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Die im Frühjahr veröffentlichte Studie wirft einige noch zu klärende Fragen zur Langzeitwirkung des Medikaments auf.",
    },
  ],
};

export default lesson;
