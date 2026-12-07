import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 9,
  title: "Na cozinha",
  grammar: "Imperative",
  theme: "Recipes and directions",
  slides: [
    {
      title: "Lição 9: Na cozinha",
      html: "<p>The <b>imperativo</b> gives instructions, directions and advice. In Brazil there are two registers:</p><ul><li><b>Standard / polite</b> (recipes, signs, strangers, writing): <i>Fale mais devagar, por favor.</i></li><li><b>Everyday speech</b> with friends: the normal ele/ela form: <i>Fala mais devagar!</i></li></ul><div class='tip'>You'll hear both all the time. Learn the standard forms well, because they are also the <b>present subjunctive</b> forms you need in Unit 4.</div>",
    },
    {
      title: "Formas regulares (você / vocês)",
      html: "<p>Start from the <b>eu</b> form of the present, drop the -o, and swap the vowel: <b>-ar → -e</b>, <b>-er/-ir → -a</b>.</p><div class='tbl'><table><thead><tr><th>infinitivo</th><th>eu (presente)</th><th>você</th><th>vocês</th><th>nós (let's)</th></tr></thead><tbody><tr><td>falar</td><td>falo</td><td><span data-say>fale</span></td><td><span data-say>falem</span></td><td>falemos</td></tr><tr><td>comer</td><td>como</td><td><span data-say>coma</span></td><td><span data-say>comam</span></td><td>comamos</td></tr><tr><td>abrir</td><td>abro</td><td><span data-say>abra</span></td><td><span data-say>abram</span></td><td>abramos</td></tr><tr><td>fazer</td><td>faço</td><td><span data-say>faça</span></td><td><span data-say>façam</span></td><td>façamos</td></tr><tr><td>ter</td><td>tenho</td><td><span data-say>tenha</span></td><td><span data-say>tenham</span></td><td>tenhamos</td></tr><tr><td>dizer</td><td>digo</td><td><span data-say>diga</span></td><td><span data-say>digam</span></td><td>digamos</td></tr></tbody></table></div><p>Spelling: <i>ficar → fique</i>, <i>chegar → chegue</i>, <i>começar → comece</i>.</p>",
    },
    {
      title: "Irregulares",
      html: "<div class='tbl'><table><thead><tr><th>infinitivo</th><th>você</th><th>vocês</th></tr></thead><tbody><tr><td>ser</td><td><span data-say>seja</span></td><td><span data-say>sejam</span></td></tr><tr><td>estar</td><td><span data-say>esteja</span></td><td><span data-say>estejam</span></td></tr><tr><td>ir</td><td><span data-say>vá</span></td><td><span data-say>vão</span></td></tr><tr><td>dar</td><td><span data-say>dê</span></td><td><span data-say>deem</span></td></tr><tr><td>saber</td><td><span data-say>saiba</span></td><td><span data-say>saibam</span></td></tr><tr><td>querer</td><td><span data-say>queira</span></td><td><span data-say>queiram</span></td></tr></tbody></table></div><p>Negative: just put <b>não</b> in front: <i>Não abra a porta. Não se preocupe.</i></p><div class='tip'>In casual speech: <i>Vem cá! Fala sério! Não esquece!</i> In recipes and signs: <i>Misture bem. Não fume.</i></div>",
    },
    {
      title: "Uma receita: brigadeiro",
      html: "<div class='ex'><p><span class='pt' data-say>Coloque uma lata de leite condensado numa panela.</span></p><p class='en'>Put a can of condensed milk in a pan.</p><p><span class='pt' data-say>Junte uma colher de manteiga e três colheres de chocolate em pó.</span></p><p class='en'>Add a spoonful of butter and three spoonfuls of cocoa powder.</p><p><span class='pt' data-say>Cozinhe em fogo baixo e mexa sem parar por uns dez minutos.</span></p><p class='en'>Cook on a low heat and stir non-stop for about ten minutes.</p><p><span class='pt' data-say>Deixe esfriar, faça bolinhas e passe no granulado.</span></p><p class='en'>Let it cool, make little balls and roll them in sprinkles.</p></div>",
    },
    {
      title: "Pedindo direções",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>Siga em frente.</span></td><td>Go straight on.</td></tr><tr><td><span data-say>Vire à direita / à esquerda.</span></td><td>Turn right / left.</td></tr><tr><td><span data-say>Pegue a segunda rua.</span></td><td>Take the second street.</td></tr><tr><td><span data-say>Atravesse a avenida.</span></td><td>Cross the avenue.</td></tr><tr><td><span data-say>Fica no final da rua.</span></td><td>It's at the end of the street.</td></tr><tr><td><span data-say>Desça na próxima estação.</span></td><td>Get off at the next station.</td></tr></tbody></table></div>",
    },
  ],
  vocab: [
    {
      term: "misturar",
      gloss: "to mix",
    },
    {
      term: "mexer",
      gloss: "to stir",
    },
    {
      term: "juntar",
      gloss: "to add, combine",
    },
    {
      term: "cozinhar",
      gloss: "to cook",
    },
    {
      term: "assar",
      gloss: "to bake, roast",
    },
    {
      term: "cortar",
      gloss: "to cut",
    },
    {
      term: "a panela",
      gloss: "the pan",
    },
    {
      term: "a colher",
      gloss: "the spoon",
    },
    {
      term: "o forno",
      gloss: "the oven",
    },
    {
      term: "em fogo baixo",
      gloss: "on low heat",
    },
    {
      term: "seguir em frente",
      gloss: "to go straight on",
    },
    {
      term: "virar à direita",
      gloss: "to turn right",
    },
    {
      term: "atravessar",
      gloss: "to cross",
    },
    {
      term: "a esquina",
      gloss: "the corner",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "(recipe) ___ bem os ingredientes.",
      options: ["Misture", "Mistura", "Misturar"],
      answer: 0,
      explain: "Standard imperative of <b>misturar</b> → <b>misture</b>.",
    },
    {
      type: "fill",
      prompt: "Por favor, ___ (falar) mais devagar.",
      answers: ["fale"],
    },
    {
      type: "fill",
      prompt: "Crianças, ___ (comer) tudo!",
      answers: ["comam"],
    },
    {
      type: "fill",
      prompt: "___ (fazer) o favor de fechar a porta.",
      answers: [["Faça", "faça"]],
    },
    {
      type: "fill",
      prompt: 'Senhor, ___ (dizer) o seu nome, por favor. Meninos, ___ (dizer) "obrigado"!',
      answers: ["diga", "digam"],
      explain: "dizer → eu digo → <b>diga / digam</b>.",
    },
    {
      type: "fill",
      prompt: "Não ___ (ficar) triste, vai dar tudo certo!",
      answers: ["fique"],
      explain: "Spelling: ficar → <b>fique</b>.",
    },
    {
      type: "mc",
      prompt: 'Which is the casual, spoken version of "Venha cá!"?',
      options: ["Vem cá!", "Vindo cá!", "Vir cá!"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "___ (ir) até o final da rua e ___ (virar) à esquerda.",
      answers: [["Vá", "vá"], "vire"],
    },
    {
      type: "match",
      pairs: [
        ["mexer", "to stir"],
        ["assar", "to bake"],
        ["a panela", "the pan"],
        ["a colher", "the spoon"],
        ["atravessar", "to cross"],
        ["em frente", "straight on"],
      ],
    },
    {
      type: "fill",
      prompt: "Não ___ (ser) chato!",
      answers: ["seja"],
    },
    {
      type: "order",
      words: ["Desça", "na", "próxima", "estação", "e", "vire", "à", "direita"],
      prompt: "Get off at the next station and turn right.",
    },
    {
      type: "mc",
      prompt: 'A sign in a hospital: "Não ___." (don\'t smoke)',
      options: ["fuma", "fume", "fumar"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ (ter) paciência e ___ (esperar) dez minutos.",
      answers: [["Tenha", "tenha"], "espere"],
    },
    {
      type: "listen",
      intro: "Um turista pede direções para uma moradora no Recife Antigo.",
      lines: [
        {
          s: "Turista",
          t: "Com licença, a senhora sabe onde fica o Paço do Frevo?",
        },
        {
          s: "Moradora",
          t: "Sei, sim. É pertinho. Siga em frente por esta rua até a praça.",
        },
        {
          s: "Turista",
          t: "Até a praça. E depois?",
        },
        {
          s: "Moradora",
          t: "Na praça, vire à direita e atravesse a rua. O museu é aquele prédio cor-de-rosa.",
        },
        {
          s: "Turista",
          t: "Cor-de-rosa, à direita. Muito obrigado!",
        },
        {
          s: "Moradora",
          t: "De nada! E não esqueça de experimentar uma tapioca ali do lado.",
        },
      ],
      questions: [
        {
          q: "O que o turista procura?",
          options: ["Um restaurante.", "Um museu.", "Uma estação."],
          answer: 1,
        },
        {
          q: "O que ele tem que fazer na praça?",
          options: ["Virar à esquerda.", "Virar à direita e atravessar a rua.", "Pegar um ônibus."],
          answer: 1,
        },
        {
          q: "De que cor é o prédio?",
          options: ["Azul.", "Amarelo.", "Cor-de-rosa."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Coloque o bolo no forno e espere quarenta minutos.",
      translation: "Put the cake in the oven and wait forty minutes.",
    },
  ],
};

export default lesson;
