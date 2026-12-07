import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 11,
  title: "Você poderia…?",
  grammar: "Conditional",
  theme: "Polite requests",
  slides: [
    {
      title: "Lição 11: Você poderia…?",
      html: "<p>The <b>futuro do pretérito</b> (conditional) is the \"would\" form. You use it to be polite, to talk about hypothetical situations, and for the future seen from the past.</p><div class='ex'><p><span class='pt' data-say>Você poderia me ajudar?</span></p><p class='en'>Could you help me?</p><p><span class='pt' data-say>Eu gostaria de um suco de laranja.</span></p><p class='en'>I would like an orange juice.</p><p><span class='pt' data-say>Com mais dinheiro, eu moraria na praia.</span></p><p class='en'>With more money, I would live by the beach.</p></div>",
    },
    {
      title: "Formas",
      html: "<p>Like the simple future, add endings to the whole infinitive:</p><div class='tbl'><table><thead><tr><th></th><th>gostar</th><th>poder</th><th>preferir</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>gostaria</span></td><td><span data-say>poderia</span></td><td><span data-say>preferiria</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>gostaria</span></td><td><span data-say>poderia</span></td><td><span data-say>preferiria</span></td></tr><tr><td>nós</td><td><span data-say>gostaríamos</span></td><td><span data-say>poderíamos</span></td><td><span data-say>preferiríamos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>gostariam</span></td><td><span data-say>poderiam</span></td><td><span data-say>prefeririam</span></td></tr></tbody></table></div><p>The same three irregulars as the future: <b>fazer → faria</b>, <b>dizer → diria</b>, <b>trazer → traria</b>.</p>",
    },
    {
      title: "Pedidos educados",
      html: "<div class='tbl'><table><thead><tr><th>mais direto</th><th>mais educado</th></tr></thead><tbody><tr><td><span data-say>Pode me ajudar?</span></td><td><span data-say>Poderia me ajudar?</span></td></tr><tr><td><span data-say>Quero um café.</span></td><td><span data-say>Eu queria / gostaria de um café.</span></td></tr><tr><td><span data-say>Você sabe onde fica…?</span></td><td><span data-say>Você saberia me dizer onde fica…?</span></td></tr><tr><td><span data-say>Tem um quarto livre?</span></td><td><span data-say>Teria um quarto livre?</span></td></tr></tbody></table></div><div class='tip'>In everyday speech, the <b>imperfeito</b> often replaces the conditional: <i>Eu queria</i>, <i>Eu ia adorar</i> (= I would love), <i>Você podia…?</i></div>",
    },
    {
      title: "Hipóteses e conselhos",
      html: "<div class='ex'><p><span class='pt' data-say>Eu, no seu lugar, falaria com o chefe.</span></p><p class='en'>If I were you, I would talk to the boss.</p><p><span class='pt' data-say>Seria ótimo morar mais perto do trabalho.</span></p><p class='en'>It would be great to live closer to work.</p><p><span class='pt' data-say>Ele disse que viria, mas não veio.</span></p><p class='en'>He said he would come, but he didn't.</p></div><div class='tip'>Full \"if\" sentences (<i>Se eu tivesse dinheiro, eu viajaria</i>) need the imperfect subjunctive, which you'll learn in lesson 21.</div>",
    },
    {
      title: "Na recepção do hotel",
      html: "<div class='ex'><p><span class='pt' data-say>— Boa noite. Eu gostaria de fazer o check-in. Tenho uma reserva em nome de Schmidt.</span></p><p class='en'>Good evening. I'd like to check in. I have a booking under Schmidt.</p><p><span class='pt' data-say>— Claro. O senhor preferiria um quarto com vista para o mar?</span></p><p class='en'>Of course. Would you prefer a room with a sea view?</p><p><span class='pt' data-say>— Seria ótimo! E vocês poderiam me acordar às seis amanhã?</span></p><p class='en'>That would be great! And could you wake me at six tomorrow?</p></div>",
    },
  ],
  vocab: [
    {
      term: "gostaria de",
      gloss: "would like",
    },
    {
      term: "poderia",
      gloss: "could (polite)",
    },
    {
      term: "no seu lugar",
      gloss: "if I were you",
    },
    {
      term: "o conselho",
      gloss: "the advice",
    },
    {
      term: "a reserva",
      gloss: "the booking",
    },
    {
      term: "o quarto",
      gloss: "the room",
    },
    {
      term: "a vista",
      gloss: "the view",
    },
    {
      term: "a recepção",
      gloss: "the reception",
    },
    {
      term: "o pedido",
      gloss: "the request, order",
    },
    {
      term: "incomodar",
      gloss: "to bother",
    },
    {
      term: "emprestar",
      gloss: "to lend",
    },
    {
      term: "valer a pena",
      gloss: "to be worth it",
    },
    {
      term: "educado",
      gloss: "polite",
    },
    {
      term: "adorar",
      gloss: "to love (things)",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Eu ___ de um copo de água, por favor.",
      options: ["gosto", "gostaria", "gostei"],
      answer: 1,
    },
    {
      type: "conj",
      verb: "poder",
      tense: "futuro do pretérito",
      forms: {
        eu: "poderia",
        "você / ele / ela": "poderia",
        nós: "poderíamos",
        "vocês / eles / elas": "poderiam",
      },
    },
    {
      type: "fill",
      prompt: "Você ___ (poder) fechar a janela, por favor?",
      answers: ["poderia"],
    },
    {
      type: "conj",
      verb: "fazer",
      tense: "futuro do pretérito",
      forms: {
        eu: "faria",
        "você / ele / ela": "faria",
        nós: "faríamos",
        "vocês / eles / elas": "fariam",
      },
    },
    {
      type: "fill",
      prompt: "No seu lugar, eu não ___ (dizer) nada.",
      answers: ["diria"],
    },
    {
      type: "fill",
      prompt: "Nós ___ (preferir) uma mesa perto da janela.",
      answers: ["preferiríamos"],
    },
    {
      type: "mc",
      prompt: '"Ela disse que ___ às dez." (would arrive)',
      options: ["chega", "chegaria", "chegará"],
      answer: 1,
      explain: "Future seen from the past → <b>chegaria</b>.",
    },
    {
      type: "mc",
      prompt: "Which is the polite way to ask in a shop?",
      options: ["Quero ver aquela camisa.", "Eu gostaria de ver aquela camisa.", "Me mostra aquela camisa."],
      answer: 1,
    },
    {
      type: "match",
      pairs: [
        ["no seu lugar", "if I were you"],
        ["valer a pena", "to be worth it"],
        ["incomodar", "to bother"],
        ["a reserva", "the booking"],
        ["o conselho", "the advice"],
        ["educado", "polite"],
      ],
    },
    {
      type: "fill",
      prompt: "___ (ser) ótimo se a gente pudesse ir junto.",
      answers: [["Seria", "seria"]],
    },
    {
      type: "order",
      words: ["Você", "poderia", "falar", "mais", "devagar?"],
      prompt: "Could you speak more slowly?",
    },
    {
      type: "fill",
      prompt: "Desculpe ___ (incomodar), mas o senhor ___ (saber) me dizer as horas?",
      answers: ["incomodar", "saberia"],
    },
    {
      type: "mc",
      prompt: 'Spoken Brazilian: "Eu ___ adorar ir com vocês!" (would love)',
      options: ["ia", "vou", "fui"],
      answer: 0,
      explain: "<b>ia + infinitivo</b> is a very common spoken conditional.",
    },
    {
      type: "listen",
      intro: "Uma hóspede liga para a recepção do hotel.",
      lines: [
        {
          s: "Recepção",
          t: "Recepção, boa noite.",
        },
        {
          s: "Hóspede",
          t: "Boa noite. Aqui é do quarto 512. Desculpe incomodar, mas o ar-condicionado não está funcionando.",
        },
        {
          s: "Recepção",
          t: "Sinto muito, senhora. Vou mandar alguém agora mesmo.",
        },
        {
          s: "Hóspede",
          t: "Obrigada. E vocês poderiam me trazer mais duas toalhas?",
        },
        {
          s: "Recepção",
          t: "Claro. Mais alguma coisa?",
        },
        {
          s: "Hóspede",
          t: "Ah, eu gostaria de deixar o quarto um pouco mais tarde amanhã, ao meio-dia. Seria possível?",
        },
        {
          s: "Recepção",
          t: "Sem problema. Até o meio-dia, então.",
        },
      ],
      questions: [
        {
          q: "Qual é o problema no quarto?",
          options: ["O chuveiro.", "O ar-condicionado.", "A televisão."],
          answer: 1,
        },
        {
          q: "O que mais ela pede?",
          options: ["Toalhas.", "Um travesseiro.", "Um café."],
          answer: 0,
        },
        {
          q: "A que horas ela quer sair amanhã?",
          options: ["Às dez.", "Às onze.", "Ao meio-dia."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Eu gostaria de reservar uma mesa para quatro pessoas, por favor.",
      translation: "I'd like to book a table for four people, please.",
    },
  ],
};

export default lesson;
