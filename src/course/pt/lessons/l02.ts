import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 2,
  title: "Ser, estar e ficar",
  grammar: "Ser, estar, ficar",
  theme: "People and places",
  slides: [
    {
      title: "Lição 2: Ser, estar e ficar",
      html: '<p>Portuguese has three verbs where English mostly uses "to be". Choosing the right one is one of the most important A2 to B1 skills.</p><ul><li><b>ser</b>: what something <i>is</i> (identity, permanent traits)</li><li><b>estar</b>: how or where something <i>is right now</i></li><li><b>ficar</b>: where fixed places <i>are</i>, and "to become / to stay"</li></ul><div class=\'tbl\'><table><thead><tr><th></th><th>ser</th><th>estar</th><th>ficar</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>sou</span></td><td><span data-say>estou</span></td><td><span data-say>fico</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>é</span></td><td><span data-say>está</span></td><td><span data-say>fica</span></td></tr><tr><td>nós</td><td><span data-say>somos</span></td><td><span data-say>estamos</span></td><td><span data-say>ficamos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>são</span></td><td><span data-say>estão</span></td><td><span data-say>ficam</span></td></tr></tbody></table></div>',
    },
    {
      title: "Ser: identidade",
      html: "<p>Use <b>ser</b> for things that define someone or something:</p><ul><li>nationality and origin: <i>Sou alemão. Sou de Berlim.</i></li><li>profession: <i>Ela é médica.</i></li><li>personality and appearance: <i>Ele é alto e muito simpático.</i></li><li>what something is made of / belongs to: <i>A mesa é de madeira. O carro é do João.</i></li><li>time, dates and prices: <i>São três horas. Hoje é sábado. Quanto é?</i></li></ul><div class='ex'><p><span class='pt' data-say>Minha irmã é engenheira e é muito engraçada.</span></p><p class='en'>My sister is an engineer and is very funny.</p></div>",
    },
    {
      title: "Estar: estado e momento",
      html: "<p>Use <b>estar</b> for states that can change, and for where people and movable things are now:</p><ul><li>feelings and condition: <i>Estou cansado. Ela está doente.</i></li><li>location of people/things: <i>Estou no escritório. As chaves estão na mesa.</i></li><li>weather: <i>Está frio hoje. Está chovendo.</i></li><li>results of a change: <i>A porta está aberta. O jantar está pronto.</i></li></ul><div class='ex'><p><span class='pt' data-say>O café está frio.</span></p><p class='en'>The coffee is (has gone) cold.</p><p><span class='pt' data-say>Onde você está?</span></p><p class='en'>Where are you?</p></div>",
    },
    {
      title: "Ficar: lugar, mudança, permanência",
      html: "<p><b>ficar</b> has three main uses:</p><ul><li>location of <b>fixed</b> places: <i>Onde fica o banco? O hotel fica perto da praia.</i></li><li><b>to become</b> (a change of state): <i>Ele ficou nervoso. Fiquei feliz com a notícia.</i></li><li><b>to stay</b>: <i>Hoje vou ficar em casa.</i></li></ul><div class='tip'>For a building or a city, use <b>ficar</b> or <b>ser</b>, not <b>estar</b>: <i>A farmácia fica na esquina.</i> But a person or a car that moves around uses <b>estar</b>.</div><div class='ex'><p><span class='pt' data-say>O museu fica no centro.</span></p><p class='en'>The museum is in the city centre.</p><p><span class='pt' data-say>Fiquei com fome.</span></p><p class='en'>I got hungry.</p></div>",
    },
    {
      title: "Muda o sentido!",
      html: "<p>Some adjectives change meaning with <b>ser</b> or <b>estar</b>:</p><div class='tbl'><table><thead><tr><th>ser</th><th>estar</th></tr></thead><tbody><tr><td>Ele é chato. (He's boring/annoying.)</td><td>Ele está chato hoje. (He's being annoying today.)</td></tr><tr><td>Ela é bonita. (She's beautiful.)</td><td>Ela está bonita! (She looks nice today!)</td></tr><tr><td>O peixe é bom. (Fish is good / healthy.)</td><td>O peixe está bom. (This fish tastes good.)</td></tr><tr><td>Ele é doente. (He's chronically ill.)</td><td>Ele está doente. (He's sick right now.)</td></tr><tr><td>Ela é feliz. (She's a happy person.)</td><td>Ela está feliz. (She's happy now.)</td></tr></tbody></table></div>",
    },
    {
      title: "Descrevendo um lugar",
      html: "<div class='ex'><p><span class='pt' data-say>Eu moro em Florianópolis. É uma cidade linda e muito tranquila.</span></p><p class='en'>I live in Florianópolis. It's a beautiful and very calm city.</p><p><span class='pt' data-say>Meu apartamento fica perto da praia, mas é pequeno.</span></p><p class='en'>My apartment is near the beach, but it's small.</p><p><span class='pt' data-say>Hoje está nublado e eu estou um pouco cansado.</span></p><p class='en'>Today it's cloudy and I'm a bit tired.</p><p><span class='pt' data-say>Acho que vou ficar em casa e ler um livro.</span></p><p class='en'>I think I'll stay home and read a book.</p></div>",
    },
  ],
  vocab: [
    {
      term: "alto / baixo",
      gloss: "tall / short",
    },
    {
      term: "simpático",
      gloss: "nice, friendly",
    },
    {
      term: "engraçado",
      gloss: "funny",
    },
    {
      term: "chato",
      gloss: "boring, annoying",
    },
    {
      term: "cansado",
      gloss: "tired",
    },
    {
      term: "preocupado",
      gloss: "worried",
    },
    {
      term: "animado",
      gloss: "excited, in good spirits",
    },
    {
      term: "nervoso",
      gloss: "nervous, angry",
    },
    {
      term: "perto de / longe de",
      gloss: "near / far from",
    },
    {
      term: "a esquina",
      gloss: "the corner",
    },
    {
      term: "nublado",
      gloss: "cloudy",
    },
    {
      term: "pronto",
      gloss: "ready",
    },
    {
      term: "aberto / fechado",
      gloss: "open / closed",
    },
    {
      term: "ficar em casa",
      gloss: "to stay at home",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Minha mãe ___ professora.",
      options: ["é", "está", "fica"],
      answer: 0,
      explain: "Profession → <b>ser</b>.",
    },
    {
      type: "mc",
      prompt: "Hoje eu ___ muito cansado.",
      options: ["sou", "estou", "fico"],
      answer: 1,
      explain: "A temporary state → <b>estar</b>.",
    },
    {
      type: "mc",
      prompt: "Com licença, onde ___ a estação de metrô?",
      options: ["é", "está", "fica"],
      answer: 2,
      explain: 'A fixed place → <b>ficar</b> ("é" is also heard, but <b>fica</b> is the most natural).',
    },
    {
      type: "fill",
      prompt: "As crianças ___ (estar) na escola agora.",
      answers: ["estão"],
    },
    {
      type: "fill",
      prompt: "Nós ___ (ser) do sul da Alemanha.",
      answers: ["somos"],
    },
    {
      type: "conj",
      verb: "estar",
      tense: "presente",
      forms: {
        eu: "estou",
        "você / ele / ela": "está",
        nós: "estamos",
        "vocês / eles / elas": "estão",
      },
    },
    {
      type: "fill",
      prompt: "Quando ele viu a nota da prova, ___ (ficar) muito feliz.",
      answers: ["ficou"],
      explain: '"Became happy" → <b>ficar</b>. (ficou = past tense, you\'ll practise it in lesson 3.)',
    },
    {
      type: "mc",
      prompt: '"Você ___ linda hoje!" (compliment on someone\'s look today)',
      options: ["é", "está", "fica"],
      answer: 1,
      explain: "<b>Estar</b> = how she looks today. <i>Você é linda</i> would mean she is beautiful in general.",
    },
    {
      type: "fill",
      prompt: "___ (ser) quatro e meia, a loja já ___ (estar) fechada.",
      answers: [["São", "são"], "está"],
      explain: "Time → <b>ser</b> (plural: são). Result of closing → <b>estar</b>.",
    },
    {
      type: "match",
      pairs: [
        ["cansado", "tired"],
        ["engraçado", "funny"],
        ["perto", "near"],
        ["a esquina", "the corner"],
        ["nublado", "cloudy"],
        ["pronto", "ready"],
      ],
    },
    {
      type: "mc",
      prompt: "Choose the correct sentence.",
      options: ["O hotel está perto da praia.", "O hotel fica perto da praia.", "O hotel é ficando perto da praia."],
      answer: 1,
    },
    {
      type: "order",
      words: ["Hoje", "eu", "vou", "ficar", "em", "casa"],
      prompt: "Today I'm going to stay home.",
    },
    {
      type: "fill",
      prompt: "O jantar ___ (estar) pronto! Vem comer!",
      answers: ["está"],
    },
    {
      type: "mc",
      prompt: '"Esse peixe está ótimo!" means…',
      options: ["Fish is a healthy food.", "This fish tastes great.", "This is a great type of fish."],
      answer: 1,
    },
    {
      type: "listen",
      intro: "Paula liga para o amigo Rafael.",
      lines: [
        {
          s: "Paula",
          t: "Oi, Rafa! Tudo bem? Onde você está?",
        },
        {
          s: "Rafael",
          t: "Oi, Paula! Estou no centro, perto do museu. E você?",
        },
        {
          s: "Paula",
          t: "Estou em casa. Estou um pouco doente, então vou ficar aqui hoje.",
        },
        {
          s: "Rafael",
          t: "Que pena! Quer que eu leve alguma coisa? A farmácia fica aqui do lado.",
        },
        {
          s: "Paula",
          t: "Ah, você é muito gentil! Pode trazer um remédio para dor de cabeça?",
        },
        {
          s: "Rafael",
          t: "Claro! Chego aí em meia hora.",
        },
      ],
      questions: [
        {
          q: "Onde o Rafael está?",
          options: ["Em casa.", "No centro.", "Na praia."],
          answer: 1,
        },
        {
          q: "Por que a Paula vai ficar em casa?",
          options: ["Porque está doente.", "Porque está chovendo.", "Porque está cansada do trabalho."],
          answer: 0,
        },
        {
          q: "Onde fica a farmácia?",
          options: ["Longe do centro.", "Perto da casa da Paula.", "Ao lado de onde o Rafael está."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "O meu apartamento fica perto da praia, mas hoje está nublado.",
      translation: "My apartment is near the beach, but today it's cloudy.",
    },
  ],
};

export default lesson;
