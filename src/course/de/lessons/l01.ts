import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 1,
  title: "Was wäre, wenn …",
  grammar: "Konjunktiv II",
  theme: "Arbeit und Lebensentwürfe",
  slides: [
    {
      title: "Lektion 1: Was wäre, wenn …",
      html: "<p>In dieser Lektion wiederholen und vertiefen Sie den <b>Konjunktiv II</b>. Thema sind Arbeit, Karriere und die Frage, wie man leben möchte.</p><ul><li><b>würde</b> + Infinitiv und die synthetischen Formen (<i>wäre, hätte, käme, wüsste</i>)</li><li>irreale Bedingungen, mit und ohne <b>wenn</b></li><li>der Konjunktiv II der Vergangenheit, auch mit Modalverben</li><li>irreale Wünsche und Vergleiche mit <b>als ob</b> und <b>als</b></li><li>Höflichkeit und Ratschläge</li></ul><div class='tip'>Auf C1-Niveau geht es weniger um die Formen als um die richtige Wahl: Wann klingt <i>käme</i> natürlich, wann <i>würde kommen</i>?</div>",
    },
    {
      title: "Die Formen",
      html: "<p>Die <b>synthetische Form</b> wird vom Präteritum abgeleitet. Starke Verben bekommen oft einen Umlaut und die Endung <b>-e</b>.</p><div class='tbl'><table><thead><tr><th>Infinitiv</th><th>Präteritum</th><th>Konjunktiv II</th></tr></thead><tbody><tr><td>sein</td><td>war</td><td><span data-say>wäre</span></td></tr><tr><td>haben</td><td>hatte</td><td><span data-say>hätte</span></td></tr><tr><td>werden</td><td>wurde</td><td><span data-say>würde</span></td></tr><tr><td>können</td><td>konnte</td><td><span data-say>könnte</span></td></tr><tr><td>wissen</td><td>wusste</td><td><span data-say>wüsste</span></td></tr><tr><td>kommen</td><td>kam</td><td><span data-say>käme</span></td></tr><tr><td>gehen</td><td>ging</td><td><span data-say>ginge</span></td></tr><tr><td>geben</td><td>gab</td><td><span data-say>gäbe</span></td></tr><tr><td>brauchen</td><td>brauchte</td><td><span data-say>bräuchte</span></td></tr></tbody></table></div><p>Die Endungen: ich wäre, du wär<b>est</b>, er wäre, wir wär<b>en</b>, ihr wär<b>et</b>, sie wär<b>en</b>.</p>",
    },
    {
      title: "Synthetisch oder mit würde?",
      html: "<ul><li><b>Immer synthetisch:</b> sein, haben und die Modalverben. Niemand sagt <i>ich würde sein</i> oder <i>ich würde können</i>.</li><li><b>Oft synthetisch</b>, vor allem geschrieben: häufige starke Verben wie <i>käme, ginge, gäbe, wüsste, ließe, bliebe, fände</i>.</li><li><b>Mit würde:</b> alle anderen Verben, besonders die schwachen. Ihr Konjunktiv II klingt genau wie das Präteritum: <i>wenn ich arbeitete</i> ist mehrdeutig, also <i>wenn ich arbeiten würde</i>.</li></ul><div class='ex'><p><span class='pt' data-say>Wenn es eine bessere Lösung gäbe, würden wir sie umsetzen.</span></p><p><span class='pt' data-say>Ich wüsste nicht, was ich ohne meine Arbeit tun würde.</span></p></div><div class='tip'>Veraltet oder sehr gehoben klingen Formen wie <i>hülfe, stürbe, empföhle</i>. Hier ist <i>würde</i> + Infinitiv die bessere Wahl.</div>",
    },
    {
      title: "Irreale Bedingungen",
      html: "<p>Der Konjunktiv II beschreibt, was <b>nicht der Fall ist</b>, aber sein könnte.</p><div class='ex'><p><span class='pt' data-say>Wenn ich mehr Zeit hätte, würde ich ein Ehrenamt übernehmen.</span></p><p><span class='pt' data-say>Hätte ich mehr Zeit, würde ich ein Ehrenamt übernehmen.</span></p></div><p>Ohne <b>wenn</b> steht das Verb an erster Stelle. Das ist typisch für die Schriftsprache und für gehobenes Sprechen.</p><p>Die Bedingung kann auch in einer Präposition oder einem Adverb stecken:</p><div class='ex'><p><span class='pt' data-say>Ohne die Unterstützung meiner Familie hätte ich das nicht geschafft.</span></p><p><span class='pt' data-say>Ich musste das Geld verdienen, sonst hätte ich studiert.</span></p></div>",
    },
    {
      title: "Konjunktiv II der Vergangenheit",
      html: "<p><b>hätte / wäre</b> + Partizip II: Was in der Vergangenheit hätte passieren können, aber nicht passiert ist.</p><div class='ex'><p><span class='pt' data-say>Wenn ich damals das Angebot angenommen hätte, wäre ich nach Hamburg gezogen.</span></p></div><p>Mit Modalverb entsteht ein <b>Doppelinfinitiv</b>:</p><div class='ex'><p><span class='pt' data-say>Ich hätte früher kündigen sollen.</span></p><p><span class='pt' data-say>Sie hätte die Stelle antreten können.</span></p></div><p>Im Nebensatz steht <b>hätte</b> vor dem Doppelinfinitiv, nicht am Ende:</p><div class='ex'><p><span class='pt' data-say>Mir ist klar, dass ich früher hätte kündigen sollen.</span></p></div>",
    },
    {
      title: "Irreale Wünsche",
      html: "<p>Wünsche, die sich (noch) nicht erfüllen, bekommen meistens eine Partikel: <b>doch, nur, bloß</b>.</p><div class='ex'><p><span class='pt' data-say>Wenn ich doch nur weniger Überstunden machen müsste!</span></p><p><span class='pt' data-say>Hätte ich bloß nicht so lange gezögert!</span></p><p><span class='pt' data-say>Ich wünschte, ich könnte mir eine Auszeit nehmen.</span></p></div><div class='tip'><i>Ich wünschte</i> (Konjunktiv II) drückt einen irrealen Wunsch aus. <i>Ich wünsche mir, dass …</i> (Indikativ) einen realen.</div>",
    },
    {
      title: "Irreale Vergleiche: als ob, als",
      html: "<p>Nach <b>als ob / als wenn</b> steht das Verb am Ende. Nach <b>als</b> allein steht es direkt dahinter.</p><div class='ex'><p><span class='pt' data-say>Er tut so, als ob er die ganze Firma allein leiten würde.</span></p><p><span class='pt' data-say>Er tut so, als würde er die ganze Firma allein leiten.</span></p><p><span class='pt' data-say>Sie sah aus, als hätte sie seit Tagen nicht geschlafen.</span></p></div><div class='tip'>In der Presse finden Sie nach <i>als ob</i> auch den Konjunktiv I (<i>als sei er der Chef</i>). Das lernen Sie in Einheit 4.</div>",
    },
    {
      title: "Höflich bitten, vorsichtig raten",
      html: "<p>Der Konjunktiv II macht Bitten und Ratschläge weicher.</p><div class='ex'><p><span class='pt' data-say>Hätten Sie kurz Zeit für ein Gespräch?</span></p><p><span class='pt' data-say>Könnten Sie mir die Unterlagen bis Freitag schicken?</span></p><p><span class='pt' data-say>An Ihrer Stelle würde ich das Angebot annehmen.</span></p><p><span class='pt' data-say>Es wäre sinnvoll, wenn wir die Aufgaben neu verteilen würden.</span></p><p><span class='pt' data-say>Sie sollten sich eine Pause gönnen.</span></p></div><div class='tip'><b>Register:</b> <i>Würden Sie bitte …</i> ist höflich, <i>Wären Sie so freundlich, …</i> sehr formell. <i>Kannst du mal …</i> ist alltäglich und direkt.</div>",
    },
  ],
  vocab: [
    { group: "Arbeit und Lebensentwürfe", term: "der Lebensentwurf", gloss: "life plan, vision of how to live" },
    { group: "Arbeit und Lebensentwürfe", term: "die Selbstverwirklichung", gloss: "self-fulfilment" },
    {
      group: "Arbeit und Lebensentwürfe",
      term: "die Vereinbarkeit von Familie und Beruf",
      gloss: "balancing family and work",
    },
    { group: "Arbeit und Lebensentwürfe", term: "die Auszeit", gloss: "time out, break" },
    { group: "Arbeit und Lebensentwürfe", term: "das Sabbatjahr", gloss: "sabbatical year" },
    { group: "Arbeit und Lebensentwürfe", term: "der Quereinsteiger", gloss: "career changer (from another field)" },
    { group: "Arbeit und Lebensentwürfe", term: "die Aufstiegschance", gloss: "promotion prospect" },
    { group: "Arbeit und Lebensentwürfe", term: "die Arbeitsbelastung", gloss: "workload" },
    { group: "Arbeit und Lebensentwürfe", term: "der Leistungsdruck", gloss: "pressure to perform" },
    { group: "Arbeit und Lebensentwürfe", term: "die Festanstellung", gloss: "permanent position" },
    { group: "Arbeit und Lebensentwürfe", term: "das Ehrenamt", gloss: "voluntary (unpaid) work" },
    { group: "Arbeit und Lebensentwürfe", term: "die Erwerbstätigkeit", gloss: "gainful employment (formal)" },
    {
      group: "Kollokationen",
      term: "eine Entscheidung treffen",
      gloss: "to make a decision",
      example: "Diese Entscheidung hat sie ganz allein getroffen.",
    },
    {
      group: "Kollokationen",
      term: "Bilanz ziehen",
      gloss: "to take stock",
      example: "Nach zehn Jahren im Beruf zieht er Bilanz.",
    },
    {
      group: "Kollokationen",
      term: "ein Risiko eingehen",
      gloss: "to take a risk",
      example: "Wer sich selbstständig macht, geht ein Risiko ein.",
    },
    {
      group: "Kollokationen",
      term: "einen Beruf ausüben",
      gloss: "to practise a profession",
      example: "Sie übt ihren Beruf seit zwanzig Jahren aus.",
    },
    {
      group: "Kollokationen",
      term: "eine Stelle antreten",
      gloss: "to take up a position",
      example: "Er tritt die neue Stelle im Mai an.",
    },
    {
      group: "Kollokationen",
      term: "Überstunden machen",
      gloss: "to work overtime",
      example: "In der Saison machen alle Überstunden.",
    },
    {
      group: "Kollokationen",
      term: "sich eine Auszeit nehmen",
      gloss: "to take a break",
      example: "Nach dem Projekt nehme ich mir eine Auszeit.",
    },
    {
      group: "Kollokationen",
      term: "einen Neuanfang wagen",
      gloss: "to dare to start over",
      example: "Mit fünfzig hat sie einen Neuanfang gewagt.",
    },
    {
      group: "Kollokationen",
      term: "sich selbstständig machen",
      gloss: "to become self-employed",
      example: "Er hat sich als Tischler selbstständig gemacht.",
    },
    {
      group: "Kollokationen",
      term: "Wurzeln schlagen",
      gloss: "to put down roots",
      example: "In Leipzig hat die Familie schnell Wurzeln geschlagen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich entscheiden für",
      gloss: "to decide on (+ Akk.)",
      example: "Sie hat sich für die Teilzeitstelle entschieden.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "verzichten auf",
      gloss: "to do without (+ Akk.)",
      example: "Für mehr Freizeit verzichtet er auf einen Teil des Gehalts.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "träumen von",
      gloss: "to dream of (+ Dat.)",
      example: "Viele träumen von einem eigenen Café.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zweifeln an",
      gloss: "to doubt (+ Dat.)",
      example: "Sie zweifelte nie an ihrer Entscheidung.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich sehnen nach",
      gloss: "to long for (+ Dat.)",
      example: "Er sehnt sich nach mehr Ruhe.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "neigen zu",
      gloss: "to tend to (+ Dat.)",
      example: "Ich neige dazu, zu viel zu arbeiten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich ärgern über",
      gloss: "to be annoyed about (+ Akk.)",
      example: "Sie ärgert sich über die vielen Meetings.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "hadern mit",
      gloss: "to struggle to accept (+ Dat., gehoben)",
      example: "Lange haderte er mit seiner Berufswahl.",
    },
    { group: "Register", term: "kündigen", gloss: "to hand in one's notice (neutral)" },
    { group: "Register", term: "den Job hinschmeißen", gloss: "to chuck in one's job (ugs.)" },
    {
      group: "Register",
      term: "aus dem Berufsleben ausscheiden",
      gloss: "to retire, leave working life (gehoben)",
    },
    { group: "Register", term: "malochen", gloss: "to slog, graft (ugs.)" },
    { group: "Register", term: "die Kohle", gloss: "money, dosh (ugs.)" },
    { group: "Register", term: "der Verdienst", gloss: "earnings (neutral)" },
    { group: "Register", term: "ausgebrannt sein", gloss: "to be burnt out" },
    { group: "Register", term: "aussteigen", gloss: "to drop out (of a career or society, ugs.)" },
    { group: "Register", term: "der Aussteiger", gloss: "dropout, someone who left the rat race" },
    { group: "Register", term: "bereuen", gloss: "to regret" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Wenn ich mehr Geld ___, würde ich ein Sabbatjahr machen.",
      options: ["hatte", "hätte", "habe", "haben würde"],
      answer: 1,
      explain: "<i>haben</i> bildet den Konjunktiv II immer synthetisch: <b>hätte</b>.",
    },
    {
      type: "conj",
      instr: "Bilden Sie die synthetische Form des Konjunktivs II.",
      verb: "sein, haben, können, wissen, kommen, geben",
      tense: "Konjunktiv II",
      forms: {
        "ich (sein)": "wäre",
        "du (haben)": "hättest",
        "er (können)": "könnte",
        "wir (wissen)": "wüssten",
        "ihr (kommen)": ["kämet", "kämt"],
        "es (geben)": "gäbe",
      },
    },
    {
      type: "fill",
      prompt: "Hätte ich das früher gewusst, ___ ich anders entschieden.",
      answers: ["hätte"],
      explain: "Konjunktiv II der Vergangenheit: <i>entscheiden</i> bildet das Perfekt mit <i>haben</i>.",
    },
    {
      type: "fill",
      instr: "Formen Sie die Sätze in eine irreale Bedingung um.",
      prompt: "Ich habe keine Zeit. Deshalb kann ich nicht mitkommen. → Wenn ich Zeit ___, ___ ich mitkommen.",
      answers: ["hätte", "könnte"],
    },
    {
      type: "mc",
      prompt: "Mir ist inzwischen klar, dass ich früher ___.",
      options: ["hätte kündigen sollen", "kündigen hätte sollen", "kündigen sollen hätte", "hätte gekündigt sollen"],
      answer: 0,
      explain:
        "Beim Doppelinfinitiv steht <b>hätte</b> im Nebensatz vor den beiden Infinitiven: <i>dass ich früher hätte kündigen sollen</i>.",
    },
    {
      type: "order",
      prompt: "Irrealer Vergleich",
      words: ["Er", "tut", "so,", "als", "ob", "er", "alles", "besser", "wüsste."],
    },
    {
      type: "fill",
      prompt: "Sie sah aus, als ___ sie die ganze Nacht nicht geschlafen.",
      answers: ["hätte"],
      explain: "Nach <b>als</b> (ohne <i>ob</i>) folgt direkt das Verb.",
    },
    {
      type: "match",
      instr: "Welches Verb passt? Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Bilanz", "ziehen"],
        ["ein Risiko", "eingehen"],
        ["eine Entscheidung", "treffen"],
        ["einen Beruf", "ausüben"],
        ["eine Stelle", "antreten"],
        ["Wurzeln", "schlagen"],
      ],
    },
    {
      type: "mc",
      prompt: "Welcher Satz passt in ein formelles Kündigungsschreiben?",
      options: [
        "Ich schmeiß den Job hin.",
        "Hiermit kündige ich mein Arbeitsverhältnis fristgerecht zum 31. März.",
        "Ich hab keinen Bock mehr auf die Maloche.",
        "Tschüss, ich bin dann mal weg.",
      ],
      answer: 1,
      explain: "<i>hinschmeißen, Bock haben, Maloche</i> sind umgangssprachlich.",
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Er hat sich schließlich ___ ein Sabbatjahr entschieden und ___ einen Teil seines Gehalts verzichtet.",
      answers: ["für", "auf"],
    },
    {
      type: "mc",
      prompt: "Sie möchten Ihre Chefin höflich um ein Gespräch bitten. Was passt am besten?",
      options: [
        "Haben Sie Zeit? Ich muss mit Ihnen reden.",
        "Sie hatten diese Woche Zeit für ein Gespräch.",
        "Hätten Sie diese Woche kurz Zeit für ein Gespräch?",
        "Würden Sie Zeit gehabt haben?",
      ],
      answer: 2,
    },
    {
      type: "fill",
      prompt: "Wenn ich doch nur nicht so viele Überstunden machen ___!",
      answers: ["müsste"],
      hint: "Modalverb: müssen",
    },
    {
      type: "order",
      instr: "Bilden Sie den Bedingungssatz ohne »wenn«.",
      words: ["Hätte", "ich", "mehr", "Mut,", "würde", "ich", "mich", "selbstständig", "machen."],
    },
    {
      type: "fill",
      prompt: "An Ihrer Stelle ___ ich das Angebot annehmen. Es ___ schade, wenn Sie diese Chance verpassen ___.",
      answers: ["würde", "wäre", "würden"],
    },
    {
      type: "listen",
      instr: "Radiointerview. Hören Sie das Gespräch und beantworten Sie die Fragen.",
      intro: "Aus der Sendung »Lebenswege«: Eine ehemalige Unternehmensberaterin erzählt, warum sie ausgestiegen ist.",
      lines: [
        {
          s: "Moderator",
          t: "Herzlich willkommen bei »Lebenswege«. Mein Gast heute ist Katrin Brandt. Sie war zwölf Jahre lang Unternehmensberaterin in Frankfurt und betreibt heute eine kleine Gärtnerei in der Uckermark. Frau Brandt, wie kam es zu diesem Schritt?",
        },
        {
          s: "Katrin Brandt",
          t: "Ehrlich gesagt war das kein plötzlicher Entschluss. Ich habe jahrelang sechzig, manchmal siebzig Stunden pro Woche gearbeitet. Ich war ständig unterwegs, und irgendwann habe ich gemerkt, dass ich nur noch funktioniere. Wenn mich damals jemand gefragt hätte, was mir Freude macht, hätte ich keine Antwort gewusst.",
        },
        {
          s: "Moderator",
          t: "Gab es einen Moment, in dem Ihnen das klar wurde?",
        },
        {
          s: "Katrin Brandt",
          t: "Ja, den gab es. Ich saß an einem Sonntagabend am Flughafen, mein Flug hatte Verspätung, und ich habe mir vorgestellt, ich würde in zwanzig Jahren immer noch dort sitzen. Das war ein seltsames Gefühl. Am nächsten Tag habe ich mit meiner Chefin gesprochen und um ein Sabbatjahr gebeten.",
        },
        {
          s: "Moderator",
          t: "Und das wurde Ihnen gewährt?",
        },
        {
          s: "Katrin Brandt",
          t: "Erstaunlicherweise ja. In dieser Zeit habe ich bei einer Bekannten auf dem Land mitgearbeitet, die Gemüse und Kräuter anbaut. Ich hätte nie gedacht, dass mir körperliche Arbeit so guttun würde. Nach dem Jahr bin ich nicht mehr zurückgekehrt.",
        },
        {
          s: "Moderator",
          t: "Viele Hörerinnen und Hörer träumen von so einem Neuanfang, aber sie trauen sich nicht. Was würden Sie ihnen raten?",
        },
        {
          s: "Katrin Brandt",
          t: "Ich würde niemandem raten, einfach alles hinzuschmeißen. Ich hatte Ersparnisse, und ohne die hätte ich das Risiko nicht eingehen können. Außerdem verdiene ich heute vielleicht ein Drittel von dem, was ich früher verdient habe. Man sollte ehrlich Bilanz ziehen: Worauf kann ich verzichten, und worauf nicht?",
        },
        {
          s: "Moderator",
          t: "Bereuen Sie manchmal etwas?",
        },
        {
          s: "Katrin Brandt",
          t: "Bereuen ist zu viel gesagt. Manchmal wünschte ich, ich hätte den Schritt früher gewagt. Und im Winter, wenn es um vier Uhr dunkel ist und das Gewächshaus repariert werden muss, denke ich auch mal: Wäre ich doch in meinem warmen Büro geblieben! Aber das hält nie lange an.",
        },
      ],
      questions: [
        {
          q: "Was hat Frau Brandt früher beruflich gemacht?",
          options: [
            "Sie war Gärtnerin.",
            "Sie war Unternehmensberaterin.",
            "Sie war Pilotin.",
            "Sie war Journalistin.",
          ],
          answer: 1,
        },
        {
          q: "Wie beschreibt sie ihre Entscheidung auszusteigen?",
          options: [
            "Als spontane Reaktion auf eine Kündigung.",
            "Als Entschluss, der langsam gewachsen ist.",
            "Als Idee ihrer Chefin.",
            "Als Folge einer Krankheit.",
          ],
          answer: 1,
        },
        {
          q: "Was geschah am Flughafen?",
          options: [
            "Sie verpasste ihren Flug zu einem wichtigen Kunden.",
            "Sie traf eine Bekannte, die eine Gärtnerei hat.",
            "Sie stellte sich vor, wie ihr Leben in zwanzig Jahren aussehen würde.",
            "Sie bekam einen Anruf von ihrer Chefin.",
          ],
          answer: 2,
        },
        {
          q: "Was hat sie im Sabbatjahr überrascht?",
          options: [
            "Dass ihr körperliche Arbeit guttat.",
            "Dass sie ihre Arbeit vermisste.",
            "Dass das Landleben so teuer ist.",
            "Dass sie schnell eine Festanstellung fand.",
          ],
          answer: 0,
        },
        {
          q: "Welchen Rat gibt sie Menschen, die aussteigen möchten?",
          options: [
            "Sofort zu kündigen, bevor man es sich anders überlegt.",
            "Zuerst ehrlich zu prüfen, worauf man verzichten kann.",
            "Nur mit einem Partner aufs Land zu ziehen.",
            "Auf keinen Fall weniger zu verdienen.",
          ],
          answer: 1,
        },
        {
          q: "Wie steht sie heute zu ihrer Entscheidung?",
          options: [
            "Sie bereut sie sehr.",
            "Sie plant, ins Büro zurückzukehren.",
            "Sie hat kurze Zweifel, ist aber im Grunde zufrieden.",
            "Sie hat nie auch nur einen Moment gezweifelt.",
          ],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Hätte ich damals gewusst, wie viel Freiheit mir die Auszeit geben würde, hätte ich diesen Schritt schon viel früher gewagt.",
      hint: "Ein Satz mit zwei Kommas.",
    },
  ],
};

export default lesson;
