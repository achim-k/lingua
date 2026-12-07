import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 3,
  title: "Das Viertel, in dem ich wohne",
  grammar: "Relativsätze",
  theme: "Stadt und Wohnen",
  slides: [
    {
      title: "Lektion 3: Das Viertel, in dem ich wohne",
      html: "<p>Relativsätze machen Texte dichter und genauer. In dieser Lektion geht es um:</p><ul><li>Relativpronomen in allen Kasus, auch <b>denen, dessen, deren</b></li><li>Präposition + Relativpronomen (<i>die Wohnung, in der …</i>)</li><li><b>wo</b> und <b>wo(r)-</b> + Präposition</li><li>Relativsätze mit <b>was</b> und <b>wer</b></li><li>die Stellung des Relativsatzes im Satz</li></ul><div class='tip'>Thema ist der Wohnungsmarkt in deutschen Städten: Mieten, Sanierung und die Frage, wem ein Viertel gehört.</div>",
    },
    {
      title: "Die Relativpronomen",
      html: "<div class='tbl'><table><thead><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr></thead><tbody><tr><td>Nom.</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Akk.</td><td>den</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dat.</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr><tr><td>Gen.</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr></tbody></table></div><p>Genus und Numerus kommen vom Bezugswort, der Kasus vom Verb im Relativsatz.</p><div class='ex'><p><span class='pt' data-say>Die Nachbarin, der ich meinen Schlüssel gegeben habe, ist verreist.</span></p><p><span class='pt' data-say>Die Mieter, denen gekündigt wurde, wehren sich vor Gericht.</span></p></div>",
    },
    {
      title: "Präposition + Relativpronomen",
      html: "<p>Die Präposition steht <b>vor</b> dem Relativpronomen und bestimmt seinen Kasus.</p><div class='ex'><p><span class='pt' data-say>Das ist das Viertel, in dem ich aufgewachsen bin.</span></p><p><span class='pt' data-say>Der Vermieter, mit dem wir gesprochen haben, war sehr freundlich.</span></p><p><span class='pt' data-say>Die Probleme, um die sich die Stadt kümmern muss, sind groß.</span></p></div><div class='tip'>Bei Verben mit Präposition wandert die Präposition nach vorn: <i>sich kümmern um</i> → <i>die Probleme, <b>um die</b> sich …</i></div>",
    },
    {
      title: "Genitiv: dessen und deren",
      html: "<p><b>dessen</b> bezieht sich auf maskuline und neutrale, <b>deren</b> auf feminine Wörter und den Plural. Das folgende Nomen hat keinen Artikel.</p><div class='ex'><p><span class='pt' data-say>Der Altbau, dessen Fassade unter Denkmalschutz steht, wird verkauft.</span></p><p><span class='pt' data-say>Die Vermieterin, deren Haus saniert wird, wohnt in München.</span></p><p><span class='pt' data-say>Das Haus, in dessen Keller früher ein Club war, ist jetzt ein Hotel.</span></p></div><div class='tip'>Ein Adjektiv nach <i>dessen / deren</i> wird stark dekliniert: <i>die Mieter, deren <b>alter</b> Vertrag ausläuft</i>.</div>",
    },
    {
      title: "wo, wohin, woher und wo(r)- + Präposition",
      html: "<p>Bei Orten ist <b>wo</b> eine Alternative zu <i>in dem / in der</i>:</p><div class='ex'><p><span class='pt' data-say>In der Straße, wo ich früher gewohnt habe, gibt es jetzt nur noch Cafés.</span></p><p><span class='pt' data-say>Sie zieht nach Leipzig, wohin auch ihre Schwester gezogen ist.</span></p></div><p>Bezieht sich der Relativsatz auf den <b>ganzen Satz</b>, steht <b>wo(r)-</b> + Präposition:</p><div class='ex'><p><span class='pt' data-say>Die Mieten sind stark gestiegen, worüber sich viele Anwohner ärgern.</span></p><p><span class='pt' data-say>Das Haus wird abgerissen, wogegen die Nachbarschaft protestiert.</span></p></div>",
    },
    {
      title: "Relativsätze mit was",
      html: "<p><b>was</b> steht nach:</p><ul><li><b>alles, nichts, etwas, vieles, manches, einiges</b>: <span class='pt' data-say>Das ist alles, was ich weiß.</span></li><li>nominalisierten Superlativen: <span class='pt' data-say>Das ist das Beste, was uns passieren konnte.</span></li><li>einem ganzen Satz: <span class='pt' data-say>Er zieht aufs Land, was ich sehr schade finde.</span></li></ul><div class='tip'>Nach <i>das</i> + Nomen steht <i>das</i>, nicht <i>was</i>: <i>das Haus, <b>das</b> ich gekauft habe</i>. Und <i>was</i> mit Präposition wird zu <b>wo(r)-</b>: <i>nichts, <b>worüber</b> ich mich beschweren könnte</i>.</div>",
    },
    {
      title: "Relativsätze mit wer",
      html: "<p><b>wer … (der)</b> bedeutet <i>jede Person, die …</i>. Typisch für Sprichwörter, Regeln und Kommentare.</p><div class='ex'><p><span class='pt' data-say>Wer hier eine Wohnung sucht, braucht viel Geduld.</span></p><p><span class='pt' data-say>Wer sich nicht wehrt, der wird verdrängt.</span></p><p><span class='pt' data-say>Wem die Miete zu hoch ist, dem bleibt oft nur der Umzug.</span></p></div><p>Haben beide Teile verschiedene Kasus, muss das Demonstrativpronomen stehen (<i>Wem …, dem …</i>). Bei gleichem Kasus kann es entfallen.</p>",
    },
    {
      title: "Wohin mit dem Relativsatz?",
      html: "<p>Normalerweise steht der Relativsatz direkt nach seinem Bezugswort. Ist der Rest des Satzes kurz, wird er oft ins <b>Nachfeld</b> gestellt. So wartet niemand lange auf das Verb.</p><div class='ex'><p><span class='pt' data-say>Ich habe die Wohnung, die du mir empfohlen hast, gestern besichtigt.</span></p><p><span class='pt' data-say>Ich habe gestern die Wohnung besichtigt, die du mir empfohlen hast.</span></p></div><div class='tip'><b>Stil:</b> Zwei verschachtelte Relativsätze sind auf C1-Niveau korrekt, aber schwer zu lesen. Teilen Sie lieber in zwei Sätze.</div>",
    },
  ],
  vocab: [
    { group: "Stadt und Wohnen", term: "der Wohnungsmarkt", gloss: "housing market" },
    { group: "Stadt und Wohnen", term: "die Kaltmiete", gloss: "basic rent (without heating and bills)" },
    { group: "Stadt und Wohnen", term: "die Nebenkosten", gloss: "service charges, bills (plural)" },
    { group: "Stadt und Wohnen", term: "die Mietpreisbremse", gloss: "rent cap" },
    { group: "Stadt und Wohnen", term: "die Gentrifizierung", gloss: "gentrification" },
    { group: "Stadt und Wohnen", term: "die Verdrängung", gloss: "displacement (of residents)" },
    { group: "Stadt und Wohnen", term: "die Sanierung", gloss: "renovation, refurbishment" },
    { group: "Stadt und Wohnen", term: "der Leerstand", gloss: "vacancy, empty properties" },
    { group: "Stadt und Wohnen", term: "der Altbau", gloss: "old building (typically pre-1949)" },
    { group: "Stadt und Wohnen", term: "die Eigentumswohnung", gloss: "owner-occupied flat, condo" },
    { group: "Stadt und Wohnen", term: "das Bauvorhaben", gloss: "building project" },
    { group: "Stadt und Wohnen", term: "der Zuzug", gloss: "influx (of new residents)" },
    {
      group: "Kollokationen",
      term: "Wohnraum schaffen",
      gloss: "to create housing",
      example: "Die Stadt will bis 2030 bezahlbaren Wohnraum schaffen.",
    },
    {
      group: "Kollokationen",
      term: "Eigenbedarf anmelden",
      gloss: "to claim the flat for one's own use (landlord)",
      example: "Der Vermieter hat Eigenbedarf angemeldet.",
    },
    {
      group: "Kollokationen",
      term: "die Miete erhöhen",
      gloss: "to raise the rent",
      example: "Die Miete wurde zum dritten Mal erhöht.",
    },
    {
      group: "Kollokationen",
      term: "einen Mietvertrag abschließen",
      gloss: "to sign a tenancy agreement",
      example: "Wir haben den Mietvertrag auf zwei Jahre abgeschlossen.",
    },
    {
      group: "Kollokationen",
      term: "ein Viertel aufwerten",
      gloss: "to upgrade a neighbourhood",
      example: "Neue Cafés haben das Viertel aufgewertet.",
    },
    {
      group: "Kollokationen",
      term: "unter Denkmalschutz stehen",
      gloss: "to be a listed building",
      example: "Das Haus steht seit 1985 unter Denkmalschutz.",
    },
    {
      group: "Kollokationen",
      term: "in die Höhe schießen",
      gloss: "to shoot up, skyrocket",
      example: "Die Preise sind in die Höhe geschossen.",
    },
    {
      group: "Kollokationen",
      term: "sich etwas leisten können",
      gloss: "to be able to afford something",
      example: "Viele können sich die Innenstadt nicht mehr leisten.",
    },
    {
      group: "Kollokationen",
      term: "den Zuschlag bekommen",
      gloss: "to be chosen, win the bid",
      example: "Von hundert Bewerbern bekam sie den Zuschlag.",
    },
    {
      group: "Kollokationen",
      term: "auf der Straße sitzen",
      gloss: "to be out on the street, homeless",
      example: "Nach der Kündigung saß er fast auf der Straße.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich beschweren über",
      gloss: "to complain about (+ Akk.)",
      example: "Die Nachbarn beschweren sich über den Lärm.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich wehren gegen",
      gloss: "to fight back against (+ Akk.)",
      example: "Die Mieter wehren sich gegen die Modernisierung.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "protestieren gegen",
      gloss: "to protest against (+ Akk.)",
      example: "Hunderte protestierten gegen den Abriss.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich gewöhnen an",
      gloss: "to get used to (+ Akk.)",
      example: "An den Straßenlärm habe ich mich gewöhnt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich kümmern um",
      gloss: "to take care of (+ Akk.)",
      example: "Die Hausverwaltung kümmert sich um die Reparatur.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "leiden unter",
      gloss: "to suffer from (+ Dat.)",
      example: "Kleine Läden leiden unter den hohen Mieten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "profitieren von",
      gloss: "to benefit from (+ Dat.)",
      example: "Investoren profitieren von der Entwicklung.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich einsetzen für",
      gloss: "to campaign for (+ Akk.)",
      example: "Die Initiative setzt sich für bezahlbare Mieten ein.",
    },
    { group: "Register", term: "die Bude", gloss: "pad, digs (ugs.)" },
    { group: "Register", term: "der Kiez", gloss: "neighbourhood (ugs., Berlin)" },
    { group: "Register", term: "residieren", gloss: "to reside (gehoben, often ironic)" },
    { group: "Register", term: "die Unterkunft", gloss: "accommodation (formal)" },
    { group: "Register", term: "der Wohnsitz", gloss: "place of residence (Amtssprache)" },
    { group: "Register", term: "hausen", gloss: "to live in poor conditions (ugs., abwertend)" },
    { group: "Register", term: "die Bleibe", gloss: "a place to stay" },
    { group: "Register", term: "die Abzocke", gloss: "rip-off (ugs.)" },
    { group: "Register", term: "der Vermieter", gloss: "landlord (neutral)" },
    { group: "Register", term: "der Miethai", gloss: "rack-renting landlord (ugs., abwertend)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Das ist die Nachbarin, ___ ich meinen Schlüssel gegeben habe.",
      options: ["die", "der", "deren", "dem"],
      answer: 1,
      explain: "<i>jemandem etwas geben</i>: Dativ feminin → <b>der</b>.",
    },
    {
      type: "fill",
      prompt: "Die Mieter, ___ gekündigt wurde, wehren sich vor Gericht.",
      answers: ["denen"],
      explain: "<i>jemandem kündigen</i>: Dativ Plural → <b>denen</b>.",
    },
    {
      type: "fill",
      prompt: "Das ist das Viertel, ___ ___ ich aufgewachsen bin.",
      answers: ["in", "dem"],
    },
    {
      type: "mc",
      prompt: "Die Vermieterin, ___ Haus gerade saniert wird, wohnt in München.",
      options: ["dessen", "die", "deren", "der"],
      answer: 2,
    },
    {
      type: "fill",
      prompt: "Der Altbau, ___ Fassade unter Denkmalschutz steht, soll verkauft werden.",
      answers: ["dessen"],
    },
    {
      type: "fill",
      prompt: "Die Mieten sind stark gestiegen, ___ sich viele Anwohner ärgern.",
      answers: ["worüber"],
      explain: "Bezug auf den ganzen Satz + <i>sich ärgern über</i> → <b>worüber</b>.",
    },
    {
      type: "mc",
      prompt: "Die Wohnung in Uninähe war das Beste, ___ uns passieren konnte.",
      options: ["das", "was", "welches", "wo"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ hier eine Wohnung sucht, ___ braucht viel Geduld.",
      answers: ["Wer", "der"],
    },
    {
      type: "order",
      instr: "Stellen Sie den Relativsatz ins Nachfeld.",
      words: ["Ich", "habe", "gestern", "die", "Wohnung", "besichtigt,", "die", "du", "mir", "empfohlen", "hast."],
      alt: ["Gestern habe ich die Wohnung besichtigt, die du mir empfohlen hast."],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Wohnraum", "schaffen"],
        ["Eigenbedarf", "anmelden"],
        ["einen Mietvertrag", "abschließen"],
        ["unter Denkmalschutz", "stehen"],
        ["in die Höhe", "schießen"],
        ["den Zuschlag", "bekommen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt:
        "Viele Alteingesessene leiden ___ den steigenden Preisen, während Investoren ___ der Entwicklung profitieren.",
      answers: ["unter", "von"],
    },
    {
      type: "mc",
      prompt: "Welche Bezeichnung für einen Vermieter ist umgangssprachlich und abwertend?",
      options: ["der Eigentümer", "die Hausverwaltung", "der Miethai", "der Vermieter"],
      answer: 2,
    },
    {
      type: "fill",
      prompt: "In der Straße, ___ ich früher gewohnt habe, gibt es jetzt nur noch Cafés.",
      answers: [["wo", "in der"]],
      hint: "Ein oder zwei Wörter.",
    },
    {
      type: "mc",
      instr: "Verbinden Sie die Sätze mit einem Relativsatz.",
      prompt: "Wir haben eine Wohnung gefunden. Ihre Küche ist riesig.",
      options: [
        "Wir haben eine Wohnung gefunden, dessen Küche riesig ist.",
        "Wir haben eine Wohnung gefunden, deren Küche riesig ist.",
        "Wir haben eine Wohnung gefunden, die Küche riesig ist.",
        "Wir haben eine Wohnung gefunden, deren die Küche riesig ist.",
      ],
      answer: 1,
    },
    {
      type: "listen",
      instr: "Reportage. Hören Sie den Beitrag und beantworten Sie die Fragen.",
      intro: "Eine Reporterin ist in einem Viertel unterwegs, das sich in wenigen Jahren stark verändert hat.",
      lines: [
        {
          s: "Reporterin",
          t: "Samstagvormittag in der Lindenstraße. Wo vor zehn Jahren ein Schuster, ein Bäcker und ein Waschsalon waren, reihen sich heute Cafés, eine Weinbar und ein Laden, in dem es ausschließlich Socken gibt. Gleich an der Ecke treffe ich Helga Sommer. Sie wohnt seit über vierzig Jahren im Viertel.",
        },
        {
          s: "Helga Sommer",
          t: "Wissen Sie, ich habe nichts gegen Veränderung. Aber die Leute, mit denen ich hier alt geworden bin, sind fast alle weg. Die meisten konnten sich die Miete einfach nicht mehr leisten. Meine Freundin Inge, deren Haus vor drei Jahren saniert wurde, zahlt jetzt fast doppelt so viel. Sie ist dann zu ihrer Tochter an den Stadtrand gezogen.",
        },
        {
          s: "Reporterin",
          t: "Und Sie selbst?",
        },
        {
          s: "Helga Sommer",
          t: "Ich habe Glück. Ich habe einen alten Mietvertrag, und mein Vermieter ist ein anständiger Mensch. Aber wer heute hier eine Wohnung sucht, der braucht ein sehr gutes Einkommen.",
        },
        {
          s: "Reporterin",
          t: "Ein paar Häuser weiter betreibt Murat Aydın eine kleine Kaffeerösterei. Er gehört zu denen, die man oft für die Veränderung verantwortlich macht.",
        },
        {
          s: "Murat Aydın",
          t: "Das höre ich öfter, und ich verstehe den Ärger. Aber ich bin selbst hierhergezogen, weil das Viertel bezahlbar war. Inzwischen ist auch meine Gewerbemiete gestiegen, und zwar deutlich. Ich weiß nicht, ob ich den Laden in fünf Jahren noch habe. Die eigentlichen Gewinner sind nicht die Cafés, sondern die Eigentümer, die die Häuser kaufen, sanieren und teuer weitervermieten.",
        },
        {
          s: "Reporterin",
          t: "Die Stadt hat inzwischen reagiert. Seit dem vergangenen Jahr gilt hier eine sogenannte Milieuschutzsatzung. Dr. Anna Keller vom Stadtplanungsamt erklärt, was das bedeutet.",
        },
        {
          s: "Anna Keller",
          t: "Luxusmodernisierungen, durch die sich die Mieten stark erhöhen würden, müssen jetzt genehmigt werden. Auch die Umwandlung in Eigentumswohnungen ist nur noch in Ausnahmefällen erlaubt. Das stoppt die Entwicklung nicht, aber es bremst sie. Was wir vor allem brauchen, ist mehr bezahlbarer Wohnraum, und der entsteht nur, wenn gebaut wird.",
        },
        {
          s: "Reporterin",
          t: "Für Helga Sommer kommt das zu spät, sagt sie. Aber sie hofft, dass wenigstens die jungen Familien, die jetzt noch hier wohnen, bleiben können.",
        },
      ],
      questions: [
        {
          q: "Wie hat sich die Lindenstraße verändert?",
          options: [
            "Viele Häuser stehen leer.",
            "Alte Läden wurden durch Cafés und spezielle Geschäfte ersetzt.",
            "Es wurden neue Sozialwohnungen gebaut.",
            "Die Straße ist zur Fußgängerzone geworden.",
          ],
          answer: 1,
        },
        {
          q: "Warum sind viele Bekannte von Frau Sommer weggezogen?",
          options: [
            "Sie wollten näher bei ihren Kindern wohnen.",
            "Sie konnten die gestiegenen Mieten nicht mehr bezahlen.",
            "Ihre Häuser wurden abgerissen.",
            "Der Lärm im Viertel wurde zu groß.",
          ],
          answer: 1,
        },
        {
          q: "Warum kann Frau Sommer selbst bleiben?",
          options: [
            "Sie besitzt ihre Wohnung.",
            "Sie hat einen alten Mietvertrag und einen fairen Vermieter.",
            "Die Stadt zahlt einen Teil ihrer Miete.",
            "Ihre Tochter unterstützt sie finanziell.",
          ],
          answer: 1,
        },
        {
          q: "Wie sieht Herr Aydın seine eigene Rolle?",
          options: [
            "Er sieht sich als Gewinner der Entwicklung.",
            "Er findet die Kritik an Cafés völlig unberechtigt.",
            "Er ist selbst von steigenden Mieten betroffen.",
            "Er will sein Café bald verkaufen.",
          ],
          answer: 2,
        },
        {
          q: "Was regelt die Milieuschutzsatzung?",
          options: [
            "Neue Cafés brauchen eine Genehmigung.",
            "Teure Modernisierungen und Umwandlungen in Eigentum werden eingeschränkt.",
            "Die Mieten werden für alle eingefroren.",
            "Alte Läden bekommen Zuschüsse.",
          ],
          answer: 1,
        },
        {
          q: "Was ist laut Frau Keller die wichtigste Lösung?",
          options: [
            "Mehr bezahlbare Wohnungen bauen.",
            "Weniger Cafés genehmigen.",
            "Die Eigentümer stärker besteuern.",
            "Den Zuzug begrenzen.",
          ],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Wer in einem Viertel lebt, dessen Mieten jedes Jahr steigen, fragt sich irgendwann, wie lange er sich die Wohnung noch leisten kann.",
    },
  ],
};

export default lesson;
