import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 30,
  title: "Minha vida no Brasil",
  grammar: "Grand review",
  theme: "Talking about your life",
  slides: [
    {
      title: "Lição 30: Minha vida no Brasil",
      html: "<p>Parabéns, you made it to the last lesson! This is a grand review: you'll combine everything to <b>narrate</b>, <b>give opinions</b> and <b>hypothesise</b>, the three skills of a solid B1.</p><div class='tbl'><table><thead><tr><th>função</th><th>tempos</th></tr></thead><tbody><tr><td>narrar o passado</td><td>perfeito + imperfeito + mais-que-perfeito</td></tr><tr><td>falar do presente</td><td>presente, estar + gerúndio, perfeito composto</td></tr><tr><td>planos e futuro</td><td>ir + infinitivo, futuro do subj. (quando…)</td></tr><tr><td>opinião e emoção</td><td>acho que + indicativo / não acho que + subjuntivo</td></tr><tr><td>hipóteses</td><td>se + imperfeito do subj. + condicional</td></tr></tbody></table></div>",
    },
    {
      title: "Narrar: como cheguei aqui",
      html: "<div class='ex'><p><span class='pt' data-say>Quando eu era criança, eu nem sabia onde ficava o Brasil.</span></p><p class='en'>When I was a child, I didn't even know where Brazil was.</p><p><span class='pt' data-say>Em 2019, fiz uma viagem a Salvador e me apaixonei pela música e pelas pessoas.</span></p><p class='en'>In 2019 I went on a trip to Salvador and fell in love with the music and the people.</p><p><span class='pt' data-say>Eu nunca tinha visto uma cidade tão alegre.</span></p><p class='en'>I had never seen such a joyful city.</p><p><span class='pt' data-say>Desde então, tenho estudado português quase todo dia.</span></p><p class='en'>Since then, I've been studying Portuguese almost every day.</p></div>",
    },
    {
      title: "Opinar e sonhar",
      html: "<div class='ex'><p><span class='pt' data-say>Acho que o português brasileiro é uma língua muito musical.</span></p><p class='en'>I think Brazilian Portuguese is a very musical language.</p><p><span class='pt' data-say>Não acho que seja fácil, mas é muito gratificante.</span></p><p class='en'>I don't think it's easy, but it's very rewarding.</p><p><span class='pt' data-say>Espero que um dia eu consiga falar sem pensar.</span></p><p class='en'>I hope that one day I'll manage to speak without thinking.</p><p><span class='pt' data-say>Se eu pudesse, passaria um ano morando no Brasil.</span></p><p class='en'>If I could, I'd spend a year living in Brazil.</p><p><span class='pt' data-say>Quando eu for de novo, quero conhecer a Amazônia.</span></p><p class='en'>When I go again, I want to visit the Amazon.</p></div>",
    },
    {
      title: "Dicas para continuar",
      html: "<ul><li>Ouça podcasts brasileiros (por exemplo, notícias ou conversas do dia a dia).</li><li>Assista a séries brasileiras com legenda em português.</li><li>Leia notícias curtas todo dia.</li><li>Converse com nativos, mesmo errando. Errar faz parte!</li><li>Volte aqui e faça a <b>revisão dos erros</b> regularmente.</li></ul><div class='tip'>Boa sorte! Ou como se diz no Brasil: <b>Bora!</b> (Let's go!)</div>",
    },
  ],
  vocab: [
    {
      term: "apaixonar-se por",
      gloss: "to fall in love with",
    },
    {
      term: "desde então",
      gloss: "since then",
    },
    {
      term: "gratificante",
      gloss: "rewarding",
    },
    {
      term: "conseguir",
      gloss: "to manage to",
    },
    {
      term: "a saudade",
      gloss: "longing, missing someone",
    },
    {
      term: "matar a saudade",
      gloss: "to catch up, satisfy one's longing",
    },
    {
      term: "o sotaque",
      gloss: "the accent",
    },
    {
      term: "a legenda",
      gloss: "the subtitle",
    },
    {
      term: "fluente",
      gloss: "fluent",
    },
    {
      term: "errar faz parte",
      gloss: "mistakes are part of it",
    },
    {
      term: "o intercâmbio",
      gloss: "the exchange (study abroad)",
    },
    {
      term: "se virar",
      gloss: "to get by",
    },
    {
      term: "bora",
      gloss: "let's go",
    },
    {
      term: "a meta",
      gloss: "the goal",
    },
  ],
  exercises: [
    {
      type: "fill",
      prompt: "Quando eu ___ (ser) criança, eu ___ (morar) numa cidade pequena.",
      answers: ["era", "morava"],
    },
    {
      type: "fill",
      prompt: "Em 2019 eu ___ (fazer) uma viagem ao Brasil e ___ (adorar).",
      answers: ["fiz", "adorei"],
    },
    {
      type: "fill",
      prompt: "Eu nunca ___ ___ (ver) uma praia tão bonita antes.",
      answers: ["tinha", "visto"],
    },
    {
      type: "fill",
      prompt: "Desde então, eu ___ ___ (estudar) português quase todo dia.",
      answers: ["tenho", "estudado"],
    },
    {
      type: "mc",
      prompt: "Não acho que o português ___ fácil.",
      options: ["é", "seja", "fosse"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Espero que um dia eu ___ (conseguir) falar sem pensar.",
      answers: ["consiga"],
    },
    {
      type: "fill",
      prompt: "Se eu ___ (poder), ___ (morar) um ano no Brasil.",
      answers: ["pudesse", "moraria"],
    },
    {
      type: "fill",
      prompt: "Quando eu ___ (ir) de novo, quero conhecer a Amazônia.",
      answers: ["for"],
    },
    {
      type: "match",
      pairs: [
        ["a saudade", "longing"],
        ["o sotaque", "the accent"],
        ["a legenda", "the subtitle"],
        ["se virar", "to get by"],
        ["a meta", "the goal"],
        ["gratificante", "rewarding"],
      ],
    },
    {
      type: "fill",
      prompt: "Antes de ___ (voltar) para a Alemanha, a gente vai fazer uma festa. (nós)",
      answers: ["voltarmos"],
    },
    {
      type: "mc",
      prompt: '"Ela disse que ___ ao Brasil no ano seguinte."',
      options: ["vai", "iria", "foi"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "O livro foi ___ (escrever) por um autor baiano.",
      answers: ["escrito"],
    },
    {
      type: "order",
      words: ["Se", "eu", "tivesse", "tempo", "eu", "faria", "um", "intercâmbio"],
      prompt: "If I had time, I'd do an exchange.",
    },
    {
      type: "fill",
      prompt: "Tomara que ___ (dar) tudo certo na sua viagem!",
      answers: ["dê"],
    },
    {
      type: "listen",
      intro: "Entrevista de rádio com a Anna, uma alemã que mora em Recife.",
      lines: [
        {
          s: "Entrevistador",
          t: "Anna, há quanto tempo você mora no Brasil?",
        },
        {
          s: "Anna",
          t: "Há três anos. Eu vim fazer um intercâmbio de seis meses, mas me apaixonei pela cidade e fiquei.",
        },
        {
          s: "Entrevistador",
          t: "E o português? Foi difícil?",
        },
        {
          s: "Anna",
          t: "No começo, muito! Eu tinha estudado na Alemanha, mas não entendia nada do sotaque pernambucano. Hoje me viro bem.",
        },
        {
          s: "Entrevistador",
          t: "Do que você sente mais saudade da Alemanha?",
        },
        {
          s: "Anna",
          t: "Do pão e da neve no Natal! Mas se eu voltasse para lá, sentiria muito mais saudade daqui.",
        },
        {
          s: "Entrevistador",
          t: "E quais são os seus planos?",
        },
        {
          s: "Anna",
          t: "Quando eu terminar o mestrado, quero abrir uma escola de idiomas aqui. Espero que dê certo!",
        },
      ],
      questions: [
        {
          q: "Por que a Anna veio ao Brasil?",
          options: ["Para trabalhar.", "Para fazer um intercâmbio.", "Para casar."],
          answer: 1,
        },
        {
          q: "O que foi difícil no começo?",
          options: ["O calor.", "O sotaque local.", "A comida."],
          answer: 1,
        },
        {
          q: "O que ela quer fazer depois do mestrado?",
          options: ["Voltar para a Alemanha.", "Abrir uma escola de idiomas.", "Viajar pela América do Sul."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Eu tenho estudado muito e espero que um dia eu possa morar no Brasil.",
      translation: "I've been studying a lot and I hope one day I can live in Brazil.",
    },
  ],
};

export default lesson;
