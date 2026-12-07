import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 1,
  title: "A rotina",
  grammar: "Present tense",
  theme: "Daily routine",
  slides: [
    {
      title: "Lição 1: A rotina",
      html: "<p>In this lesson you review the <b>present tense</b> (presente do indicativo) and use it to talk about your daily routine.</p><ul><li>Regular verbs ending in <b>-ar, -er, -ir</b></li><li>The key irregular verbs: <b>ser, estar, ter, ir, fazer</b></li><li>Other common irregulars: <b>sair, ver, poder, dormir</b>…</li><li>Words for how often: <b>sempre, geralmente, às vezes, nunca</b></li></ul><div class='tip'>In Brazil, <b>você</b> takes the same verb form as <b>ele/ela</b>, and so does <b>a gente</b> (\"we\", very common in speech). So you only need four forms per verb.</div>",
    },
    {
      title: "Verbos regulares",
      html: "<p>Take off <b>-ar / -er / -ir</b> and add the endings:</p><div class='tbl'><table><thead><tr><th></th><th>falar</th><th>comer</th><th>abrir</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>falo</span></td><td><span data-say>como</span></td><td><span data-say>abro</span></td></tr><tr><td>você / ele / ela / a gente</td><td><span data-say>fala</span></td><td><span data-say>come</span></td><td><span data-say>abre</span></td></tr><tr><td>nós</td><td><span data-say>falamos</span></td><td><span data-say>comemos</span></td><td><span data-say>abrimos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>falam</span></td><td><span data-say>comem</span></td><td><span data-say>abrem</span></td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Eu trabalho de segunda a sexta.</span></p><p class='en'>I work Monday to Friday.</p><p><span class='pt' data-say>A gente almoça às duas.</span></p><p class='en'>We have lunch at two.</p></div>",
    },
    {
      title: "Os cinco grandes irregulares",
      html: "<p>These five verbs are everywhere. Know them cold.</p><div class='tbl'><table><thead><tr><th></th><th>ser</th><th>estar</th><th>ter</th><th>ir</th><th>fazer</th></tr></thead><tbody><tr><td>eu</td><td><span data-say>sou</span></td><td><span data-say>estou</span></td><td><span data-say>tenho</span></td><td><span data-say>vou</span></td><td><span data-say>faço</span></td></tr><tr><td>você / ele / ela</td><td><span data-say>é</span></td><td><span data-say>está</span></td><td><span data-say>tem</span></td><td><span data-say>vai</span></td><td><span data-say>faz</span></td></tr><tr><td>nós</td><td><span data-say>somos</span></td><td><span data-say>estamos</span></td><td><span data-say>temos</span></td><td><span data-say>vamos</span></td><td><span data-say>fazemos</span></td></tr><tr><td>vocês / eles / elas</td><td><span data-say>são</span></td><td><span data-say>estão</span></td><td><span data-say>têm</span></td><td><span data-say>vão</span></td><td><span data-say>fazem</span></td></tr></tbody></table></div><div class='tip'><b>tem</b> (one person) and <b>têm</b> (several) sound the same. Only the circumflex shows the plural.</div>",
    },
    {
      title: 'Irregular only in the "eu" form',
      html: "<p>Many verbs are regular except for <b>eu</b>. These come up all the time in a routine:</p><div class='tbl'><table><thead><tr><th>verbo</th><th>eu</th><th>ele / ela</th></tr></thead><tbody><tr><td>sair (to go out, leave)</td><td><span data-say>saio</span></td><td><span data-say>sai</span></td></tr><tr><td>ver (to see, watch)</td><td><span data-say>vejo</span></td><td><span data-say>vê</span></td></tr><tr><td>poder (can)</td><td><span data-say>posso</span></td><td><span data-say>pode</span></td></tr><tr><td>dormir (to sleep)</td><td><span data-say>durmo</span></td><td><span data-say>dorme</span></td></tr><tr><td>pedir (to ask for, order)</td><td><span data-say>peço</span></td><td><span data-say>pede</span></td></tr><tr><td>dizer (to say)</td><td><span data-say>digo</span></td><td><span data-say>diz</span></td></tr><tr><td>preferir (to prefer)</td><td><span data-say>prefiro</span></td><td><span data-say>prefere</span></td></tr><tr><td>querer (to want)</td><td><span data-say>quero</span></td><td><span data-say>quer</span></td></tr></tbody></table></div><div class='ex'><p><span class='pt' data-say>Eu saio de casa às oito.</span></p><p class='en'>I leave home at eight.</p><p><span class='pt' data-say>Durmo muito mal quando faz calor.</span></p><p class='en'>I sleep very badly when it's hot.</p></div>",
    },
    {
      title: "Quando? Com que frequência?",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>de manhã / à tarde / à noite</span></td><td>in the morning / afternoon / evening</td></tr><tr><td><span data-say>às sete (horas)</span></td><td>at seven (o'clock)</td></tr><tr><td><span data-say>ao meio-dia / à meia-noite</span></td><td>at noon / at midnight</td></tr><tr><td><span data-say>todo dia / toda semana</span></td><td>every day / every week</td></tr><tr><td><span data-say>sempre</span></td><td>always</td></tr><tr><td><span data-say>geralmente / normalmente</span></td><td>usually</td></tr><tr><td><span data-say>às vezes</span></td><td>sometimes</td></tr><tr><td><span data-say>quase nunca</span></td><td>hardly ever</td></tr><tr><td><span data-say>nunca</span></td><td>never</td></tr><tr><td><span data-say>duas vezes por semana</span></td><td>twice a week</td></tr></tbody></table></div><div class='tip'><b>Nunca</b> goes before the verb with no extra <b>não</b>: <i>Eu nunca bebo café.</i> If it comes after, you need <b>não</b>: <i>Eu não bebo café nunca.</i></div>",
    },
    {
      title: "A rotina da Carla",
      html: "<p>Read and listen. Tap each sentence to hear it.</p><div class='ex'><p><span class='pt' data-say>A Carla acorda às seis e meia todo dia.</span></p><p class='en'>Carla wakes up at half past six every day.</p><p><span class='pt' data-say>Ela toma banho, toma café da manhã e sai de casa às sete e quinze.</span></p><p class='en'>She showers, has breakfast and leaves home at quarter past seven.</p><p><span class='pt' data-say>Geralmente ela vai de metrô, mas às vezes pega um Uber.</span></p><p class='en'>She usually takes the metro, but sometimes she takes an Uber.</p><p><span class='pt' data-say>À noite ela faz academia e depois vê uma série.</span></p><p class='en'>In the evening she goes to the gym and then watches a series.</p><p><span class='pt' data-say>Ela nunca dorme antes da meia-noite.</span></p><p class='en'>She never goes to sleep before midnight.</p></div>",
    },
  ],
  vocab: [
    {
      term: "acordar",
      gloss: "to wake up",
    },
    {
      term: "levantar",
      gloss: "to get up",
    },
    {
      term: "tomar banho",
      gloss: "to take a shower",
    },
    {
      term: "tomar café da manhã",
      gloss: "to have breakfast",
    },
    {
      term: "almoçar",
      gloss: "to have lunch",
    },
    {
      term: "jantar",
      gloss: "to have dinner",
    },
    {
      term: "pegar o ônibus",
      gloss: "to take the bus",
    },
    {
      term: "trabalhar",
      gloss: "to work",
    },
    {
      term: "voltar para casa",
      gloss: "to go back home",
    },
    {
      term: "fazer academia",
      gloss: "to work out at the gym",
    },
    {
      term: "ver uma série",
      gloss: "to watch a series",
    },
    {
      term: "dormir",
      gloss: "to sleep",
    },
    {
      term: "cedo / tarde",
      gloss: "early / late",
    },
    {
      term: "o fim de semana",
      gloss: "the weekend",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Eu ___ às sete horas.",
      options: ["acorda", "acordo", "acordamos"],
      answer: 1,
      explain: "With <b>eu</b>, regular -ar verbs end in <b>-o</b>.",
    },
    {
      type: "conj",
      verb: "fazer",
      tense: "presente",
      forms: {
        eu: "faço",
        "você / ele / ela": "faz",
        nós: "fazemos",
        "vocês / eles / elas": "fazem",
      },
    },
    {
      type: "fill",
      prompt: "Nós ___ (almoçar) ao meio-dia.",
      answers: ["almoçamos"],
    },
    {
      type: "mc",
      prompt: "A gente ___ à praia no sábado.",
      options: ["vamos", "vão", "vai"],
      answer: 2,
      explain: '<b>A gente</b> means "we" but takes the <b>ele/ela</b> form: <i>a gente vai</i>.',
    },
    {
      type: "conj",
      verb: "ir",
      tense: "presente",
      forms: {
        eu: "vou",
        "você / ele / ela": "vai",
        nós: "vamos",
        "vocês / eles / elas": "vão",
      },
    },
    {
      type: "fill",
      prompt: "Ela ___ (sair) de casa às oito e ___ (pegar) o ônibus.",
      answers: ["sai", "pega"],
    },
    {
      type: "match",
      pairs: [
        ["acordar", "to wake up"],
        ["tomar banho", "to take a shower"],
        ["almoçar", "to have lunch"],
        ["voltar para casa", "to go back home"],
        ["dormir", "to sleep"],
        ["cedo", "early"],
      ],
    },
    {
      type: "fill",
      prompt: "Eu não ___ (poder) sair hoje, tenho muito trabalho.",
      answers: ["posso"],
      explain: "<b>poder</b> → eu <b>posso</b>.",
    },
    {
      type: "order",
      words: ["Eu", "nunca", "tomo", "café", "à", "noite"],
      prompt: "I never drink coffee at night.",
      explain: "<b>Nunca</b> goes before the verb.",
    },
    {
      type: "fill",
      prompt: "Você ___ (ver) televisão à noite?",
      answers: ["vê"],
      hint: "ver → você …",
    },
    {
      type: "mc",
      prompt: "Ela vai à academia segunda, quarta e sexta. Ela vai…",
      options: ["nunca", "três vezes por semana", "uma vez por mês"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Eu ___ (dormir) oito horas por noite, mas meu marido só ___ (dormir) seis.",
      answers: ["durmo", "dorme"],
      explain: "<b>dormir</b> changes o→u only for eu: <b>durmo</b>.",
    },
    {
      type: "conj",
      verb: "ter",
      tense: "presente",
      forms: {
        eu: "tenho",
        "você / ele / ela": "tem",
        nós: "temos",
        "vocês / eles / elas": "têm",
      },
      explain: "Remember the circumflex in <b>têm</b> for the plural.",
    },
    {
      type: "mc",
      prompt: "Which sentence is correct?",
      options: ["Eu não nunca trabalho no domingo.", "Eu nunca trabalho no domingo.", "Eu trabalho nunca no domingo."],
      answer: 1,
    },
    {
      type: "listen",
      intro: "Lucas e Marina falam sobre a rotina.",
      lines: [
        {
          s: "Lucas",
          t: "Marina, a que horas você acorda?",
        },
        {
          s: "Marina",
          t: "Durante a semana eu acordo às seis. Eu trabalho longe, então pego o ônibus às sete.",
        },
        {
          s: "Lucas",
          t: "Nossa, que cedo! Eu acordo às oito e vou para o trabalho de bicicleta.",
        },
        {
          s: "Marina",
          t: "Que sorte! E à noite, o que você faz?",
        },
        {
          s: "Lucas",
          t: "Geralmente faço academia e janto em casa. E você?",
        },
        {
          s: "Marina",
          t: "Eu estou cansada demais. Janto, vejo uma série e durmo cedo.",
        },
      ],
      questions: [
        {
          q: "A que horas a Marina acorda durante a semana?",
          options: ["Às seis.", "Às sete.", "Às oito."],
          answer: 0,
        },
        {
          q: "Como o Lucas vai para o trabalho?",
          options: ["De ônibus.", "De bicicleta.", "De carro."],
          answer: 1,
        },
        {
          q: "O que a Marina faz à noite?",
          options: ["Faz academia.", "Sai com amigos.", "Vê uma série e dorme cedo."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Eu geralmente acordo às seis e meia e tomo café da manhã em casa.",
      translation: "I usually wake up at half past six and have breakfast at home.",
    },
    {
      type: "order",
      words: ["A", "que", "horas", "você", "sai", "do", "trabalho?"],
      prompt: "What time do you leave work?",
    },
  ],
};

export default lesson;
