import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 5,
  title: "Quando eu era criança",
  grammar: "Imperfect",
  theme: "Childhood memories",
  slides: [
    {
      title: "Lição 5: Quando eu era criança",
      html: "<p>The <b>pretérito imperfeito</b> describes the past as a background: what things <i>were like</i>, what you <i>used to do</i>, what <i>was happening</i>.</p><ul><li>habits: <i>Eu jogava bola todo dia.</i> (I used to play football every day.)</li><li>descriptions: <i>A casa era grande e tinha um quintal.</i></li><li>age, time, feelings: <i>Eu tinha dez anos. Eram oito horas. Eu estava feliz.</i></li><li>polite requests: <i>Eu queria um café, por favor.</i></li></ul>",
    },
    {
      title: "Formas regulares",
      html: "<div class='tbl'><table><thead><tr><th></th><th>morar</th><th>comer</th><th>dormir</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>morava</span></td><td><span data-say>comia</span></td><td><span data-say>dormia</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>morava</span></td><td><span data-say>comia</span></td><td><span data-say>dormia</span></td></tr><tr><td>nós</td><td><span data-say>morávamos</span></td><td><span data-say>comíamos</span></td><td><span data-say>dormíamos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>moravam</span></td><td><span data-say>comiam</span></td><td><span data-say>dormiam</span></td></tr></tbody></table></div><div class='tip'><b>eu</b> and <b>ele/ela</b> have the same form, so say the subject: <i>Eu morava…</i> / <i>Ela morava…</i>. And notice the accent in the <b>nós</b> form: <i>morávamos, comíamos</i>.</div>",
    },
    {
      title: "Só quatro irregulares!",
      html: "<div class='tbl'><table><thead><tr><th></th><th>ser</th><th>ter</th><th>vir</th><th>pôr</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>era</span></td><td><span data-say>tinha</span></td><td><span data-say>vinha</span></td><td><span data-say>punha</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>era</span></td><td><span data-say>tinha</span></td><td><span data-say>vinha</span></td><td><span data-say>punha</span></td></tr><tr><td>nós</td><td><span data-say>éramos</span></td><td><span data-say>tínhamos</span></td><td><span data-say>vínhamos</span></td><td><span data-say>púnhamos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>eram</span></td><td><span data-say>tinham</span></td><td><span data-say>vinham</span></td><td><span data-say>punham</span></td></tr></tbody></table></div><p>Every other verb is regular in the imperfeito, even <b>ir</b> (ia), <b>fazer</b> (fazia) and <b>estar</b> (estava).</p><div class='ex'><p><span class='pt' data-say>Quando eu era pequeno, a gente ia para a casa da minha avó todo verão.</span></p><p class='en'>When I was little, we used to go to my grandmother's house every summer.</p></div>",
    },
    {
      title: "Palavras de hábito",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>quando eu era criança / pequeno(a)</span></td><td>when I was a child / little</td></tr><tr><td><span data-say>antigamente</span></td><td>in the old days</td></tr><tr><td><span data-say>naquela época</span></td><td>back then</td></tr><tr><td><span data-say>todo dia / todos os anos</span></td><td>every day / every year</td></tr><tr><td><span data-say>sempre</span></td><td>always</td></tr><tr><td><span data-say>costumava + infinitivo</span></td><td>used to (do)</td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Naquela época eu costumava andar de bicicleta para a escola.</span></p><p class='en'>Back then I used to ride my bike to school.</p><p><span class='pt' data-say>Antigamente não tinha celular.</span></p><p class='en'>In the old days there were no mobile phones.</p></div><div class='tip'><b>tinha</b> is very common in speech for \"there was / there were\": <i>Tinha muita gente na festa.</i></div>",
    },
    {
      title: "A infância do Seu Antônio",
      html: "<div class='ex'><p><span class='pt' data-say>Eu nasci numa cidade pequena em Minas Gerais.</span></p><p class='en'>I was born in a small town in Minas Gerais.</p><p><span class='pt' data-say>A nossa casa era simples, mas tinha um quintal enorme com mangueiras.</span></p><p class='en'>Our house was simple, but it had a huge yard with mango trees.</p><p><span class='pt' data-say>Eu e meus irmãos brincávamos na rua até escurecer.</span></p><p class='en'>My siblings and I played in the street until it got dark.</p><p><span class='pt' data-say>Minha mãe fazia pão de queijo todo domingo, e o cheiro era maravilhoso.</span></p><p class='en'>My mother made pão de queijo every Sunday, and the smell was wonderful.</p></div>",
    },
  ],
  vocab: [
    {
      term: "a infância",
      gloss: "childhood",
    },
    {
      term: "brincar",
      gloss: "to play (children)",
    },
    {
      term: "o brinquedo",
      gloss: "the toy",
    },
    {
      term: "o quintal",
      gloss: "the back yard",
    },
    {
      term: "a escola",
      gloss: "the school",
    },
    {
      term: "o vizinho",
      gloss: "the neighbour",
    },
    {
      term: "os avós",
      gloss: "the grandparents",
    },
    {
      term: "crescer",
      gloss: "to grow up",
    },
    {
      term: "nascer",
      gloss: "to be born",
    },
    {
      term: "escurecer",
      gloss: "to get dark",
    },
    {
      term: "antigamente",
      gloss: "in the old days",
    },
    {
      term: "naquela época",
      gloss: "back then",
    },
    {
      term: "costumar",
      gloss: "to usually do, used to",
    },
    {
      term: "a lembrança",
      gloss: "the memory",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Quando eu era criança, eu ___ no interior.",
      options: ["morei", "morava", "moro"],
      answer: 1,
      explain: "A situation that lasted (background) → imperfeito.",
    },
    {
      type: "conj",
      verb: "brincar",
      tense: "imperfeito",
      forms: {
        eu: "brincava",
        "você / ele / ela": "brincava",
        nós: "brincávamos",
        "vocês / eles / elas": "brincavam",
      },
    },
    {
      type: "conj",
      verb: "ser",
      tense: "imperfeito",
      forms: {
        eu: "era",
        "você / ele / ela": "era",
        nós: "éramos",
        "vocês / eles / elas": "eram",
      },
    },
    {
      type: "fill",
      prompt: "Nós ___ (ir) à praia todos os verões.",
      answers: ["íamos"],
      explain: "<b>ir</b> is regular in the imperfeito: ia, ia, <b>íamos</b>, iam.",
    },
    {
      type: "fill",
      prompt: "Meu avô ___ (ter) uma loja e ___ (trabalhar) lá todos os dias.",
      answers: ["tinha", "trabalhava"],
    },
    {
      type: "conj",
      verb: "ter",
      tense: "imperfeito",
      forms: {
        eu: "tinha",
        "você / ele / ela": "tinha",
        nós: "tínhamos",
        "vocês / eles / elas": "tinham",
      },
    },
    {
      type: "fill",
      prompt: "Antigamente as pessoas ___ (escrever) cartas.",
      answers: ["escreviam"],
    },
    {
      type: "mc",
      prompt: '"Eu ___ um pão de queijo, por favor." (polite request in a café)',
      options: ["queria", "quis", "quero muito"],
      answer: 0,
      explain: "The imperfeito <b>queria</b> is the polite way to ask for something.",
    },
    {
      type: "match",
      pairs: [
        ["brincar", "to play (children)"],
        ["o quintal", "the back yard"],
        ["crescer", "to grow up"],
        ["o vizinho", "the neighbour"],
        ["naquela época", "back then"],
        ["a lembrança", "the memory"],
      ],
    },
    {
      type: "fill",
      prompt: "___ (ser) dez horas da noite e ainda ___ (fazer) calor.",
      answers: [["Eram", "eram"], "fazia"],
      explain: "Time and weather in the past → imperfeito.",
    },
    {
      type: "order",
      words: ["Eu", "costumava", "andar", "de", "bicicleta", "na", "rua"],
      prompt: "I used to ride my bike in the street.",
    },
    {
      type: "fill",
      prompt: "Quando a gente ___ (ser) pequeno, a gente não ___ (poder) sair sozinho.",
      answers: ["era", "podia"],
    },
    {
      type: "mc",
      prompt: "Which sentence is a habit in the past?",
      options: ["Ontem eu comi feijoada.", "Todo sábado a gente comia feijoada.", "Amanhã vou comer feijoada."],
      answer: 1,
    },
    {
      type: "listen",
      intro: "A Beatriz pergunta ao avô sobre a infância dele.",
      lines: [
        {
          s: "Beatriz",
          t: "Vô, como era a sua vida quando o senhor era criança?",
        },
        {
          s: "Avô",
          t: "Ah, era muito diferente! A gente morava numa fazenda e não tinha televisão.",
        },
        {
          s: "Beatriz",
          t: "Sem televisão? E o que vocês faziam?",
        },
        {
          s: "Avô",
          t: "A gente brincava lá fora o dia inteiro. Eu tinha um cachorro chamado Pipoca e ele ia comigo para todo lado.",
        },
        {
          s: "Beatriz",
          t: "E a escola?",
        },
        {
          s: "Avô",
          t: "A escola ficava longe. Eu andava uma hora todos os dias para chegar lá!",
        },
      ],
      questions: [
        {
          q: "Onde o avô morava?",
          options: ["Numa cidade grande.", "Numa fazenda.", "Perto da praia."],
          answer: 1,
        },
        {
          q: "Quem era o Pipoca?",
          options: ["O irmão dele.", "O cavalo dele.", "O cachorro dele."],
          answer: 2,
        },
        {
          q: "Como ele ia para a escola?",
          options: ["A pé.", "De ônibus.", "De bicicleta."],
          answer: 0,
        },
      ],
    },
    {
      type: "dictation",
      text: "Quando eu era pequena, eu passava as férias na casa dos meus avós.",
      translation: "When I was little, I spent my holidays at my grandparents' house.",
    },
    {
      type: "order",
      words: ["Naquela", "época", "não", "tinha", "internet"],
      prompt: "Back then there was no internet.",
    },
  ],
};

export default lesson;
