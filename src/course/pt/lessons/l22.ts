import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 22,
  title: "Minha mãe queria que…",
  grammar: "Imperfect subjunctive after past verbs",
  theme: "Family",
  slides: [
    {
      title: "Lição 22: Minha mãe queria que…",
      html: "<p>When the main verb is in the <b>past</b> (or conditional), the subjunctive after <i>que</i> moves to the <b>imperfeito do subjuntivo</b>.</p><div class='tbl'><table><thead><tr><th>presente → presente do subj.</th><th>passado → imperfeito do subj.</th></tr></thead><tbody><tr><td><span data-say>Ela quer que eu estude.</span></td><td><span data-say>Ela queria que eu estudasse.</span></td></tr><tr><td><span data-say>Peço que vocês venham.</span></td><td><span data-say>Pedi que vocês viessem.</span></td></tr><tr><td><span data-say>Espero que dê certo.</span></td><td><span data-say>Esperava que desse certo.</span></td></tr><tr><td><span data-say>É importante que ele saiba.</span></td><td><span data-say>Era importante que ele soubesse.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Na infância…",
      html: "<div class='ex'><p><span class='pt' data-say>Meu pai não deixava que a gente visse TV durante a semana.</span></p><p class='en'>My father didn't let us watch TV during the week.</p><p><span class='pt' data-say>Minha avó sempre pedia que eu tocasse piano para as visitas.</span></p><p class='en'>My grandmother always asked me to play the piano for the guests.</p><p><span class='pt' data-say>Meus pais queriam que eu fosse médica, mas eu virei artista.</span></p><p class='en'>My parents wanted me to be a doctor, but I became an artist.</p></div>",
    },
    {
      title: "Com o condicional",
      html: "<p>The conditional also triggers the imperfeito do subjuntivo:</p><div class='ex'><p><span class='pt' data-say>Eu gostaria que você viesse à minha formatura.</span></p><p class='en'>I'd like you to come to my graduation.</p><p><span class='pt' data-say>Seria bom que a gente conversasse.</span></p><p class='en'>It would be good if we talked.</p></div><div class='tip'>Also after <b>como se</b> (as if), always: <i>Ele fala como se soubesse tudo.</i> (He talks as if he knew everything.)</div>",
    },
    {
      title: "A família",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>os sogros</span></td><td>the in-laws</td></tr><tr><td><span data-say>o genro / a nora</span></td><td>son-in-law / daughter-in-law</td></tr><tr><td><span data-say>o cunhado / a cunhada</span></td><td>brother- / sister-in-law</td></tr><tr><td><span data-say>o enteado / a enteada</span></td><td>stepson / stepdaughter</td></tr><tr><td><span data-say>o padrasto / a madrasta</span></td><td>stepfather / stepmother</td></tr><tr><td><span data-say>os netos</span></td><td>grandchildren</td></tr><tr><td><span data-say>o caçula</span></td><td>the youngest child</td></tr><tr><td><span data-say>criar</span></td><td>to raise (children)</td></tr></tbody></table></div>",
    },
  ],
  vocab: [
    {
      term: "os sogros",
      gloss: "the in-laws",
    },
    {
      term: "o cunhado",
      gloss: "the brother-in-law",
    },
    {
      term: "os netos",
      gloss: "the grandchildren",
    },
    {
      term: "o caçula",
      gloss: "the youngest child",
    },
    {
      term: "criar",
      gloss: "to raise (children)",
    },
    {
      term: "a formatura",
      gloss: "the graduation",
    },
    {
      term: "deixar que",
      gloss: "to let, allow",
    },
    {
      term: "proibir",
      gloss: "to forbid",
    },
    {
      term: "mandar",
      gloss: "to order (someone to)",
    },
    {
      term: "virar",
      gloss: "to become",
    },
    {
      term: "rígido",
      gloss: "strict",
    },
    {
      term: "mimado",
      gloss: "spoiled",
    },
    {
      term: "como se",
      gloss: "as if",
    },
    {
      term: "a visita",
      gloss: "the visit, visitor",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Minha mãe queria que eu ___ engenheiro.",
      options: ["seja", "fosse", "sou"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "O professor pediu que nós ___ (fazer) a lição em casa.",
      answers: ["fizéssemos"],
    },
    {
      type: "fill",
      prompt: "Eu esperava que você ___ (ligar) ontem.",
      answers: ["ligasse"],
    },
    {
      type: "fill",
      prompt: "Meus pais não deixavam que eu ___ (sair) sozinho à noite.",
      answers: ["saísse"],
      explain: "Written with an accent: <b>saísse</b>.",
    },
    {
      type: "mc",
      prompt: '"Eu gostaria que vocês ___ à minha festa."',
      options: ["venham", "viessem", "vêm"],
      answer: 1,
      explain: "Conditional (<i>gostaria</i>) → imperfeito do subjuntivo.",
    },
    {
      type: "fill",
      prompt: "Ele fala como se ___ (ser) o chefe.",
      answers: ["fosse"],
    },
    {
      type: "fill",
      prompt: "Era importante que todo mundo ___ (saber) a verdade.",
      answers: ["soubesse"],
    },
    {
      type: "mc",
      prompt: '"Peço que você ___." vs. "Pedi que você ___."',
      options: ["espere / esperasse", "esperasse / espere", "espera / esperou"],
      answer: 0,
    },
    {
      type: "match",
      pairs: [
        ["os sogros", "the in-laws"],
        ["o caçula", "the youngest child"],
        ["criar", "to raise children"],
        ["rígido", "strict"],
        ["mimado", "spoiled"],
        ["a formatura", "the graduation"],
      ],
    },
    {
      type: "fill",
      prompt: "Minha avó mandava que a gente ___ (dormir) depois do almoço.",
      answers: ["dormisse"],
    },
    {
      type: "order",
      words: ["Ele", "age", "como", "se", "nada", "tivesse", "acontecido"],
      prompt: "He acts as if nothing had happened.",
    },
    {
      type: "fill",
      prompt: "Seria ótimo que vocês ___ (vir) no Natal.",
      answers: ["viessem"],
    },
    {
      type: "fill",
      prompt: "O médico proibiu que o meu avô ___ (comer) sal.",
      answers: ["comesse"],
    },
    {
      type: "listen",
      intro: "A Sofia conversa com a avó sobre como era a vida antigamente.",
      lines: [
        {
          s: "Sofia",
          t: "Vó, seus pais eram muito rígidos?",
        },
        {
          s: "Avó",
          t: "Muito! Meu pai não deixava que eu saísse sem o meu irmão mais velho.",
        },
        {
          s: "Sofia",
          t: "Sério? E a escola?",
        },
        {
          s: "Avó",
          t: "Minha mãe queria que eu fosse professora, mas eu queria ser enfermeira.",
        },
        {
          s: "Sofia",
          t: "E o que a senhora fez?",
        },
        {
          s: "Avó",
          t: "Estudei enfermagem escondida! Quando ela descobriu, ficou brava, mas depois pediu que eu cuidasse da família toda.",
        },
      ],
      questions: [
        {
          q: "Com quem a avó tinha que sair?",
          options: ["Com o pai.", "Com o irmão mais velho.", "Com a mãe."],
          answer: 1,
        },
        {
          q: "O que a mãe queria que ela fosse?",
          options: ["Enfermeira.", "Médica.", "Professora."],
          answer: 2,
        },
        {
          q: "O que a avó estudou?",
          options: ["Enfermagem.", "Pedagogia.", "Medicina."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Meus pais queriam que eu estudasse medicina, mas eu escolhi música.",
      translation: "My parents wanted me to study medicine, but I chose music.",
    },
  ],
};

export default lesson;
