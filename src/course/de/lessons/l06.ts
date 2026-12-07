import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 6,
  title: "Nachdem alles anders wurde",
  grammar: "Temporale Konnektoren",
  theme: "Biografien und Migration",
  slides: [
    {
      title: "Lektion 6: Nachdem alles anders wurde",
      html: "<p>Wer eine Lebensgeschichte erzählt, braucht präzise Zeitverhältnisse. In dieser Lektion geht es um:</p><ul><li><b>als, wenn, wann</b></li><li><b>nachdem</b> und die Zeitenfolge</li><li><b>bevor, bis, seit(dem), sobald, solange, während</b></li><li>Konnektoren, Präpositionen und Adverbien mit derselben Bedeutung</li><li>gehobene Varianten: <i>ehe, kaum dass, zuvor</i></li></ul><div class='tip'>Thema sind Biografien: Auswandern, Ankommen und die Frage, wo man zu Hause ist.</div>",
    },
    {
      title: "als, wenn, wann",
      html: "<ul><li><b>als</b>: ein einmaliges Ereignis oder ein Zeitraum in der Vergangenheit</li><li><b>wenn</b>: wiederholt (<i>immer wenn</i>), Gegenwart oder Zukunft</li><li><b>wann</b>: nur in Fragen, auch in indirekten</li></ul><div class='ex'><p><span class='pt' data-say>Als ich 2015 nach Wien kam, sprach ich kein Wort Deutsch.</span></p><p><span class='pt' data-say>Immer wenn ich meine Eltern besuchte, kochte meine Mutter Pierogi.</span></p><p><span class='pt' data-say>Wenn ich in Rente bin, gehe ich vielleicht zurück.</span></p><p><span class='pt' data-say>Ich weiß nicht mehr genau, wann wir umgezogen sind.</span></p></div>",
    },
    {
      title: "nachdem und die Zeitenfolge",
      html: "<p>Der <b>nachdem</b>-Satz liegt zeitlich vor dem Hauptsatz. Darum steht er eine Zeitstufe früher.</p><div class='tbl'><table><thead><tr><th>nachdem-Satz</th><th>Hauptsatz</th></tr></thead><tbody><tr><td>Plusquamperfekt</td><td>Präteritum / Perfekt</td></tr><tr><td>Perfekt</td><td>Präsens / Futur</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Nachdem sie ihr Studium abgeschlossen hatte, zog sie nach Berlin.</span></p><p><span class='pt' data-say>Nachdem ich die Unterlagen eingereicht habe, warte ich auf die Antwort.</span></p></div><div class='tip'>Typischer Fehler: <i>Nachdem sie das Studium abschloss, …</i> Das Plusquamperfekt ist hier Pflicht.</div>",
    },
    {
      title: "bevor, bis, seit(dem), sobald, solange",
      html: "<div class='ex'><p><span class='pt' data-say>Bevor er auswanderte, verkaufte er sein Auto.</span></p><p><span class='pt' data-say>Wir warten, bis alle da sind.</span></p><p><span class='pt' data-say>Seitdem sie in Hamburg lebt, fährt sie Fahrrad.</span></p><p><span class='pt' data-say>Sobald die Aufenthaltserlaubnis da ist, unterschreibe ich den Vertrag.</span></p><p><span class='pt' data-say>Solange ich kein Visum habe, kann ich nicht arbeiten.</span></p></div><div class='tip'><b>seit(dem)</b> + Präsens bedeutet: Es dauert noch an. <i>Seit ich hier wohne, …</i> (nicht <i>Seit ich hier gewohnt habe</i>).</div>",
    },
    {
      title: "während: gleichzeitig oder im Gegensatz",
      html: "<p><b>während</b> hat zwei Bedeutungen:</p><div class='ex'><p><span class='pt' data-say>Während ich studierte, arbeitete ich nachts in einer Bäckerei.</span> (gleichzeitig)</p><p><span class='pt' data-say>Während ihr Bruder in Kanada blieb, kehrte sie nach Polen zurück.</span> (Gegensatz)</p></div><p>Als Präposition steht <b>während</b> mit Genitiv: <span class='pt' data-say>während des Studiums</span>.</p>",
    },
    {
      title: "Konnektor, Präposition, Adverb",
      html: "<div class='tbl'><table><thead><tr><th>Konnektor</th><th>Präposition</th><th>Adverb</th></tr></thead><tbody><tr><td>nachdem</td><td>nach + Dat.</td><td>danach, anschließend</td></tr><tr><td>bevor, ehe</td><td>vor + Dat.</td><td>vorher, zuvor</td></tr><tr><td>seit(dem)</td><td>seit + Dat.</td><td>seitdem</td></tr><tr><td>während</td><td>während + Gen.</td><td>währenddessen</td></tr><tr><td>als, wenn</td><td>bei + Dat.</td><td>da, dabei</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Als sie ankam, … → Bei ihrer Ankunft …</span></p><p><span class='pt' data-say>Sie studierte in Kiew. Danach zog sie nach Leipzig.</span></p></div><div class='tip'><i>nachdem</i> ist kein Adverb. Falsch: <i>Sie studierte. Nachdem zog sie um.</i></div>",
    },
    {
      title: "Register",
      html: "<ul><li><b>ehe</b> = bevor, etwas gehoben: <span class='pt' data-say>Ehe er sich versah, war er wieder zu Hause.</span></li><li><b>kaum dass</b> = sobald, gehoben und betont: <span class='pt' data-say>Kaum dass sie angekommen war, fand sie Arbeit.</span></li><li><b>zuvor</b> = vorher, eher schriftlich.</li><li>Umgangssprachlich: <i>in dem Moment, wo …</i> statt <i>als</i>; in Süddeutschland auch <i>nachdem</i> im Sinne von <i>weil</i>. Beides vermeiden Sie im formellen Text.</li></ul>",
    },
  ],
  vocab: [
    { group: "Biografien und Migration", term: "die Herkunft", gloss: "origin, background" },
    { group: "Biografien und Migration", term: "die Einwanderung", gloss: "immigration" },
    { group: "Biografien und Migration", term: "die Auswanderung", gloss: "emigration" },
    { group: "Biografien und Migration", term: "der Werdegang", gloss: "career path, development" },
    { group: "Biografien und Migration", term: "die Heimat", gloss: "home, homeland" },
    { group: "Biografien und Migration", term: "das Heimweh", gloss: "homesickness" },
    { group: "Biografien und Migration", term: "die Staatsangehörigkeit", gloss: "nationality, citizenship" },
    { group: "Biografien und Migration", term: "die Aufenthaltserlaubnis", gloss: "residence permit" },
    { group: "Biografien und Migration", term: "die Integration", gloss: "integration" },
    { group: "Biografien und Migration", term: "die Mehrsprachigkeit", gloss: "multilingualism" },
    { group: "Biografien und Migration", term: "die Anerkennung", gloss: "recognition (e.g. of qualifications)" },
    { group: "Biografien und Migration", term: "der Lebenslauf", gloss: "CV, life story" },
    {
      group: "Kollokationen",
      term: "Fuß fassen",
      gloss: "to gain a foothold, settle in",
      example: "In Hamburg hat sie schnell Fuß gefasst.",
    },
    {
      group: "Kollokationen",
      term: "sich einbürgern lassen",
      gloss: "to become a naturalised citizen",
      example: "Nach acht Jahren hat er sich einbürgern lassen.",
    },
    {
      group: "Kollokationen",
      term: "den Lebensunterhalt verdienen",
      gloss: "to earn a living",
      example: "Anfangs verdiente sie ihren Lebensunterhalt als Kellnerin.",
    },
    {
      group: "Kollokationen",
      term: "die Brücken hinter sich abbrechen",
      gloss: "to burn one's bridges",
      example: "Er wollte nicht alle Brücken hinter sich abbrechen.",
    },
    {
      group: "Kollokationen",
      term: "ein neues Kapitel aufschlagen",
      gloss: "to start a new chapter",
      example: "Mit dem Umzug schlug sie ein neues Kapitel auf.",
    },
    {
      group: "Kollokationen",
      term: "Anschluss finden",
      gloss: "to make friends, fit in",
      example: "Im Sportverein fand er schnell Anschluss.",
    },
    {
      group: "Kollokationen",
      term: "Abschied nehmen",
      gloss: "to say farewell",
      example: "Am Bahnhof nahm sie Abschied von ihrer Familie.",
    },
    {
      group: "Kollokationen",
      term: "die Weichen stellen",
      gloss: "to set the course",
      example: "Mit dieser Entscheidung stellte er die Weichen für seine Zukunft.",
    },
    {
      group: "Kollokationen",
      term: "auf eigenen Beinen stehen",
      gloss: "to stand on one's own two feet",
      example: "Mit zwanzig stand sie auf eigenen Beinen.",
    },
    {
      group: "Kollokationen",
      term: "sich durchschlagen",
      gloss: "to struggle through, get by",
      example: "Die ersten Jahre hat er sich mit Gelegenheitsjobs durchgeschlagen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "auswandern nach",
      gloss: "to emigrate to (+ Dat.)",
      example: "Ihre Großeltern sind nach Argentinien ausgewandert.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "stammen aus",
      gloss: "to come from (+ Dat.)",
      example: "Die Familie stammt aus Anatolien.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich erinnern an",
      gloss: "to remember (+ Akk.)",
      example: "An den ersten Winter erinnert sie sich genau.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich verabschieden von",
      gloss: "to say goodbye to (+ Dat.)",
      example: "Er verabschiedete sich von seinen Kollegen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich bewerben um",
      gloss: "to apply for (+ Akk.)",
      example: "Sie bewarb sich um ein Stipendium.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich einleben in",
      gloss: "to settle into (+ Akk.)",
      example: "Die Kinder haben sich gut in die neue Schule eingelebt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich zurechtfinden in",
      gloss: "to find one's way around (+ Dat.)",
      example: "In der Bürokratie findet man sich anfangs kaum zurecht.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zurückblicken auf",
      gloss: "to look back on (+ Akk.)",
      example: "Mit sechzig blickt er auf ein bewegtes Leben zurück.",
    },
    { group: "Zeitwörter und Register", term: "nachdem", gloss: "after (conjunction)" },
    { group: "Zeitwörter und Register", term: "sobald", gloss: "as soon as" },
    { group: "Zeitwörter und Register", term: "solange", gloss: "as long as" },
    { group: "Zeitwörter und Register", term: "seitdem", gloss: "since (then)" },
    { group: "Zeitwörter und Register", term: "ehe", gloss: "before (gehoben)" },
    { group: "Zeitwörter und Register", term: "kaum dass", gloss: "no sooner … than (gehoben)" },
    { group: "Zeitwörter und Register", term: "daraufhin", gloss: "thereupon, as a result" },
    { group: "Zeitwörter und Register", term: "zuvor", gloss: "previously, beforehand (schriftlich)" },
    { group: "Zeitwörter und Register", term: "inzwischen", gloss: "meanwhile, by now" },
    { group: "Zeitwörter und Register", term: "damals", gloss: "back then" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "___ ich 2015 nach Wien kam, sprach ich kein Wort Deutsch.",
      options: ["Wenn", "Als", "Wann", "Nachdem"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Immer ___ ich meine Familie besuche, merke ich, wie sehr sich alles verändert hat.",
      answers: ["wenn"],
    },
    {
      type: "mc",
      prompt: "Nachdem sie ihr Studium ___, zog sie nach Berlin.",
      options: ["abschloss", "abgeschlossen hatte", "abgeschlossen hat", "abschließt"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Nachdem er drei Jahre in Lyon gelebt ___, ___ er nach Deutschland zurück.",
      answers: ["hatte", "kehrte"],
      hint: "Plusquamperfekt, dann Präteritum von »zurückkehren«.",
    },
    {
      type: "mc",
      prompt: "Sie suchte sich sofort eine Wohnung, ___ sie die Aufenthaltserlaubnis bekommen hatte.",
      options: ["solange", "sobald", "bevor", "während"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ er in Deutschland lebt, hat er dreimal den Beruf gewechselt.",
      answers: [["Seit", "Seitdem"]],
    },
    {
      type: "mc",
      prompt: "Wir fangen erst an, ___ alle da sind.",
      options: ["seit", "solange", "wenn", "während"],
      answer: 2,
      explain: "<i>wenn</i> für ein Ereignis in der Zukunft. Auch <i>sobald</i> wäre möglich.",
    },
    {
      type: "fill",
      instr: "Ersetzen Sie den Nebensatz durch eine Präposition + Nomen.",
      prompt:
        "Als sie ankam, regnete es. → Bei ihrer ___ regnete es. / Nachdem er das Studium abgeschlossen hatte, … → Nach ___ des Studiums …",
      answers: ["Ankunft", "Abschluss"],
    },
    {
      type: "mc",
      prompt: "Sie studierte in Kiew. ___ zog sie nach Leipzig.",
      options: ["Nachdem", "Danach", "Als", "Bevor"],
      answer: 1,
      explain: "<i>nachdem</i> ist ein Konnektor (Verb am Ende). Als Adverb auf Position 1: <b>danach</b>.",
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Fuß", "fassen"],
        ["ein neues Kapitel", "aufschlagen"],
        ["die Weichen", "stellen"],
        ["Anschluss", "finden"],
        ["Abschied", "nehmen"],
        ["den Lebensunterhalt", "verdienen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Seine Familie stammt ___ Anatolien. Heute blickt er ___ ein bewegtes Leben zurück.",
      answers: ["aus", "auf"],
    },
    {
      type: "mc",
      prompt: "Welcher Konnektor klingt gehoben?",
      options: ["sobald", "kaum dass", "wenn", "als"],
      answer: 1,
    },
    {
      type: "order",
      words: ["Kaum", "dass", "sie", "angekommen", "war,", "fand", "sie", "Arbeit."],
    },
    {
      type: "fill",
      prompt: "___ ihr Bruder in Kanada blieb, kehrte sie nach Polen zurück.",
      answers: ["Während"],
      explain: "Hier drückt <i>während</i> einen Gegensatz aus.",
    },
    {
      type: "listen",
      instr: "Interview. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro: "In der Reihe »Angekommen?« erzählt die Ärztin Olena Kovalenko ihre Geschichte.",
      lines: [
        {
          s: "Moderator",
          t: "Frau Kovalenko, Sie haben in drei Ländern gelebt. Wo hat Ihre Geschichte angefangen?",
        },
        {
          s: "Olena Kovalenko",
          t: "In Charkiw. Dort bin ich aufgewachsen und habe Medizin studiert. Nachdem ich mein Studium abgeschlossen hatte, bekam ich ein Stipendium für Krakau. Ich dachte damals, ich bleibe ein Jahr. Am Ende waren es sechs.",
        },
        {
          s: "Moderator",
          t: "Was war in Polen anders, als Sie erwartet hatten?",
        },
        {
          s: "Olena Kovalenko",
          t: "Ehrlich gesagt, die Sprache. Ich dachte, Polnisch und Ukrainisch sind sich so ähnlich, das lernt man nebenbei. Aber solange ich nicht wirklich gut sprach, durfte ich nicht als Ärztin arbeiten. Also habe ich mich zwei Jahre lang als Pflegehelferin durchgeschlagen und abends gelernt.",
        },
        {
          s: "Moderator",
          t: "Und wie kamen Sie nach Deutschland?",
        },
        {
          s: "Olena Kovalenko",
          t: "Über die Liebe, ganz klassisch. Mein Mann ist Ingenieur und bekam eine Stelle in Stuttgart. Bevor wir umzogen, habe ich schon in Krakau einen Deutschkurs gemacht. Trotzdem war der Anfang hart. Die Anerkennung meines Abschlusses hat fast zwei Jahre gedauert. Während mein Mann vom ersten Tag an arbeiten konnte, saß ich zu Hause und füllte Formulare aus.",
        },
        {
          s: "Moderator",
          t: "Haben Sie je daran gedacht aufzugeben?",
        },
        {
          s: "Olena Kovalenko",
          t: "Jeden zweiten Tag. Aber sobald die Anerkennung da war, ging alles sehr schnell. Inzwischen arbeite ich seit fünf Jahren in einer Klinik in Esslingen, und seit letztem Jahr leite ich dort eine Station. Ehe ich mich versah, war ich diejenige, die neue Kolleginnen aus dem Ausland einarbeitet. Ich erzähle ihnen immer, dass die ersten zwei Jahre die schwersten sind, und dass man in dieser Zeit nicht alle Brücken hinter sich abbrechen sollte.",
        },
        {
          s: "Moderator",
          t: "Wo ist heute Ihre Heimat?",
        },
        {
          s: "Olena Kovalenko",
          t: "Das ist schwer zu sagen. Wenn ich in Charkiw bin, fühle ich mich ein bisschen deutsch, und wenn ich in Stuttgart bin, sehr ukrainisch. Meine Kinder sprechen drei Sprachen und finden diese Frage ziemlich langweilig. Vielleicht ist das die beste Antwort.",
        },
      ],
      questions: [
        {
          q: "Warum ging Frau Kovalenko nach Krakau?",
          options: [
            "Wegen ihres Mannes.",
            "Wegen eines Stipendiums.",
            "Weil sie dort Familie hatte.",
            "Weil sie Polnisch lernen wollte.",
          ],
          answer: 1,
        },
        {
          q: "Was hat sie in Polen unterschätzt?",
          options: ["Die Kosten.", "Die Sprache.", "Das Klima.", "Die Arbeitszeiten."],
          answer: 1,
        },
        {
          q: "Was tat sie, bevor sie als Ärztin arbeiten durfte?",
          options: [
            "Sie arbeitete als Pflegehelferin und lernte abends.",
            "Sie studierte noch einmal Medizin.",
            "Sie arbeitete als Übersetzerin.",
            "Sie kehrte in die Ukraine zurück.",
          ],
          answer: 0,
        },
        {
          q: "Was war in Deutschland das größte Hindernis?",
          options: [
            "Die Wohnungssuche.",
            "Die lange Anerkennung ihres Abschlusses.",
            "Fehlende Kinderbetreuung.",
            "Ihr Deutsch.",
          ],
          answer: 1,
        },
        {
          q: "Was macht sie heute beruflich?",
          options: [
            "Sie ist Pflegehelferin.",
            "Sie leitet eine Station in einer Klinik.",
            "Sie hat eine eigene Praxis.",
            "Sie ist Ingenieurin.",
          ],
          answer: 1,
        },
        {
          q: "Wie beantwortet sie die Frage nach ihrer Heimat?",
          options: [
            "Ihre Heimat ist eindeutig Deutschland.",
            "Sie fühlt sich vor allem in Polen zu Hause.",
            "Sie fühlt sich je nach Ort ein wenig anders zugehörig.",
            "Sie möchte die Frage nicht beantworten.",
          ],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Seitdem sie in Hamburg lebt, hat sie nicht nur Fuß gefasst, sondern auch zweimal den Beruf gewechselt.",
    },
  ],
};

export default lesson;
