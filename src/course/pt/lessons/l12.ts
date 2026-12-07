import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 12,
  title: "Quando cheguei, já tinham saído",
  grammar: "Pluperfect",
  theme: "Before that happened",
  slides: [
    {
      title: "Lição 12: Quando cheguei, já tinham saído",
      html: "<p>The <b>mais-que-perfeito composto</b> (pluperfect) talks about something that happened <i>before</i> another past event: \"had done\".</p><div class='ex'><p><span class='pt' data-say>Quando cheguei na festa, meus amigos já tinham saído.</span></p><p class='en'>When I got to the party, my friends had already left.</p></div>",
    },
    {
      title: "Formação: tinha + particípio",
      html: "<div class='tbl'><table><thead><tr><th></th><th>ter (imperfeito)</th><th>+ particípio</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>tinha</span></td><td>falado</td></tr><tr><td>você / ele / ela</td><td><span data-say>tinha</span></td><td>comido</td></tr><tr><td>nós</td><td><span data-say>tínhamos</span></td><td>saído</td></tr><tr><td>vocês / eles / elas</td><td><span data-say>tinham</span></td><td>visto</td></tr></tbody></table></div><p>Regular participles: <b>-ar → -ado</b> (falado), <b>-er / -ir → -ido</b> (comido, saído).</p><div class='tip'>You'll also see <b>havia + particípio</b> (<i>havia saído</i>) in writing and news. Same meaning.</div>",
    },
    {
      title: "Particípios irregulares",
      html: "<div class='tbl'><table><thead><tr><th>infinitivo</th><th>particípio</th></tr></thead><tbody><tr><td><span data-say>fazer</span></td><td><span data-say>feito</span></td></tr><tr><td><span data-say>dizer</span></td><td><span data-say>dito</span></td></tr><tr><td><span data-say>ver</span></td><td><span data-say>visto</span></td></tr><tr><td><span data-say>vir</span></td><td><span data-say>vindo</span></td></tr><tr><td><span data-say>escrever</span></td><td><span data-say>escrito</span></td></tr><tr><td><span data-say>abrir</span></td><td><span data-say>aberto</span></td></tr><tr><td><span data-say>pôr</span></td><td><span data-say>posto</span></td></tr><tr><td><span data-say>ganhar</span></td><td><span data-say>ganho</span></td></tr><tr><td><span data-say>gastar</span></td><td><span data-say>gasto</span></td></tr><tr><td><span data-say>pagar</span></td><td><span data-say>pago</span></td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Eu nunca tinha visto o mar antes.</span></p><p class='en'>I had never seen the sea before.</p><p><span class='pt' data-say>Ela já tinha pago a conta.</span></p><p class='en'>She had already paid the bill.</p></div>",
    },
    {
      title: "Palavras úteis",
      html: "<ul><li><b>já</b> (already): <i>O filme já tinha começado.</i></li><li><b>ainda não</b> (not yet): <i>Eu ainda não tinha jantado.</i></li><li><b>nunca … antes</b> (never before): <i>Nunca tinha comido açaí antes.</i></li><li><b>quando / porque</b> link the two events</li></ul><div class='ex'><p><span class='pt' data-say>Ele estava cansado porque não tinha dormido bem.</span></p><p class='en'>He was tired because he hadn't slept well.</p></div>",
    },
    {
      title: "Um dia de azar",
      html: "<div class='ex'><p><span class='pt' data-say>Na segunda passada tudo deu errado.</span></p><p class='en'>Last Monday everything went wrong.</p><p><span class='pt' data-say>Quando cheguei no ponto, o ônibus já tinha passado.</span></p><p class='en'>When I got to the stop, the bus had already gone.</p><p><span class='pt' data-say>No escritório, percebi que tinha esquecido o notebook em casa.</span></p><p class='en'>At the office I realised I had left my laptop at home.</p><p><span class='pt' data-say>E à noite descobri que alguém tinha comido o meu bolo!</span></p><p class='en'>And in the evening I found out that someone had eaten my cake!</p></div>",
    },
  ],
  vocab: [
    {
      term: "dar errado",
      gloss: "to go wrong",
    },
    {
      term: "dar certo",
      gloss: "to work out",
    },
    {
      term: "esquecer",
      gloss: "to forget",
    },
    {
      term: "perceber",
      gloss: "to realise",
    },
    {
      term: "descobrir",
      gloss: "to find out",
    },
    {
      term: "o ponto (de ônibus)",
      gloss: "the bus stop",
    },
    {
      term: "passar",
      gloss: "to pass, go by",
    },
    {
      term: "o azar",
      gloss: "bad luck",
    },
    {
      term: "a sorte",
      gloss: "luck",
    },
    {
      term: "antes",
      gloss: "before",
    },
    {
      term: "já",
      gloss: "already",
    },
    {
      term: "o notebook",
      gloss: "the laptop",
    },
    {
      term: "trancar",
      gloss: "to lock",
    },
    {
      term: "a chave",
      gloss: "the key",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Quando cheguei, o filme já ___.",
      options: ["começou", "tinha começado", "começava"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Eu nunca ___ (comer) feijoada antes daquela viagem.",
      answers: ["tinha comido"],
      hint: "Write two words: tinha + participle.",
    },
    {
      type: "fill",
      prompt: "Nós já ___ ___ (sair) quando a chuva começou.",
      answers: ["tínhamos", "saído"],
    },
    {
      type: "mc",
      prompt: "Participle of <b>fazer</b>:",
      options: ["fazido", "feito", "fato"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Participle of <b>ver</b>:",
      options: ["vido", "visto", "vindo"],
      answer: 1,
      explain: "<b>visto</b> (seen). Careful: <b>vindo</b> is the participle of <b>vir</b> (come).",
    },
    {
      type: "fill",
      prompt: "Ela não sabia que eu já tinha ___ (escrever) o relatório.",
      answers: ["escrito"],
    },
    {
      type: "fill",
      prompt: "Quando a polícia chegou, o ladrão já ___ ___ (fugir).",
      answers: ["tinha", "fugido"],
    },
    {
      type: "fill",
      prompt: "Eles estavam com fome porque não ___ ___ (almoçar).",
      answers: ["tinham", "almoçado"],
    },
    {
      type: "match",
      pairs: [
        ["fazer", "feito"],
        ["dizer", "dito"],
        ["abrir", "aberto"],
        ["pôr", "posto"],
        ["escrever", "escrito"],
        ["pagar", "pago"],
      ],
      instr: "Match the verb with its participle.",
    },
    {
      type: "order",
      words: ["Eu", "tinha", "esquecido", "a", "chave", "em", "casa"],
      prompt: "I had forgotten the key at home.",
    },
    {
      type: "mc",
      prompt: '"Ele ganhou o prêmio, mas já ___ todo o dinheiro um mês depois."',
      options: ["tinha gasto", "tem gasto", "gastará"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Percebi que tinha ___ (deixar) a porta ___ (abrir).",
      answers: ["deixado", "aberta"],
      explain: "The participle after <b>deixar</b> agrees with <i>a porta</i>: <b>aberta</b>.",
    },
    {
      type: "listen",
      intro: "A Renata conta para a colega sobre a manhã dela.",
      lines: [
        {
          s: "Colega",
          t: "Renata, você chegou tarde hoje! O que aconteceu?",
        },
        {
          s: "Renata",
          t: "Nem te conto! O meu despertador não tinha tocado, então acordei às oito e meia.",
        },
        {
          s: "Colega",
          t: "Nossa! E aí?",
        },
        {
          s: "Renata",
          t: "Corri para o ponto, mas o ônibus já tinha passado. Peguei um táxi.",
        },
        {
          s: "Colega",
          t: "Pelo menos você chegou.",
        },
        {
          s: "Renata",
          t: "Pois é, mas quando cheguei aqui, percebi que tinha esquecido a carteira no táxi!",
        },
      ],
      questions: [
        {
          q: "Por que a Renata acordou tarde?",
          options: ["Ela foi dormir tarde.", "O despertador não tinha tocado.", "Ela estava doente."],
          answer: 1,
        },
        {
          q: "Como ela foi para o trabalho?",
          options: ["De ônibus.", "De táxi.", "De metrô."],
          answer: 1,
        },
        {
          q: "O que ela tinha esquecido?",
          options: ["A carteira.", "O celular.", "A chave."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Quando eu cheguei na estação, o trem já tinha saído.",
      translation: "When I got to the station, the train had already left.",
    },
  ],
};

export default lesson;
