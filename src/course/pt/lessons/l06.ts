import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 6,
  title: "Era uma vez…",
  grammar: "Preterite vs. imperfect",
  theme: "Telling a story",
  slides: [
    {
      title: "Lição 6: Era uma vez…",
      html: "<p>To tell a story in Portuguese you combine the two past tenses:</p><ul><li><b>imperfeito</b> = the background, the scene, what <i>was going on</i></li><li><b>pretérito perfeito</b> = the events, what <i>happened</i>, one after another</li></ul><div class='ex'><p><span class='pt' data-say>Era sábado e fazia sol. Eu estava na praia quando meu celular tocou.</span></p><p class='en'>It was Saturday and it was sunny. I was at the beach when my phone rang.</p></div><div class='tip'>Think of a film: the imperfeito is the set and the lighting, the perfeito is the action.</div>",
    },
    {
      title: "Quando… / Enquanto…",
      html: "<p>A very common pattern: an ongoing action (imperfeito) is interrupted by an event (perfeito).</p><div class='ex'><p><span class='pt' data-say>Eu tomava banho quando a luz acabou.</span></p><p class='en'>I was taking a shower when the power went out.</p><p><span class='pt' data-say>Enquanto a gente jantava, começou a chover.</span></p><p class='en'>While we were having dinner, it started to rain.</p></div><p>Two things in progress at the same time → both imperfeito:</p><div class='ex'><p><span class='pt' data-say>Enquanto ele cozinhava, eu arrumava a mesa.</span></p><p class='en'>While he was cooking, I was setting the table.</p></div>",
    },
    {
      title: "Hábito ou uma vez?",
      html: "<div class='tbl'><table><thead><tr><th>imperfeito (repeated / habitual)</th><th>perfeito (once / completed)</th></tr></thead><tbody><tr><td><span data-say>Todo verão a gente ia para a praia.</span></td><td><span data-say>No verão passado a gente foi para a praia.</span></td></tr><tr><td><span data-say>Ele sempre chegava atrasado.</span></td><td><span data-say>Ontem ele chegou atrasado.</span></td></tr><tr><td><span data-say>Eu morava em Recife. (situation)</span></td><td><span data-say>Eu morei em Recife por três anos. (closed period)</span></td></tr></tbody></table></div><div class='tip'>A defined length of time (<i>por três anos, durante dois meses</i>) usually takes the <b>perfeito</b>, because you see the period as finished.</div>",
    },
    {
      title: "Verbos que mudam de sentido",
      html: "<div class='tbl'><table><thead><tr><th>imperfeito</th><th>perfeito</th></tr></thead><tbody><tr><td><span data-say>Eu sabia. (I knew.)</span></td><td><span data-say>Eu soube. (I found out.)</span></td></tr><tr><td><span data-say>Eu conhecia o João. (I knew João.)</span></td><td><span data-say>Eu conheci o João. (I met João for the first time.)</span></td></tr><tr><td><span data-say>Eu queria ir. (I wanted to go.)</span></td><td><span data-say>Eu quis ir. (I decided / tried to go.)</span></td></tr><tr><td><span data-say>Eu podia sair. (I was allowed to go out.)</span></td><td><span data-say>Eu pude sair. (I managed to go out.)</span></td></tr></tbody></table></div>",
    },
    {
      title: "Uma história",
      html: "<div class='ex'><p><span class='pt' data-say>Era uma noite fria de julho. Eu voltava do trabalho e a rua estava vazia.</span></p><p class='en'>It was a cold July night. I was coming back from work and the street was empty.</p><p><span class='pt' data-say>De repente, ouvi um barulho atrás de mim.</span></p><p class='en'>Suddenly I heard a noise behind me.</p><p><span class='pt' data-say>Olhei para trás e vi um cachorro pequeno. Ele tremia de frio.</span></p><p class='en'>I looked back and saw a small dog. It was shivering with cold.</p><p><span class='pt' data-say>Levei o cachorro para casa e, desde aquele dia, ele mora comigo.</span></p><p class='en'>I took the dog home and since that day he has lived with me.</p></div><div class='tip'>Signal words for events: <b>de repente</b> (suddenly), <b>então</b> (then), <b>depois</b> (afterwards), <b>no fim</b> (in the end).</div>",
    },
  ],
  vocab: [
    {
      term: "de repente",
      gloss: "suddenly",
    },
    {
      term: "enquanto",
      gloss: "while",
    },
    {
      term: "então",
      gloss: "then, so",
    },
    {
      term: "depois",
      gloss: "afterwards",
    },
    {
      term: "no fim",
      gloss: "in the end",
    },
    {
      term: "o barulho",
      gloss: "the noise",
    },
    {
      term: "acontecer",
      gloss: "to happen",
    },
    {
      term: "perceber",
      gloss: "to notice, realise",
    },
    {
      term: "assustado",
      gloss: "scared",
    },
    {
      term: "a luz acabou",
      gloss: "the power went out",
    },
    {
      term: "tocar (o telefone)",
      gloss: "to ring (the phone)",
    },
    {
      term: "vazio",
      gloss: "empty",
    },
    {
      term: "tremer",
      gloss: "to shake, shiver",
    },
    {
      term: "era uma vez",
      gloss: "once upon a time",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Eu ___ no sofá quando a campainha tocou.",
      options: ["dormi", "dormia", "durmo"],
      answer: 1,
      explain: "The ongoing background action → imperfeito.",
    },
    {
      type: "mc",
      prompt: "Eu dormia no sofá quando a campainha ___.",
      options: ["tocava", "tocou", "toca"],
      answer: 1,
      explain: "The interrupting event → perfeito.",
    },
    {
      type: "fill",
      prompt: "___ (fazer) muito calor e as crianças ___ (brincar) na piscina.",
      answers: [["Fazia", "fazia"], "brincavam"],
      explain: "Two background descriptions → imperfeito.",
    },
    {
      type: "fill",
      prompt: "Enquanto eu ___ (ler), meu marido ___ (ver) o jogo.",
      answers: ["lia", "via"],
    },
    {
      type: "fill",
      prompt: "Ontem eu ___ (encontrar) a Ana no mercado. Ela ___ (estar) muito bem.",
      answers: ["encontrei", "estava"],
    },
    {
      type: "mc",
      prompt: '"Eu ___ a minha esposa em 2015, numa festa." (met for the first time)',
      options: ["conhecia", "conheci", "conheço"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: '"Quando eu era jovem, eu ___ em Belo Horizonte por cinco anos."',
      options: ["morava", "morei", "moro"],
      answer: 1,
      explain: "A closed period with a length (<i>por cinco anos</i>) → perfeito.",
    },
    {
      type: "fill",
      prompt: "Quando ele ___ (chegar), a gente já ___ (estar) na mesa.",
      answers: ["chegou", "estava"],
    },
    {
      type: "match",
      pairs: [
        ["de repente", "suddenly"],
        ["enquanto", "while"],
        ["o barulho", "the noise"],
        ["acontecer", "to happen"],
        ["assustado", "scared"],
        ["no fim", "in the end"],
      ],
    },
    {
      type: "fill",
      prompt: "Antigamente eu ___ (correr) todos os dias, mas ano passado eu ___ (machucar) o joelho.",
      answers: ["corria", "machuquei"],
      explain: "Spelling: machucar → <b>machuquei</b>.",
    },
    {
      type: "order",
      words: ["Eu", "estava", "no", "banho", "quando", "a", "luz", "acabou"],
      prompt: "I was in the shower when the power went out.",
    },
    {
      type: "mc",
      prompt: '"Você ___ que a Júlia está grávida?" "Não, ___ agora!"',
      options: ["sabia / soube", "soube / sabia", "sabia / sabia"],
      answer: 0,
      explain: "<b>sabia</b> = did you know (state). <b>soube</b> = I just found out (event).",
    },
    {
      type: "fill",
      prompt: "___ (ser) meia-noite quando o telefone ___ (tocar).",
      answers: [["Era", "era"], "tocou"],
    },
    {
      type: "listen",
      intro: "O Thiago conta uma história engraçada para a Letícia.",
      lines: [
        {
          s: "Thiago",
          t: "Você não vai acreditar no que aconteceu ontem!",
        },
        {
          s: "Letícia",
          t: "Conta!",
        },
        {
          s: "Thiago",
          t: "Eu estava no ônibus, ouvindo música, e estava muito cansado. Então dormi.",
        },
        {
          s: "Letícia",
          t: "E aí?",
        },
        {
          s: "Thiago",
          t: "Quando acordei, o ônibus estava vazio e já estava no ponto final, do outro lado da cidade!",
        },
        {
          s: "Letícia",
          t: "Não acredito! E como você voltou?",
        },
        {
          s: "Thiago",
          t: "O motorista era muito simpático e me deixou voltar no mesmo ônibus sem pagar.",
        },
      ],
      questions: [
        {
          q: "O que o Thiago fazia no ônibus antes de dormir?",
          options: ["Lia um livro.", "Ouvia música.", "Falava ao telefone."],
          answer: 1,
        },
        {
          q: "Como estava o ônibus quando ele acordou?",
          options: ["Cheio.", "Vazio.", "Parado no trânsito."],
          answer: 1,
        },
        {
          q: "Como ele voltou para casa?",
          options: ["De táxi.", "A pé.", "No mesmo ônibus, sem pagar."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Era domingo e chovia muito, então a gente ficou em casa e viu um filme.",
      translation: "It was Sunday and it was raining a lot, so we stayed at home and watched a film.",
    },
  ],
};

export default lesson;
