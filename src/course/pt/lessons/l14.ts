import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 14,
  title: "Saúde e corpo",
  grammar: "Reflexive verbs",
  theme: "Health and body",
  slides: [
    {
      title: "Lição 14: Saúde e corpo",
      html: "<p><b>Reflexive verbs</b> describe actions you do to yourself: <i>to get up, to get dressed, to hurt yourself</i>. They use a pronoun that matches the subject.</p><div class='tbl'><table><thead><tr><th></th><th>pronome</th><th>levantar-se</th></tr></thead><tbody><tr><td>eu</td><td>me</td><td><span data-say>me levanto</span></td></tr><tr><td>você / ele / ela</td><td>se</td><td><span data-say>se levanta</span></td></tr><tr><td>nós</td><td>nos</td><td><span data-say>nos levantamos</span></td></tr><tr><td>vocês / eles / elas</td><td>se</td><td><span data-say>se levantam</span></td></tr></tbody></table></div><div class='tip'>In Brazil the pronoun goes <b>before</b> the verb: <i>Eu me levanto às sete.</i> The dictionary form is written <i>levantar-se</i>.</div>",
    },
    {
      title: "Verbos reflexivos comuns",
      html: "<div class='tbl'><table><thead><tr><th>verbo</th><th>exemplo</th></tr></thead><tbody><tr><td>sentir-se (to feel)</td><td><span data-say>Eu me sinto melhor hoje.</span></td></tr><tr><td>machucar-se (to hurt oneself)</td><td><span data-say>Ele se machucou jogando futebol.</span></td></tr><tr><td>cuidar-se (to look after oneself)</td><td><span data-say>Se cuida!</span></td></tr><tr><td>preocupar-se (com) (to worry)</td><td><span data-say>Não se preocupe!</span></td></tr><tr><td>lembrar-se (de) (to remember)</td><td><span data-say>Você se lembra de mim?</span></td></tr><tr><td>acostumar-se (com) (to get used to)</td><td><span data-say>Já me acostumei com o calor.</span></td></tr><tr><td>sentar-se (to sit down)</td><td><span data-say>Pode se sentar.</span></td></tr><tr><td>deitar-se (to lie down)</td><td><span data-say>Deite-se aqui, por favor.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Na fala do dia a dia",
      html: "<p>Brazilians often drop the pronoun in casual speech, especially with <i>a gente</i> and common verbs:</p><div class='ex'><p><span class='pt' data-say>A gente levanta cedo. (instead of: a gente se levanta)</span></p><p class='en'>We get up early.</p><p><span class='pt' data-say>Eu lembro dele. (instead of: me lembro dele)</span></p><p class='en'>I remember him.</p></div><p>And with <b>nós</b> in the past, the reflexive pronoun is always there: <i>Nós nos conhecemos em 2010.</i> (We met in 2010.)</p>",
    },
    {
      title: "No médico",
      html: "<div class='tbl'><table><thead><tr><th>português</th><th>English</th></tr></thead><tbody><tr><td><span data-say>Estou com dor de cabeça / garganta / barriga.</span></td><td>I have a headache / sore throat / stomach ache.</td></tr><tr><td><span data-say>Estou com febre.</span></td><td>I have a fever.</td></tr><tr><td><span data-say>Estou gripado(a) / resfriado(a).</span></td><td>I have flu / a cold.</td></tr><tr><td><span data-say>Torci o tornozelo.</span></td><td>I sprained my ankle.</td></tr><tr><td><span data-say>Dói aqui.</span></td><td>It hurts here.</td></tr><tr><td><span data-say>a receita</span></td><td>the prescription</td></tr><tr><td><span data-say>tomar remédio</span></td><td>to take medicine</td></tr></tbody></table></div><div class='tip'><b>doer</b> (to hurt) works like <i>gostar</i> in reverse: <i>Dói <b>a</b> cabeça. Doem <b>as</b> costas.</i> The body part is the subject.</div>",
    },
  ],
  vocab: [
    {
      term: "a cabeça",
      gloss: "the head",
    },
    {
      term: "a garganta",
      gloss: "the throat",
    },
    {
      term: "a barriga",
      gloss: "the belly",
    },
    {
      term: "as costas",
      gloss: "the back",
    },
    {
      term: "o joelho",
      gloss: "the knee",
    },
    {
      term: "o tornozelo",
      gloss: "the ankle",
    },
    {
      term: "a febre",
      gloss: "the fever",
    },
    {
      term: "gripado",
      gloss: "having flu",
    },
    {
      term: "doer",
      gloss: "to hurt",
    },
    {
      term: "o remédio",
      gloss: "the medicine",
    },
    {
      term: "a receita",
      gloss: "the prescription",
    },
    {
      term: "machucar-se",
      gloss: "to hurt oneself",
    },
    {
      term: "sentir-se",
      gloss: "to feel",
    },
    {
      term: "melhorar",
      gloss: "to get better",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Eu ___ levanto às seis todos os dias.",
      options: ["se", "me", "te"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Ela ___ machucou jogando vôlei.",
      answers: ["se"],
    },
    {
      type: "fill",
      prompt: "Nós ___ conhecemos na faculdade.",
      answers: ["nos"],
    },
    {
      type: "conj",
      verb: "sentir-se",
      tense: "presente",
      forms: {
        eu: "me sinto",
        "você / ele / ela": "se sente",
        nós: "nos sentimos",
        "vocês / eles / elas": "se sentem",
      },
      explain: "sentir → eu <b>sinto</b> (e → i in the eu form).",
    },
    {
      type: "mc",
      prompt: '"Não ___ preocupe, vai dar tudo certo."',
      options: ["se", "te", "lhe"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Você ___ lembra do nome dele?",
      answers: ["se"],
    },
    {
      type: "mc",
      prompt: '"___ as costas." (My back hurts)',
      options: ["Dói", "Doem", "Doo"],
      answer: 1,
      explain: "The subject is <i>as costas</i> (plural) → <b>doem</b>.",
    },
    {
      type: "fill",
      prompt: "Estou com ___ de cabeça e ___ de 38 graus.",
      answers: ["dor", "febre"],
    },
    {
      type: "match",
      pairs: [
        ["a garganta", "the throat"],
        ["o joelho", "the knee"],
        ["as costas", "the back"],
        ["o tornozelo", "the ankle"],
        ["a receita", "the prescription"],
        ["melhorar", "to get better"],
      ],
    },
    {
      type: "order",
      words: ["Eu", "ainda", "não", "me", "acostumei", "com", "o", "frio"],
      prompt: "I still haven't got used to the cold.",
    },
    {
      type: "fill",
      prompt: "Eles ___ ___ (sentar-se) e esperaram o médico.",
      answers: ["se", "sentaram"],
    },
    {
      type: "mc",
      prompt: 'Casual: "A gente ___ cedo no domingo."',
      options: ["se acorda", "acorda", "nos acorda"],
      answer: 1,
      explain: "<b>acordar</b> is not reflexive in Brazil, and with <i>a gente</i> it's simply <b>acorda</b>.",
    },
    {
      type: "order",
      words: ["Se", "cuida", "e", "melhoras!"],
      prompt: "Take care and get well soon!",
      alt: ["Melhoras e se cuida!"],
    },
    {
      type: "listen",
      intro: "O Felipe está na farmácia.",
      lines: [
        {
          s: "Farmacêutica",
          t: "Boa tarde! Posso ajudar?",
        },
        {
          s: "Felipe",
          t: "Boa tarde. Eu não estou me sentindo bem. Estou com dor de garganta e um pouco de febre.",
        },
        {
          s: "Farmacêutica",
          t: "Desde quando?",
        },
        {
          s: "Felipe",
          t: "Desde ontem à noite. E hoje de manhã me levantei com dor no corpo todo.",
        },
        {
          s: "Farmacêutica",
          t: "Parece uma gripe. Vou te dar este remédio para a febre. Tome de oito em oito horas.",
        },
        {
          s: "Felipe",
          t: "E para a garganta?",
        },
        {
          s: "Farmacêutica",
          t: "Estas pastilhas. Mas se a febre não passar em dois dias, vá ao médico, tá? Melhoras!",
        },
      ],
      questions: [
        {
          q: "Desde quando o Felipe está com dor de garganta?",
          options: ["Desde ontem à noite.", "Desde a semana passada.", "Desde hoje de manhã."],
          answer: 0,
        },
        {
          q: "O que a farmacêutica acha que ele tem?",
          options: ["Uma alergia.", "Uma gripe.", "Uma infecção no ouvido."],
          answer: 1,
        },
        {
          q: "De quanto em quanto tempo ele deve tomar o remédio?",
          options: ["De quatro em quatro horas.", "De seis em seis horas.", "De oito em oito horas."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "Eu me machuquei jogando futebol e agora dói o joelho.",
      translation: "I hurt myself playing football and now my knee hurts.",
    },
  ],
};

export default lesson;
