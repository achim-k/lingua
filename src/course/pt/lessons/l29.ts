import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 29,
  title: "Tá, né, a gente",
  grammar: "Spoken Brazilian Portuguese",
  theme: "Informal chat",
  slides: [
    {
      title: "Lição 29: Tá, né, a gente",
      html: "<p>Spoken Brazilian Portuguese is quite different from the textbook. Real conversations are full of contractions, fillers and slang. Understanding them is key for listening.</p><div class='tbl'><table><thead><tr><th>escrito</th><th>falado</th></tr></thead><tbody><tr><td>está / estou</td><td><span data-say>tá / tô</span></td></tr><tr><td>para / para o / para a</td><td><span data-say>pra / pro / pra</span></td></tr><tr><td>não é?</td><td><span data-say>né?</span></td></tr><tr><td>você</td><td><span data-say>cê</span></td></tr><tr><td>nós</td><td><span data-say>a gente</span></td></tr><tr><td>onde está?</td><td><span data-say>cadê?</span></td></tr><tr><td>estamos</td><td><span data-say>tamo</span></td></tr></tbody></table></div>",
    },
    {
      title: "Marcadores de conversa",
      html: "<div class='tbl'><table><thead><tr><th>palavra</th><th>uso</th></tr></thead><tbody><tr><td><span data-say>né?</span></td><td>isn't it? / right? (tag)</td></tr><tr><td><span data-say>tipo</span></td><td>like (filler)</td></tr><tr><td><span data-say>então</span></td><td>so… (starting or linking)</td></tr><tr><td><span data-say>aí</span></td><td>then, and then (in stories)</td></tr><tr><td><span data-say>pô</span></td><td>come on, man (mild annoyance, Rio)</td></tr><tr><td><span data-say>nossa!</span></td><td>wow!</td></tr><tr><td><span data-say>caramba!</span></td><td>damn! / wow!</td></tr><tr><td><span data-say>sei lá</span></td><td>dunno</td></tr><tr><td><span data-say>valeu!</span></td><td>thanks! / cheers!</td></tr><tr><td><span data-say>beleza / blz</span></td><td>OK, cool</td></tr><tr><td><span data-say>e aí?</span></td><td>what's up?</td></tr></tbody></table></div>",
    },
    {
      title: "Gírias comuns",
      html: "<div class='tbl'><table><thead><tr><th>gíria</th><th>significado</th></tr></thead><tbody><tr><td><span data-say>legal / massa (Nordeste) / bacana</span></td><td>cool</td></tr><tr><td><span data-say>mó / muito</span></td><td>really (mó legal)</td></tr><tr><td><span data-say>um monte de</span></td><td>a lot of</td></tr><tr><td><span data-say>grana</span></td><td>money</td></tr><tr><td><span data-say>trampo</span></td><td>work, job</td></tr><tr><td><span data-say>rolê</span></td><td>outing, hangout</td></tr><tr><td><span data-say>zoar</span></td><td>to joke, mess about</td></tr><tr><td><span data-say>dar um pulo</span></td><td>to pop over</td></tr><tr><td><span data-say>fazer uma vaquinha</span></td><td>to chip in money</td></tr><tr><td><span data-say>ficar de boa</span></td><td>to chill</td></tr></tbody></table></div><div class='tip'>Regional: <b>uai</b> (Minas), <b>bah / tchê</b> (Rio Grande do Sul), <b>oxe / oxente</b> (Nordeste), <b>mano</b> (São Paulo).</div>",
    },
    {
      title: "Uma conversa real",
      html: "<div class='ex'><p><span class='pt' data-say>— E aí, beleza? Cê vai no rolê hoje?</span></p><p class='en'>Hey, all good? Are you coming out tonight?</p><p><span class='pt' data-say>— Sei lá, tô mó cansado, trampo tá puxado essa semana.</span></p><p class='en'>Dunno, I'm really tired, work's heavy this week.</p><p><span class='pt' data-say>— Pô, vai ser massa! A gente vai num bar ali perto da praia.</span></p><p class='en'>Come on, it'll be great! We're going to a bar near the beach.</p><p><span class='pt' data-say>— Tá bom, tá bom. Dou um pulo lá mais tarde. Valeu!</span></p><p class='en'>OK, OK. I'll pop by later. Cheers!</p></div>",
    },
  ],
  vocab: [
    {
      term: "tá / tô",
      gloss: "está / estou",
    },
    {
      term: "pra / pro",
      gloss: "para / para o",
    },
    {
      term: "né?",
      gloss: "isn't it? right?",
    },
    {
      term: "cadê?",
      gloss: "where is?",
    },
    {
      term: "cê",
      gloss: "você",
    },
    {
      term: "valeu",
      gloss: "thanks",
    },
    {
      term: "beleza",
      gloss: "OK, cool",
    },
    {
      term: "sei lá",
      gloss: "dunno",
    },
    {
      term: "a grana",
      gloss: "money",
    },
    {
      term: "o trampo",
      gloss: "work",
    },
    {
      term: "o rolê",
      gloss: "hangout",
    },
    {
      term: "zoar",
      gloss: "to joke, mess about",
    },
    {
      term: "dar um pulo",
      gloss: "to pop over",
    },
    {
      term: "ficar de boa",
      gloss: "to chill",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: '"Cadê o meu celular?" means…',
      options: ["Where's my phone?", "Here's my phone.", "Who has my phone?"],
      answer: 0,
    },
    {
      type: "mc",
      prompt: '"Tô indo pra casa." in standard written Portuguese:',
      options: ["Estou indo para casa.", "Estava indo para casa.", "Tenho ido para casa."],
      answer: 0,
    },
    {
      type: "mc",
      prompt: '"Valeu!" means…',
      options: ["It was worth it!", "Thanks!", "Goodbye forever!"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: '"Vamos fazer uma vaquinha?"',
      options: ["Shall we buy a cow?", "Shall we chip in money?", "Shall we have a barbecue?"],
      answer: 1,
    },
    {
      type: "match",
      pairs: [
        ["a grana", "money"],
        ["o trampo", "work"],
        ["o rolê", "hangout"],
        ["sei lá", "dunno"],
        ["zoar", "to joke around"],
        ["ficar de boa", "to chill"],
      ],
    },
    {
      type: "fill",
      prompt: "___ você? (Where are you? — spoken, one word)",
      answers: [["Cadê", "cadê"]],
      hint: 'Spoken Brazilian way to ask "where is / where are".',
    },
    {
      type: "mc",
      prompt: 'Which region says "bah" and "tchê"?',
      options: ["Bahia", "Rio Grande do Sul", "Minas Gerais"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: '"Cê vai no rolê, né?" means…',
      options: ["You're coming out, right?", "Did you go out?", "Where are you going?"],
      answer: 0,
    },
    {
      type: "order",
      words: ["Tô", "mó", "cansado", "hoje"],
      prompt: "I'm really tired today.",
      alt: ["Hoje tô mó cansado"],
    },
    {
      type: "mc",
      prompt: '"Dou um pulo aí mais tarde."',
      options: ["I'll jump later.", "I'll pop over later.", "I'll call later."],
      answer: 1,
    },
    {
      type: "mc",
      prompt: 'Standard form of "A gente tamo junto"?',
      options: ["Nós estamos juntos.", "A gente estava junto.", "Nós somos juntos."],
      answer: 0,
      explain:
        '"Tamo junto" is very common slang for "I\'m with you / we\'re in this together" (literally: we are together).',
    },
    {
      type: "dictation",
      text: "E aí, beleza? Cê vai no rolê hoje à noite?",
      translation: "Hey, all good? Are you going out tonight?",
      hint: "Spoken style! Write cê, not você.",
    },
    {
      type: "listen",
      intro: "Dois amigos, Léo e Mari, conversam por áudio de WhatsApp.",
      lines: [
        {
          s: "Léo",
          t: "E aí, Mari, beleza? Tô ligando pra saber se cê vai no aniversário do Caio sábado.",
        },
        {
          s: "Mari",
          t: "Oi, Léo! Pô, tô na dúvida. Tô sem grana esse mês, né, e o trampo tá puxado.",
        },
        {
          s: "Léo",
          t: "Ah, relaxa, a gente vai fazer uma vaquinha pro presente, fica baratinho. E vai ser na casa dele, de boa.",
        },
        {
          s: "Mari",
          t: "Ah, então tá. Que horas?",
        },
        {
          s: "Léo",
          t: "Lá pelas oito. Eu passo aí e te dou carona.",
        },
        {
          s: "Mari",
          t: "Fechou! Valeu, Léo!",
        },
      ],
      questions: [
        {
          q: "Por que a Mari estava na dúvida?",
          options: ["Ela estava doente.", "Estava sem dinheiro e com muito trabalho.", "Ela não gosta do Caio."],
          answer: 1,
        },
        {
          q: "Onde vai ser a festa?",
          options: ["Num bar.", "Na casa do Caio.", "Na praia."],
          answer: 1,
        },
        {
          q: "Como a Mari vai chegar lá?",
          options: ["De ônibus.", "Com o Léo, de carona.", "De Uber."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Valeu pela carona! A gente se vê sábado, tá?",
      translation: "Thanks for the lift! See you Saturday, OK?",
    },
  ],
};

export default lesson;
