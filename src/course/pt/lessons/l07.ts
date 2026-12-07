import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 7,
  title: "Ao telefone",
  grammar: "Estar + gerund",
  theme: "On the phone",
  slides: [
    {
      title: "Lição 7: Ao telefone",
      html: "<p>Brazilian Portuguese uses <b>estar + gerúndio</b> (the -ndo form) for actions in progress, just like English \"to be doing\".</p><div class='ex'><p><span class='pt' data-say>Estou trabalhando agora, posso te ligar depois?</span></p><p class='en'>I'm working right now, can I call you later?</p></div><div class='tip'>In Portugal you'd hear <i>estou a trabalhar</i>. In Brazil it's always the gerund: <b>estou trabalhando</b>.</div>",
    },
    {
      title: "Como formar o gerúndio",
      html: "<p>Take off the final <b>-r</b> and add <b>-ndo</b>. It's (almost) always regular!</p><div class='tbl'><table><thead><tr><th>infinitivo</th><th>gerúndio</th></tr></thead><tbody><tr><td><span data-say>falar</span></td><td><span data-say>falando</span></td></tr><tr><td><span data-say>comer</span></td><td><span data-say>comendo</span></td></tr><tr><td><span data-say>dormir</span></td><td><span data-say>dormindo</span></td></tr><tr><td><span data-say>fazer</span></td><td><span data-say>fazendo</span></td></tr><tr><td><span data-say>ir</span></td><td><span data-say>indo</span></td></tr><tr><td><span data-say>pôr</span></td><td><span data-say>pondo</span></td></tr></tbody></table></div><div class='tbl'><table><thead><tr><th></th><th>estar (presente)</th><th>+ gerúndio</th></tr></thead><tbody><tr><td>eu</td><td>estou</td><td>estudando</td></tr><tr><td>você / ele / ela</td><td>está</td><td>estudando</td></tr><tr><td>nós</td><td>estamos</td><td>estudando</td></tr><tr><td>vocês / eles / elas</td><td>estão</td><td>estudando</td></tr></tbody></table></div>",
    },
    {
      title: "No passado: estava + gerúndio",
      html: "<p>With the imperfeito of <b>estar</b> you describe what was in progress at a moment in the past:</p><div class='ex'><p><span class='pt' data-say>O que você estava fazendo quando eu liguei?</span></p><p class='en'>What were you doing when I called?</p><p><span class='pt' data-say>Eu estava dirigindo, por isso não atendi.</span></p><p class='en'>I was driving, that's why I didn't answer.</p></div><div class='tip'><i>Eu estava dirigindo</i> and <i>eu dirigia</i> can both mean \"I was driving\". The <b>estava + -ndo</b> form is more common in speech for a single moment.</div>",
    },
    {
      title: "Outros usos",
      html: "<ul><li><b>ficar + gerúndio</b> = to keep doing (for a while): <i>Fiquei esperando uma hora!</i></li><li><b>ir + gerúndio</b> = gradually: <i>Vou fazendo aos poucos.</i> (I'll do it bit by bit.)</li><li><b>andar + gerúndio</b> = lately: <i>Ando dormindo mal.</i> (I've been sleeping badly lately.)</li><li><b>continuar + gerúndio</b> = to continue: <i>Continua chovendo.</i></li></ul>",
    },
    {
      title: "Expressões ao telefone",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>Alô? / Oi, quem fala?</span></td><td>Hello? / Hi, who's speaking?</td></tr><tr><td><span data-say>É o Pedro falando.</span></td><td>It's Pedro speaking.</td></tr><tr><td><span data-say>Pode falar!</span></td><td>Go ahead! (I can talk)</td></tr><tr><td><span data-say>Está me ouvindo?</span></td><td>Can you hear me?</td></tr><tr><td><span data-say>A ligação está ruim.</span></td><td>The line is bad.</td></tr><tr><td><span data-say>Te ligo depois.</span></td><td>I'll call you later.</td></tr><tr><td><span data-say>Pode repetir, por favor?</span></td><td>Can you repeat that, please?</td></tr><tr><td><span data-say>Deixar recado</span></td><td>to leave a message</td></tr></tbody></table></div>",
    },
  ],
  vocab: [
    {
      term: "ligar para",
      gloss: "to call (phone)",
    },
    {
      term: "atender",
      gloss: "to answer (phone)",
    },
    {
      term: "a ligação",
      gloss: "the call",
    },
    {
      term: "o recado",
      gloss: "the message",
    },
    {
      term: "desligar",
      gloss: "to hang up, switch off",
    },
    {
      term: "a bateria",
      gloss: "the battery",
    },
    {
      term: "o sinal",
      gloss: "the signal",
    },
    {
      term: "mandar mensagem",
      gloss: "to send a text",
    },
    {
      term: "esperar",
      gloss: "to wait",
    },
    {
      term: "dirigir",
      gloss: "to drive",
    },
    {
      term: "aos poucos",
      gloss: "little by little",
    },
    {
      term: "ultimamente",
      gloss: "lately",
    },
    {
      term: "agora mesmo",
      gloss: "right now",
    },
    {
      term: "ocupado",
      gloss: "busy",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Agora eu ___ o jantar, posso te ligar depois?",
      options: ["estou fazendo", "estou fazer", "estou a fazer"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "As crianças estão ___ (dormir), fala baixo!",
      answers: ["dormindo"],
    },
    {
      type: "fill",
      prompt: "Nós estamos ___ (ir) para o aeroporto agora.",
      answers: ["indo"],
    },
    {
      type: "fill",
      prompt: "O que vocês ___ ___ (estar + fazer) agora?",
      answers: ["estão", "fazendo"],
    },
    {
      type: "fill",
      prompt: "Quando você ligou, eu ___ (estar) ___ (tomar) banho.",
      answers: ["estava", "tomando"],
    },
    {
      type: "mc",
      prompt: '"Fiquei ___ o ônibus por quarenta minutos!"',
      options: ["esperando", "esperei", "esperar"],
      answer: 0,
      explain: "<b>ficar + gerúndio</b> = to keep doing something for a while.",
    },
    {
      type: "mc",
      prompt: '"Ando ___ muito ultimamente." means…',
      options: ["I walk a lot lately.", "I've been working a lot lately.", "I worked a lot yesterday."],
      answer: 1,
      explain:
        '<b>andar + gerúndio</b> means "to have been doing lately". The sentence was: <i>Ando trabalhando muito ultimamente.</i>',
      say: "Ando trabalhando muito ultimamente.",
    },
    {
      type: "match",
      pairs: [
        ["atender", "to answer (phone)"],
        ["desligar", "to hang up"],
        ["o recado", "the message"],
        ["o sinal", "the signal"],
        ["ocupado", "busy"],
        ["aos poucos", "little by little"],
      ],
    },
    {
      type: "order",
      words: ["O", "que", "você", "estava", "fazendo", "ontem", "à", "noite?"],
      prompt: "What were you doing last night?",
    },
    {
      type: "fill",
      prompt: "Continua ___ (chover) em São Paulo.",
      answers: ["chovendo"],
    },
    {
      type: "mc",
      prompt: "Choose the most natural Brazilian sentence.",
      options: ["Estou a estudar português.", "Estou estudando português.", "Estou estudar português."],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Ele não atendeu porque ___ (estar) ___ (dirigir).",
      answers: ["estava", "dirigindo"],
    },
    {
      type: "order",
      words: ["Pode", "repetir", "por", "favor?"],
      prompt: "Can you repeat, please?",
      alt: ["Por favor pode repetir?"],
    },
    {
      type: "listen",
      intro: "O Gustavo liga para a mãe dele.",
      lines: [
        {
          s: "Mãe",
          t: "Alô?",
        },
        {
          s: "Gustavo",
          t: "Oi, mãe! É o Gustavo. Tudo bem? Pode falar?",
        },
        {
          s: "Mãe",
          t: "Oi, filho! Pode, sim. Estou só esperando o seu pai. A gente está indo ao cinema.",
        },
        {
          s: "Gustavo",
          t: "Ah, legal! Eu liguei ontem à noite, mas você não atendeu.",
        },
        {
          s: "Mãe",
          t: "Desculpa, eu estava tomando banho e depois esqueci. O que você queria?",
        },
        {
          s: "Gustavo",
          t: "Queria saber se vocês vêm almoçar aqui no domingo.",
        },
        {
          s: "Mãe",
          t: "Claro! Ih, a ligação está ruim… Te ligo depois, tá? Beijo!",
        },
      ],
      questions: [
        {
          q: "O que a mãe está fazendo agora?",
          options: ["Está tomando banho.", "Está esperando o pai.", "Está no cinema."],
          answer: 1,
        },
        {
          q: "Por que ela não atendeu ontem?",
          options: ["Estava tomando banho.", "Estava dormindo.", "Estava no cinema."],
          answer: 0,
        },
        {
          q: "Por que o Gustavo ligou?",
          options: [
            "Para convidar os pais para o almoço de domingo.",
            "Para ir ao cinema com eles.",
            "Para pedir dinheiro.",
          ],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Desculpa, eu não atendi porque estava dirigindo.",
      translation: "Sorry, I didn't answer because I was driving.",
    },
  ],
};

export default lesson;
