import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 12,
  title: "Wegen steigender Preise",
  grammar: "Nominalisierung von Nebensätzen",
  theme: "Wirtschaft und Konsum",
  slides: [
    {
      title: "Lektion 12: Wegen steigender Preise",
      html: "<p>In Lektion 11 haben Sie einzelne Verben nominalisiert. Jetzt werden ganze <b>Nebensätze</b> zu Präpositionalgruppen. In dieser Lektion geht es um:</p><ul><li>kausal: <i>weil → wegen, aufgrund, infolge</i></li><li>konzessiv: <i>obwohl → trotz</i></li><li>temporal: <i>als, wenn, nachdem, bevor → bei, nach, vor</i></li><li>final und konditional: <i>damit, um … zu → zu, zwecks; wenn → bei, im Fall</i></li><li>modal und negativ: <i>indem → durch; ohne dass → ohne</i></li></ul><div class='tip'>Thema ist Wirtschaft und Konsum: Preise, Inflation, Kaufverhalten.</div>",
    },
    {
      title: "Kausal und konzessiv",
      html: "<div class='tbl'><table><thead><tr><th>Nebensatz</th><th>Präposition</th></tr></thead><tbody><tr><td>weil, da</td><td>wegen, aufgrund, infolge + Gen.</td></tr><tr><td>weil … fehlt</td><td>mangels + Gen.</td></tr><tr><td>obwohl</td><td>trotz + Gen.</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Weil die Preise steigen, sparen viele Haushalte. → Wegen steigender Preise sparen viele Haushalte.</span></p><p><span class='pt' data-say>Obwohl die Nachfrage sank, erhöhte die Firma die Preise. → Trotz sinkender Nachfrage erhöhte die Firma die Preise.</span></p><p><span class='pt' data-say>Weil Fachkräfte fehlen, … → Mangels Fachkräften …</span></p></div><div class='tip'>Ohne Artikel wird der Genitiv im Plural oft durch den Dativ ersetzt: <i>mangels Fachkräften</i>, <i>wegen Lieferengpässen</i>.</div>",
    },
    {
      title: "Temporal",
      html: "<div class='tbl'><table><thead><tr><th>Nebensatz</th><th>Präposition</th></tr></thead><tbody><tr><td>als, wenn (gleichzeitig)</td><td>bei + Dat.</td></tr><tr><td>während</td><td>während + Gen.</td></tr><tr><td>nachdem, als (vorher)</td><td>nach + Dat.</td></tr><tr><td>bevor</td><td>vor + Dat.</td></tr><tr><td>seit(dem)</td><td>seit + Dat.</td></tr><tr><td>bis</td><td>bis zu + Dat.</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Wenn man online bestellt, … → Bei Online-Bestellungen …</span></p><p><span class='pt' data-say>Bevor das Produkt eingeführt wurde, … → Vor der Einführung des Produkts …</span></p><p><span class='pt' data-say>Seitdem der Euro eingeführt wurde, … → Seit der Einführung des Euro …</span></p></div>",
    },
    {
      title: "Final, konditional, modal",
      html: "<div class='tbl'><table><thead><tr><th>Nebensatz</th><th>Präposition</th></tr></thead><tbody><tr><td>damit, um … zu</td><td>zu + Dat., zwecks + Gen. (Amtsdeutsch)</td></tr><tr><td>wenn, falls</td><td>bei + Dat., im Fall + Gen.</td></tr><tr><td>wenn nicht</td><td>ohne + Akk.</td></tr><tr><td>indem, dadurch dass</td><td>durch + Akk.</td></tr><tr><td>ohne dass</td><td>ohne + Akk.</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Um Kosten zu senken, … → Zur Senkung der Kosten …</span></p><p><span class='pt' data-say>Falls die Ware beschädigt ist, … → Bei Beschädigung der Ware …</span></p><p><span class='pt' data-say>Indem sie die Verpackung reduzierte, sparte die Firma Geld. → Durch die Reduzierung der Verpackung …</span></p></div>",
    },
    {
      title: "Partizip als Attribut",
      html: "<p>Ein Nebensatz mit einem Verb ohne Objekt wird oft zu <b>Partizip I + Nomen</b>:</p><div class='ex'><p><span class='pt' data-say>weil die Zinsen steigen → wegen steigender Zinsen</span></p><p><span class='pt' data-say>obwohl die Löhne sinken → trotz sinkender Löhne</span></p></div><p>Ein abgeschlossener Vorgang wird zu <b>Partizip II</b>:</p><div class='ex'><p><span class='pt' data-say>weil die Preise erhöht wurden → wegen der erhöhten Preise</span></p></div><div class='tip'>Achten Sie auf die Adjektivendung: ohne Artikel <i>steigender</i> (Gen. Pl.), mit Artikel <i>der steigenden</i>.</div>",
    },
    {
      title: "Und zurück",
      html: "<p>Beim Lesen von Fachtexten hilft es, Nominalgruppen im Kopf wieder in Sätze zu verwandeln:</p><div class='ex'><p><span class='pt' data-say>Infolge der anhaltenden Inflation ging der Konsum zurück.</span></p><p>→ <span class='pt' data-say>Weil die Inflation anhielt, ging der Konsum zurück.</span></p><p><span class='pt' data-say>Ungeachtet der Kritik hielt der Konzern an seinem Kurs fest.</span></p><p>→ <span class='pt' data-say>Obwohl er kritisiert wurde, hielt der Konzern an seinem Kurs fest.</span></p></div><div class='tip'><b>ungeachtet</b> und <b>infolge</b> sind schriftlich und gehoben. Im Gespräch klingen sie steif.</div>",
    },
  ],
  vocab: [
    { group: "Wirtschaft und Konsum", term: "die Inflation", gloss: "inflation" },
    { group: "Wirtschaft und Konsum", term: "die Kaufkraft", gloss: "purchasing power" },
    { group: "Wirtschaft und Konsum", term: "die Nachfrage", gloss: "demand" },
    { group: "Wirtschaft und Konsum", term: "das Angebot", gloss: "supply, offer" },
    { group: "Wirtschaft und Konsum", term: "der Verbraucher", gloss: "consumer" },
    { group: "Wirtschaft und Konsum", term: "der Einzelhandel", gloss: "retail trade" },
    { group: "Wirtschaft und Konsum", term: "der Umsatz", gloss: "turnover, sales" },
    { group: "Wirtschaft und Konsum", term: "der Gewinn", gloss: "profit" },
    { group: "Wirtschaft und Konsum", term: "der Lieferengpass", gloss: "supply bottleneck" },
    { group: "Wirtschaft und Konsum", term: "die Lebenshaltungskosten", gloss: "cost of living (Pl.)" },
    { group: "Wirtschaft und Konsum", term: "die Schrumpflation", gloss: "shrinkflation" },
    { group: "Wirtschaft und Konsum", term: "der Zins", gloss: "interest (rate)" },
    {
      group: "Kollokationen",
      term: "die Preise erhöhen",
      gloss: "to raise prices",
      example: "Viele Hersteller haben die Preise zum zweiten Mal erhöht.",
    },
    {
      group: "Kollokationen",
      term: "den Gürtel enger schnallen",
      gloss: "to tighten one's belt",
      example: "Wegen steigender Mieten müssen viele den Gürtel enger schnallen.",
    },
    {
      group: "Kollokationen",
      term: "Kosten senken",
      gloss: "to cut costs",
      example: "Zur Senkung der Kosten wurde die Verpackung verkleinert.",
    },
    {
      group: "Kollokationen",
      term: "an Wert verlieren",
      gloss: "to lose value",
      example: "Das Ersparte verliert durch die Inflation an Wert.",
    },
    {
      group: "Kollokationen",
      term: "Gewinn erzielen",
      gloss: "to make a profit",
      example: "Trotz der Krise erzielte der Konzern einen Rekordgewinn.",
    },
    {
      group: "Kollokationen",
      term: "unter Druck geraten",
      gloss: "to come under pressure",
      example: "Der Einzelhandel ist durch den Onlinehandel unter Druck geraten.",
    },
    {
      group: "Kollokationen",
      term: "zu Buche schlagen",
      gloss: "to have an impact on the budget",
      example: "Die höheren Energiepreise schlagen deutlich zu Buche.",
    },
    {
      group: "Kollokationen",
      term: "einen Kredit aufnehmen",
      gloss: "to take out a loan",
      example: "Bei hohen Zinsen nehmen weniger Familien einen Kredit auf.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sparen an",
      gloss: "to economise on (+ Dat.)",
      example: "Viele sparen zuerst an Restaurantbesuchen.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "zurückgehen auf",
      gloss: "to be due to, go back to (+ Akk.)",
      example: "Der Umsatzrückgang geht vor allem auf die Inflation zurück.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "sich auswirken auf",
      gloss: "to affect (+ Akk.)",
      example: "Die Zinserhöhung wirkt sich auf den Immobilienmarkt aus.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "festhalten an",
      gloss: "to stick to (+ Dat.)",
      example: "Ungeachtet der Kritik hält die Firma an ihrem Kurs fest.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "ausweichen auf",
      gloss: "to switch to (an alternative) (+ Akk.)",
      example: "Viele Kunden weichen auf Eigenmarken aus.",
    },
    {
      group: "Verben mit Präpositionen",
      term: "verdienen an",
      gloss: "to profit from (+ Dat.)",
      example: "Wer verdient eigentlich an der Krise?",
    },
    { group: "Präpositionen", term: "aufgrund", gloss: "due to (+ Gen.)" },
    { group: "Präpositionen", term: "infolge", gloss: "as a result of (+ Gen., gehoben)" },
    { group: "Präpositionen", term: "mangels", gloss: "for lack of (+ Gen.)" },
    { group: "Präpositionen", term: "ungeachtet", gloss: "notwithstanding (+ Gen., gehoben)" },
    { group: "Präpositionen", term: "zwecks", gloss: "for the purpose of (+ Gen., Amtsdeutsch)" },
    { group: "Präpositionen", term: "im Fall", gloss: "in the event of (+ Gen.)" },
    { group: "Präpositionen", term: "anlässlich", gloss: "on the occasion of (+ Gen.)" },
    { group: "Präpositionen", term: "bei", gloss: "when, in case of (+ Dat.)" },
    { group: "Register", term: "die Eigenmarke", gloss: "own brand, store brand" },
    { group: "Register", term: "das Schnäppchen", gloss: "bargain (umgangssprachlich)" },
    { group: "Register", term: "preisbewusst", gloss: "price-conscious" },
    { group: "Register", term: "die Abzocke", gloss: "rip-off (umgangssprachlich)" },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Weil die Preise steigen, sparen viele Haushalte. → ___ steigender Preise sparen viele Haushalte.",
      options: ["Wegen", "Trotz", "Bei", "Durch"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Nominalisieren Sie den Nebensatz.",
      prompt:
        "Obwohl die Nachfrage sank, erhöhte die Firma die Preise. → ___ ___ Nachfrage erhöhte die Firma die Preise.",
      answers: ["Trotz", "sinkender"],
    },
    {
      type: "mc",
      prompt: "Wenn man online bestellt, fallen Versandkosten an. → ___ Online-Bestellungen fallen Versandkosten an.",
      options: ["Nach", "Bei", "Vor", "Seit"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Nominalisieren Sie.",
      prompt: "Bevor das Produkt eingeführt wurde, … → ___ der ___ des Produkts …",
      answers: ["Vor", "Einführung"],
    },
    {
      type: "mc",
      prompt: "Um die Kosten zu senken, … → ___ Senkung der Kosten …",
      options: ["Zur", "Zum", "Für die", "Um die"],
      answer: 0,
      explain: "<i>die Senkung</i> ist feminin: zu + der → <b>zur</b>.",
    },
    {
      type: "fill",
      instr: "Nominalisieren Sie mit »durch«.",
      prompt:
        "Indem sie die Verpackung reduzierte, sparte die Firma Geld. → ___ die ___ der Verpackung sparte die Firma Geld.",
      answers: ["Durch", "Reduzierung"],
    },
    {
      type: "mc",
      prompt: "Weil Fachkräfte fehlen, bleiben Stellen unbesetzt. → ___ Fachkräften bleiben Stellen unbesetzt.",
      options: ["Ungeachtet", "Mangels", "Anlässlich", "Zwecks"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Formen Sie in einen Nebensatz um.",
      prompt:
        "Infolge der anhaltenden Inflation ging der Konsum zurück. → ___ die Inflation ___, ging der Konsum zurück.",
      answers: [["Weil", "Da"], "anhielt"],
    },
    {
      type: "match",
      instr: "Welche Präposition ersetzt welchen Konnektor?",
      pairs: [
        ["obwohl", "trotz"],
        ["weil", "wegen"],
        ["indem", "durch"],
        ["bevor", "vor"],
        ["falls", "im Fall"],
        ["damit", "zu"],
      ],
    },
    {
      type: "mc",
      prompt: "Welche Präposition ist gehoben und bedeutet »obwohl es … gibt«?",
      options: ["infolge", "ungeachtet", "zwecks", "bei"],
      answer: 1,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Adjektivendung.",
      prompt: "Wegen der erhöht___ Preise kaufen viele weniger. Trotz steigend___ Löhne bleibt die Kaufkraft gering.",
      answers: ["en", "er"],
    },
    {
      type: "mc",
      prompt: "Die höheren Energiepreise schlagen deutlich zu ___.",
      options: ["Buche", "Kasse", "Konto", "Rechnung"],
      answer: 0,
    },
    {
      type: "fill",
      instr: "Ergänzen Sie die Präpositionen.",
      prompt: "Viele Kunden weichen ___ Eigenmarken aus. Die Zinserhöhung wirkt sich ___ den Immobilienmarkt aus.",
      answers: ["auf", "auf"],
    },
    {
      type: "order",
      words: ["Trotz", "der", "Kritik", "hält", "der", "Konzern", "an", "seinem", "Kurs", "fest."],
    },
    {
      type: "mc",
      prompt: "Was ist »Schrumpflation«?",
      options: [
        "Die Preise sinken, weil die Nachfrage schrumpft.",
        "Die Packung wird kleiner, der Preis bleibt gleich.",
        "Die Wirtschaft schrumpft trotz Inflation.",
        "Löhne schrumpfen schneller als Preise.",
      ],
      answer: 1,
    },
    {
      type: "listen",
      instr: "Debatte. Hören Sie die Diskussion und beantworten Sie die Fragen.",
      intro: "In der Sendung »Geld und Alltag« diskutieren eine Verbraucherschützerin und ein Vertreter des Handels.",
      lines: [
        {
          s: "Moderator",
          t: "Wegen steigender Preise schauen viele Menschen im Supermarkt genauer hin. Und manche entdecken dabei, dass die Packung kleiner geworden ist, der Preis aber nicht. Frau Haas, Sie sind Verbraucherschützerin. Wie verbreitet ist diese sogenannte Schrumpflation?",
        },
        {
          s: "Miriam Haas",
          t: "Sehr verbreitet. Allein im letzten Jahr haben wir über hundert Produkte gemeldet bekommen, bei denen der Inhalt reduziert wurde, ohne dass die Verbraucher es auf den ersten Blick merken konnten. Das ist legal, aber es ist eine versteckte Preiserhöhung. Wir fordern deshalb, dass eine solche Änderung auf der Packung deutlich gekennzeichnet werden muss.",
        },
        {
          s: "Moderator",
          t: "Herr Brückner, Sie vertreten den Lebensmittelhandel. Ist das Abzocke?",
        },
        {
          s: "Peter Brückner",
          t: "Nein. Die Hersteller stehen unter enormem Druck. Infolge der gestiegenen Energie- und Rohstoffkosten mussten sie reagieren. Viele Kunden reagieren auf eine Preiserhöhung empfindlicher als auf eine kleinere Packung. Das ist keine Täuschung, sondern Kalkulation. Außerdem steht der Grundpreis pro Kilo auf jedem Regal.",
        },
        {
          s: "Miriam Haas",
          t: "Der Grundpreis steht da, aber oft in winziger Schrift. Und ungeachtet aller Kostensteigerungen haben einige Konzerne im selben Zeitraum Rekordgewinne erzielt. Da kann man nicht nur von Druck sprechen.",
        },
        {
          s: "Peter Brückner",
          t: "Das betrifft wenige große Markenhersteller. Der Handel selbst arbeitet mit Margen von ein bis drei Prozent. Und die Verbraucher haben ja eine Wahl: Viele weichen inzwischen auf Eigenmarken aus, die deutlich günstiger sind.",
        },
        {
          s: "Moderator",
          t: "Wäre eine Kennzeichnungspflicht für Sie ein Problem?",
        },
        {
          s: "Peter Brückner",
          t: "Grundsätzlich nicht, wenn sie für alle gilt und nicht zu neuer Bürokratie führt. Ein Hinweis auf der Packung für drei Monate wäre machbar. Was wir aber ablehnen, ist eine Pflicht, jede einzelne Änderung der Rezeptur zu melden. Das würde gerade kleinere Hersteller überfordern, die ohnehin schon mit geringen Margen und hohen Kosten kämpfen.",
        },
        {
          s: "Miriam Haas",
          t: "Das wäre ein Anfang. In Frankreich gibt es so etwas bereits, und dort ist die Zahl der Fälle deutlich zurückgegangen.",
        },
      ],
      questions: [
        {
          q: "Was ist das Problem, über das diskutiert wird?",
          options: [
            "Lebensmittel werden immer schlechter.",
            "Packungen werden kleiner, der Preis bleibt gleich.",
            "Supermärkte schließen auf dem Land.",
            "Eigenmarken sind zu teuer.",
          ],
          answer: 1,
        },
        {
          q: "Was fordert Frau Haas?",
          options: [
            "Ein Verbot kleinerer Packungen.",
            "Eine deutliche Kennzeichnung auf der Packung.",
            "Niedrigere Preise für Eigenmarken.",
            "Höhere Steuern auf Gewinne.",
          ],
          answer: 1,
        },
        {
          q: "Wie begründet Herr Brückner das Verhalten der Hersteller?",
          options: [
            "Mit gestiegenen Energie- und Rohstoffkosten.",
            "Mit neuen Gesetzen.",
            "Mit dem Wunsch der Kunden nach kleineren Portionen.",
            "Mit dem Onlinehandel.",
          ],
          answer: 0,
        },
        {
          q: "Was kritisiert Frau Haas am Grundpreis?",
          options: [
            "Er fehlt oft ganz.",
            "Er ist oft in winziger Schrift angegeben.",
            "Er ist falsch berechnet.",
            "Er gilt nur für Eigenmarken.",
          ],
          answer: 1,
        },
        {
          q: "Wie hoch sind laut Herrn Brückner die Margen des Handels?",
          options: ["Unter einem Prozent.", "Ein bis drei Prozent.", "Etwa zehn Prozent.", "Er nennt keine Zahl."],
          answer: 1,
        },
        {
          q: "Was sagt Frau Haas über Frankreich?",
          options: [
            "Dort ist Schrumpflation verboten.",
            "Dort gibt es eine Kennzeichnung, und die Fälle sind zurückgegangen.",
            "Dort sind die Preise niedriger.",
            "Dort wird gerade ein Gesetz diskutiert.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Wegen steigender Lebenshaltungskosten weichen viele preisbewusste Verbraucher inzwischen auf günstigere Eigenmarken aus.",
    },
  ],
};

export default lesson;
