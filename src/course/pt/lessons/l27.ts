import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 27,
  title: "Se eu tivesse sabido…",
  grammar: "Compound subjunctives",
  theme: "Regrets",
  slides: [
    {
      title: "Lição 27: Se eu tivesse sabido…",
      html: "<p>Compound subjunctives combine <b>ter</b> in the subjunctive with a participle. They let you talk about regrets and completed actions you're unsure about.</p><div class='tbl'><table><thead><tr><th>tempo</th><th>forma</th><th>exemplo</th></tr></thead><tbody><tr><td>pretérito perfeito do subj.</td><td>tenha + particípio</td><td><span data-say>Espero que você tenha gostado.</span></td></tr><tr><td>mais-que-perfeito do subj.</td><td>tivesse + particípio</td><td><span data-say>Se eu tivesse sabido, teria vindo.</span></td></tr><tr><td>futuro composto do subj.</td><td>tiver + particípio</td><td><span data-say>Quando você tiver terminado, me avisa.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Tenha feito",
      html: "<p>For a past action after expressions that need the subjunctive:</p><div class='ex'><p><span class='pt' data-say>Espero que vocês tenham chegado bem.</span></p><p class='en'>I hope you arrived safely.</p><p><span class='pt' data-say>Não acredito que ele tenha dito isso!</span></p><p class='en'>I can't believe he said that!</p><p><span class='pt' data-say>Talvez ela já tenha saído.</span></p><p class='en'>Maybe she has already left.</p></div>",
    },
    {
      title: "Arrependimentos: tivesse feito",
      html: "<p>The third conditional: <b>se + tivesse + particípio</b>, then <b>teria + particípio</b>.</p><div class='ex'><p><span class='pt' data-say>Se eu tivesse estudado mais, teria passado.</span></p><p class='en'>If I had studied more, I would have passed.</p><p><span class='pt' data-say>Se a gente tivesse saído mais cedo, não teria pegado trânsito.</span></p><p class='en'>If we had left earlier, we wouldn't have hit traffic.</p></div><div class='tip'>In speech: <i>Se eu tivesse estudado, <b>tinha passado</b>.</i> Very common! Also: <b>Quem me dera ter…</b> / <b>Eu devia ter…</b> (I should have…)</div>",
    },
    {
      title: "Eu devia ter…",
      html: "<div class='ex'><p><span class='pt' data-say>Eu devia ter aceitado aquele emprego.</span></p><p class='en'>I should have accepted that job.</p><p><span class='pt' data-say>Você não devia ter falado aquilo.</span></p><p class='en'>You shouldn't have said that.</p><p><span class='pt' data-say>Se arrependimento matasse…</span></p><p class='en'>If regret could kill… (common saying)</p><p><span class='pt' data-say>Agora é tarde. Não adianta chorar pelo leite derramado.</span></p><p class='en'>It's too late now. No use crying over spilt milk.</p></div>",
    },
  ],
  vocab: [
    {
      term: "o arrependimento",
      gloss: "the regret",
    },
    {
      term: "arrepender-se",
      gloss: "to regret",
    },
    {
      term: "a chance",
      gloss: "the chance",
    },
    {
      term: "perder a chance",
      gloss: "to miss the chance",
    },
    {
      term: "a escolha",
      gloss: "the choice",
    },
    {
      term: "escolher",
      gloss: "to choose",
    },
    {
      term: "aproveitar",
      gloss: "to make the most of",
    },
    {
      term: "adiantar",
      gloss: "to be of use",
    },
    {
      term: "o leite derramado",
      gloss: "spilt milk",
    },
    {
      term: "devia ter",
      gloss: "should have",
    },
    {
      term: "a decisão",
      gloss: "the decision",
    },
    {
      term: "tomar uma decisão",
      gloss: "to make a decision",
    },
    {
      term: "a oportunidade",
      gloss: "the opportunity",
    },
    {
      term: "errar",
      gloss: "to make a mistake",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Espero que você ___ da viagem.",
      options: ["tenha gostado", "tivesse gostado", "tem gostado"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Se eu ___ ___ (saber), teria vindo antes.",
      answers: ["tivesse", "sabido"],
    },
    {
      type: "fill",
      prompt: "Se vocês tivessem saído cedo, não ___ ___ (perder) o voo.",
      answers: ["teriam", "perdido"],
    },
    {
      type: "fill",
      prompt: "Não acredito que ele ___ ___ (dizer) isso!",
      answers: ["tenha", "dito"],
    },
    {
      type: "mc",
      prompt: '"I should have studied more."',
      options: ["Eu devia ter estudado mais.", "Eu devo estudar mais.", "Eu tinha estudado mais."],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Talvez ela já ___ ___ (sair).",
      answers: ["tenha", "saído"],
    },
    {
      type: "fill",
      prompt: "Quando você ___ ___ (terminar), me avisa.",
      answers: ["tiver", "terminado"],
    },
    {
      type: "mc",
      prompt: 'Spoken: "Se eu tivesse visto, eu ___ te avisado."',
      options: ["tinha", "tenho", "terei"],
      answer: 0,
    },
    {
      type: "match",
      pairs: [
        ["o arrependimento", "the regret"],
        ["aproveitar", "to make the most of"],
        ["errar", "to make a mistake"],
        ["a escolha", "the choice"],
        ["não adianta", "it's no use"],
        ["a oportunidade", "the opportunity"],
      ],
    },
    {
      type: "order",
      words: ["Eu", "devia", "ter", "aceitado", "aquela", "proposta"],
      prompt: "I should have accepted that offer.",
    },
    {
      type: "fill",
      prompt: "Se a gente ___ ___ (fazer) a reserva, teríamos mesa agora.",
      answers: ["tivesse", "feito"],
    },
    {
      type: "fill",
      prompt: "É uma pena que vocês não ___ ___ (poder) vir ontem.",
      answers: ["tenham", "podido"],
    },
    {
      type: "mc",
      prompt: '"Não adianta chorar pelo leite derramado" means…',
      options: ["Don't waste milk.", "There's no use crying over what's already happened.", "Milk is expensive."],
      answer: 1,
    },
    {
      type: "listen",
      intro: "O Paulo fala com uma amiga sobre uma decisão do passado.",
      lines: [
        {
          s: "Amiga",
          t: "Paulo, você se arrepende de alguma coisa?",
        },
        {
          s: "Paulo",
          t: "Me arrependo, sim. Quando eu tinha vinte e cinco anos, recebi uma proposta para trabalhar em Londres e não aceitei.",
        },
        {
          s: "Amiga",
          t: "Por quê?",
        },
        {
          s: "Paulo",
          t: "Tive medo. Se eu tivesse aceitado, talvez tivesse aprendido inglês de verdade e conhecido o mundo.",
        },
        {
          s: "Amiga",
          t: "Mas se você tivesse ido, não teria conhecido a sua esposa!",
        },
        {
          s: "Paulo",
          t: "É verdade… Não adianta chorar pelo leite derramado. No fim, deu tudo certo.",
        },
      ],
      questions: [
        {
          q: "Onde o Paulo podia ter trabalhado?",
          options: ["Em Nova York.", "Em Londres.", "Em Lisboa."],
          answer: 1,
        },
        {
          q: "Por que ele não aceitou?",
          options: ["O salário era baixo.", "Ele teve medo.", "A esposa não quis."],
          answer: 1,
        },
        {
          q: "O que a amiga lembra?",
          options: ["Que ele não teria conhecido a esposa.", "Que ele não fala inglês.", "Que Londres é cara."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Se eu tivesse sabido do show, eu teria comprado os ingressos.",
      translation: "If I had known about the concert, I would have bought the tickets.",
    },
  ],
};

export default lesson;
