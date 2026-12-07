import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 21,
  title: "Se eu tivesse…",
  grammar: "Imperfect subjunctive",
  theme: "Dreams",
  slides: [
    {
      title: "Lição 21: Se eu tivesse…",
      html: "<p>The <b>imperfeito do subjuntivo</b> lets you dream: <i>If I had more time, I would travel more.</i></p><div class='ex'><p><span class='pt' data-say>Se eu tivesse mais tempo, eu viajaria mais.</span></p><p class='en'>If I had more time, I would travel more.</p><p><span class='pt' data-say>Se eu fosse você, aceitaria a proposta.</span></p><p class='en'>If I were you, I'd accept the offer.</p></div>",
    },
    {
      title: "Formação",
      html: "<p>Start from the <b>eles</b> form of the pretérito perfeito, drop <b>-ram</b>, add <b>-sse</b>:</p><div class='tbl'><table><thead><tr><th></th><th>falar (falaram)</th><th>comer (comeram)</th><th>partir (partiram)</th></tr></thead><tbody><tr><td>se eu</td><td><span data-say>falasse</span></td><td><span data-say>comesse</span></td><td><span data-say>partisse</span></td></tr><tr><td>se você / ele / ela</td><td><span data-say>falasse</span></td><td><span data-say>comesse</span></td><td><span data-say>partisse</span></td></tr><tr><td>se nós</td><td><span data-say>falássemos</span></td><td><span data-say>comêssemos</span></td><td><span data-say>partíssemos</span></td></tr><tr><td>se vocês / eles / elas</td><td><span data-say>falassem</span></td><td><span data-say>comessem</span></td><td><span data-say>partissem</span></td></tr></tbody></table></div><div class='tip'>Because it's built on the preterite, irregular preterites carry over: <b>tiveram → tivesse</b>, <b>fizeram → fizesse</b>, <b>foram → fosse</b>.</div>",
    },
    {
      title: "Irregulares (do pretérito)",
      html: "<div class='tbl'><table><thead><tr><th>infinitivo</th><th>eles (pretérito)</th><th>subjuntivo</th></tr></thead><tbody><tr><td>ser / ir</td><td>foram</td><td><span data-say>fosse</span></td></tr><tr><td>ter</td><td>tiveram</td><td><span data-say>tivesse</span></td></tr><tr><td>estar</td><td>estiveram</td><td><span data-say>estivesse</span></td></tr><tr><td>fazer</td><td>fizeram</td><td><span data-say>fizesse</span></td></tr><tr><td>poder</td><td>puderam</td><td><span data-say>pudesse</span></td></tr><tr><td>querer</td><td>quiseram</td><td><span data-say>quisesse</span></td></tr><tr><td>dizer</td><td>disseram</td><td><span data-say>dissesse</span></td></tr><tr><td>vir</td><td>vieram</td><td><span data-say>viesse</span></td></tr><tr><td>dar</td><td>deram</td><td><span data-say>desse</span></td></tr><tr><td>saber</td><td>souberam</td><td><span data-say>soubesse</span></td></tr></tbody></table></div>",
    },
    {
      title: "Se + subjuntivo, condicional",
      html: "<p><b>Se</b> + imperfeito do subjuntivo + futuro do pretérito (would):</p><div class='ex'><p><span class='pt' data-say>Se ganhasse na loteria, eu compraria uma casa na praia.</span></p><p class='en'>If I won the lottery, I'd buy a beach house.</p><p><span class='pt' data-say>Se você estudasse mais, passaria no exame.</span></p><p class='en'>If you studied more, you'd pass the exam.</p></div><div class='tip'>In speech, the imperfeito often replaces the conditional: <i>Se eu pudesse, eu <b>ia</b> morar na Bahia.</i> Also very common: <b>Quem me dera!</b> (If only!)</div>",
    },
    {
      title: "E se…?",
      html: "<div class='ex'><p><span class='pt' data-say>— O que você faria se não precisasse trabalhar?</span></p><p class='en'>What would you do if you didn't have to work?</p><p><span class='pt' data-say>— Ah, se eu pudesse, moraria numa casinha em Paraty e abriria uma pousada.</span></p><p class='en'>Oh, if I could, I'd live in a little house in Paraty and open a guesthouse.</p><p><span class='pt' data-say>— E se você ficasse entediado?</span></p><p class='en'>And if you got bored?</p><p><span class='pt' data-say>— Impossível! Se ficasse entediado, ia pescar.</span></p><p class='en'>Impossible! If I got bored, I'd go fishing.</p></div>",
    },
  ],
  vocab: [
    {
      term: "ganhar na loteria",
      gloss: "to win the lottery",
    },
    {
      term: "o sonho",
      gloss: "the dream",
    },
    {
      term: "sonhar",
      gloss: "to dream",
    },
    {
      term: "se eu fosse você",
      gloss: "if I were you",
    },
    {
      term: "quem me dera",
      gloss: "if only",
    },
    {
      term: "a proposta",
      gloss: "the offer",
    },
    {
      term: "aceitar",
      gloss: "to accept",
    },
    {
      term: "largar o emprego",
      gloss: "to quit one's job",
    },
    {
      term: "entediado",
      gloss: "bored",
    },
    {
      term: "pescar",
      gloss: "to fish",
    },
    {
      term: "realizar um sonho",
      gloss: "to make a dream come true",
    },
    {
      term: "dar a volta ao mundo",
      gloss: "to travel around the world",
    },
    {
      term: "de verdade",
      gloss: "really",
    },
    {
      term: "imaginar",
      gloss: "to imagine",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Se eu ___ rico, eu viajaria pelo mundo.",
      options: ["sou", "fosse", "seja"],
      answer: 1,
    },
    {
      type: "conj",
      verb: "ter",
      tense: "imperfeito do subjuntivo",
      forms: {
        eu: "tivesse",
        "você / ele / ela": "tivesse",
        nós: "tivéssemos",
        "vocês / eles / elas": "tivessem",
      },
      instr: "Conjugate: se eu…, se você…, se nós…, se vocês…",
    },
    {
      type: "conj",
      verb: "falar",
      tense: "imperfeito do subjuntivo",
      forms: {
        eu: "falasse",
        "você / ele / ela": "falasse",
        nós: "falássemos",
        "vocês / eles / elas": "falassem",
      },
    },
    {
      type: "fill",
      prompt: "Se eu ___ (ter) tempo, eu aprenderia a tocar violão.",
      answers: ["tivesse"],
    },
    {
      type: "fill",
      prompt: "Se você ___ (estudar) mais, ___ (passar) no exame.",
      answers: ["estudasse", "passaria"],
    },
    {
      type: "fill",
      prompt: "Se nós ___ (poder), moraríamos perto da praia.",
      answers: ["pudéssemos"],
      explain: "Accent on the nós form: <b>pudéssemos</b>.",
    },
    {
      type: "mc",
      prompt: '"Se eu ___ você, não faria isso."',
      options: ["fosse", "fui", "for"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "O que vocês fariam se ___ (ganhar) na loteria?",
      answers: ["ganhassem"],
    },
    {
      type: "match",
      pairs: [
        ["quem me dera", "if only"],
        ["entediado", "bored"],
        ["largar o emprego", "to quit one's job"],
        ["a proposta", "the offer"],
        ["pescar", "to fish"],
        ["imaginar", "to imagine"],
      ],
    },
    {
      type: "fill",
      prompt: "Se ele ___ (fazer) mais exercício, ___ (dormir) melhor.",
      answers: ["fizesse", "dormiria"],
    },
    {
      type: "order",
      words: ["Se", "eu", "fosse", "você", "eu", "aceitaria", "a", "proposta"],
      prompt: "If I were you, I'd accept the offer.",
    },
    {
      type: "fill",
      prompt: "Se a gente ___ (saber) a verdade, teria ajudado.",
      answers: ["soubesse"],
    },
    {
      type: "mc",
      prompt: 'Spoken Brazilian: "Se eu pudesse, eu ___ morar em Florianópolis."',
      options: ["ia", "vou", "fui"],
      answer: 0,
    },
    {
      type: "listen",
      intro: "Três amigos conversam: o que fariam se ganhassem na loteria?",
      lines: [
        {
          s: "Ana",
          t: "Gente, se vocês ganhassem na loteria, o que fariam?",
        },
        {
          s: "Bruno",
          t: "Eu largaria o emprego no mesmo dia e daria a volta ao mundo!",
        },
        {
          s: "Carla",
          t: "Eu não. Se eu ganhasse, compraria uma casa para os meus pais primeiro.",
        },
        {
          s: "Ana",
          t: "Que fofa! E depois?",
        },
        {
          s: "Carla",
          t: "Depois abriria uma escola de música. É o meu sonho.",
        },
        {
          s: "Bruno",
          t: "E você, Ana?",
        },
        {
          s: "Ana",
          t: "Ah, se eu fosse milionária, eu ia ajudar abrigos de animais. Quem me dera!",
        },
      ],
      questions: [
        {
          q: "O que o Bruno faria?",
          options: ["Compraria uma casa.", "Daria a volta ao mundo.", "Abriria uma escola."],
          answer: 1,
        },
        {
          q: "O que a Carla faria primeiro?",
          options: ["Compraria uma casa para os pais.", "Viajaria.", "Ajudaria animais."],
          answer: 0,
        },
        {
          q: "Qual é o sonho da Ana?",
          options: ["Ter uma escola de música.", "Ajudar abrigos de animais.", "Morar na praia."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Se eu tivesse mais dinheiro, eu moraria numa casa perto do mar.",
      translation: "If I had more money, I'd live in a house near the sea.",
    },
  ],
};

export default lesson;
