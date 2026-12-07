import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 23,
  title: "Quando eu puder…",
  grammar: "Future subjunctive",
  theme: "Promises",
  slides: [
    {
      title: "Lição 23: Quando eu puder…",
      html: "<p>Portuguese has a tense English doesn't: the <b>futuro do subjuntivo</b>. It's used after <b>quando, se, assim que, enquanto, logo que, sempre que</b>… when talking about the <b>future</b>.</p><div class='ex'><p><span class='pt' data-say>Quando eu chegar, te ligo.</span></p><p class='en'>When I arrive, I'll call you.</p><p><span class='pt' data-say>Se você quiser, a gente pode ir junto.</span></p><p class='en'>If you want, we can go together.</p><p><span class='pt' data-say>Assim que eu souber, te aviso.</span></p><p class='en'>As soon as I know, I'll let you know.</p></div>",
    },
    {
      title: "Formação",
      html: "<p>Again from the <b>eles</b> preterite: drop <b>-ram</b>, add <b>-r</b>:</p><div class='tbl'><table><thead><tr><th></th><th>falar (falaram)</th><th>fazer (fizeram)</th><th>ser / ir (foram)</th><th>ter (tiveram)</th></tr></thead><tbody><tr><td>quando eu</td><td><span data-say>falar</span></td><td><span data-say>fizer</span></td><td><span data-say>for</span></td><td><span data-say>tiver</span></td></tr><tr><td>quando você / ele / ela</td><td><span data-say>falar</span></td><td><span data-say>fizer</span></td><td><span data-say>for</span></td><td><span data-say>tiver</span></td></tr><tr><td>quando nós</td><td><span data-say>falarmos</span></td><td><span data-say>fizermos</span></td><td><span data-say>formos</span></td><td><span data-say>tivermos</span></td></tr><tr><td>quando vocês / eles / elas</td><td><span data-say>falarem</span></td><td><span data-say>fizerem</span></td><td><span data-say>forem</span></td><td><span data-say>tiverem</span></td></tr></tbody></table></div><div class='tip'>For regular verbs the eu/ele forms look like the infinitive (<i>quando eu falar</i>). The irregular ones are the tricky ones: <b>puder, quiser, souber, vier, estiver, disser, trouxer, der</b>.</div>",
    },
    {
      title: "Se: presente ou futuro?",
      html: "<div class='tbl'><table><thead><tr><th>situação</th><th>estrutura</th><th>exemplo</th></tr></thead><tbody><tr><td>possible future</td><td>se + futuro do subj.</td><td><span data-say>Se fizer sol, vamos à praia.</span></td></tr><tr><td>hypothetical</td><td>se + imperfeito do subj.</td><td><span data-say>Se fizesse sol, iríamos à praia.</span></td></tr><tr><td>general fact</td><td>se + presente</td><td><span data-say>Se chove, a rua alaga.</span></td></tr></tbody></table></div><div class='tip'>Common error: <i>Quando eu <s>vou</s> chegar…</i> ✗ → <b>Quando eu chegar…</b> ✓</div>",
    },
    {
      title: "Promessas",
      html: "<div class='ex'><p><span class='pt' data-say>Assim que eu receber o salário, eu te pago.</span></p><p class='en'>As soon as I get paid, I'll pay you back.</p><p><span class='pt' data-say>Enquanto eu estiver aqui, nada de mal vai te acontecer.</span></p><p class='en'>As long as I'm here, nothing bad will happen to you.</p><p><span class='pt' data-say>Sempre que você precisar, pode contar comigo.</span></p><p class='en'>Whenever you need, you can count on me.</p><p><span class='pt' data-say>Faça como quiser.</span></p><p class='en'>Do as you like.</p></div>",
    },
  ],
  vocab: [
    {
      term: "assim que",
      gloss: "as soon as",
    },
    {
      term: "logo que",
      gloss: "as soon as",
    },
    {
      term: "sempre que",
      gloss: "whenever",
    },
    {
      term: "enquanto",
      gloss: "while, as long as",
    },
    {
      term: "a promessa",
      gloss: "the promise",
    },
    {
      term: "contar com",
      gloss: "to count on",
    },
    {
      term: "cumprir",
      gloss: "to keep (a promise)",
    },
    {
      term: "o compromisso",
      gloss: "the commitment, appointment",
    },
    {
      term: "marcar",
      gloss: "to schedule",
    },
    {
      term: "desmarcar",
      gloss: "to cancel (appointment)",
    },
    {
      term: "receber",
      gloss: "to receive, get paid",
    },
    {
      term: "pagar de volta",
      gloss: "to pay back",
    },
    {
      term: "a qualquer hora",
      gloss: "at any time",
    },
    {
      term: "se Deus quiser",
      gloss: "God willing",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Quando eu ___ em casa, te mando uma mensagem.",
      options: ["chego", "chegar", "chegue"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Se você ___ (querer), posso te buscar no aeroporto.",
      answers: ["quiser"],
    },
    {
      type: "fill",
      prompt: "Assim que eu ___ (saber) o resultado, te aviso.",
      answers: ["souber"],
    },
    {
      type: "conj",
      verb: "poder",
      tense: "futuro do subjuntivo",
      forms: {
        eu: "puder",
        "você / ele / ela": "puder",
        nós: "pudermos",
        "vocês / eles / elas": "puderem",
      },
      instr: "Conjugate: quando eu…, quando você…, quando nós…, quando vocês…",
    },
    {
      type: "fill",
      prompt: "Quando vocês ___ (vir) ao Brasil, fiquem lá em casa!",
      answers: ["vierem"],
    },
    {
      type: "fill",
      prompt: "Se ___ (fazer) sol amanhã, a gente vai à cachoeira.",
      answers: ["fizer"],
    },
    {
      type: "mc",
      prompt: "Which sentence is correct?",
      options: [
        "Quando eu vou ter tempo, vou te visitar.",
        "Quando eu tiver tempo, vou te visitar.",
        "Quando eu tenha tempo, vou te visitar.",
      ],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Enquanto eu ___ (estar) aqui, você pode contar comigo.",
      answers: ["estiver"],
    },
    {
      type: "match",
      pairs: [
        ["assim que", "as soon as"],
        ["sempre que", "whenever"],
        ["cumprir", "to keep (a promise)"],
        ["desmarcar", "to cancel (appointment)"],
        ["contar com", "to count on"],
        ["se Deus quiser", "God willing"],
      ],
    },
    {
      type: "fill",
      prompt: "Se nós ___ (ir) de carro, chegamos mais rápido.",
      answers: ["formos"],
    },
    {
      type: "order",
      words: ["Me", "liga", "quando", "você", "puder"],
      prompt: "Call me when you can.",
    },
    {
      type: "mc",
      prompt: '"Se eu ___ dinheiro, compraria um carro." vs. "Se eu ___ dinheiro, vou comprar um carro."',
      options: ["tivesse / tiver", "tiver / tivesse", "tenho / tivesse"],
      answer: 0,
      explain: "Hypothetical → <b>tivesse</b>; real future possibility → <b>tiver</b>.",
    },
    {
      type: "fill",
      prompt: "Faça o que você ___ (achar) melhor.",
      answers: ["achar"],
    },
    {
      type: "listen",
      intro: "O Henrique faz promessas para a namorada antes de viajar.",
      lines: [
        {
          s: "Júlia",
          t: "Então você vai mesmo passar três meses em Berlim…",
        },
        {
          s: "Henrique",
          t: "Vou, mas prometo que, assim que eu chegar, te ligo.",
        },
        {
          s: "Júlia",
          t: "E se você não tiver internet no começo?",
        },
        {
          s: "Henrique",
          t: "Se eu não tiver, compro um chip alemão no aeroporto. E sempre que der, a gente faz chamada de vídeo.",
        },
        {
          s: "Júlia",
          t: "Tá bom. E quando você voltar?",
        },
        {
          s: "Henrique",
          t: "Quando eu voltar, a gente vai viajar para o Jalapão, como você sempre quis.",
        },
      ],
      questions: [
        {
          q: "Para onde o Henrique vai?",
          options: ["Para Lisboa.", "Para Berlim.", "Para o Jalapão."],
          answer: 1,
        },
        {
          q: "O que ele vai fazer se não tiver internet?",
          options: ["Vai mandar cartas.", "Vai comprar um chip no aeroporto.", "Vai usar o wi-fi do hotel."],
          answer: 1,
        },
        {
          q: "O que eles vão fazer quando ele voltar?",
          options: ["Casar.", "Viajar para o Jalapão.", "Mudar de casa."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Assim que eu terminar o trabalho, eu passo na sua casa.",
      translation: "As soon as I finish work, I'll come by your house.",
    },
  ],
};

export default lesson;
