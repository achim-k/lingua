import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 27,
  title: "Einerseits, andererseits",
  grammar: "Argumentieren",
  theme: "Ethik und Technologie",
  slides: [
    {
      title: "Lektion 27: Einerseits, andererseits",
      html: "<p>In Prüfungen auf C1-Niveau müssen Sie schriftlich und mündlich Stellung nehmen: eine These vertreten, Argumente abwägen, Gegenargumente entkräften. In dieser Lektion geht es um:</p><ul><li>den Aufbau einer Erörterung</li><li>Redemittel für These, Argument, Beleg und Beispiel</li><li>Zugeständnisse und Widerspruch: <i>zwar … aber, zugegeben, es mag sein, dass …</i></li><li>Diskussionen: das Wort ergreifen, unterbrechen, nachhaken</li></ul><div class='tip'>Thema sind Ethik und Technologie: Gentechnik, Überwachung und autonome Systeme.</div>",
    },
    {
      title: "Aufbau einer Erörterung",
      html: "<ol><li><b>Einleitung:</b> Thema und Aktualität, Leitfrage</li><li><b>Hauptteil:</b> Argumente der einen Seite, dann der anderen (oder abwechselnd). Jedes Argument: <i>Behauptung → Begründung → Beispiel</i></li><li><b>Schluss:</b> eigene Position, abgewogen</li></ol><div class='ex'><p><span class='pt' data-say>Die Frage, ob Gesichtserkennung im öffentlichen Raum eingesetzt werden sollte, wird derzeit kontrovers diskutiert.</span></p><p><span class='pt' data-say>Für den Einsatz spricht vor allem, dass …</span></p><p><span class='pt' data-say>Dagegen lässt sich einwenden, dass …</span></p><p><span class='pt' data-say>Wägt man die Argumente ab, so überwiegen meines Erachtens …</span></p></div>",
    },
    {
      title: "Argumente einleiten und stützen",
      html: "<div class='tbl'><table><thead><tr><th>Funktion</th><th>Redemittel</th></tr></thead><tbody><tr><td>These</td><td>Ich vertrete die Auffassung, dass … / Meines Erachtens …</td></tr><tr><td>Pro</td><td>Dafür spricht, dass … / Ein gewichtiges Argument ist …</td></tr><tr><td>Contra</td><td>Dagegen spricht … / Kritiker wenden ein, dass …</td></tr><tr><td>Beleg</td><td>Dies belegt eine Studie … / Wie Zahlen zeigen, …</td></tr><tr><td>Beispiel</td><td>Dies zeigt sich etwa daran, dass … / So …</td></tr><tr><td>Folge</td><td>Daraus folgt, dass … / Dies führt dazu, dass …</td></tr></tbody></table></div>",
    },
    {
      title: "Zugestehen und widersprechen",
      html: "<p>Überzeugend argumentiert, wer die Gegenseite ernst nimmt und dann entkräftet:</p><div class='ex'><p><span class='pt' data-say>Zwar ist die Technik noch fehleranfällig, aber sie wird ständig verbessert.</span></p><p><span class='pt' data-say>Es mag sein, dass Überwachung Straftaten verhindert. Dennoch …</span></p><p><span class='pt' data-say>Zugegeben, die Kosten sind hoch. Allerdings …</span></p><p><span class='pt' data-say>Dieses Argument greift zu kurz, denn …</span></p><p><span class='pt' data-say>So berechtigt dieser Einwand ist, so wenig ändert er an …</span></p></div><div class='tip'>Achtung Wortstellung: <i>Zwar</i> steht auf Position 1 oder im Mittelfeld; <i>dennoch, allerdings, trotzdem</i> können Position 1 besetzen, dann folgt das Verb.</div>",
    },
    {
      title: "In der Diskussion",
      html: "<div class='ex'><p><b>Wort ergreifen:</b> <span class='pt' data-say>Darf ich hier kurz einhaken?</span> · <span class='pt' data-say>Ich möchte noch einen Aspekt ergänzen.</span></p><p><b>Unterbrechen abwehren:</b> <span class='pt' data-say>Lassen Sie mich bitte ausreden.</span></p><p><b>Nachhaken:</b> <span class='pt' data-say>Wie meinen Sie das genau?</span> · <span class='pt' data-say>Können Sie das belegen?</span></p><p><b>Teilweise zustimmen:</b> <span class='pt' data-say>Da gebe ich Ihnen teilweise recht, aber …</span></p><p><b>Klar widersprechen:</b> <span class='pt' data-say>Das sehe ich völlig anders.</span></p></div>",
    },
  ],
  vocab: [
    { group: "Ethik und Technologie", term: "die Gentechnik", gloss: "genetic engineering" },
    { group: "Ethik und Technologie", term: "die Gesichtserkennung", gloss: "facial recognition" },
    { group: "Ethik und Technologie", term: "die Überwachung", gloss: "surveillance" },
    { group: "Ethik und Technologie", term: "die Privatsphäre", gloss: "privacy" },
    { group: "Ethik und Technologie", term: "das autonome Fahren", gloss: "autonomous driving" },
    { group: "Ethik und Technologie", term: "die Verantwortung", gloss: "responsibility" },
    { group: "Ethik und Technologie", term: "die Haftung", gloss: "liability" },
    { group: "Ethik und Technologie", term: "das Grundrecht", gloss: "fundamental right" },
    { group: "Ethik und Technologie", term: "der Missbrauch", gloss: "misuse, abuse" },
    { group: "Ethik und Technologie", term: "fehleranfällig", gloss: "error-prone" },
    { group: "Ethik und Technologie", term: "verhältnismäßig", gloss: "proportionate" },
    { group: "Ethik und Technologie", term: "der Ethikrat", gloss: "ethics council" },
    { group: "Redemittel", term: "meines Erachtens", gloss: "in my view (formell)" },
    { group: "Redemittel", term: "die Auffassung vertreten", gloss: "to take the view" },
    { group: "Redemittel", term: "einwenden", gloss: "to object" },
    { group: "Redemittel", term: "der Einwand", gloss: "objection" },
    { group: "Redemittel", term: "entkräften", gloss: "to refute, invalidate" },
    { group: "Redemittel", term: "abwägen", gloss: "to weigh up" },
    { group: "Redemittel", term: "überwiegen", gloss: "to outweigh, predominate" },
    { group: "Redemittel", term: "gewichtig", gloss: "weighty" },
    { group: "Redemittel", term: "zu kurz greifen", gloss: "to fall short" },
    { group: "Redemittel", term: "zugegeben", gloss: "admittedly" },
    { group: "Redemittel", term: "einhaken", gloss: "to cut in (in a discussion)" },
    { group: "Redemittel", term: "nachhaken", gloss: "to follow up, probe" },
    { group: "Redemittel", term: "kontrovers", gloss: "controversial(ly)" },
    { group: "Redemittel", term: "stichhaltig", gloss: "sound, valid (argument)" },
    {
      group: "Kollokationen",
      term: "Stellung nehmen zu",
      gloss: "to comment on (+ Dat.)",
      example: "Nehmen Sie Stellung zu folgender Aussage.",
    },
    {
      group: "Kollokationen",
      term: "ein Argument entkräften",
      gloss: "to refute an argument",
      example: "Dieses Argument lässt sich leicht entkräften.",
    },
    {
      group: "Kollokationen",
      term: "Bedenken äußern",
      gloss: "to voice concerns",
      example: "Datenschützer äußern erhebliche Bedenken.",
    },
    {
      group: "Kollokationen",
      term: "eine Grenze ziehen",
      gloss: "to draw a line",
      example: "Wo sollte man bei der Gentechnik die Grenze ziehen?",
    },
    {
      group: "Kollokationen",
      term: "jemandem recht geben",
      gloss: "to agree with someone",
      example: "Da gebe ich Ihnen teilweise recht.",
    },
    {
      group: "Kollokationen",
      term: "die Vor- und Nachteile abwägen",
      gloss: "to weigh the pros and cons",
      example: "Man muss Vor- und Nachteile sorgfältig abwägen.",
    },
    {
      group: "Kollokationen",
      term: "auf der Hand liegen",
      gloss: "to be obvious",
      example: "Die Vorteile liegen auf der Hand.",
    },
    {
      group: "Kollokationen",
      term: "ins Gewicht fallen",
      gloss: "to carry weight, matter",
      example: "Die Kosten fallen dabei kaum ins Gewicht.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich aussprechen für / gegen",
      gloss: "to come out in favour of / against (+ Akk.)",
      example: "Der Ethikrat spricht sich gegen ein Verbot aus.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "eingreifen in",
      gloss: "to intervene in (+ Akk.)",
      example: "Darf der Staat so stark in die Privatsphäre eingreifen?",
    },
    {
      group: "Verben mit Präpositionen",
      term: "abwägen gegen",
      gloss: "to weigh against (+ Akk.)",
      example: "Sicherheit muss gegen Freiheit abgewogen werden.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "haften für",
      gloss: "to be liable for (+ Akk.)",
      example: "Wer haftet für Unfälle selbstfahrender Autos?",
    },
    { group: "Register", term: "Da bin ich ganz bei Ihnen.", gloss: "I completely agree with you." },
    { group: "Register", term: "Das sehe ich völlig anders.", gloss: "I see that completely differently." },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "___ ist die Technik noch fehleranfällig, aber sie wird ständig verbessert.",
      options: ["Zwar", "Obwohl", "Trotzdem", "Dennoch"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Redemittel.",
      prompt:
        "___ den Einsatz spricht vor allem die Sicherheit. ___ lässt sich einwenden, dass die Privatsphäre leidet.",
      answers: ["Für", "Dagegen"],
    },
    {
      type: "mc",
      prompt: "Welches Redemittel leitet eine eigene These formell ein?",
      options: ["Ich finde halt, …", "Meines Erachtens …", "Kritiker wenden ein, …", "Zugegeben, …"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie das Verb.",
      prompt: "Kritiker ___ ein, dass die Daten missbraucht werden könnten. Dieses Argument ___ jedoch zu kurz.",
      answers: ["wenden", "greift"],
    },
    {
      type: "mc",
      prompt:
        "»Es mag sein, dass Überwachung Straftaten verhindert. ___ ist sie ein schwerer Eingriff in die Grundrechte.«",
      options: ["Dennoch", "Zwar", "Obwohl", "Denn"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie den Schluss einer Erörterung.",
      prompt: "___ man die Argumente ab, so ___ meines Erachtens die Nachteile.",
      answers: ["Wägt", "überwiegen"],
    },
    {
      type: "mc",
      prompt: "In einer Diskussion wollen Sie nicht unterbrochen werden. Sie sagen:",
      options: [
        "Darf ich kurz einhaken?",
        "Lassen Sie mich bitte ausreden.",
        "Wie meinen Sie das?",
        "Da bin ich ganz bei Ihnen.",
      ],
      answer: 1,
    },
    {
      type: "match",
      instr: "Ordnen Sie die Redemittel ihrer Funktion zu.",
      pairs: [
        ["Dies belegt eine Studie …", "Beleg"],
        ["Daraus folgt, dass …", "Folge"],
        ["Dies zeigt sich etwa daran, dass …", "Beispiel"],
        ["Kritiker wenden ein, …", "Gegenargument"],
        ["Zugegeben, …", "Zugeständnis"],
        ["Können Sie das belegen?", "Nachhaken"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Kollokation.",
      prompt: "Die Vorteile liegen auf der ___. Die Kosten fallen kaum ins ___.",
      answers: ["Hand", "Gewicht"],
    },
    {
      type: "mc",
      prompt: "Der Ethikrat spricht sich ___ ein Verbot aus.",
      options: ["gegen", "über", "an", "zu"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Wer haftet ___ Unfälle selbstfahrender Autos? Darf der Staat so stark ___ die Privatsphäre eingreifen?",
      answers: ["für", "in"],
    },
    {
      type: "mc",
      prompt: "»So berechtigt dieser Einwand ist, so wenig ändert er an der Grundaussage.« Was macht der Sprecher?",
      options: [
        "Er stimmt dem Einwand vollständig zu.",
        "Er erkennt den Einwand an, hält ihn aber nicht für entscheidend.",
        "Er lehnt den Einwand völlig ab.",
        "Er stellt eine Frage.",
      ],
      answer: 1,
    },
    {
      type: "order",
      words: ["Datenschützer", "äußern", "erhebliche", "Bedenken", "gegen", "die", "Gesichtserkennung."],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie.",
      prompt:
        "Ein Argument, das logisch und gut belegt ist, ist ___. Eine Maßnahme, die in angemessenem Verhältnis zum Ziel steht, ist ___.",
      answers: ["stichhaltig", "verhältnismäßig"],
    },
    {
      type: "mc",
      prompt: "»Da gebe ich Ihnen teilweise recht, aber …« drückt aus:",
      options: ["volle Zustimmung", "teilweise Zustimmung mit Einschränkung", "Ablehnung", "eine Bitte"],
      answer: 1,
    },
    {
      type: "listen",
      instr: "Streitgespräch. Hören Sie die Debatte und beantworten Sie die Fragen.",
      intro:
        "In der Sendung »Pro und Contra« diskutieren ein Polizeigewerkschafter und eine Datenschützerin über Gesichtserkennung an Bahnhöfen.",
      lines: [
        {
          s: "Moderatorin",
          t: "Die Regierung prüft, an großen Bahnhöfen Kameras mit automatischer Gesichtserkennung einzusetzen. Herr Krause, Sie vertreten die Polizei. Was spricht dafür?",
        },
        {
          s: "Stefan Krause",
          t: "Ein gewichtiges Argument ist die Sicherheit. An Bahnhöfen bewegen sich täglich Hunderttausende Menschen. Wenn eine Person gesucht wird, etwa wegen eines Gewaltverbrechens, kann das System sie in Sekunden finden. Ein Pilotprojekt hat gezeigt, dass die Trefferquote inzwischen bei über achtzig Prozent liegt. Zugegeben, das ist nicht perfekt. Aber ein Polizist, der Fotos auswendig lernt, ist deutlich schlechter.",
        },
        {
          s: "Moderatorin",
          t: "Frau Dr. Baumann, Sie sind Datenschutzbeauftragte. Überzeugt Sie das?",
        },
        {
          s: "Dr. Ines Baumann",
          t: "Nein. Zwar verstehe ich das Bedürfnis nach Sicherheit, aber dieses Argument greift zu kurz. Achtzig Prozent Trefferquote bedeutet umgekehrt: Bei einem von fünf Treffern wird ein Unschuldiger verdächtigt. Bei Hunderttausenden Reisenden sind das jeden Tag sehr viele Menschen. Und es trifft nicht alle gleich. Studien zeigen, dass solche Systeme bei Frauen und Menschen mit dunkler Hautfarbe häufiger falsch liegen.",
        },
        {
          s: "Stefan Krause",
          t: "Darf ich da kurz einhaken? Kein Mensch wird allein aufgrund eines Treffers festgenommen. Ein Beamter prüft jeden Fall, bevor überhaupt jemand angesprochen wird. Die Maschine schlägt vor, der Mensch entscheidet.",
        },
        {
          s: "Dr. Ines Baumann",
          t: "Lassen Sie mich bitte ausreden. Mein Hauptbedenken ist ein grundsätzliches. Wenn jeder, der einen Bahnhof betritt, automatisch erfasst wird, verändert das unser Verhalten. Wer sich beobachtet fühlt, geht vielleicht nicht mehr zu einer Demonstration. Das ist ein schwerer Eingriff in die Grundrechte, und ich halte ihn nicht für verhältnismäßig.",
        },
        {
          s: "Moderatorin",
          t: "Gibt es einen Kompromiss, mit dem Sie beide leben könnten?",
        },
        {
          s: "Stefan Krause",
          t: "Ich könnte mir vorstellen, das System nur bei schweren Straftaten und mit richterlicher Genehmigung einzusetzen.",
        },
        {
          s: "Dr. Ines Baumann",
          t: "Da bin ich teilweise bei Ihnen. Eine klare gesetzliche Grenze wäre ein Fortschritt. Aber Technik, die einmal installiert ist, wird erfahrungsgemäß auch ausgeweitet. Deshalb spreche ich mich weiterhin gegen den flächendeckenden Einsatz aus.",
        },
      ],
      questions: [
        {
          q: "Was ist Herrn Krauses Hauptargument?",
          options: ["Die Kosten.", "Die Sicherheit.", "Der Datenschutz.", "Die Pünktlichkeit der Bahn."],
          answer: 1,
        },
        {
          q: "Was räumt Herr Krause ein?",
          options: [
            "Dass das System nicht perfekt ist.",
            "Dass das System zu teuer ist.",
            "Dass Polizisten besser sind.",
            "Dass niemand das System will.",
          ],
          answer: 0,
        },
        {
          q: "Was folgert Dr. Baumann aus der Trefferquote von achtzig Prozent?",
          options: [
            "Dass das System sehr zuverlässig ist.",
            "Dass bei einem von fünf Treffern ein Unschuldiger verdächtigt wird.",
            "Dass mehr Kameras nötig sind.",
            "Dass die Zahl gefälscht ist.",
          ],
          answer: 1,
        },
        {
          q: "Welches grundsätzliche Bedenken äußert sie?",
          options: [
            "Dass die Technik veraltet ist.",
            "Dass permanente Erfassung das Verhalten der Menschen verändert.",
            "Dass die Polizei zu wenig Personal hat.",
            "Dass Bahnhöfe zu groß sind.",
          ],
          answer: 1,
        },
        {
          q: "Welchen Kompromiss schlägt Herr Krause vor?",
          options: [
            "Das System nur nachts einzusetzen.",
            "Das System nur bei schweren Straftaten und mit richterlicher Genehmigung einzusetzen.",
            "Das System nur an kleinen Bahnhöfen zu testen.",
            "Ganz auf das System zu verzichten.",
          ],
          answer: 1,
        },
        {
          q: "Wie ist Dr. Baumanns abschließende Position?",
          options: [
            "Sie stimmt dem Einsatz zu.",
            "Sie ist weiterhin gegen den flächendeckenden Einsatz.",
            "Sie ist unentschieden.",
            "Sie fordert mehr Kameras.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Zwar verstehe ich das Bedürfnis nach Sicherheit, doch halte ich diesen Eingriff in die Grundrechte nicht für verhältnismäßig.",
    },
  ],
};

export default lesson;
