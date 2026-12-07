import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 25,
  title: "Para nós irmos",
  grammar: "Personal infinitive",
  theme: "Work instructions",
  slides: [
    {
      title: "Lição 25: Para nós irmos",
      html: "<p>Portuguese has something almost unique: the <b>infinitivo pessoal</b>, an infinitive with person endings. It shows <i>who</i> does the action, avoiding a subjunctive clause.</p><div class='ex'><p><span class='pt' data-say>É melhor vocês saírem cedo.</span></p><p class='en'>It's better for you to leave early.</p><p><span class='pt' data-say>O chefe pediu para nós ficarmos até mais tarde.</span></p><p class='en'>The boss asked us to stay later.</p></div>",
    },
    {
      title: "Formação",
      html: "<p>Just add endings to the infinitive. <b>No irregular verbs!</b></p><div class='tbl'><table><thead><tr><th></th><th>ending</th><th>falar</th><th>fazer</th><th>ir</th></tr></thead><tbody><tr><td>eu</td><td>–</td><td><span data-say>falar</span></td><td><span data-say>fazer</span></td><td><span data-say>ir</span></td></tr><tr><td>você / ele / ela</td><td>–</td><td><span data-say>falar</span></td><td><span data-say>fazer</span></td><td><span data-say>ir</span></td></tr><tr><td>nós</td><td>-mos</td><td><span data-say>falarmos</span></td><td><span data-say>fazermos</span></td><td><span data-say>irmos</span></td></tr><tr><td>vocês / eles / elas</td><td>-em</td><td><span data-say>falarem</span></td><td><span data-say>fazerem</span></td><td><span data-say>irem</span></td></tr></tbody></table></div><div class='tip'>Careful: for regular verbs it looks like the future subjunctive (<i>falarmos</i>), but irregulars differ: infinitivo pessoal <b>fazermos</b> vs. futuro do subjuntivo <b>fizermos</b>.</div>",
    },
    {
      title: "Quando usar",
      html: "<ul><li>after prepositions, when the subject is different or needs to be clear: <i>Obrigado por vocês <b>virem</b>.</i></li><li>after <b>para</b>: <i>Trouxe o mapa para vocês não se <b>perderem</b>.</i></li><li>after <b>antes de / depois de / até / sem</b>: <i>Antes de <b>sairmos</b>, vamos almoçar.</i></li><li>after impersonal expressions: <i>É importante eles <b>saberem</b> disso.</i></li></ul><div class='tip'>In everyday Brazilian speech, <i>para + pessoa + infinitivo</i> is everywhere and replaces many subjunctives: <i>Ele pediu pra gente <b>esperar</b></i> (a gente → no ending).</div>",
    },
    {
      title: "Instruções no trabalho",
      html: "<div class='ex'><p><span class='pt' data-say>Pessoal, antes de vocês irem embora, desliguem os computadores.</span></p><p class='en'>Everyone, before you go home, switch off the computers.</p><p><span class='pt' data-say>É importante todos lerem o novo regulamento até sexta.</span></p><p class='en'>It's important for everyone to read the new rules by Friday.</p><p><span class='pt' data-say>Mandei o arquivo para vocês revisarem.</span></p><p class='en'>I sent you the file to review.</p><p><span class='pt' data-say>Obrigada por terem vindo à reunião.</span></p><p class='en'>Thank you for coming to the meeting.</p></div>",
    },
  ],
  vocab: [
    {
      term: "o regulamento",
      gloss: "the rules",
    },
    {
      term: "revisar",
      gloss: "to review",
    },
    {
      term: "o arquivo",
      gloss: "the file",
    },
    {
      term: "desligar",
      gloss: "to switch off",
    },
    {
      term: "entregar",
      gloss: "to hand in",
    },
    {
      term: "o prazo",
      gloss: "the deadline",
    },
    {
      term: "a equipe",
      gloss: "the team",
    },
    {
      term: "o pessoal",
      gloss: "everyone, the folks",
    },
    {
      term: "o treinamento",
      gloss: "the training",
    },
    {
      term: "preencher",
      gloss: "to fill in",
    },
    {
      term: "o formulário",
      gloss: "the form",
    },
    {
      term: "assinar",
      gloss: "to sign",
    },
    {
      term: "o crachá",
      gloss: "the ID badge",
    },
    {
      term: "o expediente",
      gloss: "working hours",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "É melhor vocês ___ cedo.",
      options: ["sair", "saírem", "saiam"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Antes de nós ___ (começar), vamos revisar a agenda.",
      answers: ["começarmos"],
    },
    {
      type: "fill",
      prompt: "Obrigado por vocês ___ (vir)!",
      answers: ["virem"],
    },
    {
      type: "fill",
      prompt: "Trouxe um guarda-chuva para vocês não se ___ (molhar).",
      answers: ["molharem"],
    },
    {
      type: "conj",
      verb: "fazer",
      tense: "infinitivo pessoal",
      forms: {
        eu: "fazer",
        "você / ele / ela": "fazer",
        nós: "fazermos",
        "vocês / eles / elas": "fazerem",
      },
      instr: "Conjugate: para eu…, para você…, para nós…, para vocês…",
    },
    {
      type: "mc",
      prompt: '"É importante eles ___ disso."',
      options: ["saberem", "souberem", "saibam"],
      answer: 0,
      explain: "Infinitivo pessoal: always regular → <b>saberem</b>.",
    },
    {
      type: "fill",
      prompt: "O chefe pediu para a gente ___ (ficar) até as sete.",
      answers: ["ficar"],
      explain: "<b>A gente</b> uses the form without ending.",
    },
    {
      type: "fill",
      prompt: "Depois de ___ (assinar) o contrato, vocês recebem o crachá.",
      answers: ["assinarem"],
    },
    {
      type: "match",
      pairs: [
        ["preencher", "to fill in"],
        ["o formulário", "the form"],
        ["assinar", "to sign"],
        ["o crachá", "the ID badge"],
        ["a equipe", "the team"],
        ["o expediente", "working hours"],
      ],
    },
    {
      type: "mc",
      prompt: 'Infinitivo pessoal or futuro do subjuntivo? "Quando nós ___ isso…" (future)',
      options: ["fazermos", "fizermos", "façamos"],
      answer: 1,
      explain: "After <b>quando</b> about the future → futuro do subjuntivo: <b>fizermos</b>.",
    },
    {
      type: "order",
      words: ["Mandei", "o", "arquivo", "para", "vocês", "revisarem"],
      prompt: "I sent you the file to review.",
    },
    {
      type: "fill",
      prompt: "É fundamental todos ___ (preencher) o formulário até sexta.",
      answers: ["preencherem"],
    },
    {
      type: "fill",
      prompt: "Até eles ___ (entender), vou explicar de novo.",
      answers: ["entenderem"],
    },
    {
      type: "listen",
      intro: "A gerente dá instruções para a nova equipe no primeiro dia.",
      lines: [
        {
          s: "Gerente",
          t: "Bom dia, pessoal! Obrigada por chegarem tão cedo.",
        },
        {
          s: "Gerente",
          t: "Antes de vocês começarem, é importante todos preencherem o formulário de cadastro.",
        },
        {
          s: "Funcionário",
          t: "E onde a gente entrega?",
        },
        {
          s: "Gerente",
          t: "No RH, no segundo andar. Depois de entregarem, vocês recebem o crachá.",
        },
        {
          s: "Funcionária",
          t: "E o treinamento?",
        },
        {
          s: "Gerente",
          t: "O treinamento é amanhã às nove. Mandei um e-mail para vocês confirmarem a presença.",
        },
      ],
      questions: [
        {
          q: "O que todos precisam fazer antes de começar?",
          options: ["Assinar o contrato.", "Preencher um formulário.", "Fazer o treinamento."],
          answer: 1,
        },
        {
          q: "Onde fica o RH?",
          options: ["No primeiro andar.", "No segundo andar.", "No térreo."],
          answer: 1,
        },
        {
          q: "Quando é o treinamento?",
          options: ["Hoje à tarde.", "Amanhã às nove.", "Na sexta."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Antes de vocês irem embora, desliguem os computadores, por favor.",
      translation: "Before you leave, please switch off the computers.",
    },
  ],
};

export default lesson;
