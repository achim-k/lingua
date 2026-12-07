import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 19,
  title: "Procuro um apartamento que…",
  grammar: "Subjunctive in relative clauses",
  theme: "Flat or job hunting",
  slides: [
    {
      title: "Lição 19: Procuro um apartamento que…",
      html: "<p>In a relative clause (<i>que…</i> describing a noun), the verb is <b>subjunctive</b> when that thing <b>may not exist</b> or isn't known yet, and <b>indicative</b> when it's real and specific.</p><div class='tbl'><table><thead><tr><th>existe (indicativo)</th><th>procurado / incerto (subjuntivo)</th></tr></thead><tbody><tr><td><span data-say>Moro num apartamento que tem varanda.</span></td><td><span data-say>Procuro um apartamento que tenha varanda.</span></td></tr><tr><td><span data-say>Conheço alguém que fala alemão.</span></td><td><span data-say>Você conhece alguém que fale alemão?</span></td></tr><tr><td><span data-say>Tenho um chefe que é flexível.</span></td><td><span data-say>Quero um chefe que seja flexível.</span></td></tr></tbody></table></div>",
    },
    {
      title: "Ninguém, nada, nenhum",
      html: "<p>After a negative (there is nobody / nothing that…), the subjunctive is required:</p><div class='ex'><p><span class='pt' data-say>Não tem ninguém aqui que saiba cozinhar.</span></p><p class='en'>There's nobody here who can cook.</p><p><span class='pt' data-say>Não há nada que eu possa fazer.</span></p><p class='en'>There's nothing I can do.</p><p><span class='pt' data-say>Não conheço nenhum restaurante que abra às seis da manhã.</span></p><p class='en'>I don't know any restaurant that opens at six in the morning.</p></div>",
    },
    {
      title: "O que quer que seja…",
      html: "<p>Some fixed expressions with the subjunctive:</p><ul><li><b>seja o que for</b>: whatever it is</li><li><b>o que você quiser</b>: whatever you want (future subjunctive, lesson 23)</li><li><b>onde quer que</b> + subj.: wherever</li><li><b>qualquer coisa que</b> + subj.: anything that</li></ul><div class='ex'><p><span class='pt' data-say>Qualquer coisa que você precise, me avisa.</span></p><p class='en'>Anything you need, let me know.</p></div>",
    },
    {
      title: "Anúncios",
      html: "<div class='ex'><p><span class='pt' data-say>Procura-se apartamento de dois quartos que aceite animais.</span></p><p class='en'>Wanted: two-bedroom apartment that accepts pets.</p><p><span class='pt' data-say>Empresa busca profissional que fale inglês e tenha experiência em vendas.</span></p><p class='en'>Company seeks professional who speaks English and has sales experience.</p><p><span class='pt' data-say>Aluga-se quarto mobiliado perto do metrô. Preferência para quem não fume.</span></p><p class='en'>Furnished room near the metro for rent. Non-smokers preferred.</p></div>",
    },
  ],
  vocab: [
    {
      term: "procurar",
      gloss: "to look for",
    },
    {
      term: "alugar",
      gloss: "to rent",
    },
    {
      term: "o aluguel",
      gloss: "the rent",
    },
    {
      term: "a varanda",
      gloss: "the balcony",
    },
    {
      term: "mobiliado",
      gloss: "furnished",
    },
    {
      term: "o quarto",
      gloss: "the bedroom",
    },
    {
      term: "o condomínio",
      gloss: "building fees / gated complex",
    },
    {
      term: "o bairro",
      gloss: "the neighbourhood",
    },
    {
      term: "o fiador",
      gloss: "the guarantor",
    },
    {
      term: "aceitar animais",
      gloss: "to accept pets",
    },
    {
      term: "a experiência",
      gloss: "the experience",
    },
    {
      term: "o anúncio",
      gloss: "the ad",
    },
    {
      term: "a imobiliária",
      gloss: "the estate agency",
    },
    {
      term: "barulhento",
      gloss: "noisy",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "Procuro um apartamento que ___ perto do metrô.",
      options: ["fica", "fique", "ficar"],
      answer: 1,
      explain: "It may not exist yet → subjunctive.",
    },
    {
      type: "mc",
      prompt: "Moro num apartamento que ___ perto do metrô.",
      options: ["fica", "fique", "ficasse"],
      answer: 0,
      explain: "It exists → indicative.",
    },
    {
      type: "fill",
      prompt: "Você conhece alguém que ___ (falar) japonês?",
      answers: ["fale"],
    },
    {
      type: "fill",
      prompt: "Não tem ninguém aqui que ___ (saber) consertar isso.",
      answers: ["saiba"],
    },
    {
      type: "fill",
      prompt: "Quero um emprego que ___ (ser) mais perto de casa e que ___ (pagar) melhor.",
      answers: ["seja", "pague"],
    },
    {
      type: "fill",
      prompt: "Tenho uma amiga que ___ (morar) em Curitiba.",
      answers: ["mora"],
    },
    {
      type: "mc",
      prompt: '"Não há nada que eu ___ fazer."',
      options: ["posso", "possa", "poder"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "Precisamos de alguém que ___ (ter) experiência com crianças.",
      answers: ["tenha"],
    },
    {
      type: "match",
      pairs: [
        ["alugar", "to rent"],
        ["o aluguel", "the rent"],
        ["mobiliado", "furnished"],
        ["o bairro", "the neighbourhood"],
        ["barulhento", "noisy"],
        ["a imobiliária", "the estate agency"],
      ],
    },
    {
      type: "order",
      words: ["Procuro", "um", "apartamento", "que", "aceite", "animais"],
      prompt: "I'm looking for an apartment that accepts pets.",
    },
    {
      type: "mc",
      prompt: '"Conheço um restaurante que ___ comida baiana muito boa."',
      options: ["serve", "sirva", "servir"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Qualquer coisa que você ___ (precisar), me liga.",
      answers: ["precise"],
    },
    {
      type: "fill",
      prompt: "Não conheço nenhum bairro que ___ (ser) barato e seguro ao mesmo tempo.",
      answers: ["seja"],
    },
    {
      type: "listen",
      intro: "A Marina liga para uma imobiliária.",
      lines: [
        {
          s: "Corretor",
          t: "Imobiliária Lar Doce Lar, bom dia!",
        },
        {
          s: "Marina",
          t: "Bom dia. Estou procurando um apartamento de dois quartos que seja perto do metrô.",
        },
        {
          s: "Corretor",
          t: "Temos alguns. A senhora tem preferência por bairro?",
        },
        {
          s: "Marina",
          t: "Pinheiros ou Vila Madalena. E preciso de um prédio que aceite animais, porque tenho um gato.",
        },
        {
          s: "Corretor",
          t: "Entendi. Tenho um apartamento em Pinheiros que aceita animais e tem varanda. O aluguel é três mil e quinhentos.",
        },
        {
          s: "Marina",
          t: "Hmm, é um pouco caro. Não tem nenhum que custe menos de três mil?",
        },
        {
          s: "Corretor",
          t: "Vou verificar e retorno a ligação hoje à tarde.",
        },
      ],
      questions: [
        {
          q: "Quantos quartos a Marina quer?",
          options: ["Um.", "Dois.", "Três."],
          answer: 1,
        },
        {
          q: "Por que o prédio precisa aceitar animais?",
          options: ["Ela tem um cachorro.", "Ela tem um gato.", "Ela vai adotar um animal."],
          answer: 1,
        },
        {
          q: "Qual é o problema do apartamento em Pinheiros?",
          options: ["Não tem varanda.", "É longe do metrô.", "É caro demais para ela."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "A gente procura uma casa que tenha um quintal grande para as crianças.",
      translation: "We're looking for a house that has a big yard for the children.",
    },
  ],
};

export default lesson;
