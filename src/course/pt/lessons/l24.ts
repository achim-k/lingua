import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 24,
  title: "Ele disse que…",
  grammar: "Reported speech",
  theme: "News and gossip",
  slides: [
    {
      title: "Lição 24: Ele disse que…",
      html: '<p><b>Discurso indireto</b> (reported speech): when you report what someone said in the past, the tenses usually shift one step back.</p><div class=\'tbl\'><table><thead><tr><th>discurso direto</th><th>discurso indireto</th></tr></thead><tbody><tr><td><span data-say>"Estou cansado."</span></td><td><span data-say>Ele disse que estava cansado.</span></td></tr><tr><td><span data-say>"Fui ao médico."</span></td><td><span data-say>Ela disse que tinha ido ao médico.</span></td></tr><tr><td><span data-say>"Vou viajar."</span></td><td><span data-say>Ele disse que ia viajar.</span></td></tr><tr><td><span data-say>"Vou ligar amanhã."</span></td><td><span data-say>Ela disse que ia ligar no dia seguinte.</span></td></tr><tr><td><span data-say>"Liga pra mim!"</span></td><td><span data-say>Ele pediu que eu ligasse pra ele.</span></td></tr></tbody></table></div>',
    },
    {
      title: "As mudanças",
      html: "<div class='tbl'><table><thead><tr><th>direto</th><th>indireto</th></tr></thead><tbody><tr><td>presente</td><td>imperfeito</td></tr><tr><td>pretérito perfeito</td><td>mais-que-perfeito (tinha feito)</td></tr><tr><td>futuro / vou fazer</td><td>futuro do pretérito / ia fazer</td></tr><tr><td>imperativo</td><td>imperfeito do subjuntivo</td></tr></tbody></table></div><p>Time and place words shift too:</p><div class='tbl'><table><thead><tr><th>direto</th><th>indireto</th></tr></thead><tbody><tr><td><span data-say>hoje</span></td><td><span data-say>naquele dia</span></td></tr><tr><td><span data-say>ontem</span></td><td><span data-say>no dia anterior</span></td></tr><tr><td><span data-say>amanhã</span></td><td><span data-say>no dia seguinte</span></td></tr><tr><td><span data-say>aqui</span></td><td><span data-say>lá / ali</span></td></tr><tr><td><span data-say>este</span></td><td><span data-say>aquele</span></td></tr></tbody></table></div>",
    },
    {
      title: "Verbos para relatar",
      html: "<div class='tbl'><table><thead><tr><th>verbo</th><th>exemplo</th></tr></thead><tbody><tr><td>dizer que</td><td><span data-say>Ela disse que vinha.</span></td></tr><tr><td>contar que</td><td><span data-say>Ele me contou que tinha se separado.</span></td></tr><tr><td>perguntar se</td><td><span data-say>Perguntei se ela queria café.</span></td></tr><tr><td>explicar que</td><td><span data-say>O chefe explicou que a reunião tinha sido cancelada.</span></td></tr><tr><td>responder que</td><td><span data-say>Respondi que não sabia.</span></td></tr><tr><td>avisar que</td><td><span data-say>Avisaram que o voo ia atrasar.</span></td></tr><tr><td>pedir que</td><td><span data-say>Pediu que a gente esperasse.</span></td></tr></tbody></table></div><div class='tip'>In relaxed speech, Brazilians often don't shift the tense if it's still true: <i>Ele disse que <b>está</b> cansado.</i> Both are heard.</div>",
    },
    {
      title: "Fofoca no escritório",
      html: "<div class='ex'><p><span class='pt' data-say>Sabe o que a Paula me contou? Que o Rafael tinha pedido demissão!</span></p><p class='en'>Do you know what Paula told me? That Rafael had resigned!</p><p><span class='pt' data-say>Ela disse que ele ia abrir um restaurante com o irmão.</span></p><p class='en'>She said he was going to open a restaurant with his brother.</p><p><span class='pt' data-say>E eu perguntei se ele estava louco!</span></p><p class='en'>And I asked if he was crazy!</p><p><span class='pt' data-say>Ela respondeu que ele sempre tinha sonhado com isso.</span></p><p class='en'>She answered that he had always dreamed of it.</p></div>",
    },
  ],
  vocab: [
    {
      term: "a fofoca",
      gloss: "the gossip",
    },
    {
      term: "fofocar",
      gloss: "to gossip",
    },
    {
      term: "contar",
      gloss: "to tell",
    },
    {
      term: "perguntar se",
      gloss: "to ask whether",
    },
    {
      term: "responder",
      gloss: "to answer",
    },
    {
      term: "avisar",
      gloss: "to inform, warn",
    },
    {
      term: "a notícia",
      gloss: "the news item",
    },
    {
      term: "o jornal",
      gloss: "the newspaper, news",
    },
    {
      term: "segundo",
      gloss: "according to",
    },
    {
      term: "afirmar",
      gloss: "to state",
    },
    {
      term: "pedir demissão",
      gloss: "to resign",
    },
    {
      term: "separar-se",
      gloss: "to split up",
    },
    {
      term: "no dia seguinte",
      gloss: "the next day",
    },
    {
      term: "o boato",
      gloss: "the rumour",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: '"Estou com fome." → Ela disse que ___ com fome.',
      options: ["está", "estava", "esteve"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: '"Vou viajar." → Ele disse que ___ viajar.',
      answers: ["ia"],
    },
    {
      type: "fill",
      prompt: '"Comprei um carro." → Ela contou que ___ ___ um carro.',
      answers: ["tinha", "comprado"],
    },
    {
      type: "fill",
      prompt: '"Fecha a porta!" → Ele pediu que eu ___ a porta.',
      answers: ["fechasse"],
    },
    {
      type: "mc",
      prompt: '"Amanhã eu te ligo." → Ele disse que me ligaria ___.',
      options: ["amanhã", "no dia seguinte", "ontem"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: '"Você quer café?" → Ela perguntou ___ eu ___ café.',
      answers: ["se", "queria"],
    },
    {
      type: "fill",
      prompt: '"Não sei." → Eu respondi que não ___.',
      answers: ["sabia"],
    },
    {
      type: "fill",
      prompt: '"O voo vai atrasar." → Avisaram que o voo ___ atrasar.',
      answers: ["ia"],
    },
    {
      type: "match",
      pairs: [
        ["a fofoca", "the gossip"],
        ["o boato", "the rumour"],
        ["pedir demissão", "to resign"],
        ["segundo", "according to"],
        ["afirmar", "to state"],
        ["no dia seguinte", "the next day"],
      ],
    },
    {
      type: "mc",
      prompt: '"Eu trabalho aqui." → Ele disse que trabalhava ___.',
      options: ["aqui", "lá", "este"],
      answer: 1,
    },
    {
      type: "order",
      words: ["Ela", "me", "contou", "que", "tinha", "se", "separado"],
      prompt: "She told me she had split up.",
    },
    {
      type: "fill",
      prompt: '"Vocês podem esperar?" → O garçom perguntou se nós ___ (poder) esperar.',
      answers: ["podíamos"],
    },
    {
      type: "fill",
      prompt: "Segundo o jornal, o prefeito afirmou que a obra ___ (ficar) pronta em março.",
      answers: [["ficaria", "ia ficar"]],
    },
    {
      type: "listen",
      genders: { Repórter: "m" },
      intro: "Notícia de rádio sobre o trânsito em São Paulo.",
      lines: [
        {
          s: "Locutora",
          t: "Boa tarde. A prefeitura de São Paulo anunciou hoje que o rodízio de carros vai mudar a partir de janeiro.",
        },
        {
          s: "Locutora",
          t: "Segundo o secretário de transportes, o horário do rodízio vai começar mais cedo, às seis da manhã.",
        },
        {
          s: "Locutora",
          t: "Ele afirmou que a medida era necessária porque o trânsito tinha aumentado vinte por cento no último ano.",
        },
        {
          s: "Repórter",
          t: "Nas ruas, os motoristas não gostaram. Um taxista disse que ia perder clientes e que a prefeitura devia investir mais no metrô.",
        },
      ],
      questions: [
        {
          q: "O que a prefeitura anunciou?",
          options: ["Mais linhas de metrô.", "Mudanças no rodízio de carros.", "Uma nova ciclovia."],
          answer: 1,
        },
        {
          q: "Por que a medida era necessária, segundo o secretário?",
          options: ["O trânsito tinha aumentado.", "A poluição tinha diminuído.", "Os motoristas pediram."],
          answer: 0,
        },
        {
          q: "O que o taxista disse?",
          options: ["Que ia perder clientes.", "Que concordava com a medida.", "Que ia mudar de cidade."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Ele me disse que ia mudar para Portugal no ano seguinte.",
      translation: "He told me he was going to move to Portugal the following year.",
    },
  ],
};

export default lesson;
