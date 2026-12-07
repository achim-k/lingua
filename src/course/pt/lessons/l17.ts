import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 17,
  title: "Acho que… / Duvido que…",
  grammar: "Subjunctive of emotion and doubt",
  theme: "Opinions",
  slides: [
    {
      title: "Lição 17: Acho que… / Duvido que…",
      html: "<p>The subjunctive also follows expressions of <b>emotion</b> and <b>doubt</b>. Certainty uses the indicative, doubt uses the subjunctive.</p><div class='tbl'><table><thead><tr><th>certeza → indicativo</th><th>dúvida → subjuntivo</th></tr></thead><tbody><tr><td><span data-say>Acho que ele vem.</span></td><td><span data-say>Não acho que ele venha.</span></td></tr><tr><td><span data-say>Tenho certeza de que é verdade.</span></td><td><span data-say>Duvido que seja verdade.</span></td></tr><tr><td><span data-say>É claro que ela sabe.</span></td><td><span data-say>Talvez ela saiba.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Emoções",
      html: "<p>After expressions of feeling about someone else's action:</p><ul><li><i>Fico feliz que você esteja aqui.</i> (I'm glad you're here.)</li><li><i>Que pena que vocês não possam vir.</i> (What a pity you can't come.)</li><li><i>Tenho medo que ele se machuque.</i> (I'm afraid he'll get hurt.)</li><li><i>Me incomoda que eles falem tão alto.</i> (It bothers me that they talk so loudly.)</li><li><i>Estou surpreso que ela não saiba.</i></li></ul>",
    },
    {
      title: "Dúvida, negação e talvez",
      html: "<ul><li><b>duvidar que</b>: <i>Duvido que ele consiga.</i></li><li><b>não acreditar que</b>: <i>Não acredito que seja tão caro.</i></li><li><b>não achar que</b>: <i>Não acho que a gente precise de mais.</i></li><li><b>talvez</b> + subjuntivo: <i>Talvez eu vá mais tarde.</i></li></ul><div class='tip'><b>Talvez</b> before the verb → subjunctive (<i>Talvez ele venha</i>). After the verb → indicative (<i>Ele vem, talvez</i>).</div>",
    },
    {
      title: "Dando sua opinião",
      html: "<div class='tbl'><table><thead><tr><th>para opinar</th><th>para discordar com educação</th></tr></thead><tbody><tr><td><span data-say>Na minha opinião…</span></td><td><span data-say>Não sei se concordo…</span></td></tr><tr><td><span data-say>Acho que… / Acredito que…</span></td><td><span data-say>Não acho que seja bem assim.</span></td></tr><tr><td><span data-say>Pra mim…</span></td><td><span data-say>Entendo, mas…</span></td></tr><tr><td><span data-say>Tenho certeza de que…</span></td><td><span data-say>Duvido que isso funcione.</span></td></tr></tbody></table></div>",
    },
  ],
  vocab: [
    {
      term: "a opinião",
      gloss: "the opinion",
    },
    {
      term: "achar que",
      gloss: "to think that",
    },
    {
      term: "duvidar",
      gloss: "to doubt",
    },
    {
      term: "acreditar",
      gloss: "to believe",
    },
    {
      term: "ter certeza",
      gloss: "to be sure",
    },
    {
      term: "ter medo",
      gloss: "to be afraid",
    },
    {
      term: "que pena",
      gloss: "what a pity",
    },
    {
      term: "ficar feliz",
      gloss: "to be glad",
    },
    {
      term: "surpreso",
      gloss: "surprised",
    },
    {
      term: "concordar",
      gloss: "to agree",
    },
    {
      term: "discordar",
      gloss: "to disagree",
    },
    {
      term: "talvez",
      gloss: "maybe",
    },
    {
      term: "provável",
      gloss: "likely",
    },
    {
      term: "verdade",
      gloss: "true, truth",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Acho que ele ___ razão.",
      options: ["tem", "tenha", "ter"],
      answer: 0,
      explain: "<b>Acho que</b> = belief, so indicative.",
    },
    {
      type: "mc",
      prompt: "Não acho que ele ___ razão.",
      options: ["tem", "tenha", "terá"],
      answer: 1,
      explain: "Negated belief = doubt → subjunctive.",
    },
    {
      type: "fill",
      prompt: "Duvido que ela ___ (saber) a resposta.",
      answers: ["saiba"],
    },
    {
      type: "fill",
      prompt: "Talvez a gente ___ (ir) ao show no sábado.",
      answers: ["vá"],
    },
    {
      type: "fill",
      prompt: "Fico muito feliz que você ___ (estar) melhor!",
      answers: ["esteja"],
    },
    {
      type: "fill",
      prompt: "Que pena que vocês não ___ (poder) vir.",
      answers: ["possam"],
      explain: "poder → eu posso → <b>possam</b>.",
    },
    {
      type: "mc",
      prompt: '"Tenho certeza de que ela ___."',
      options: ["vem", "venha", "vir"],
      answer: 0,
      explain: "Certainty → indicative.",
    },
    {
      type: "fill",
      prompt: "Tenho medo que o meu filho ___ (se machucar).",
      answers: [["se machuque"]],
    },
    {
      type: "match",
      pairs: [
        ["duvidar", "to doubt"],
        ["ter certeza", "to be sure"],
        ["que pena", "what a pity"],
        ["discordar", "to disagree"],
        ["provável", "likely"],
        ["surpreso", "surprised"],
      ],
    },
    {
      type: "order",
      words: ["Não", "acredito", "que", "seja", "tão", "difícil"],
      prompt: "I don't believe it's that difficult.",
    },
    {
      type: "mc",
      prompt: '"Talvez ele ___ mais tarde."',
      options: ["liga", "ligue", "ligará"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Me incomoda que os vizinhos ___ (fazer) barulho à noite.",
      answers: ["façam"],
    },
    {
      type: "fill",
      prompt: "É claro que eu ___ (querer) ir! Mas duvido que eu ___ (ter) tempo.",
      answers: ["quero", "tenha"],
    },
    {
      type: "listen",
      intro: "O Marcelo e a Patrícia discutem sobre carros na cidade.",
      lines: [
        {
          s: "Marcelo",
          t: "Na minha opinião, São Paulo devia proibir carros no centro.",
        },
        {
          s: "Patrícia",
          t: "Hmm, não sei se concordo. Não acho que o transporte público seja bom o suficiente.",
        },
        {
          s: "Marcelo",
          t: "Mas acho que vai melhorar se tiver menos carro.",
        },
        {
          s: "Patrícia",
          t: "Talvez. Mas duvido que as pessoas aceitem isso rápido.",
        },
        {
          s: "Marcelo",
          t: "É verdade. Que pena que a gente dependa tanto do carro.",
        },
        {
          s: "Patrícia",
          t: "Pelo menos fico feliz que estejam fazendo mais ciclovias.",
        },
      ],
      questions: [
        {
          q: "O que o Marcelo propõe?",
          options: ["Mais estacionamentos.", "Proibir carros no centro.", "Metrô gratuito."],
          answer: 1,
        },
        {
          q: "Por que a Patrícia não concorda?",
          options: [
            "Ela acha que o transporte público não é bom o suficiente.",
            "Ela adora dirigir.",
            "Ela mora longe do centro.",
          ],
          answer: 0,
        },
        {
          q: "Com o que a Patrícia fica feliz?",
          options: ["Com o preço da gasolina.", "Com as novas ciclovias.", "Com os novos ônibus."],
          answer: 1,
        },
      ],
    },
    {
      type: "dictation",
      text: "Não acho que seja uma boa ideia sair agora, talvez chova.",
      translation: "I don't think it's a good idea to go out now, it might rain.",
    },
  ],
};

export default lesson;
