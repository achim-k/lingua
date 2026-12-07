import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 29,
  title: "In Originalgeschwindigkeit",
  grammar: "Hörverstehen",
  theme: "Ein Thema, viele Perspektiven",
  slides: [
    {
      title: "Lektion 29: In Originalgeschwindigkeit",
      html: "<p>In echten Radiosendungen, Podcasts und Prüfungen wird schnell gesprochen, und niemand wiederholt etwas für Sie. In dieser Lektion trainieren Sie Hörstrategien. Die Hörtexte laufen <b>schneller als sonst</b>; die Taste »langsam« hilft, wenn Sie nachhören möchten. Es geht um:</p><ul><li>vor dem Hören: Erwartungen aufbauen</li><li>global, selektiv und detailliert hören</li><li>Signalwörter für Struktur und Haltung</li><li>Notizen beim Hören</li></ul><div class='tip'>Das Thema betrachten wir aus mehreren Perspektiven: Die Rückkehr des Wolfs nach Deutschland.</div>",
    },
    {
      title: "Vor dem Hören",
      html: "<ul><li>Lesen Sie die <b>Einleitung</b> und die <b>Fragen</b> zuerst. Sie verraten Thema, Sprecher und oft die Reihenfolge der Informationen.</li><li>Überlegen Sie: Welche Positionen sind zu erwarten? Welche Wörter werden wahrscheinlich vorkommen?</li><li>Unterstreichen Sie in den Fragen die Schlüsselwörter: <i>Warum</i>, <i>Was kritisiert</i>, <i>Wie viele</i>.</li></ul><div class='tip'>In Prüfungen kommen die Antworten fast immer in der Reihenfolge der Fragen. Wenn Sie eine verpassen, gehen Sie weiter zur nächsten.</div>",
    },
    {
      title: "Drei Arten zu hören",
      html: "<div class='tbl'><table><thead><tr><th>Hörstil</th><th>Ziel</th><th>Typische Frage</th></tr></thead><tbody><tr><td>global</td><td>Worum geht es? Wer spricht?</td><td>Was ist das Thema des Beitrags?</td></tr><tr><td>selektiv</td><td>eine bestimmte Information finden</td><td>Wie viele Rudel gibt es?</td></tr><tr><td>detailliert</td><td>genau verstehen, auch Haltung und Nuancen</td><td>Wie bewertet die Sprecherin den Vorschlag?</td></tr></tbody></table></div><div class='tip'>Beim schnellen Hören hilft es, nicht jedes Wort verstehen zu wollen. Konzentrieren Sie sich auf betonte Wörter: Nomen, Zahlen, Verneinungen.</div>",
    },
    {
      title: "Signalwörter",
      html: "<div class='tbl'><table><thead><tr><th>Funktion</th><th>Signalwörter</th></tr></thead><tbody><tr><td>Gegensatz, Wende</td><td>aber, allerdings, jedoch, dagegen, im Gegenteil</td></tr><tr><td>Einschränkung</td><td>zwar … aber, immerhin, zumindest</td></tr><tr><td>Hauptpunkt</td><td>entscheidend ist, vor allem, das Wichtigste</td></tr><tr><td>Zweifel</td><td>angeblich, ich bezweifle, fraglich ist</td></tr><tr><td>Zustimmung</td><td>genau, zu Recht, das stimmt</td></tr><tr><td>Zusammenfassung</td><td>kurz gesagt, unterm Strich, alles in allem</td></tr></tbody></table></div><div class='tip'>Nach <i>aber</i> und <i>allerdings</i> kommt oft die eigentliche Meinung des Sprechers.</div>",
    },
    {
      title: "Notizen machen",
      html: "<p>Schreiben Sie keine ganzen Sätze, sondern Stichworte und Symbole:</p><div class='tbl'><table><thead><tr><th>Symbol</th><th>Bedeutung</th></tr></thead><tbody><tr><td>↑ / ↓</td><td>steigt / sinkt</td></tr><tr><td>+ / –</td><td>Vorteil / Nachteil</td></tr><tr><td>→</td><td>führt zu</td></tr><tr><td>≠</td><td>Widerspruch</td></tr><tr><td>Bsp.</td><td>Beispiel</td></tr><tr><td>Initialen</td><td>Sprecher (S = Schäferin, F = Forscher)</td></tr></tbody></table></div><div class='ex'><p>Notiz: <i>S: Wolf → 3 Schafe tot; Zaun teuer, Förd. zu spät –</i></p></div>",
    },
  ],
  vocab: [
    { group: "Wolf und Natur", term: "das Rudel", gloss: "pack (of wolves)" },
    { group: "Wolf und Natur", term: "das Nutztier", gloss: "farm animal, livestock" },
    { group: "Wolf und Natur", term: "der Riss", gloss: "kill (by a predator)" },
    { group: "Wolf und Natur", term: "der Herdenschutz", gloss: "herd protection" },
    { group: "Wolf und Natur", term: "der Herdenschutzhund", gloss: "livestock guardian dog" },
    { group: "Wolf und Natur", term: "der Weidetierhalter", gloss: "livestock farmer" },
    { group: "Wolf und Natur", term: "der Artenschutz", gloss: "species protection" },
    { group: "Wolf und Natur", term: "streng geschützt", gloss: "strictly protected" },
    { group: "Wolf und Natur", term: "der Abschuss", gloss: "culling, shooting" },
    { group: "Wolf und Natur", term: "das Ökosystem", gloss: "ecosystem" },
    { group: "Wolf und Natur", term: "der Bestand", gloss: "population, stock" },
    { group: "Wolf und Natur", term: "die Entschädigung", gloss: "compensation" },
    { group: "Wolf und Natur", term: "die Fördermittel", gloss: "subsidies (Pl.)" },
    { group: "Wolf und Natur", term: "der Jäger", gloss: "hunter" },
    { group: "Hörstrategien", term: "global hören", gloss: "to listen for gist" },
    { group: "Hörstrategien", term: "selektiv hören", gloss: "to listen for specific information" },
    { group: "Hörstrategien", term: "detailliert hören", gloss: "to listen for detail" },
    { group: "Hörstrategien", term: "das Signalwort", gloss: "signal word" },
    { group: "Hörstrategien", term: "die Stichworte", gloss: "notes, key words (Pl.)" },
    { group: "Hörstrategien", term: "die Haltung", gloss: "attitude, stance" },
    { group: "Signalwörter", term: "allerdings", gloss: "however" },
    { group: "Signalwörter", term: "immerhin", gloss: "at least, after all" },
    { group: "Signalwörter", term: "zumindest", gloss: "at least" },
    { group: "Signalwörter", term: "unterm Strich", gloss: "all things considered" },
    { group: "Signalwörter", term: "alles in allem", gloss: "all in all" },
    { group: "Signalwörter", term: "fraglich ist", gloss: "it is questionable" },
    { group: "Signalwörter", term: "zu Recht", gloss: "rightly" },
    { group: "Signalwörter", term: "im Gegenteil", gloss: "on the contrary" },
    {
      group: "Kollokationen",
      term: "Ängste schüren",
      gloss: "to stir up fears",
      example: "Manche Politiker schüren gezielt Ängste vor dem Wolf.",
    },
    {
      group: "Kollokationen",
      term: "Schaden anrichten",
      gloss: "to cause damage",
      example: "Ein einzelner Wolf kann großen Schaden anrichten.",
    },
    {
      group: "Kollokationen",
      term: "einen Zaun errichten",
      gloss: "to put up a fence",
      example: "Der Schäfer hat einen Elektrozaun errichtet.",
    },
    {
      group: "Kollokationen",
      term: "die Debatte versachlichen",
      gloss: "to make the debate more objective",
      example: "Wir müssen die Debatte dringend versachlichen.",
    },
    {
      group: "Kollokationen",
      term: "Fakten schaffen",
      gloss: "to create facts on the ground",
      example: "Der Wolf hat längst Fakten geschaffen.",
    },
    {
      group: "Kollokationen",
      term: "zwischen den Fronten stehen",
      gloss: "to be caught in the middle",
      example: "Die Behörden stehen zwischen den Fronten.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zurückkehren in",
      gloss: "to return to (+ Akk.)",
      example: "Der Wolf ist in viele Regionen zurückgekehrt.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich schützen vor",
      gloss: "to protect oneself from (+ Dat.)",
      example: "Wie können sich Schäfer vor Wolfsangriffen schützen?",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich anpassen an",
      gloss: "to adapt to (+ Akk.)",
      example: "Wölfe passen sich schnell an neue Lebensräume an.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "aufkommen für",
      gloss: "to pay for, cover (+ Akk.)",
      example: "Das Land kommt für die Schäden auf.",
    },
    { group: "Register", term: "der Problemwolf", gloss: "'problem wolf' (repeatedly attacks protected herds)" },
    { group: "Register", term: "Wolfsromantik", gloss: "romanticising the wolf (kritisch)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Sie hören die Frage »Wie viele Rudel gibt es in der Region?«. Welcher Hörstil ist nötig?",
      options: ["global", "selektiv", "detailliert", "keiner"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Nach welchem Signalwort folgt oft die eigentliche Meinung des Sprechers?",
      options: ["und", "allerdings", "zum Beispiel", "erstens"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie das Signalwort.",
      prompt: "Kurz gesagt = ___ in allem. Die Ernte war schlecht, ___ gab es keinen Totalausfall. (= wenigstens)",
      answers: ["alles", ["immerhin", "zumindest"]],
    },
    {
      type: "match",
      instr: "Ordnen Sie die Notizsymbole zu.",
      pairs: [
        ["↑", "steigt"],
        ["↓", "sinkt"],
        ["→", "führt zu"],
        ["≠", "Widerspruch"],
        ["+", "Vorteil"],
        ["–", "Nachteil"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Kollokation.",
      prompt: "Manche Politiker ___ gezielt Ängste. Wir müssen die Debatte dringend ___.",
      answers: ["schüren", "versachlichen"],
    },
    {
      type: "mc",
      prompt: "Die Behörden stehen zwischen den ___.",
      options: ["Fronten", "Stühlen", "Zeilen", "Zäunen"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Das Land kommt ___ die Schäden auf. Wie können sich Schäfer ___ Wolfsangriffen schützen?",
      answers: ["für", "vor"],
    },
    {
      type: "listen",
      instr: "Kurzmeldung in Originalgeschwindigkeit. Hören Sie selektiv: Notieren Sie Zahlen.",
      intro: "Eine Meldung aus dem Umweltressort.",
      speed: 1.2,
      lines: [
        {
          s: "Sprecherin",
          t: "Die Zahl der Wölfe in Deutschland ist erneut gestiegen. Nach den neuesten Zählungen leben bundesweit inzwischen rund zweihundert Rudel, dazu kommen etwa fünfzig Paare und einzelne, sesshafte Tiere. Die meisten Rudel gibt es in Brandenburg, Niedersachsen und Sachsen. Gleichzeitig ist auch die Zahl der gerissenen Nutztiere gestiegen, auf über fünftausend im vergangenen Jahr. Fachleute weisen allerdings darauf hin, dass der größte Teil der Risse in Herden ohne ausreichenden Schutz erfolgt.",
        },
      ],
      questions: [
        {
          q: "Wie viele Rudel gibt es ungefähr?",
          options: ["Etwa fünfzig.", "Etwa hundert.", "Etwa zweihundert.", "Etwa fünftausend."],
          answer: 2,
        },
        {
          q: "Wo gibt es die meisten Rudel?",
          options: [
            "In Bayern und Baden-Württemberg.",
            "In Brandenburg, Niedersachsen und Sachsen.",
            "In Nordrhein-Westfalen.",
            "In Schleswig-Holstein.",
          ],
          answer: 1,
        },
        {
          q: "Was betonen Fachleute zu den Rissen?",
          options: [
            "Sie sind meist erfunden.",
            "Die meisten erfolgen in Herden ohne ausreichenden Schutz.",
            "Sie gehen zurück.",
            "Sie betreffen vor allem Hunde.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "mc",
      prompt: "Was bedeutet »unterm Strich«?",
      options: ["unterhalb einer Linie", "alles zusammengenommen", "heimlich", "im Detail"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt: "Eine Gruppe von Wölfen heißt ___. Ein Tier, das von einem Wolf getötet wurde, ist ein ___.",
      answers: ["Rudel", "Riss"],
    },
    {
      type: "mc",
      prompt: "»Fraglich ist, ob die Zäune wirklich helfen.« Die Sprecherin …",
      options: ["ist überzeugt.", "zweifelt.", "stimmt zu.", "fasst zusammen."],
      answer: 1,
    },
    {
      type: "order",
      words: ["Der", "Wolf", "ist", "in", "viele", "Regionen", "Deutschlands", "zurückgekehrt."],
    },
    {
      type: "mc",
      prompt: "Was sollten Sie vor dem Hören in einer Prüfung tun?",
      options: [
        "Die Augen schließen.",
        "Einleitung und Fragen lesen und Schlüsselwörter markieren.",
        "Schon Antworten ankreuzen.",
        "Nichts, nur zuhören.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt: "Hunde, die Schafherden bewachen, heißen ___. Wer Schafe oder Rinder auf der Weide hält, ist ein ___.",
      answers: ["Herdenschutzhunde", "Weidetierhalter"],
    },
    {
      type: "listen",
      instr: "Radiodebatte in Originalgeschwindigkeit. Hören Sie die Positionen und beantworten Sie die Fragen.",
      intro:
        "Die Sendung »Streitfall« lässt vier Menschen zu Wort kommen: eine Schäferin, einen Wildbiologen, einen Jäger und eine Naturschützerin.",
      speed: 1.15,
      lines: [
        {
          s: "Moderator",
          t: "Vor gut fünfundzwanzig Jahren kehrte der Wolf nach Deutschland zurück. Für die einen ist das ein Erfolg des Artenschutzes, für die anderen eine Bedrohung. Wir haben vier Menschen gefragt, die täglich mit dem Thema zu tun haben.",
        },
        {
          s: "Schäferin Anke Rehberg",
          t: "Ich habe letzten Herbst an einem Morgen neun Schafe verloren. Neun! Und das, obwohl ich einen Elektrozaun hatte, genau nach Vorschrift. Die Entschädigung kam nach acht Monaten, und sie deckt nicht mal den Schaden ab, geschweige denn die Arbeit. Ich bin nicht gegen den Wolf. Aber ich bin dagegen, dass wir Schäfer allein die Last tragen. Wenn das so weitergeht, gibt es in zehn Jahren in meiner Region keine Weidehaltung mehr, und das wäre ein echter Verlust für die Landschaft.",
        },
        {
          s: "Wildbiologe Dr. Tobias Brandner",
          t: "Ich verstehe die Wut der Tierhalter, die ist berechtigt. Aber die Zahlen zeigen auch: Wo der Herdenschutz konsequent umgesetzt wird, also hoher Zaun plus Herdenschutzhunde, gehen die Risse drastisch zurück. Entscheidend ist nicht, ob es Wölfe gibt, sondern ob wir in den Schutz investieren. Das Problem sind einzelne Tiere, die gelernt haben, Zäune zu überwinden. Die sogenannten Problemwölfe muss man entnehmen können, und zwar schnell und unbürokratisch.",
        },
        {
          s: "Jäger Wilhelm Ostermann",
          t: "Unterm Strich ist der Bestand längst gesichert. Der Wolf ist nicht mehr vom Aussterben bedroht. Trotzdem darf man ihn nur in Ausnahmefällen schießen, und bis die Genehmigung da ist, vergehen Wochen. Das versteht auf dem Land niemand mehr. Ich plädiere für ein regionales Bestandsmanagement, so wie in Schweden. Wohlgemerkt: Management, nicht Ausrottung.",
        },
        {
          s: "Naturschützerin Lena Hofmann",
          t: "Ich bezweifle, dass Abschüsse das Problem lösen. Im Gegenteil: Wenn man in ein Rudel eingreift und die erfahrenen Elterntiere tötet, können junge Wölfe sogar häufiger Nutztiere angreifen. Was wir brauchen, sind schnellere Entschädigungen und volle Förderung für Zäune und Hunde. Und wir sollten die Debatte versachlichen. Der Wolf ist weder ein Kuscheltier noch eine Bestie. Er ist ein Wildtier, und mit Wildtieren kann man leben lernen.",
        },
        {
          s: "Moderator",
          t: "Vier Perspektiven, einige Gemeinsamkeiten: Alle fordern schnellere Hilfe für die Tierhalter. Umstritten bleibt, welche Rolle Abschüsse spielen sollen.",
        },
      ],
      questions: [
        {
          q: "Was kritisiert die Schäferin vor allem?",
          options: [
            "Dass es überhaupt Wölfe gibt.",
            "Dass die Schäfer die Last allein tragen und die Entschädigung zu spät und zu gering ist.",
            "Dass Zäune verboten sind.",
            "Dass Jäger zu viele Wölfe schießen.",
          ],
          answer: 1,
        },
        {
          q: "Was ist laut dem Wildbiologen entscheidend?",
          options: [
            "Ob es Wölfe gibt.",
            "Ob in den Herdenschutz investiert wird.",
            "Wie viele Jäger es gibt.",
            "Wie groß die Herden sind.",
          ],
          answer: 1,
        },
        {
          q: "Was sagt er über sogenannte Problemwölfe?",
          options: [
            "Man sollte sie umsiedeln.",
            "Man muss sie schnell und unbürokratisch entnehmen können.",
            "Es gibt sie nicht.",
            "Sie sind ungefährlich.",
          ],
          answer: 1,
        },
        {
          q: "Wofür plädiert der Jäger?",
          options: [
            "Für die Ausrottung des Wolfs.",
            "Für ein regionales Bestandsmanagement.",
            "Für mehr Zäune.",
            "Für ein Jagdverbot.",
          ],
          answer: 1,
        },
        {
          q: "Warum bezweifelt die Naturschützerin, dass Abschüsse helfen?",
          options: [
            "Weil Wölfe zu schnell sind.",
            "Weil junge Wölfe ohne erfahrene Elterntiere sogar häufiger Nutztiere angreifen können.",
            "Weil es zu wenige Jäger gibt.",
            "Weil Abschüsse zu teuer sind.",
          ],
          answer: 1,
        },
        {
          q: "Worin sind sich laut Moderator alle einig?",
          options: [
            "Dass Abschüsse nötig sind.",
            "Dass Tierhalter schneller Hilfe brauchen.",
            "Dass der Wolf gefährlich ist.",
            "Dass es zu viele Schafe gibt.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Entscheidend ist nicht, ob es Wölfe gibt, sondern ob wir konsequent in den Schutz der Herden investieren.",
    },
  ],
};

export default lesson;
