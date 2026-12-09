import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 2,
  title: "Es wird geforscht",
  grammar: "Passiv und Passiversatz",
  theme: "Wissenschaft und Technik",
  slides: [
    {
      title: "Lektion 2: Es wird geforscht",
      html: "<p>Wissenschaftliche Texte, Nachrichten und Behördenbriefe sind voller Passivkonstruktionen. In dieser Lektion geht es um:</p><ul><li>das <b>Vorgangspassiv</b> (<i>wird entwickelt</i>) in allen Zeiten</li><li>das <b>Zustandspassiv</b> (<i>ist entwickelt</i>)</li><li>das Passiv mit <b>Modalverben</b></li><li>das <b>unpersönliche Passiv</b> (<i>Es wird gearbeitet.</i>)</li><li>die <b>Passiversatzformen</b>: <i>sein + zu</i>, <i>sich lassen</i>, Adjektive auf <i>-bar</i> und <i>-lich</i></li></ul><div class='tip'>Im Passiv steht die Handlung im Mittelpunkt, nicht die Person. Darum ist es in der Wissenschaft so beliebt.</div>",
    },
    {
      title: "Das Vorgangspassiv",
      html: "<p><b>werden</b> + Partizip II. Im Perfekt heißt das Partizip von <i>werden</i> hier <b>worden</b>, nicht <i>geworden</i>.</p><div class='tbl'><table><tbody><tr><td>Präsens</td><td><span data-say>Das Verfahren wird entwickelt.</span></td></tr><tr><td>Präteritum</td><td><span data-say>Das Verfahren wurde entwickelt.</span></td></tr><tr><td>Perfekt</td><td><span data-say>Das Verfahren ist entwickelt worden.</span></td></tr><tr><td>Plusquamperfekt</td><td><span data-say>Das Verfahren war entwickelt worden.</span></td></tr><tr><td>Futur I</td><td><span data-say>Das Verfahren wird entwickelt werden.</span></td></tr></tbody></table></div><p>Wer handelt, steht mit <b>von</b> (Person, Institution). Ein Mittel oder eine Ursache steht mit <b>durch</b>.</p><div class='ex'><p><span class='pt' data-say>Die Daten wurden von einer Doktorandin ausgewertet.</span></p><p><span class='pt' data-say>Das Labor wurde durch einen Brand beschädigt.</span></p></div>",
    },
    {
      title: "Vorgang oder Zustand?",
      html: "<p>Das <b>Zustandspassiv</b> (<b>sein</b> + Partizip II) beschreibt das Ergebnis eines Vorgangs.</p><div class='ex'><p><span class='pt' data-say>Das Gerät wird gerade repariert.</span> (Vorgang)</p><p><span class='pt' data-say>Das Gerät ist repariert.</span> (Zustand: Es funktioniert wieder.)</p><p><span class='pt' data-say>Das Labor ist am Wochenende geschlossen.</span></p></div><div class='tip'>Vorsicht: <i>Die Tür ist geöffnet worden</i> (Vorgangspassiv, Perfekt) ist nicht dasselbe wie <i>Die Tür ist geöffnet</i> (Zustandspassiv, Präsens).</div>",
    },
    {
      title: "Passiv mit Modalverben",
      html: "<p>Modalverb + Partizip II + <b>werden</b>:</p><div class='ex'><p><span class='pt' data-say>Die Messung muss wiederholt werden.</span></p><p><span class='pt' data-say>Die Ergebnisse sollen im Frühjahr veröffentlicht werden.</span></p></div><p>Im Perfekt und im Konjunktiv II der Vergangenheit entsteht ein Doppelinfinitiv. Im Nebensatz steht <b>hat / hätte</b> davor:</p><div class='ex'><p><span class='pt' data-say>Die Studie hat abgebrochen werden müssen.</span></p><p><span class='pt' data-say>Kritiker meinen, dass das Medikament länger hätte getestet werden müssen.</span></p></div>",
    },
    {
      title: "Das unpersönliche Passiv",
      html: "<p>Auch Verben ohne Akkusativobjekt können ein Passiv bilden. Es gibt dann <b>kein Subjekt</b>. Steht nichts anderes auf Position 1, füllt <b>es</b> den Platz.</p><div class='ex'><p><span class='pt' data-say>Es wird rund um die Uhr geforscht.</span></p><p><span class='pt' data-say>Im Labor wird rund um die Uhr geforscht.</span></p></div><p>Auch der Dativ bleibt Dativ:</p><div class='ex'><p><span class='pt' data-say>Den Forschern wurde von der Stiftung geholfen.</span></p></div><div class='tip'>Falsch ist <i>Die Forscher wurden geholfen</i>. <i>helfen</i> hat ein Dativobjekt, und das wird im Passiv nicht zum Subjekt.</div>",
    },
    {
      title: "Passiversatz: sein + zu",
      html: "<p><b>sein + zu + Infinitiv</b> bedeutet <i>kann</i> oder <i>muss</i> + Passiv. Welche Bedeutung gemeint ist, zeigt der Kontext.</p><div class='ex'><p><span class='pt' data-say>Die Ergebnisse sind kaum zu überprüfen.</span> (= können kaum überprüft werden)</p><p><span class='pt' data-say>Der Antrag ist bis zum 30. Juni einzureichen.</span> (= muss eingereicht werden)</p></div><p>Bei trennbaren Verben steht <b>zu</b> in der Mitte: <i>einzureichen, durchzuführen</i>.</p><div class='tip'>Nicht verwechseln: <b>haben + zu</b> ist aktiv und bedeutet <i>müssen</i>: <i>Die Teilnehmer haben die Fragebögen auszufüllen.</i></div>",
    },
    {
      title: "Passiversatz: sich lassen, -bar, -lich",
      html: "<p><b>sich lassen + Infinitiv</b> = <i>kann</i> + Passiv:</p><div class='ex'><p><span class='pt' data-say>Das Verfahren lässt sich leicht auf andere Materialien übertragen.</span></p></div><p>Adjektive auf <b>-bar</b> und <b>-lich</b> drücken dasselbe kürzer aus:</p><div class='ex'><p><span class='pt' data-say>Das Verfahren ist übertragbar.</span></p><p><span class='pt' data-say>Ein gewisses Risiko ist unvermeidlich.</span></p><p><span class='pt' data-say>Das Gerät ist ab Herbst im Handel erhältlich.</span></p></div><div class='tip'>Auch <i>man</i> ist eine Alternative zum Passiv: <i>Man kann das Verfahren übertragen.</i></div>",
    },
    {
      title: "Register: Passiv im Alltag",
      html: "<p>In der gesprochenen Sprache gibt es weitere Formen:</p><ul><li><b>bekommen / kriegen</b> + Partizip II: <span class='pt' data-say>Ich habe das Gerät kostenlos geliefert bekommen.</span> (Die Person erhält etwas.)</li><li><b>gehören</b> + Partizip II (ugs., stark wertend): <span class='pt' data-say>So etwas gehört verboten!</span></li></ul><p>In Fachtexten finden Sie dagegen oft <b>Funktionsverbgefüge</b> mit passiver Bedeutung:</p><div class='ex'><p><span class='pt' data-say>Das Verfahren kommt bereits in der Industrie zum Einsatz.</span> (= wird eingesetzt)</p></div>",
    },
  ],
  vocab: [
    { group: "Wissenschaft und Technik", term: "das Verfahren", gloss: "process, method" },
    { group: "Wissenschaft und Technik", term: "die Versuchsreihe", gloss: "series of experiments" },
    { group: "Wissenschaft und Technik", term: "die Messung", gloss: "measurement" },
    { group: "Wissenschaft und Technik", term: "die Hypothese", gloss: "hypothesis" },
    { group: "Wissenschaft und Technik", term: "der Durchbruch", gloss: "breakthrough" },
    { group: "Wissenschaft und Technik", term: "der Prototyp", gloss: "prototype" },
    { group: "Wissenschaft und Technik", term: "die Fördermittel", gloss: "funding, grants (plural)" },
    { group: "Wissenschaft und Technik", term: "die Wirksamkeit", gloss: "effectiveness" },
    { group: "Wissenschaft und Technik", term: "die Nachhaltigkeit", gloss: "sustainability" },
    { group: "Wissenschaft und Technik", term: "die Anwendung", gloss: "application, use" },
    { group: "Wissenschaft und Technik", term: "der Rohstoff", gloss: "raw material" },
    { group: "Wissenschaft und Technik", term: "die Fachzeitschrift", gloss: "specialist journal" },
    {
      group: "Kollokationen",
      term: "einen Versuch durchführen",
      gloss: "to carry out an experiment",
      example: "Der Versuch wurde dreimal durchgeführt.",
    },
    {
      group: "Kollokationen",
      term: "eine These aufstellen",
      gloss: "to put forward a thesis",
      example: "Das Team stellte eine gewagte These auf.",
    },
    {
      group: "Kollokationen",
      term: "Daten erheben",
      gloss: "to collect data",
      example: "Die Daten wurden über zwei Jahre erhoben.",
    },
    {
      group: "Kollokationen",
      term: "Ergebnisse veröffentlichen",
      gloss: "to publish results",
      example: "Die Ergebnisse werden in einer Fachzeitschrift veröffentlicht.",
    },
    {
      group: "Kollokationen",
      term: "einen Antrag stellen",
      gloss: "to submit an application",
      example: "Für die Fördermittel muss ein Antrag gestellt werden.",
    },
    {
      group: "Kollokationen",
      term: "zum Einsatz kommen",
      gloss: "to be used, deployed",
      example: "Die Technik kommt bereits in Krankenhäusern zum Einsatz.",
    },
    {
      group: "Kollokationen",
      term: "Fortschritte erzielen",
      gloss: "to make progress",
      example: "In den letzten Jahren wurden große Fortschritte erzielt.",
    },
    {
      group: "Kollokationen",
      term: "an seine Grenzen stoßen",
      gloss: "to reach its limits",
      example: "Die alte Methode stößt an ihre Grenzen.",
    },
    {
      group: "Kollokationen",
      term: "in Serie gehen",
      gloss: "to go into series production",
      example: "Der Prototyp soll 2028 in Serie gehen.",
    },
    {
      group: "Kollokationen",
      term: "einen Beitrag leisten",
      gloss: "to make a contribution",
      example: "Das Projekt leistet einen Beitrag zum Klimaschutz.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "forschen an",
      gloss: "to do research on (+ Dat.)",
      example: "Sie forscht an neuen Speichermaterialien.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "beruhen auf",
      gloss: "to be based on (+ Dat.)",
      example: "Die Studie beruht auf Daten von 4000 Personen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich auswirken auf",
      gloss: "to have an effect on (+ Akk.)",
      example: "Die Temperatur wirkt sich auf das Ergebnis aus.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "bestehen aus",
      gloss: "to consist of (+ Dat.)",
      example: "Das Material besteht aus Glas und Silizium.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich beschäftigen mit",
      gloss: "to deal with (+ Dat.)",
      example: "Das Institut beschäftigt sich mit Recycling.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "abhängen von",
      gloss: "to depend on (+ Dat.)",
      example: "Vieles hängt von der Finanzierung ab.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "beitragen zu",
      gloss: "to contribute to (+ Dat.)",
      example: "Neue Verfahren tragen zur Nachhaltigkeit bei.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "schließen aus",
      gloss: "to conclude from (+ Dat.)",
      example: "Daraus schließen die Forscher, dass die These stimmt.",
    },
    { group: "Register und Passiversatz", term: "machbar", gloss: "feasible" },
    { group: "Register und Passiversatz", term: "nachvollziehbar", gloss: "understandable, comprehensible" },
    { group: "Register und Passiversatz", term: "vertretbar", gloss: "justifiable, acceptable" },
    { group: "Register und Passiversatz", term: "unvermeidlich", gloss: "unavoidable" },
    { group: "Register und Passiversatz", term: "erhältlich", gloss: "available (to buy)" },
    { group: "Register und Passiversatz", term: "tüfteln", gloss: "to tinker, fiddle (ugs.)" },
    { group: "Register und Passiversatz", term: "der Tüftler", gloss: "tinkerer, inventor type" },
    { group: "Register und Passiversatz", term: "die Erkenntnis", gloss: "insight, finding (gehoben)" },
    { group: "Register und Passiversatz", term: "herausfinden", gloss: "to find out (neutral)" },
    { group: "Register und Passiversatz", term: "ermitteln", gloss: "to determine, establish (formal)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Das neue Verfahren ___ seit drei Jahren am Institut ___.",
      options: ["wird … entwickelt", "ist … entwickelt worden", "wurde … entwickeln", "hat … entwickelt worden"],
      answer: 0,
      explain: "Mit <i>seit</i> für eine Handlung, die noch andauert, steht im Deutschen das Präsens.",
    },
    {
      type: "fill",
      prompt: "Die Ergebnisse sind letzte Woche in einer Fachzeitschrift veröffentlicht ___.",
      answers: ["worden"],
      explain: "Perfekt Passiv: <i>sein</i> + Partizip II + <b>worden</b>.",
    },
    {
      type: "mc",
      prompt: "»Das Labor ist ab 18 Uhr geschlossen.« Was drückt der Satz aus?",
      options: ["einen Vorgang", "einen Zustand", "eine Vermutung", "eine Aufforderung"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie »von« oder »durch«.",
      prompt:
        "Die Daten werden ___ einer Doktorandin ausgewertet. Das alte Gebäude wurde ___ ein Erdbeben schwer beschädigt.",
      answers: ["von", "durch"],
    },
    {
      type: "fill",
      prompt: "Die Messungen waren ungenau. Sie müssen noch einmal ___ ___ (wiederholen).",
      answers: ["wiederholt", "werden"],
    },
    {
      type: "mc",
      prompt: "Experten kritisieren, dass das Gerät vor der Markteinführung länger ___.",
      options: [
        "getestet werden müssen hätte",
        "hätte getestet werden müssen",
        "hätte müssen getestet werden",
        "getestet hätte werden müssen",
      ],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "In vielen Laboren ___ auch am Wochenende gearbeitet.",
      answers: ["wird"],
      explain: "Unpersönliches Passiv: kein Subjekt, das Verb steht in der 3. Person Singular.",
    },
    {
      type: "fill",
      instr: "Formen Sie mit »sein + zu« um.",
      prompt: "Man kann das Ergebnis kaum überprüfen. → Das Ergebnis ist kaum ___ ___.",
      answers: ["zu", "überprüfen"],
    },
    {
      type: "fill",
      instr: "Formen Sie mit »sich lassen« um.",
      prompt:
        "Man kann das Verfahren leicht auf andere Materialien übertragen. → Das Verfahren ___ ___ leicht auf andere Materialien übertragen.",
      answers: ["lässt", "sich"],
    },
    {
      type: "match",
      instr: "Welches Adjektiv passt?",
      pairs: [
        ["Das kann man machen.", "machbar"],
        ["Das kann man nachvollziehen.", "nachvollziehbar"],
        ["Das kann man vertreten.", "vertretbar"],
        ["Das kann man nicht vermeiden.", "unvermeidlich"],
        ["Das kann man kaufen.", "erhältlich"],
        ["Das kann man übertragen.", "übertragbar"],
      ],
    },
    {
      type: "mc",
      prompt: "Welche Formulierung passt in einen wissenschaftlichen Bericht?",
      options: [
        "Wir haben noch nicht rausgekriegt, woran es liegt.",
        "Keine Ahnung, warum das passiert.",
        "Die Ursache konnte bislang nicht ermittelt werden.",
        "Da tüfteln wir noch dran.",
      ],
      answer: 2,
    },
    {
      type: "match",
      instr: "Ordnen Sie die Kollokationen zu.",
      pairs: [
        ["Daten", "erheben"],
        ["eine These", "aufstellen"],
        ["einen Antrag", "stellen"],
        ["Fortschritte", "erzielen"],
        ["einen Beitrag", "leisten"],
        ["zum Einsatz", "kommen"],
      ],
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Die Studie beruht ___ Daten von 4000 Patienten. Das Ergebnis hängt stark ___ der Temperatur ab.",
      answers: ["auf", "von"],
    },
    {
      type: "order",
      words: ["Die", "Ergebnisse", "sollen", "im", "Frühjahr", "veröffentlicht", "werden."],
      alt: ["Im Frühjahr sollen die Ergebnisse veröffentlicht werden."],
    },
    {
      type: "listen",
      instr: "Radiobericht. Hören Sie den Beitrag und beantworten Sie die Fragen.",
      intro: "Aus dem Wissenschaftsmagazin: Was passiert mit alten Solarmodulen?",
      lines: [
        {
          s: "Sprecherin",
          t: "In Deutschland sind in den vergangenen zwanzig Jahren Millionen Solarmodule installiert worden. Viele davon erreichen bald das Ende ihrer Lebensdauer. Was mit ihnen geschehen soll, ist noch nicht vollständig geklärt. In Freiberg in Sachsen wird seit drei Jahren an einer Antwort geforscht.",
        },
        {
          s: "Sprecherin",
          t: "Im Labor von Jonas Weber liegen zerbrochene Glasplatten in großen Kisten. Bisher werden alte Module meist geschreddert. Dabei werden vor allem das Glas und das Aluminium zurückgewonnen. Das wertvolle Silizium und das Silber gehen dagegen größtenteils verloren.",
        },
        {
          s: "Jonas Weber",
          t: "Das herkömmliche Verfahren stößt hier klar an seine Grenzen. Die einzelnen Schichten sind fest miteinander verklebt und lassen sich mechanisch kaum trennen. Wir haben deshalb einen Ansatz entwickelt, bei dem der Kunststoff zwischen den Schichten mit Wärme und einem speziellen Lösungsmittel aufgelöst wird.",
        },
        {
          s: "Sprecherin",
          t: "Die ersten Versuchsreihen verliefen vielversprechend. Nach Angaben des Teams können bis zu fünfundneunzig Prozent der Rohstoffe zurückgewonnen werden. Die Ergebnisse sind im Herbst in einer internationalen Fachzeitschrift veröffentlicht worden.",
        },
        {
          s: "Jonas Weber",
          t: "Wir sind aber noch nicht am Ziel. Im Labor arbeiten wir mit ein paar hundert Modulen. Für die Industrie müssten es Hunderttausende sein. Ob das Verfahren auch in diesem Maßstab wirtschaftlich ist, muss erst noch gezeigt werden.",
        },
        {
          s: "Sprecherin",
          t: "Ein weiteres Problem: Das Lösungsmittel ist nicht ganz unbedenklich. Es muss nach jedem Durchgang aufbereitet werden, damit es wiederverwendet werden kann. Daran wird zurzeit gearbeitet.",
        },
        {
          s: "Sprecherin",
          t: "Finanziert wird das Projekt durch Fördermittel des Bundes. Ein Recyclingunternehmen aus Nordrhein-Westfalen hat bereits Interesse angemeldet. Wenn alles nach Plan läuft, soll im kommenden Jahr eine Pilotanlage gebaut werden. Dort könnten dann einige tausend Module pro Monat verarbeitet werden.",
        },
        {
          s: "Jonas Weber",
          t: "Ich halte das für machbar. Aber wir sollten ehrlich sein: Das beste Modul ist immer noch das, das gar nicht erst recycelt werden muss, weil es dreißig oder vierzig Jahre hält.",
        },
      ],
      questions: [
        {
          q: "Was ist das Problem bei den bisherigen Recyclingverfahren?",
          options: [
            "Sie sind zu teuer für die Betreiber.",
            "Wertvolle Stoffe wie Silizium und Silber gehen verloren.",
            "Das Glas kann nicht wiederverwendet werden.",
            "Sie sind in Deutschland verboten.",
          ],
          answer: 1,
        },
        {
          q: "Wie funktioniert der neue Ansatz?",
          options: [
            "Die Module werden besonders fein geschreddert.",
            "Die Schichten werden mit Wärme und einem Lösungsmittel getrennt.",
            "Das Silizium wird mit Magneten herausgezogen.",
            "Die Module werden repariert und weiterverkauft.",
          ],
          answer: 1,
        },
        {
          q: "Was ist mit den Ergebnissen passiert?",
          options: [
            "Sie wurden in einer Fachzeitschrift veröffentlicht.",
            "Sie werden noch geheim gehalten.",
            "Sie wurden von der Industrie bezweifelt.",
            "Sie sollen im kommenden Jahr veröffentlicht werden.",
          ],
          answer: 0,
        },
        {
          q: "Was muss laut Jonas Weber noch gezeigt werden?",
          options: [
            "Dass das Verfahren im großen Maßstab wirtschaftlich ist.",
            "Dass die Module dreißig Jahre halten.",
            "Dass das Lösungsmittel ungefährlich ist.",
            "Dass genug Module installiert werden.",
          ],
          answer: 0,
        },
        {
          q: "Wie wird das Projekt finanziert?",
          options: [
            "Von einem Recyclingunternehmen.",
            "Durch Fördermittel des Bundes.",
            "Durch Spenden.",
            "Von der Europäischen Union.",
          ],
          answer: 1,
        },
        {
          q: "Was meint Weber mit seinem letzten Satz?",
          options: [
            "Recycling ist überflüssig.",
            "Module sollten möglichst lange halten.",
            "Alte Module sollten nicht ersetzt werden.",
            "Sein Verfahren ist das beste auf dem Markt.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Bevor das Verfahren in großem Maßstab eingesetzt werden kann, müssen noch zahlreiche Versuchsreihen durchgeführt werden.",
    },
  ],
};

export default lesson;
