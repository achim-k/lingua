import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 18,
  title: "Embora, para que, antes que",
  grammar: "Subjunctive after conjunctions",
  theme: "Making plans",
  slides: [
    {
      title: "Lição 18: Embora, para que, antes que",
      html: "<p>Some conjunctions <b>always</b> take the subjunctive, because what follows is not (yet) a fact: a purpose, a condition, a concession or something that hasn't happened.</p><div class='tbl'><table><thead><tr><th>conjunção</th><th>significado</th><th>exemplo</th></tr></thead><tbody><tr><td>para que</td><td>so that</td><td><span data-say>Falo devagar para que você entenda.</span></td></tr><tr><td>embora</td><td>although</td><td><span data-say>Embora esteja cansado, vou sair.</span></td></tr><tr><td>antes que</td><td>before</td><td><span data-say>Vamos embora antes que chova.</span></td></tr><tr><td>até que</td><td>until</td><td><span data-say>Espere aqui até que eu volte.</span></td></tr><tr><td>caso</td><td>in case, if</td><td><span data-say>Caso você precise, me liga.</span></td></tr><tr><td>sem que</td><td>without</td><td><span data-say>Saiu sem que ninguém visse.</span></td></tr><tr><td>a não ser que</td><td>unless</td><td><span data-say>Vou, a não ser que esteja chovendo.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Embora vs. mas",
      html: "<p><b>Embora</b> needs the subjunctive. <b>Mas</b> and <b>apesar de</b> don't:</p><div class='ex'><p><span class='pt' data-say>Embora seja caro, vale a pena.</span></p><p class='en'>Although it's expensive, it's worth it.</p><p><span class='pt' data-say>É caro, mas vale a pena.</span></p><p class='en'>It's expensive, but it's worth it.</p><p><span class='pt' data-say>Apesar de ser caro, vale a pena.</span></p><p class='en'>Despite being expensive, it's worth it.</p></div><div class='tip'><b>Apesar de</b> + infinitive is a handy way to avoid the subjunctive when you're unsure!</div>",
    },
    {
      title: "Para que vs. para",
      html: "<p>Same subject → <b>para + infinitivo</b>. Different subject → <b>para que + subjuntivo</b>.</p><div class='ex'><p><span class='pt' data-say>Eu economizo para viajar.</span></p><p class='en'>I save (money) to travel.</p><p><span class='pt' data-say>Eu economizo para que os meus filhos possam estudar.</span></p><p class='en'>I save so that my children can study.</p></div><p>Same with <b>antes de / antes que</b> and <b>sem / sem que</b>: <i>Liga antes de sair. / Liga antes que ele saia.</i></p>",
    },
    {
      title: "Combinando um programa",
      html: "<div class='ex'><p><span class='pt' data-say>— Vamos ao cinema hoje? Embora eu esteja cansada, quero muito ver esse filme.</span></p><p class='en'>Shall we go to the cinema today? Although I'm tired, I really want to see that film.</p><p><span class='pt' data-say>— Vamos! Mas vamos cedo, antes que os ingressos acabem.</span></p><p class='en'>Let's go! But let's go early, before the tickets sell out.</p><p><span class='pt' data-say>— Combinado. Caso você se atrase, me manda uma mensagem.</span></p><p class='en'>Deal. In case you're late, send me a message.</p><p><span class='pt' data-say>— Pode deixar. Te espero na entrada até que você chegue.</span></p><p class='en'>Sure. I'll wait for you at the entrance until you arrive.</p></div>",
    },
  ],
  vocab: [
    {
      term: "combinar",
      gloss: "to arrange, agree on",
    },
    {
      term: "o programa",
      gloss: "the plan (for going out)",
    },
    {
      term: "o ingresso",
      gloss: "the ticket (event)",
    },
    {
      term: "acabar",
      gloss: "to run out, end",
    },
    {
      term: "atrasar-se",
      gloss: "to be late",
    },
    {
      term: "a entrada",
      gloss: "the entrance",
    },
    {
      term: "embora",
      gloss: "although",
    },
    {
      term: "caso",
      gloss: "in case",
    },
    {
      term: "apesar de",
      gloss: "despite",
    },
    {
      term: "a não ser que",
      gloss: "unless",
    },
    {
      term: "até que",
      gloss: "until",
    },
    {
      term: "sem que",
      gloss: "without",
    },
    {
      term: "ir embora",
      gloss: "to leave",
    },
    {
      term: "o barzinho",
      gloss: "the (small) bar",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Embora ___ frio, vamos à praia.",
      options: ["está", "esteja", "estar"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Vou explicar de novo para que todo mundo ___ (entender).",
      answers: ["entenda"],
    },
    {
      type: "fill",
      prompt: "Vamos embora antes que ___ (começar) a chover.",
      answers: ["comece"],
      explain: "Spelling: começar → <b>comece</b>.",
    },
    {
      type: "fill",
      prompt: "Caso você ___ (precisar) de ajuda, é só me chamar.",
      answers: ["precise"],
    },
    {
      type: "fill",
      prompt: "Fica aqui até que eu ___ (voltar).",
      answers: ["volte"],
    },
    {
      type: "mc",
      prompt: '"Eu economizo ___ viajar." (same subject)',
      options: ["para", "para que", "embora"],
      answer: 0,
    },
    {
      type: "mc",
      prompt: '"Apesar de ___ cansado, ele foi trabalhar."',
      options: ["esteja", "estar", "está"],
      answer: 1,
      explain: "<b>apesar de</b> + infinitive.",
    },
    {
      type: "fill",
      prompt: "A gente vai, a não ser que ___ (fazer) muito calor.",
      answers: ["faça"],
    },
    {
      type: "match",
      pairs: [
        ["embora", "although"],
        ["caso", "in case"],
        ["até que", "until"],
        ["sem que", "without"],
        ["a não ser que", "unless"],
        ["combinar", "to arrange"],
      ],
    },
    {
      type: "fill",
      prompt: "Ele saiu sem que ninguém ___ (perceber).",
      answers: ["percebesse"],
      explain: "Past context → imperfect subjunctive (<b>percebesse</b>). Preview of lesson 21!",
      hint: "Hint: this one is in the past. The form ends in -esse.",
    },
    {
      type: "order",
      words: ["Embora", "seja", "caro", "vale", "a", "pena"],
      prompt: "Although it's expensive, it's worth it.",
    },
    {
      type: "mc",
      prompt: '"Te ligo antes ___ sair." (before I leave)',
      options: ["de", "que", "que eu"],
      answer: 0,
      explain: "Same subject → <b>antes de</b> + infinitive.",
    },
    {
      type: "fill",
      prompt: "Liga para o João antes que ele ___ (ir) embora.",
      answers: ["vá"],
    },
    {
      type: "listen",
      intro: "O Lucas e a Bia combinam o sábado.",
      lines: [
        {
          s: "Lucas",
          t: "Bia, vamos no show do Jorge Ben no sábado?",
        },
        {
          s: "Bia",
          t: "Quero muito! Embora o ingresso seja caro, acho que vale a pena.",
        },
        {
          s: "Lucas",
          t: "Então vou comprar hoje, antes que acabe.",
        },
        {
          s: "Bia",
          t: "Boa. A gente pode jantar antes, num barzinho perto do estádio.",
        },
        {
          s: "Lucas",
          t: "Fechado. Caso você saia tarde do trabalho, me avisa que eu te espero lá.",
        },
        {
          s: "Bia",
          t: "Combinado! A não ser que meu chefe invente uma reunião, saio às seis.",
        },
      ],
      questions: [
        {
          q: "Aonde eles vão no sábado?",
          options: ["Ao cinema.", "A um show.", "A um jogo de futebol."],
          answer: 1,
        },
        {
          q: "Por que o Lucas quer comprar os ingressos hoje?",
          options: ["Porque estão mais baratos.", "Para que não acabem.", "Porque a Bia pediu."],
          answer: 1,
        },
        {
          q: "A que horas a Bia normalmente sai do trabalho?",
          options: ["Às cinco.", "Às seis.", "Às sete."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Caso você chegue antes de mim, me espera na entrada.",
      translation: "In case you arrive before me, wait for me at the entrance.",
    },
  ],
};

export default lesson;
