import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 20,
  title: "É importante que…",
  grammar: "Impersonal expressions",
  theme: "The city",
  slides: [
    {
      title: "Lição 20: É importante que…",
      html: "<p>Impersonal expressions (<i>it's important / necessary / possible that…</i>) take the <b>subjunctive</b> when they're about a specific person or thing doing something.</p><ul><li><i>É importante que todos <b>reciclem</b>.</i></li><li><i>É possível que <b>chova</b> amanhã.</i></li><li><i>É melhor que você <b>vá</b> de metrô.</i></li><li><i>É uma pena que a praia <b>esteja</b> tão suja.</i></li></ul>",
    },
    {
      title: 'Com ou sem "que"',
      html: "<p>For a general statement with no specific subject, use the <b>infinitive</b>:</p><div class='tbl'><table><thead><tr><th>geral (infinitivo)</th><th>específico (que + subjuntivo)</th></tr></thead><tbody><tr><td><span data-say>É importante reciclar.</span></td><td><span data-say>É importante que a gente recicle.</span></td></tr><tr><td><span data-say>É proibido fumar aqui.</span></td><td><span data-say>É proibido que os alunos fumem aqui.</span></td></tr><tr><td><span data-say>É melhor sair cedo.</span></td><td><span data-say>É melhor que vocês saiam cedo.</span></td></tr></tbody></table></div><div class='tip'>Certainty uses the indicative: <i>É verdade que… / É óbvio que… / É certo que…</i> + indicativo: <i>É verdade que a cidade <b>está</b> mais limpa.</i></div>",
    },
    {
      title: "Expressões comuns",
      html: "<div class='tbl'><table><thead><tr><th>expressão</th><th>English</th></tr></thead><tbody><tr><td><span data-say>é necessário / preciso que</span></td><td>it's necessary that</td></tr><tr><td><span data-say>é importante que</span></td><td>it's important that</td></tr><tr><td><span data-say>é bom / melhor que</span></td><td>it's good / better that</td></tr><tr><td><span data-say>é possível / provável que</span></td><td>it's possible / likely that</td></tr><tr><td><span data-say>é uma pena que</span></td><td>it's a shame that</td></tr><tr><td><span data-say>é fundamental que</span></td><td>it's essential that</td></tr><tr><td><span data-say>basta que</span></td><td>it's enough that</td></tr><tr><td><span data-say>não é que…</span></td><td>it's not that…</td></tr></tbody></table></div>",
    },
    {
      title: "A cidade e o meio ambiente",
      html: "<div class='ex'><p><span class='pt' data-say>É fundamental que a prefeitura invista em transporte público.</span></p><p class='en'>It's essential that the city council invests in public transport.</p><p><span class='pt' data-say>É uma pena que tanta gente ainda jogue lixo na rua.</span></p><p class='en'>It's a shame that so many people still throw rubbish in the street.</p><p><span class='pt' data-say>É provável que o rodízio de carros continue no ano que vem.</span></p><p class='en'>It's likely that the car rotation scheme will continue next year.</p><p><span class='pt' data-say>Mas é verdade que a cidade tem mais ciclovias agora.</span></p><p class='en'>But it's true that the city has more cycle lanes now.</p></div>",
    },
  ],
  vocab: [
    {
      term: "o meio ambiente",
      gloss: "the environment",
    },
    {
      term: "a prefeitura",
      gloss: "the city hall",
    },
    {
      term: "o lixo",
      gloss: "the rubbish",
    },
    {
      term: "reciclar",
      gloss: "to recycle",
    },
    {
      term: "a poluição",
      gloss: "pollution",
    },
    {
      term: "o trânsito",
      gloss: "the traffic",
    },
    {
      term: "a ciclovia",
      gloss: "the cycle lane",
    },
    {
      term: "investir",
      gloss: "to invest",
    },
    {
      term: "o rodízio",
      gloss: "the rotation (car ban by plate)",
    },
    {
      term: "a calçada",
      gloss: "the pavement",
    },
    {
      term: "seguro",
      gloss: "safe",
    },
    {
      term: "a enchente",
      gloss: "the flood",
    },
    {
      term: "economizar água",
      gloss: "to save water",
    },
    {
      term: "fundamental",
      gloss: "essential",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "É importante que você ___ água.",
      options: ["bebe", "beba", "beber"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "É importante ___ muita água.",
      options: ["bebe", "beba", "beber"],
      answer: 2,
      explain: "General statement → infinitive.",
    },
    {
      type: "fill",
      prompt: "É possível que o voo ___ (atrasar).",
      answers: ["atrase"],
    },
    {
      type: "fill",
      prompt: "É melhor que vocês ___ (sair) agora, antes do trânsito.",
      answers: ["saiam"],
      explain: "sair → eu saio → <b>saiam</b>.",
    },
    {
      type: "fill",
      prompt: "É uma pena que a gente não ___ (poder) ficar mais.",
      answers: ["possa"],
    },
    {
      type: "mc",
      prompt: '"É verdade que o metrô ___ mais rápido."',
      options: ["é", "seja", "ser"],
      answer: 0,
      explain: "<b>É verdade que</b> expresses certainty → indicative.",
    },
    {
      type: "fill",
      prompt: "É fundamental que a prefeitura ___ (investir) em ciclovias.",
      answers: ["invista"],
      explain: "investir → eu invisto → <b>invista</b>.",
    },
    {
      type: "fill",
      prompt: "É necessário que todos ___ (economizar) água durante a seca.",
      answers: ["economizem"],
    },
    {
      type: "match",
      pairs: [
        ["a poluição", "pollution"],
        ["o lixo", "the rubbish"],
        ["a ciclovia", "the cycle lane"],
        ["a enchente", "the flood"],
        ["a calçada", "the pavement"],
        ["a prefeitura", "the city hall"],
      ],
    },
    {
      type: "order",
      words: ["É", "provável", "que", "chova", "amanhã"],
      prompt: "It's likely to rain tomorrow.",
    },
    {
      type: "fill",
      prompt: "Não é que eu não ___ (querer) ajudar, é que não tenho tempo.",
      answers: ["queira"],
    },
    {
      type: "mc",
      prompt: '"É proibido ___ nesta área."',
      options: ["estacione", "estacionar", "estaciona"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "É bom que você ___ (trazer) um guarda-chuva.",
      answers: ["traga"],
      explain: "trazer → eu trago → <b>traga</b>.",
    },
    {
      type: "listen",
      intro: "Um repórter entrevista uma moradora sobre os problemas do bairro.",
      lines: [
        {
          s: "Repórter",
          t: "Dona Lúcia, quais são os maiores problemas do bairro?",
        },
        {
          s: "Lúcia",
          t: "Olha, o pior é o lixo. É uma pena que as pessoas ainda joguem lixo na rua.",
        },
        {
          s: "Repórter",
          t: "E o que a senhora acha que a prefeitura deveria fazer?",
        },
        {
          s: "Lúcia",
          t: "É fundamental que ela coloque mais lixeiras e que a coleta passe todos os dias.",
        },
        {
          s: "Repórter",
          t: "E as enchentes?",
        },
        {
          s: "Lúcia",
          t: "Com o lixo nos bueiros, é provável que a rua alague de novo no verão. É preciso que todo mundo ajude.",
        },
      ],
      questions: [
        {
          q: "Qual é o maior problema do bairro, para a Dona Lúcia?",
          options: ["O trânsito.", "O lixo.", "O barulho."],
          answer: 1,
        },
        {
          q: "O que ela quer que a prefeitura faça?",
          options: ["Mais lixeiras e coleta diária.", "Mais ciclovias.", "Mais policiamento."],
          answer: 0,
        },
        {
          q: "O que pode acontecer no verão?",
          options: ["Falta de água.", "A rua pode alagar.", "Muito calor."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "É importante que a gente separe o lixo e economize água.",
      translation: "It's important that we separate our rubbish and save water.",
    },
  ],
};

export default lesson;
