import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 28,
  title: "E se…?",
  grammar: "Conditional sentences",
  theme: "Debates",
  slides: [
    {
      title: "Lição 28: E se…?",
      html: "<p>Let's put all the conditional sentences together. The key is how <b>real</b> the condition is.</p><div class='tbl'><table><thead><tr><th>tipo</th><th>se + …</th><th>resultado</th><th>exemplo</th></tr></thead><tbody><tr><td>1. real / possible</td><td>futuro do subj.</td><td>presente / futuro / imperativo</td><td><span data-say>Se chover, fico em casa.</span></td></tr><tr><td>2. hypothetical (now)</td><td>imperfeito do subj.</td><td>futuro do pretérito</td><td><span data-say>Se chovesse, ficaria em casa.</span></td></tr><tr><td>3. past (too late)</td><td>mais-que-perf. do subj.</td><td>teria + particípio</td><td><span data-say>Se tivesse chovido, teria ficado em casa.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Misturando",
      html: "<p>Mixed conditionals: past condition, present result, or vice versa:</p><div class='ex'><p><span class='pt' data-say>Se eu tivesse aceitado aquele emprego, hoje moraria em Lisboa.</span></p><p class='en'>If I had accepted that job, I'd live in Lisbon today.</p><p><span class='pt' data-say>Se eu falasse alemão, teria entendido a palestra.</span></p><p class='en'>If I spoke German, I would have understood the talk.</p></div><p>Other ways to express conditions:</p><ul><li><b>caso</b> + presente do subj.: <i>Caso chova, o show será adiado.</i></li><li><b>desde que</b> (provided that) + subj.: <i>Pode ir, desde que volte cedo.</i></li><li><b>a não ser que</b> + subj.: <i>Vou, a não ser que chova.</i></li></ul>",
    },
    {
      title: "Argumentando num debate",
      html: "<div class='tbl'><table><thead><tr><th>função</th><th>expressões</th></tr></thead><tbody><tr><td>dar opinião</td><td><span data-say>Do meu ponto de vista… / Eu defendo que…</span></td></tr><tr><td>concordar</td><td><span data-say>Concordo plenamente. / Você tem toda razão.</span></td></tr><tr><td>discordar</td><td><span data-say>Discordo, porque… / Não é bem assim.</span></td></tr><tr><td>concessão</td><td><span data-say>Mesmo que isso seja verdade… / Por um lado… por outro…</span></td></tr><tr><td>hipótese</td><td><span data-say>Imagine se… / Supondo que…</span></td></tr><tr><td>concluir</td><td><span data-say>Em suma… / Portanto…</span></td></tr></tbody></table></div>",
    },
    {
      title: "Debate: trabalho remoto",
      html: "<div class='ex'><p><span class='pt' data-say>— Se todas as empresas adotassem o trabalho remoto, haveria menos trânsito nas cidades.</span></p><p class='en'>If all companies adopted remote work, there'd be less traffic in cities.</p><p><span class='pt' data-say>— Por um lado, sim. Por outro, se eu não tivesse ido ao escritório, não teria conhecido metade dos meus amigos.</span></p><p class='en'>On the one hand, yes. On the other, if I hadn't gone to the office, I wouldn't have met half my friends.</p><p><span class='pt' data-say>— Mesmo que isso seja verdade, a gente pode encontrar os colegas uma vez por semana.</span></p><p class='en'>Even if that's true, we can meet colleagues once a week.</p><p><span class='pt' data-say>— Em suma: o modelo híbrido, desde que seja bem organizado, é o melhor.</span></p><p class='en'>In short: the hybrid model, provided it's well organised, is the best.</p></div>",
    },
  ],
  vocab: [
    {
      term: "o debate",
      gloss: "the debate",
    },
    {
      term: "o ponto de vista",
      gloss: "the point of view",
    },
    {
      term: "defender",
      gloss: "to argue for, defend",
    },
    {
      term: "o argumento",
      gloss: "the argument",
    },
    {
      term: "por um lado",
      gloss: "on the one hand",
    },
    {
      term: "por outro lado",
      gloss: "on the other hand",
    },
    {
      term: "mesmo que",
      gloss: "even if",
    },
    {
      term: "desde que",
      gloss: "provided that",
    },
    {
      term: "supondo que",
      gloss: "supposing that",
    },
    {
      term: "em suma",
      gloss: "in short",
    },
    {
      term: "portanto",
      gloss: "therefore",
    },
    {
      term: "a vantagem",
      gloss: "the advantage",
    },
    {
      term: "a desvantagem",
      gloss: "the disadvantage",
    },
    {
      term: "adiar",
      gloss: "to postpone",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Se ___ sol amanhã, vamos à praia.",
      options: ["fizer", "fizesse", "tivesse feito"],
      answer: 0,
      explain: "Real possibility → futuro do subjuntivo.",
    },
    {
      type: "mc",
      prompt: "Se eu ___ asas, voaria até você.",
      options: ["tiver", "tivesse", "tenho"],
      answer: 1,
    },
    {
      type: "mc",
      prompt: "Se você ___ me avisado, eu teria ajudado.",
      options: ["tiver", "tivesse", "tem"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Se eu ___ (falar) chinês, ___ (trabalhar) em Xangai.",
      answers: ["falasse", "trabalharia"],
    },
    {
      type: "fill",
      prompt: "Se nós ___ ___ (sair) mais cedo, não ___ ___ (pegar) trânsito.",
      answers: ["tivéssemos", "saído", "teríamos", "pegado"],
    },
    {
      type: "fill",
      prompt: "Se você ___ (chegar) antes das oito, a gente janta junto.",
      answers: ["chegar"],
    },
    {
      type: "fill",
      prompt: "Pode usar o meu carro, desde que ___ (devolver) amanhã.",
      answers: ["devolva"],
    },
    {
      type: "fill",
      prompt: "Mesmo que ___ (ser) difícil, vale a pena tentar.",
      answers: ["seja"],
    },
    {
      type: "match",
      pairs: [
        ["por um lado", "on the one hand"],
        ["mesmo que", "even if"],
        ["desde que", "provided that"],
        ["em suma", "in short"],
        ["a vantagem", "the advantage"],
        ["adiar", "to postpone"],
      ],
    },
    {
      type: "fill",
      prompt: "Se eu tivesse aceitado aquele emprego, hoje ___ (morar) em Lisboa.",
      answers: ["moraria"],
      explain: "Mixed: past condition, present result → <b>moraria</b>.",
    },
    {
      type: "order",
      words: ["Se", "eu", "fosse", "você", "eu", "não", "faria", "isso"],
      prompt: "If I were you, I wouldn't do that.",
    },
    {
      type: "fill",
      prompt: "Caso ___ (chover), o evento será adiado.",
      answers: ["chova"],
    },
    {
      type: "mc",
      prompt: '"Concordo plenamente" means…',
      options: ["I completely agree.", "I partly agree.", "I completely disagree."],
      answer: 0,
    },
    {
      type: "listen",
      intro: "Debate no rádio: a semana de quatro dias.",
      lines: [
        {
          s: "Apresentadora",
          t: "Hoje o tema é a semana de trabalho de quatro dias. Doutor Ricardo, o senhor é a favor?",
        },
        {
          s: "Ricardo",
          t: "Sou. Se as empresas adotassem a semana de quatro dias, os funcionários seriam mais produtivos e mais felizes.",
        },
        {
          s: "Apresentadora",
          t: "E a senhora, Dona Helena, que é empresária?",
        },
        {
          s: "Helena",
          t: "Por um lado, entendo os argumentos. Por outro, se eu tivesse fechado a minha loja um dia por semana no ano passado, teria perdido muitos clientes.",
        },
        {
          s: "Ricardo",
          t: "Mesmo que isso seja verdade para o comércio, para os escritórios funciona.",
        },
        {
          s: "Helena",
          t: "Talvez. Desde que cada setor possa escolher, eu não sou contra.",
        },
      ],
      questions: [
        {
          q: "Qual é o tema do debate?",
          options: ["O trabalho remoto.", "A semana de quatro dias.", "O salário mínimo."],
          answer: 1,
        },
        {
          q: "O que a Dona Helena teme?",
          options: ["Perder clientes.", "Pagar mais impostos.", "Contratar mais pessoas."],
          answer: 0,
        },
        {
          q: "Qual é a conclusão da Dona Helena?",
          options: [
            "É totalmente contra.",
            "Não é contra, desde que cada setor possa escolher.",
            "É totalmente a favor.",
          ],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Se eu tivesse mais tempo, eu faria um curso de fotografia.",
      translation: "If I had more time, I'd do a photography course.",
    },
  ],
};

export default lesson;
