import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 15,
  title: "No trabalho",
  grammar: "Por vs. para",
  theme: "Work",
  slides: [
    {
      title: "Lição 15: No trabalho",
      html: "<p><b>Por</b> and <b>para</b> can both translate \"for\", but they're not interchangeable. In this lesson you also learn verbs that always take a preposition.</p><div class='tip'>In speech, <b>para</b> is almost always shortened to <b>pra</b>: <i>Vou pra casa.</i> <b>Por</b> combines with articles: <i>pelo, pela, pelos, pelas</i>.</div>",
    },
    {
      title: "Para: destino e objetivo",
      html: "<ul><li>destination: <i>Vou para o escritório.</i></li><li>purpose (in order to): <i>Estudo para passar no exame.</i></li><li>recipient: <i>Esse e-mail é para você.</i></li><li>deadline: <i>O relatório é para sexta.</i></li><li>opinion: <i>Para mim, está ótimo.</i></li></ul><div class='ex'><p><span class='pt' data-say>Preciso terminar isso para amanhã.</span></p><p class='en'>I need to finish this for tomorrow.</p></div>",
    },
    {
      title: "Por: caminho, causa e troca",
      html: "<ul><li>through / along: <i>Passei pelo centro. Andamos pela praia.</i></li><li>cause (because of): <i>Obrigado pela ajuda! Ele foi demitido por chegar atrasado.</i></li><li>exchange / price: <i>Comprei por cem reais.</i></li><li>means: <i>Mandei por e-mail. Falamos por telefone.</i></li><li>per: <i>duas vezes por semana, 50 reais por hora</i></li><li>duration: <i>Trabalhei lá por três anos.</i></li><li>passive agent: <i>escrito por Machado de Assis</i></li></ul>",
    },
    {
      title: "Verbos com preposição",
      html: "<div class='tbl'><table><thead><tr><th>verbo</th><th>exemplo</th></tr></thead><tbody><tr><td>gostar de</td><td><span data-say>Gosto de trabalhar em equipe.</span></td></tr><tr><td>precisar de</td><td><span data-say>Preciso de um café.</span></td></tr><tr><td>pensar em</td><td><span data-say>Estou pensando em pedir aumento.</span></td></tr><tr><td>acreditar em</td><td><span data-say>Acredito em você.</span></td></tr><tr><td>depender de</td><td><span data-say>Depende do chefe.</span></td></tr><tr><td>concordar com</td><td><span data-say>Concordo com a sua ideia.</span></td></tr><tr><td>sonhar com</td><td><span data-say>Sonhei com a reunião!</span></td></tr><tr><td>chegar a / em</td><td><span data-say>Cheguei no escritório às nove.</span></td></tr></tbody></table></div><div class='tip'><b>precisar de</b> + noun, but <b>precisar</b> + verb: <i>Preciso de ajuda.</i> / <i>Preciso sair.</i></div>",
    },
    {
      title: "Um e-mail de trabalho",
      html: "<div class='ex'><p><span class='pt' data-say>Oi, Fernanda, tudo bem?</span></p><p class='en'>Hi Fernanda, how are you?</p><p><span class='pt' data-say>Obrigado pelo retorno. Concordo com as mudanças que você sugeriu.</span></p><p class='en'>Thanks for getting back to me. I agree with the changes you suggested.</p><p><span class='pt' data-say>Vou mandar a nova versão para o cliente por e-mail até quinta.</span></p><p class='en'>I'll send the new version to the client by email by Thursday.</p><p><span class='pt' data-say>Se precisar de alguma coisa, é só me chamar pelo Teams.</span></p><p class='en'>If you need anything, just ping me on Teams.</p></div>",
    },
  ],
  vocab: [
    {
      term: "a reunião",
      gloss: "the meeting",
    },
    {
      term: "o prazo",
      gloss: "the deadline",
    },
    {
      term: "o cliente",
      gloss: "the client",
    },
    {
      term: "o chefe",
      gloss: "the boss",
    },
    {
      term: "o colega de trabalho",
      gloss: "the colleague",
    },
    {
      term: "o aumento",
      gloss: "the raise",
    },
    {
      term: "a vaga",
      gloss: "the vacancy, job opening",
    },
    {
      term: "demitir",
      gloss: "to fire",
    },
    {
      term: "contratar",
      gloss: "to hire",
    },
    {
      term: "o currículo",
      gloss: "the CV",
    },
    {
      term: "a entrevista",
      gloss: "the interview",
    },
    {
      term: "o salário",
      gloss: "the salary",
    },
    {
      term: "o retorno",
      gloss: "the reply, feedback",
    },
    {
      term: "trabalhar em equipe",
      gloss: "to work in a team",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Vou ___ o escritório agora.",
      options: ["por", "para", "pelo"],
      answer: 1,
      explain: "Destination → <b>para</b>.",
    },
    {
      type: "mc",
      prompt: "Obrigado ___ ajuda!",
      options: ["para a", "pela", "por a"],
      answer: 1,
      explain: "Cause / reason → <b>por</b>, and <i>por + a = pela</i>.",
    },
    {
      type: "fill",
      prompt: "Comprei esse notebook ___ dois mil reais.",
      answers: ["por"],
    },
    {
      type: "fill",
      prompt: "Esse relatório é ___ sexta-feira.",
      answers: [["para", "pra"]],
    },
    {
      type: "fill",
      prompt: "Eu estudo ___ conseguir um emprego melhor.",
      answers: [["para", "pra"]],
    },
    {
      type: "mc",
      prompt: '"Vamos passear ___ praia?" (along the beach)',
      options: ["para a", "pela", "na"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Eu malho três vezes ___ semana.",
      answers: ["por"],
    },
    {
      type: "fill",
      prompt: "Você concorda ___ o chefe? Eu não acredito ___ esse projeto.",
      answers: ["com", "em"],
    },
    {
      type: "match",
      pairs: [
        ["a reunião", "the meeting"],
        ["o prazo", "the deadline"],
        ["contratar", "to hire"],
        ["demitir", "to fire"],
        ["a vaga", "the job opening"],
        ["o aumento", "the raise"],
      ],
    },
    {
      type: "fill",
      prompt: "Preciso ___ um dia de folga.",
      answers: ["de"],
    },
    {
      type: "order",
      words: ["Estou", "pensando", "em", "pedir", "um", "aumento"],
      prompt: "I'm thinking about asking for a raise.",
    },
    {
      type: "mc",
      prompt: '"Esse livro foi escrito ___ Clarice Lispector."',
      options: ["para", "por", "de"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ mim, o mais importante é o ambiente de trabalho.",
      answers: [["Para", "para", "Pra", "pra"]],
    },
    {
      type: "listen",
      intro: "A Débora conta para o amigo sobre uma entrevista de emprego.",
      lines: [
        {
          s: "Amigo",
          t: "E aí, Débora, como foi a entrevista?",
        },
        {
          s: "Débora",
          t: "Acho que foi bem! A vaga é para gerente de projetos numa empresa de tecnologia.",
        },
        {
          s: "Amigo",
          t: "Que legal! E o salário?",
        },
        {
          s: "Débora",
          t: "É melhor do que o meu atual, e posso trabalhar de casa duas vezes por semana.",
        },
        {
          s: "Amigo",
          t: "Perfeito para você. Quando eles vão dar o retorno?",
        },
        {
          s: "Débora",
          t: "Disseram que vão me mandar um e-mail até sexta. Estou torcendo!",
        },
      ],
      questions: [
        {
          q: "Para qual vaga é a entrevista?",
          options: ["Designer.", "Gerente de projetos.", "Programadora."],
          answer: 1,
        },
        {
          q: "Quantas vezes por semana ela pode trabalhar de casa?",
          options: ["Uma.", "Duas.", "Todos os dias."],
          answer: 1,
        },
        {
          q: "Como a empresa vai dar o retorno?",
          options: ["Por telefone.", "Por e-mail.", "Pessoalmente."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Obrigado pelo convite, mas eu preciso terminar o relatório para amanhã.",
      translation: "Thanks for the invitation, but I need to finish the report for tomorrow.",
    },
  ],
};

export default lesson;
