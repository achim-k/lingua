import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 10,
  title: "Eu te ligo depois",
  grammar: "Object pronouns",
  theme: "Everyday conversations",
  slides: [
    {
      title: "Lição 10: Eu te ligo depois",
      html: "<p>Object pronouns replace a person or thing: <i>I saw <b>her</b>, call <b>me</b>, I'll give <b>you</b> the book</i>. Brazilian speech and standard writing differ quite a bit here, so you'll learn both.</p><div class='tbl'><table><thead><tr><th>pessoa</th><th>objeto (me, you…)</th><th>exemplo</th></tr></thead><tbody><tr><td>eu</td><td>me</td><td><span data-say>Ela me ligou.</span></td></tr><tr><td>você (informal)</td><td>te</td><td><span data-say>Eu te amo.</span></td></tr><tr><td>ele / ela</td><td>o / a · (speech: ele / ela)</td><td><span data-say>Eu o vi. / Eu vi ele.</span></td></tr><tr><td>nós</td><td>nos</td><td><span data-say>Eles nos convidaram.</span></td></tr><tr><td>vocês</td><td>vocês · (formal: os / as)</td><td><span data-say>Eu vi vocês ontem.</span></td></tr><tr><td>eles / elas</td><td>os / as · (speech: eles / elas)</td><td><span data-say>Eu as conheço. / Eu conheço elas.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Antes do verbo",
      html: "<p>In Brazil the pronoun usually goes <b>before</b> the main verb, even at the start of a sentence in speech:</p><div class='ex'><p><span class='pt' data-say>Me liga mais tarde!</span></p><p class='en'>Call me later!</p><p><span class='pt' data-say>A Ana te mandou um beijo.</span></p><p class='en'>Ana sent you a kiss.</p><p><span class='pt' data-say>Eu não te entendi.</span></p><p class='en'>I didn't understand you.</p></div><div class='tip'>In Portugal you'd hear <i>Liga-me</i> or <i>Ela mandou-te</i>. In Brazil, <b>me liga</b>, <b>te mandou</b>.</div>",
    },
    {
      title: "Com dois verbos",
      html: "<p>With <b>ir / querer / poder + infinitivo</b>, put the pronoun between the two verbs, with no hyphen:</p><div class='ex'><p><span class='pt' data-say>Vou te ligar amanhã.</span></p><p class='en'>I'll call you tomorrow.</p><p><span class='pt' data-say>Você pode me ajudar?</span></p><p class='en'>Can you help me?</p><p><span class='pt' data-say>Ela quer nos visitar.</span></p><p class='en'>She wants to visit us.</p></div><p>In formal writing, <b>o / a</b> attach to the infinitive, which loses its -r and gets an accent: <i>Vou comprá-lo. Preciso vendê-la.</i></p>",
    },
    {
      title: 'Lhe e "para ele"',
      html: '<p>For an indirect object (to someone):</p><ul><li><b>me / te / nos</b> work as both direct and indirect: <i>Me dá um café? Te mandei uma mensagem.</i></li><li>for <b>ele / ela</b> speech uses <b>para ele / pra ela</b>: <i>Eu dei o presente pra ela.</i></li><li><b>lhe</b> is formal, and in many regions means "to you": <i>Posso lhe ajudar?</i></li></ul>',
    },
    {
      title: "Uma conversa",
      html: "<div class='ex'><p><span class='pt' data-say>— Você viu a Mariana hoje?</span></p><p class='en'>Did you see Mariana today?</p><p><span class='pt' data-say>— Vi ela agora há pouco. Por quê?</span></p><p class='en'>I saw her a moment ago. Why?</p><p><span class='pt' data-say>— Eu preciso devolver o livro dela. Você pode entregar pra ela?</span></p><p class='en'>I need to give her book back. Can you hand it to her?</p><p><span class='pt' data-say>— Posso, sim. Me dá aqui que eu entrego.</span></p><p class='en'>Sure. Give it to me and I'll deliver it.</p></div>",
    },
  ],
  vocab: [
    {
      term: "emprestar",
      gloss: "to lend",
    },
    {
      term: "devolver",
      gloss: "to give back",
    },
    {
      term: "entregar",
      gloss: "to hand over, deliver",
    },
    {
      term: "mandar",
      gloss: "to send",
    },
    {
      term: "ajudar",
      gloss: "to help",
    },
    {
      term: "convidar",
      gloss: "to invite",
    },
    {
      term: "buscar",
      gloss: "to pick up (someone)",
    },
    {
      term: "deixar",
      gloss: "to leave, let, drop off",
    },
    {
      term: "avisar",
      gloss: "to let know, warn",
    },
    {
      term: "agora há pouco",
      gloss: "a moment ago",
    },
    {
      term: "lembrar",
      gloss: "to remind, remember",
    },
    {
      term: "encontrar",
      gloss: "to meet, find",
    },
    {
      term: "o presente",
      gloss: "the gift",
    },
    {
      term: "a carona",
      gloss: "the lift (in a car)",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: '"Você pode ___ ajudar?" (help me)',
      options: ["me", "eu", "mim"],
      answer: 0,
    },
    {
      type: "mc",
      prompt: 'Brazilian speech: "Ela ___ ligou ontem." (called me)',
      options: ["ligou-me", "me", "a mim"],
      answer: 1,
      explain: "In Brazil the pronoun goes <b>before</b> the verb: <i>Ela me ligou</i>.",
    },
    {
      type: "fill",
      prompt: "Eu ___ amo! (you, informal)",
      answers: ["te"],
    },
    {
      type: "mc",
      prompt: "Which is spoken, informal Brazilian Portuguese?",
      options: ["Eu a vi no mercado.", "Eu vi ela no mercado.", "Eu vi-a no mercado."],
      answer: 1,
      explain: "<i>Eu a vi</i> is standard and correct too, but <i>vi ela</i> is what you hear in everyday speech.",
    },
    {
      type: "fill",
      prompt: "Amanhã eu vou ___ ligar, tá? (you)",
      answers: ["te"],
    },
    {
      type: "fill",
      prompt: "Eles ___ convidaram para o casamento. (us)",
      answers: ["nos"],
    },
    {
      type: "mc",
      prompt: 'Formal writing: "O carro? Vou ___ amanhã." (sell it)',
      options: ["vender-lo", "vendê-lo", "vender ele"],
      answer: 1,
      explain: "Formal: drop the -r, add an accent: <b>vendê-lo</b>.",
    },
    {
      type: "fill",
      prompt: "Eu dei o presente ___ ___. (to her, speech)",
      answers: [["pra", "para"], "ela"],
    },
    {
      type: "match",
      pairs: [
        ["emprestar", "to lend"],
        ["devolver", "to give back"],
        ["avisar", "to let know"],
        ["buscar", "to pick up"],
        ["a carona", "the lift (car)"],
        ["agora há pouco", "a moment ago"],
      ],
    },
    {
      type: "order",
      words: ["Me", "liga", "quando", "você", "chegar"],
      prompt: "Call me when you arrive.",
    },
    {
      type: "order",
      words: ["Você", "pode", "me", "emprestar", "dez", "reais?"],
      prompt: "Can you lend me ten reais?",
    },
    {
      type: "mc",
      prompt: '"Posso ___ ajudar, senhor?" (formal shop assistant)',
      options: ["lhe", "te", "ele"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Me ___ (avisar) quando o ônibus chegar! (informal imperative)",
      answers: ["avisa"],
      explain: "Casual imperative = ele/ela form: <b>avisa</b>.",
    },
    {
      type: "listen",
      intro: "A Clara e o Vinícius combinam a festa de aniversário da Lu.",
      lines: [
        {
          s: "Clara",
          t: "Vini, você já comprou o presente da Lu?",
        },
        {
          s: "Vinícius",
          t: "Já! Comprei um livro. Vou entregar pra ela no sábado, na festa.",
        },
        {
          s: "Clara",
          t: "Ótimo. Você pode me dar uma carona? Meu carro está na oficina.",
        },
        {
          s: "Vinícius",
          t: "Claro, te busco às oito.",
        },
        {
          s: "Clara",
          t: "Perfeito. Ah, e não conta pra ninguém que a festa é surpresa!",
        },
        {
          s: "Vinícius",
          t: "Pode deixar, não vou contar.",
        },
      ],
      questions: [
        {
          q: "O que o Vinícius comprou para a Lu?",
          options: ["Um livro.", "Um bolo.", "Uma camiseta."],
          answer: 0,
        },
        {
          q: "Por que a Clara precisa de carona?",
          options: ["Ela não sabe dirigir.", "O carro dela está na oficina.", "Ela vai beber na festa."],
          answer: 1,
        },
        {
          q: "A que horas o Vinícius vai buscar a Clara?",
          options: ["Às sete.", "Às oito.", "Às nove."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Eu te mando uma mensagem quando chegar em casa.",
      translation: "I'll send you a message when I get home.",
    },
  ],
};

export default lesson;
