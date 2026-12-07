import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 13,
  title: "Ultimamente tenho…",
  grammar: "Present perfect",
  theme: "Recent habits",
  slides: [
    {
      title: "Lição 13: Ultimamente tenho…",
      html: "<p>The <b>pretérito perfeito composto</b> (<i>tenho feito</i>) looks like the English present perfect, but it means something different!</p><ul><li><b>Portuguese:</b> an action that has been <b>repeating or continuing</b> recently, up to now.</li><li><b>English \"I have done\"</b> (one finished action) is usually the simple <b>pretérito perfeito</b> in Portuguese.</li></ul><div class='ex'><p><span class='pt' data-say>Tenho dormido mal ultimamente.</span></p><p class='en'>I've been sleeping badly lately.</p><p><span class='pt' data-say>Já comi. (not: tenho comido)</span></p><p class='en'>I've already eaten.</p></div>",
    },
    {
      title: "Formação",
      html: "<div class='tbl'><table><thead><tr><th></th><th>ter (presente)</th><th>+ particípio</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>tenho</span></td><td>trabalhado</td></tr><tr><td>você / ele / ela</td><td><span data-say>tem</span></td><td>trabalhado</td></tr><tr><td>nós</td><td><span data-say>temos</span></td><td>trabalhado</td></tr><tr><td>vocês / eles / elas</td><td><span data-say>têm</span></td><td>trabalhado</td></tr></tbody></table></div><p>The participle never changes here: <i>Ela tem trabalhado. Eles têm viajado.</i></p>",
    },
    {
      title: "Compare",
      html: "<div class='tbl'><table><thead><tr><th>pretérito perfeito (once, finished)</th><th>perfeito composto (repeated, until now)</th></tr></thead><tbody><tr><td><span data-say>Eu li um livro ótimo.</span></td><td><span data-say>Tenho lido muitos livros.</span></td></tr><tr><td><span data-say>Ela foi à academia ontem.</span></td><td><span data-say>Ela tem ido à academia toda semana.</span></td></tr><tr><td><span data-say>Você já viu esse filme?</span></td><td><span data-say>Você tem visto a Ana? (Have you been seeing Ana lately?)</span></td></tr><tr><td><span data-say>Choveu muito ontem.</span></td><td><span data-say>Tem chovido muito este mês.</span></td></tr></tbody></table></div><div class='tip'>Signal words: <b>ultimamente</b> (lately), <b>nos últimos dias / meses</b>, <b>este ano</b>, <b>desde…</b></div>",
    },
    {
      title: "Hábitos recentes",
      html: "<div class='ex'><p><span class='pt' data-say>Desde que comecei a trabalhar em casa, tenho cozinhado mais.</span></p><p class='en'>Since I started working from home, I've been cooking more.</p><p><span class='pt' data-say>A gente tem saído pouco porque o bebê nasceu.</span></p><p class='en'>We've been going out little because the baby was born.</p><p><span class='pt' data-say>Você tem falado com o Marcos? Ele sumiu!</span></p><p class='en'>Have you been talking to Marcos? He's disappeared!</p><p><span class='pt' data-say>Não tenho tido tempo para nada.</span></p><p class='en'>I haven't had time for anything lately.</p></div>",
    },
  ],
  vocab: [
    {
      term: "ultimamente",
      gloss: "lately",
    },
    {
      term: "nos últimos meses",
      gloss: "in the last few months",
    },
    {
      term: "desde que",
      gloss: "since",
    },
    {
      term: "sumir",
      gloss: "to disappear",
    },
    {
      term: "o hábito",
      gloss: "the habit",
    },
    {
      term: "cuidar de",
      gloss: "to take care of",
    },
    {
      term: "a saúde",
      gloss: "health",
    },
    {
      term: "estressado",
      gloss: "stressed",
    },
    {
      term: "exausto",
      gloss: "exhausted",
    },
    {
      term: "ter tempo",
      gloss: "to have time",
    },
    {
      term: "treinar",
      gloss: "to train, work out",
    },
    {
      term: "pedir comida",
      gloss: "to order food",
    },
    {
      term: "andar a pé",
      gloss: "to walk",
    },
    {
      term: "a rotina",
      gloss: "the routine",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Ultimamente eu ___ muito.",
      options: ["trabalhei", "tenho trabalhado", "tinha trabalhado"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: '"I\'ve already eaten, thanks."',
      options: ["Já comi, obrigado.", "Já tenho comido, obrigado.", "Já tinha comido, obrigado."],
      answer: 0,
      explain: 'A single finished action → simple <b>pretérito perfeito</b>, even if English uses "have".',
    },
    {
      type: "fill",
      prompt: "Nós ___ ___ (sair) pouco nos últimos meses.",
      answers: ["temos", "saído"],
    },
    {
      type: "fill",
      prompt: "___ ___ (chover) muito em São Paulo esta semana.",
      answers: [["Tem", "tem"], "chovido"],
    },
    {
      type: "fill",
      prompt: "Você ___ ___ (ver) a Luísa? Ela não responde as minhas mensagens.",
      answers: ["tem", "visto"],
    },
    {
      type: "mc",
      prompt: '"Ontem eu ___ um filme ótimo."',
      options: ["vi", "tenho visto", "tinha visto"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Eles ___ ___ (viajar) muito desde que se aposentaram.",
      answers: ["têm", "viajado"],
      explain: "Plural <b>têm</b> needs the circumflex.",
    },
    {
      type: "match",
      pairs: [
        ["ultimamente", "lately"],
        ["sumir", "to disappear"],
        ["exausto", "exhausted"],
        ["a saúde", "health"],
        ["treinar", "to work out"],
        ["desde que", "since"],
      ],
    },
    {
      type: "order",
      words: ["Eu", "tenho", "dormido", "muito", "mal", "ultimamente"],
      prompt: "I've been sleeping very badly lately.",
    },
    {
      type: "mc",
      prompt: 'Which sentence means "I\'ve been reading a lot"?',
      options: ["Eu li muito.", "Eu tenho lido muito.", "Eu tinha lido muito."],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Não ___ ___ (ter) tempo para estudar.",
      answers: ["tenho", "tido"],
    },
    {
      type: "fill",
      prompt: "Desde janeiro, minha irmã ___ ___ (fazer) aula de natação.",
      answers: ["tem", "feito"],
    },
    {
      type: "listen",
      intro: "O médico conversa com o paciente, o Sr. Carlos.",
      lines: [
        {
          s: "Médico",
          t: "Então, Sr. Carlos, como o senhor tem se sentido?",
        },
        {
          s: "Carlos",
          t: "Olha, doutor, tenho dormido muito mal. Acordo às três da manhã e não consigo dormir mais.",
        },
        {
          s: "Médico",
          t: "Entendo. E o senhor tem tomado muito café?",
        },
        {
          s: "Carlos",
          t: "Tenho, sim. Uns cinco por dia. Tenho trabalhado muito e estou estressado.",
        },
        {
          s: "Médico",
          t: "Tem feito exercício?",
        },
        {
          s: "Carlos",
          t: "Não, nos últimos meses não tenho tido tempo.",
        },
        {
          s: "Médico",
          t: "Então vamos começar diminuindo o café e caminhando meia hora por dia.",
        },
      ],
      questions: [
        {
          q: "Qual é o problema do Sr. Carlos?",
          options: ["Dor de cabeça.", "Ele tem dormido mal.", "Dor nas costas."],
          answer: 1,
        },
        {
          q: "Quantos cafés ele toma por dia?",
          options: ["Dois.", "Três.", "Cinco."],
          answer: 2,
        },
        {
          q: "O que o médico recomenda?",
          options: ["Tomar remédio para dormir.", "Menos café e caminhar.", "Tirar férias."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Nos últimos meses a gente tem cozinhado mais em casa.",
      translation: "In the last few months we've been cooking more at home.",
    },
  ],
};

export default lesson;
