import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 3,
  title: "O fim de semana",
  grammar: "Preterite, regular",
  theme: "The weekend",
  slides: [
    {
      title: "Lição 3: O fim de semana",
      html: "<p>The <b>pretérito perfeito</b> is the simple past for finished actions: <i>I worked, I ate, I left</i>. In this lesson: regular verbs, spelling changes and time words.</p><div class='tip'>Brazilians use this tense for almost every finished action, including many cases where English uses \"have done\": <i>Você já comeu?</i> = Have you eaten yet?</div>",
    },
    {
      title: "Verbos regulares",
      html: "<div class='tbl'><table><thead><tr><th></th><th>falar</th><th>comer</th><th>abrir</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>falei</span></td><td><span data-say>comi</span></td><td><span data-say>abri</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>falou</span></td><td><span data-say>comeu</span></td><td><span data-say>abriu</span></td></tr><tr><td>nós</td><td><span data-say>falamos</span></td><td><span data-say>comemos</span></td><td><span data-say>abrimos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>falaram</span></td><td><span data-say>comeram</span></td><td><span data-say>abriram</span></td></tr></tbody></table></div><div class='tip'>The <b>nós</b> form of -ar and -ir verbs is the same as in the present: <i>falamos</i>. Context or a time word tells you which: <i>Ontem falamos com ela.</i></div>",
    },
    {
      title: "Mudanças na escrita",
      html: "<p>Some verbs change spelling in the <b>eu</b> form to keep the sound:</p><div class='tbl'><table><thead><tr><th>verbo</th><th>eu</th><th>ele / ela</th></tr></thead><tbody><tr><td>ficar</td><td><span data-say>fiquei</span></td><td><span data-say>ficou</span></td></tr><tr><td>tocar</td><td><span data-say>toquei</span></td><td><span data-say>tocou</span></td></tr><tr><td>chegar</td><td><span data-say>cheguei</span></td><td><span data-say>chegou</span></td></tr><tr><td>pagar</td><td><span data-say>paguei</span></td><td><span data-say>pagou</span></td></tr><tr><td>começar</td><td><span data-say>comecei</span></td><td><span data-say>começou</span></td></tr><tr><td>almoçar</td><td><span data-say>almocei</span></td><td><span data-say>almoçou</span></td></tr></tbody></table></div><p><b>c → qu</b> before e, <b>g → gu</b> before e, <b>ç → c</b> before e.</p>",
    },
    {
      title: "Quando foi?",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>ontem</span></td><td>yesterday</td></tr><tr><td><span data-say>anteontem</span></td><td>the day before yesterday</td></tr><tr><td><span data-say>ontem à noite</span></td><td>last night</td></tr><tr><td><span data-say>no sábado / no domingo</span></td><td>on Saturday / on Sunday</td></tr><tr><td><span data-say>semana passada</span></td><td>last week</td></tr><tr><td><span data-say>mês passado / ano passado</span></td><td>last month / last year</td></tr><tr><td><span data-say>há dois dias</span></td><td>two days ago</td></tr><tr><td><span data-say>já</span></td><td>already, yet</td></tr><tr><td><span data-say>ainda não</span></td><td>not yet</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Já almocei, obrigado.</span></p><p class='en'>I've already had lunch, thanks.</p><p><span class='pt' data-say>Ainda não comprei os ingressos.</span></p><p class='en'>I haven't bought the tickets yet.</p></div>",
    },
    {
      title: "O fim de semana do Pedro",
      html: "<div class='ex'><p><span class='pt' data-say>No sábado de manhã o Pedro acordou tarde.</span></p><p class='en'>On Saturday morning Pedro woke up late.</p><p><span class='pt' data-say>Ele encontrou os amigos e eles almoçaram num restaurante japonês.</span></p><p class='en'>He met his friends and they had lunch at a Japanese restaurant.</p><p><span class='pt' data-say>À tarde ele jogou futebol no parque e à noite assistiu a um filme.</span></p><p class='en'>In the afternoon he played football in the park and in the evening he watched a film.</p><p><span class='pt' data-say>No domingo ele ficou em casa, arrumou o apartamento e dormiu cedo.</span></p><p class='en'>On Sunday he stayed home, tidied the apartment and went to bed early.</p></div>",
    },
  ],
  vocab: [
    {
      term: "encontrar",
      gloss: "to meet, to find",
    },
    {
      term: "assistir a (um filme)",
      gloss: "to watch (a film)",
    },
    {
      term: "jogar futebol",
      gloss: "to play football",
    },
    {
      term: "arrumar",
      gloss: "to tidy up",
    },
    {
      term: "descansar",
      gloss: "to rest",
    },
    {
      term: "passear",
      gloss: "to go for a walk / an outing",
    },
    {
      term: "comprar",
      gloss: "to buy",
    },
    {
      term: "convidar",
      gloss: "to invite",
    },
    {
      term: "conhecer",
      gloss: "to get to know, to meet for the first time",
    },
    {
      term: "o churrasco",
      gloss: "the barbecue",
    },
    {
      term: "a festa",
      gloss: "the party",
    },
    {
      term: "ontem",
      gloss: "yesterday",
    },
    {
      term: "semana passada",
      gloss: "last week",
    },
    {
      term: "ainda não",
      gloss: "not yet",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Ontem eu ___ até tarde.",
      options: ["trabalho", "trabalhei", "trabalhou"],
      answer: 1,
    },
    {
      type: "conj",
      verb: "comer",
      tense: "pretérito perfeito",
      forms: {
        eu: "comi",
        "você / ele / ela": "comeu",
        nós: "comemos",
        "vocês / eles / elas": "comeram",
      },
    },
    {
      type: "fill",
      prompt: "No sábado nós ___ (jantar) na casa da Júlia.",
      answers: ["jantamos"],
    },
    {
      type: "fill",
      prompt: "Eu ___ (chegar) atrasado e ___ (pagar) a conta de todo mundo.",
      answers: ["cheguei", "paguei"],
      explain: "Spelling change: <b>g → gu</b> before e.",
    },
    {
      type: "conj",
      verb: "abrir",
      tense: "pretérito perfeito",
      forms: {
        eu: "abri",
        "você / ele / ela": "abriu",
        nós: "abrimos",
        "vocês / eles / elas": "abriram",
      },
    },
    {
      type: "mc",
      prompt: "Eles ___ um filme ótimo ontem à noite.",
      options: ["assistiram a", "assistimos a", "assistiu a"],
      answer: 0,
      explain:
        "<b>assistir a</b> = to watch. In everyday speech many Brazilians drop the <i>a</i>: <i>assistiram um filme</i>.",
    },
    {
      type: "fill",
      prompt: "Você ___ (ficar) em casa no domingo?",
      answers: ["ficou"],
    },
    {
      type: "fill",
      prompt: "O filme ___ (começar) às oito, mas eu só ___ (começar) a assistir às oito e meia.",
      answers: ["começou", "comecei"],
    },
    {
      type: "match",
      pairs: [
        ["passear", "to go for a walk"],
        ["arrumar", "to tidy up"],
        ["descansar", "to rest"],
        ["convidar", "to invite"],
        ["semana passada", "last week"],
        ["anteontem", "the day before yesterday"],
      ],
    },
    {
      type: "mc",
      prompt: '"Você já comeu?" "Não, ___."',
      options: ["ainda não", "já não", "nunca"],
      answer: 0,
    },
    {
      type: "order",
      words: ["Ontem", "à", "noite", "a", "gente", "dormiu", "cedo"],
      prompt: "Last night we went to bed early.",
    },
    {
      type: "fill",
      prompt: "Semana passada meus pais ___ (viajar) para o Rio e ___ (conhecer) o Cristo Redentor.",
      answers: ["viajaram", "conheceram"],
    },
    {
      type: "mc",
      prompt: 'Which time word does NOT fit with the pretérito perfeito? "___ eu comprei um carro."',
      options: ["Ano passado", "Amanhã", "Há dois meses"],
      answer: 1,
    },
    {
      type: "listen",
      intro: "Segunda-feira no escritório: Bruno e Camila falam do fim de semana.",
      lines: [
        {
          s: "Bruno",
          t: "E aí, Camila, como foi o fim de semana?",
        },
        {
          s: "Camila",
          t: "Foi ótimo! No sábado eu passeei com a minha irmã no Ibirapuera e à noite a gente comeu pizza.",
        },
        {
          s: "Bruno",
          t: "Que legal! Eu não saí. Fiquei em casa, arrumei o apartamento e descansei.",
        },
        {
          s: "Camila",
          t: "E no domingo?",
        },
        {
          s: "Bruno",
          t: "No domingo meu primo me convidou para um churrasco. Comi demais!",
        },
        {
          s: "Camila",
          t: "Ha ha, típico domingo brasileiro!",
        },
      ],
      questions: [
        {
          q: "Com quem a Camila passeou no sábado?",
          options: ["Com o Bruno.", "Com a irmã.", "Com o primo."],
          answer: 1,
        },
        {
          q: "O que o Bruno fez no sábado?",
          options: ["Foi a um churrasco.", "Ficou em casa.", "Comeu pizza."],
          answer: 1,
        },
        {
          q: "Quem convidou o Bruno para o churrasco?",
          options: ["O primo dele.", "A Camila.", "A irmã da Camila."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "No domingo a gente acordou tarde e almoçou na casa da minha avó.",
      translation: "On Sunday we woke up late and had lunch at my grandmother's house.",
    },
    {
      type: "order",
      words: ["Você", "já", "comprou", "os", "ingressos?"],
      prompt: "Have you already bought the tickets?",
    },
  ],
};

export default lesson;
