import type { Exercise } from "../../types.ts";

/**
 * Hand-written parts of the final test, modeled on Goethe-Zertifikat C1 and TestDaF:
 * reading, listening, writing and speaking. The engine adds one drawn item per lesson
 * (language in use) plus listening tasks and dictations from the lessons, and runs
 * everything in exam order with each part counting equally. Writing and speaking are
 * self-marked against a model answer.
 */
const items: readonly Exercise[] = [
  // ── Lesen ──────────────────────────────────────────────────────────
  {
    type: "read",
    instr: "Lesen, Teil 1. Lesen Sie den Zeitungsartikel und beantworten Sie die Fragen.",
    title: "Die Rückkehr der Reparatur",
    text: [
      "Noch vor wenigen Jahren galt es als Zeitverschwendung, einen defekten Toaster zur Reparatur zu bringen. Ein neues Gerät kostete kaum mehr als die Arbeitsstunde eines Handwerkers, und viele Hersteller verbauten ihre Teile so, dass sie sich ohne Spezialwerkzeug gar nicht öffnen ließen. Inzwischen zeichnet sich jedoch eine Trendwende ab.",
      "In zahlreichen Städten haben sich sogenannte Repair-Cafés etabliert, in denen Ehrenamtliche gemeinsam mit den Besitzern kaputte Geräte instand setzen. Was als Nischenbewegung begann, hat längst die Politik erreicht: Auf europäischer Ebene wurde ein »Recht auf Reparatur« beschlossen, das Hersteller verpflichtet, Ersatzteile über viele Jahre bereitzuhalten und Reparaturanleitungen zugänglich zu machen. Einige Bundesländer fördern Reparaturen zudem mit einem Bonus, der einen Teil der Kosten übernimmt.",
      "Kritiker wenden ein, dass solche Maßnahmen zwar gut gemeint, in ihrer Wirkung aber begrenzt seien. Solange Neugeräte aufgrund der Massenproduktion billiger seien als die Arbeitszeit eines Fachbetriebs, werde sich am Konsumverhalten wenig ändern. Zudem fehle es in vielen Regionen schlicht an Werkstätten: Das Handwerk leide unter Nachwuchsmangel, und gerade im ländlichen Raum hätten zahlreiche Betriebe in den vergangenen Jahren aufgegeben.",
      "Befürworter halten dagegen, dass es um mehr gehe als um eine einfache Kostenrechnung. Jedes reparierte Gerät spare Rohstoffe und Energie, die für die Herstellung eines neuen nötig gewesen wären. Außerdem verändere die Erfahrung, etwas selbst wieder zum Laufen gebracht zu haben, das Verhältnis zu den Dingen. Wer einmal erlebt habe, wie einfach sich ein Wackelkontakt beheben lasse, kaufe künftig womöglich bewusster ein und achte auf langlebige Produkte.",
      "Ob die Reparatur tatsächlich zur neuen Normalität wird, dürfte nicht zuletzt davon abhängen, ob die Hersteller ihre Produkte reparaturfreundlicher gestalten. Erste Unternehmen werben bereits offensiv mit austauschbaren Akkus und verschraubten statt verklebten Gehäusen. Ein Umdenken scheint also eingesetzt zu haben, auch wenn der Weg zu einer echten Kreislaufwirtschaft noch weit ist.",
    ],
    questions: [
      {
        q: "Warum lohnten sich Reparaturen früher oft nicht?",
        options: [
          "Weil es keine Handwerker gab.",
          "Weil Neugeräte kaum teurer waren als die Reparatur und Geräte schwer zu öffnen waren.",
          "Weil Reparaturen verboten waren.",
          "Weil die Geräte nie kaputtgingen.",
        ],
        answer: 1,
      },
      {
        q: "Was regelt das »Recht auf Reparatur«?",
        options: [
          "Dass Reparaturen kostenlos sein müssen.",
          "Dass Hersteller Ersatzteile bereithalten und Anleitungen zugänglich machen müssen.",
          "Dass Repair-Cafés staatlich finanziert werden.",
          "Dass Neugeräte teurer werden.",
        ],
        answer: 1,
      },
      {
        q: "Welches Argument bringen die Kritiker vor?",
        options: [
          "Reparaturen seien gefährlich.",
          "Solange Neugeräte billiger seien, ändere sich wenig, und es fehle an Werkstätten.",
          "Die Verbraucher wollten keine Reparaturen.",
          "Repair-Cafés seien illegal.",
        ],
        answer: 1,
      },
      {
        q: "Welchen Effekt sehen die Befürworter über die Kosten hinaus?",
        options: [
          "Reparieren verändere das Verhältnis zu den Dingen und führe zu bewussterem Konsum.",
          "Reparieren schaffe viele neue Industriearbeitsplätze.",
          "Reparieren mache Geräte schneller.",
          "Reparieren senke die Steuern.",
        ],
        answer: 0,
      },
      {
        q: "Wie bewertet der Autor die Lage am Ende?",
        options: [
          "Die Kreislaufwirtschaft ist bereits erreicht.",
          "Ein Umdenken hat begonnen, aber der Weg ist noch weit.",
          "Die Reparaturbewegung ist gescheitert.",
          "Die Hersteller lehnen jede Veränderung ab.",
        ],
        answer: 1,
      },
    ],
  },
  {
    type: "read",
    instr: "Lesen, Teil 2. Lesen Sie den Auszug aus einem Fachtext und beantworten Sie die Fragen.",
    title: "Mehrsprachigkeit und kognitive Flexibilität",
    text: [
      "Die These, dass mehrsprachig aufwachsende Kinder kognitive Vorteile gegenüber einsprachigen Gleichaltrigen hätten, ist in den vergangenen zwei Jahrzehnten intensiv untersucht worden. Frühe Studien legten nahe, dass der ständige Wechsel zwischen zwei Sprachen die sogenannten exekutiven Funktionen trainiere, also etwa die Fähigkeit, Aufmerksamkeit zu steuern und störende Reize auszublenden.",
      "Neuere Metaanalysen zeichnen allerdings ein deutlich zurückhaltenderes Bild. Werden Faktoren wie sozioökonomischer Status und Bildungshintergrund der Eltern konsequent berücksichtigt, schrumpfen die gemessenen Unterschiede häufig auf ein statistisch kaum signifikantes Maß. Zudem ist von einem Publikationsbias auszugehen: Studien, die einen Vorteil fanden, wurden mit höherer Wahrscheinlichkeit veröffentlicht als solche ohne Befund.",
      "Unbestritten bleibt indes, dass Mehrsprachigkeit keinerlei Nachteile für die kognitive Entwicklung mit sich bringt, wie es in der Mitte des vergangenen Jahrhunderts noch verbreitet angenommen wurde. Für die Bildungspolitik ergibt sich daraus eine klare Konsequenz: Die Förderung der Herkunftssprachen ist nicht als Hindernis für den Erwerb der Landessprache zu betrachten.",
    ],
    questions: [
      {
        q: "Was legten frühe Studien nahe?",
        options: [
          "Mehrsprachigkeit schade der Entwicklung.",
          "Der Sprachwechsel trainiere die exekutiven Funktionen.",
          "Mehrsprachige Kinder lernten langsamer lesen.",
          "Es gebe keinen Unterschied.",
        ],
        answer: 1,
      },
      {
        q: "Was zeigen neuere Metaanalysen?",
        options: [
          "Die Vorteile sind noch größer als gedacht.",
          "Berücksichtigt man soziale Faktoren, schrumpfen die Unterschiede oft stark.",
          "Mehrsprachigkeit führt zu Nachteilen.",
          "Es gibt keine neueren Studien.",
        ],
        answer: 1,
      },
      {
        q: "Was ist mit »Publikationsbias« gemeint?",
        options: [
          "Studien mit positivem Befund wurden eher veröffentlicht.",
          "Verlage lehnen Studien zur Mehrsprachigkeit ab.",
          "Studien werden nur auf Englisch veröffentlicht.",
          "Forscher fälschen Ergebnisse.",
        ],
        answer: 0,
      },
      {
        q: "Welche Schlussfolgerung zieht der Text für die Bildungspolitik?",
        options: [
          "Herkunftssprachen sollten nicht gefördert werden.",
          "Die Förderung der Herkunftssprachen behindert den Erwerb der Landessprache nicht.",
          "Alle Kinder sollten zweisprachig erzogen werden.",
          "Die Forschung sollte eingestellt werden.",
        ],
        answer: 1,
      },
    ],
  },

  // ── Hören ──────────────────────────────────────────────────────────
  {
    type: "listen",
    instr: "Hören, Teil 1. Hören Sie das Interview und beantworten Sie die Fragen.",
    intro:
      "Ein Interview aus der Sendung »Arbeitswelten« mit der Stadtplanerin Dr. Katrin Weidner über die Zukunft der Innenstädte.",
    lines: [
      {
        s: "Moderator",
        t: "Frau Dr. Weidner, in vielen deutschen Innenstädten stehen Geschäfte leer. Ist die klassische Fußgängerzone ein Auslaufmodell?",
      },
      {
        s: "Dr. Katrin Weidner",
        t: "Als reine Einkaufsmeile vermutlich ja. Der Onlinehandel hat dem stationären Handel viele Kunden abgenommen, und die Pandemie hat diese Entwicklung noch beschleunigt. Aber ich würde nicht vom Ende der Innenstadt sprechen, sondern von einem Wandel ihrer Funktion. Die Frage ist: Was soll die Innenstadt sein, wenn sie nicht mehr in erster Linie ein Ort zum Einkaufen ist?",
      },
      {
        s: "Moderator",
        t: "Und was ist Ihre Antwort?",
      },
      {
        s: "Dr. Katrin Weidner",
        t: "Ein Ort, an dem man sich gern aufhält, auch ohne etwas zu kaufen. Das heißt: mehr Grün, mehr Sitzgelegenheiten, Spielplätze, Kultur. Und vor allem wieder mehr Wohnen. In den Siebzigerjahren hat man das Wohnen aus vielen Innenstädten verdrängt. Wenn wir leer stehende Kaufhäuser zu Wohnungen, Schulen oder Bibliotheken umbauen, kehrt das Leben zurück, auch am Abend.",
      },
      {
        s: "Moderator",
        t: "Das klingt gut, aber wer soll das bezahlen?",
      },
      {
        s: "Dr. Katrin Weidner",
        t: "Das ist tatsächlich der Knackpunkt. Viele Immobilien gehören Fonds, die auf hohe Mieten aus dem Einzelhandel spekulieren und lieber leer stehen lassen, als die Miete zu senken. Hier müssen die Kommunen mehr Einfluss bekommen, etwa durch ein Vorkaufsrecht. Einige Städte haben außerdem gute Erfahrungen mit Zwischennutzungen gemacht: Junge Unternehmen oder Künstler dürfen leere Läden für ein, zwei Jahre günstig nutzen. Das belebt die Straße und zeigt, was möglich ist.",
      },
      {
        s: "Moderator",
        t: "Welche Rolle spielt der Verkehr?",
      },
      {
        s: "Dr. Katrin Weidner",
        t: "Eine große. Es gibt die Sorge, dass weniger Parkplätze weniger Kunden bedeuten. Die Erfahrung zeigt eher das Gegenteil: Wo Straßen verkehrsberuhigt wurden, ist die Aufenthaltsqualität gestiegen, und die Menschen bleiben länger. Allerdings muss der Nahverkehr dann auch wirklich gut sein, sonst schließt man Menschen aus dem Umland aus.",
      },
    ],
    questions: [
      {
        q: "Wie beurteilt Dr. Weidner die Lage der Innenstädte?",
        options: [
          "Die Innenstadt hat keine Zukunft mehr.",
          "Ihre Funktion wandelt sich, sie ist nicht am Ende.",
          "Es gibt kein Problem mit Leerstand.",
          "Der Onlinehandel wird bald verschwinden.",
        ],
        answer: 1,
      },
      {
        q: "Was soll laut Dr. Weidner wieder mehr in die Innenstädte?",
        options: ["Parkhäuser.", "Wohnen.", "Großkaufhäuser.", "Büros von Banken."],
        answer: 1,
      },
      {
        q: "Was nennt sie als Knackpunkt?",
        options: [
          "Die Finanzierung, weil viele Immobilien Fonds gehören, die auf hohe Mieten setzen.",
          "Den Widerstand der Bewohner.",
          "Den Denkmalschutz.",
          "Fehlende Architekten.",
        ],
        answer: 0,
      },
      {
        q: "Was sind Zwischennutzungen?",
        options: [
          "Leere Läden werden abgerissen.",
          "Junge Unternehmen oder Künstler nutzen leere Läden für begrenzte Zeit günstig.",
          "Läden werden nur am Wochenende geöffnet.",
          "Die Stadt kauft alle leeren Läden.",
        ],
        answer: 1,
      },
      {
        q: "Was zeigt die Erfahrung mit verkehrsberuhigten Straßen?",
        options: [
          "Es kommen weniger Kunden.",
          "Die Aufenthaltsqualität steigt, und die Menschen bleiben länger.",
          "Die Mieten sinken stark.",
          "Der Nahverkehr wird überflüssig.",
        ],
        answer: 1,
      },
      {
        q: "Welche Bedingung nennt sie dafür?",
        options: [
          "Mehr Parkplätze am Stadtrand.",
          "Einen wirklich guten Nahverkehr.",
          "Höhere Parkgebühren.",
          "Ein Verbot des Onlinehandels.",
        ],
        answer: 1,
      },
    ],
  },

  // ── Schreiben ──────────────────────────────────────────────────────
  {
    type: "write",
    instr: "Schreiben, Teil 1 (ca. 70 Minuten). Schreiben Sie einen argumentierenden Text.",
    task: "<p>In einem Onlineforum wird diskutiert: <b>»Sollten Städte private Autos aus den Innenstädten verbannen?«</b></p><p>Schreiben Sie einen Forumsbeitrag von <b>mindestens 230 Wörtern</b>. Gehen Sie dabei auf folgende Punkte ein:</p><ul><li>Vorteile einer autofreien Innenstadt</li><li>mögliche Nachteile für bestimmte Gruppen</li><li>Ihre eigene Position mit Begründung</li><li>ein alternativer Vorschlag oder Kompromiss</li></ul><p>Achten Sie auf einen klaren Aufbau, passende Konnektoren und einen angemessenen, sachlichen Stil.</p>",
    minWords: 230,
    model:
      "<p>Die Frage, ob private Autos aus den Innenstädten verbannt werden sollten, wird derzeit in vielen Städten kontrovers diskutiert. Ich möchte im Folgenden beide Seiten beleuchten und anschließend meine eigene Position darlegen.</p><p>Für eine autofreie Innenstadt spricht vor allem die höhere Lebensqualität. Wo weniger Autos fahren, sinken Lärm und Luftverschmutzung, und auf den frei werdenden Flächen könnten Bäume, Spielplätze oder Cafés entstehen. Erfahrungen aus Städten wie Kopenhagen zeigen zudem, dass verkehrsberuhigte Zonen keineswegs zu weniger Umsatz im Einzelhandel führen müssen; im Gegenteil, die Menschen halten sich dort länger auf.</p><p>Allerdings darf man die Nachteile nicht unterschätzen. Ältere Menschen, Menschen mit Behinderung oder Handwerker sind häufig auf das Auto angewiesen. Auch Pendler aus dem ländlichen Umland, wo Busse oft nur stündlich fahren, hätten das Nachsehen. Ein pauschales Verbot würde diese Gruppen benachteiligen.</p><p>Meines Erachtens überwiegen dennoch die Vorteile, sofern die Umstellung schrittweise und sozial ausgewogen erfolgt. Statt eines sofortigen Verbots schlage ich deshalb einen Kompromiss vor: Die Kernzone wird für den privaten Durchgangsverkehr gesperrt, während Lieferverkehr, Taxis und Fahrzeuge mit Behindertenausweis weiterhin zugelassen sind. Gleichzeitig müssten Park-and-Ride-Plätze am Stadtrand und ein dichter Takt im Nahverkehr geschaffen werden.</p><p>Zusammenfassend lässt sich sagen, dass eine autoarme Innenstadt ein lohnendes Ziel ist. Entscheidend ist jedoch, dass niemand auf dem Weg dorthin zurückgelassen wird.</p>",
    criteria: [
      "Mein Text hat mindestens 230 Wörter und eine klare Gliederung (Einleitung, Hauptteil, Schluss).",
      "Ich bin auf alle vier Punkte der Aufgabe eingegangen.",
      "Ich habe meine Argumente begründet und mit Beispielen gestützt.",
      "Ich habe Gegenargumente aufgegriffen und entkräftet (z. B. mit <i>zwar … aber</i>, <i>allerdings</i>).",
      "Ich habe abwechslungsreiche Konnektoren verwendet (z. B. <i>zudem, dennoch, sofern, statt</i>).",
      "Ich habe mindestens zwei C1-Strukturen eingesetzt (z. B. Nominalstil, Konjunktiv II, Partizipialattribut, Funktionsverbgefüge).",
      "Mein Stil ist durchgehend sachlich und dem Forum angemessen (kein Umgangston).",
      "Meine Grammatik und Rechtschreibung sind weitgehend korrekt; Fehler behindern das Verständnis nicht.",
    ],
  },
  {
    type: "write",
    instr: "Schreiben, Teil 2 (ca. 20 Minuten). Schreiben Sie eine formelle E-Mail.",
    task: "<p>Sie haben an einem Wochenendseminar zum Thema »Nachhaltig wirtschaften« teilgenommen. Leider war die Veranstaltung nicht wie angekündigt: Zwei von vier Vorträgen fielen aus, und die versprochenen Unterlagen wurden nicht verschickt.</p><p>Schreiben Sie eine E-Mail an die Veranstalterin, Frau Dr. Kessler (<b>mindestens 120 Wörter</b>):</p><ul><li>Beschreiben Sie das Problem sachlich.</li><li>Äußern Sie Ihre Enttäuschung höflich.</li><li>Formulieren Sie eine konkrete Forderung.</li></ul>",
    minWords: 120,
    model:
      "<p>Sehr geehrte Frau Dr. Kessler,</p><p>vom 14. bis 16. März habe ich an Ihrem Wochenendseminar »Nachhaltig wirtschaften« teilgenommen. Leider muss ich Ihnen mitteilen, dass die Veranstaltung nicht den Erwartungen entsprach, die durch Ihre Ankündigung geweckt worden waren.</p><p>Von den vier angekündigten Vorträgen fanden lediglich zwei statt. Für die ausgefallenen Beiträge wurde weder ein Ersatz angeboten noch eine Erklärung gegeben. Darüber hinaus wurden die in der Ausschreibung zugesicherten Seminarunterlagen bis heute nicht verschickt, obwohl ich bereits zweimal nachgefragt habe.</p><p>Da ich die volle Teilnahmegebühr von 280 Euro entrichtet habe, bin ich über diesen Ablauf sehr enttäuscht. Ich bitte Sie daher, mir die Unterlagen bis Ende des Monats zukommen zu lassen und mir einen angemessenen Teil der Gebühr, mindestens jedoch die Hälfte, zu erstatten.</p><p>Für eine baldige Rückmeldung wäre ich Ihnen dankbar.</p><p>Mit freundlichen Grüßen<br>Alex Weber</p>",
    criteria: [
      "Anrede, Betreff bzw. Einleitung und Grußformel sind formell korrekt.",
      "Ich habe das Problem sachlich und konkret beschrieben.",
      "Ich habe meine Enttäuschung höflich, aber deutlich ausgedrückt.",
      "Meine Forderung ist konkret (was, bis wann).",
      "Ich habe formelle Redemittel verwendet (z. B. <i>Leider muss ich Ihnen mitteilen …, Ich bitte Sie daher …</i>).",
      "Der Text hat mindestens 120 Wörter und ist weitgehend fehlerfrei.",
    ],
  },

  // ── Sprechen ───────────────────────────────────────────────────────
  {
    type: "speak",
    instr: "Sprechen, Teil 1. Halten Sie einen kurzen Vortrag (ca. 3–4 Minuten).",
    task: "<p>Thema: <b>»Lebenslanges Lernen – Pflicht oder Chance?«</b></p><ul><li>Stellen Sie das Thema kurz vor und erklären Sie, warum es aktuell ist.</li><li>Beschreiben Sie zwei Formen des lebenslangen Lernens (z. B. berufliche Weiterbildung, Sprachen, Ehrenamt).</li><li>Nennen Sie Vor- und Nachteile.</li><li>Beziehen Sie sich auf Ihr Heimatland oder Ihre eigene Erfahrung.</li><li>Schließen Sie mit Ihrer persönlichen Meinung.</li></ul>",
    prepSeconds: 240,
    model:
      "<p>In meinem Vortrag geht es um die Frage, ob lebenslanges Lernen eher eine Pflicht oder eine Chance ist. Das Thema ist aktueller denn je, denn die Arbeitswelt verändert sich durch Digitalisierung und künstliche Intelligenz so schnell, dass das Wissen aus der Ausbildung oft nach wenigen Jahren veraltet ist.</p><p>Ich möchte zwei Formen des lebenslangen Lernens vorstellen. Die erste ist die berufliche Weiterbildung, also Kurse oder Zertifikate, die man neben dem Job absolviert. Die zweite ist das informelle Lernen in der Freizeit, zum Beispiel eine neue Sprache oder ein Ehrenamt, bei dem man ganz andere Fähigkeiten erwirbt.</p><p>Die Vorteile liegen auf der Hand: Man bleibt auf dem Arbeitsmarkt gefragt, geistig beweglich und lernt neue Menschen kennen. Allerdings gibt es auch Schattenseiten. Wer Vollzeit arbeitet und Kinder hat, empfindet die Erwartung, ständig dazuzulernen, schnell als zusätzlichen Druck. Außerdem ist Weiterbildung oft teuer, und nicht jeder Arbeitgeber beteiligt sich an den Kosten.</p><p>In meinem Heimatland … (hier eigene Erfahrung einfügen, z. B.: Ich selbst habe mit dreißig angefangen, Deutsch zu lernen, und das hat mir beruflich viele Türen geöffnet.)</p><p>Zusammenfassend bin ich der Meinung, dass lebenslanges Lernen vor allem eine Chance ist, allerdings nur dann, wenn es freiwillig bleibt und Zeit und Geld dafür fair verteilt werden. Vielen Dank für Ihre Aufmerksamkeit.</p>",
    criteria: [
      "Ich habe den Vortrag klar eingeleitet und das Thema vorgestellt.",
      "Ich habe alle fünf Punkte der Aufgabe behandelt.",
      "Ich habe Gliederungssignale verwendet (z. B. <i>zunächst, außerdem, zusammenfassend</i>).",
      "Ich habe Vor- und Nachteile abgewogen und meine Meinung begründet.",
      "Ich habe frei und flüssig gesprochen, ohne lange Pausen.",
      "Ich habe ca. 3–4 Minuten gesprochen.",
      "Meine Aussprache war gut verständlich.",
    ],
  },
  {
    type: "speak",
    instr:
      "Sprechen, Teil 2. Diskutieren Sie (ca. 5 Minuten). Sprechen Sie Ihre Beiträge laut, als säße Ihnen jemand gegenüber.",
    task: "<p>Ihre Gesprächspartnerin vertritt folgende Position:</p><p><i>»Homeoffice sollte für alle Büroarbeitsplätze zum gesetzlichen Recht werden. Es spart Zeit, schont die Umwelt und macht die Menschen zufriedener.«</i></p><ul><li>Reagieren Sie auf die Aussage: Stimmen Sie teilweise zu?</li><li>Bringen Sie mindestens zwei Gegenargumente oder Bedenken vor.</li><li>Gehen Sie auf einen möglichen Einwand Ihrer Partnerin ein.</li><li>Schlagen Sie einen Kompromiss vor.</li></ul>",
    prepSeconds: 60,
    model:
      "<p>Da gebe ich Ihnen teilweise recht: Für viele Beschäftigte bedeutet Homeoffice tatsächlich weniger Pendelzeit und mehr Flexibilität, und das wirkt sich sicher positiv auf die Zufriedenheit aus.</p><p>Allerdings habe ich Bedenken, ob ein gesetzliches Recht für alle die richtige Lösung ist. Erstens leidet in manchen Teams die Zusammenarbeit, wenn man sich kaum noch persönlich sieht. Gerade neue Kolleginnen und Kollegen lernen viel durch spontane Gespräche im Büro. Zweitens verschwimmen zu Hause oft die Grenzen zwischen Arbeit und Freizeit, und nicht jeder hat eine ruhige Wohnung mit einem eigenen Arbeitszimmer.</p><p>Sie könnten jetzt einwenden, dass man diese Probleme durch gute Organisation lösen kann. Das stimmt zum Teil, aber eine starre gesetzliche Regel lässt den Betrieben wenig Spielraum für ihre jeweilige Situation.</p><p>Mein Vorschlag wäre deshalb ein Kompromiss: ein Anspruch auf zum Beispiel zwei Homeoffice-Tage pro Woche, sofern die Tätigkeit es zulässt, kombiniert mit festen Präsenztagen für das ganze Team. So hätte man die Vorteile beider Modelle.</p>",
    criteria: [
      "Ich habe auf die Position der Partnerin direkt reagiert (Zustimmung oder Widerspruch).",
      "Ich habe mindestens zwei begründete Gegenargumente gebracht.",
      "Ich habe einen möglichen Einwand vorweggenommen und darauf geantwortet.",
      "Ich habe einen konkreten Kompromiss vorgeschlagen.",
      "Ich habe Diskussionsredemittel verwendet (z. B. <i>Da gebe ich Ihnen teilweise recht, aber …</i>).",
      "Ich bin höflich und sachlich geblieben.",
    ],
  },
];

export default items;
