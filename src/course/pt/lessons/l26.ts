import type { Lesson } from "../../../types.ts";

const lesson: Lesson = {
  id: 26,
  title: "Vende-se",
  grammar: "Passive voice",
  theme: "Ads and announcements",
  slides: [
    {
      title: "Lição 26: Vende-se",
      html: "<p>The <b>passive voice</b> shifts the focus from who does something to what is done. Portuguese has two main forms: <b>ser + particípio</b> and the <b>se</b> passive.</p><div class='ex'><p><span class='pt' data-say>A ponte foi construída em 1974.</span></p><p class='en'>The bridge was built in 1974.</p><p><span class='pt' data-say>Vendem-se casas.</span></p><p class='en'>Houses for sale.</p></div>",
    },
    {
      title: "Ser + particípio",
      html: "<p>The participle <b>agrees</b> with the subject in gender and number. The agent is introduced with <b>por</b> (pelo, pela…).</p><div class='ex'><p><span class='pt' data-say>O prêmio foi entregue pelo presidente.</span></p><p class='en'>The prize was presented by the president.</p><p><span class='pt' data-say>As cartas foram escritas pela minha avó.</span></p><p class='en'>The letters were written by my grandmother.</p><p><span class='pt' data-say>O jogo será transmitido ao vivo.</span></p><p class='en'>The match will be broadcast live.</p></div><div class='tip'>Some verbs have a short participle used with <b>ser/estar</b>: <i>entregar → entregue, pagar → pago, ganhar → ganho, gastar → gasto, aceitar → aceito, imprimir → impresso</i>.</div>",
    },
    {
      title: 'O "se" apassivador',
      html: "<p>Very common in ads and signs. In standard Portuguese the verb agrees with the noun:</p><div class='tbl'><table><thead><tr><th>singular</th><th>plural</th></tr></thead><tbody><tr><td><span data-say>Vende-se carro.</span></td><td><span data-say>Vendem-se carros.</span></td></tr><tr><td><span data-say>Aluga-se apartamento.</span></td><td><span data-say>Alugam-se apartamentos.</span></td></tr><tr><td><span data-say>Precisa-se de garçom.</span></td><td><span data-say>Precisa-se de garçons. (with \"de\": no agreement)</span></td></tr></tbody></table></div><div class='tip'>In speech you often hear <i>Vende-se carros</i> or <i>Aqui se fala inglês</i>. For general \"people/you\" statements, Brazilians also just use <b>a gente</b> or <b>eles</b>: <i>Aqui eles cobram dez por cento.</i></div>",
    },
    {
      title: "Anúncios e avisos",
      html: "<div class='ex'><p><span class='pt' data-say>Aceitam-se cartões de crédito.</span></p><p class='en'>Credit cards accepted.</p><p><span class='pt' data-say>Proibida a entrada de animais.</span></p><p class='en'>No animals allowed.</p><p><span class='pt' data-say>Entregamos em domicílio.</span></p><p class='en'>We deliver to your home.</p><p><span class='pt' data-say>O pedido será entregue em até 40 minutos.</span></p><p class='en'>The order will be delivered within 40 minutes.</p></div>",
    },
  ],
  vocab: [
    {
      term: "o anúncio",
      gloss: "the ad",
    },
    {
      term: "o aviso",
      gloss: "the notice",
    },
    {
      term: "vender",
      gloss: "to sell",
    },
    {
      term: "alugar",
      gloss: "to rent",
    },
    {
      term: "construir",
      gloss: "to build",
    },
    {
      term: "transmitir",
      gloss: "to broadcast",
    },
    {
      term: "entregar em domicílio",
      gloss: "to deliver to the home",
    },
    {
      term: "o desconto",
      gloss: "the discount",
    },
    {
      term: "a liquidação",
      gloss: "the sale",
    },
    {
      term: "à vista",
      gloss: "paid upfront, in cash",
    },
    {
      term: "parcelado",
      gloss: "in instalments",
    },
    {
      term: "a vaga",
      gloss: "the vacancy, parking spot",
    },
    {
      term: "o síndico",
      gloss: "the building manager",
    },
    {
      term: "proibido",
      gloss: "forbidden",
    },
  ],
  exercises: [
    {
      type: "mc",
      prompt: "A casa ___ construída em 1950.",
      options: ["foi", "era", "esteve"],
      answer: 0,
    },
    {
      type: "fill",
      prompt: "Os resultados ___ (ser) divulgados amanhã.",
      answers: ["serão"],
    },
    {
      type: "fill",
      prompt: "Essas fotos foram ___ (tirar) pelo meu avô.",
      answers: ["tiradas"],
      explain: "Agreement: <i>as fotos</i> → <b>tiradas</b>.",
    },
    {
      type: "mc",
      prompt: '"___ apartamentos." (standard)',
      options: ["Aluga-se", "Alugam-se", "Alugar-se"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "O livro foi escrito ___ Jorge Amado.",
      answers: ["por"],
    },
    {
      type: "fill",
      prompt: "A carta foi escrita ___ minha mãe.",
      answers: ["pela"],
    },
    {
      type: "mc",
      prompt: '"O pedido já foi ___." (pagar)',
      options: ["pagado", "pago", "pagou"],
      answer: 1,
    },
    {
      type: "fill",
      prompt: "___ (precisar)-se de vendedores com experiência.",
      answers: [["Precisa", "precisa"]],
      explain: "With <b>de</b> the verb stays singular: <i>Precisa-se de…</i>",
    },
    {
      type: "match",
      pairs: [
        ["a liquidação", "the sale"],
        ["o desconto", "the discount"],
        ["à vista", "in cash, upfront"],
        ["parcelado", "in instalments"],
        ["o aviso", "the notice"],
        ["o síndico", "the building manager"],
      ],
    },
    {
      type: "order",
      words: ["O", "jogo", "será", "transmitido", "ao", "vivo"],
      prompt: "The match will be broadcast live.",
    },
    {
      type: "fill",
      prompt: "A ponte Rio-Niterói foi ___ (inaugurar) em 1974.",
      answers: ["inaugurada"],
    },
    {
      type: "mc",
      prompt: '"Os convites já foram ___?"',
      options: ["entregues", "entregados", "entregue"],
      answer: 0,
      explain: "Plural, short participle → <b>entregues</b>.",
    },
    {
      type: "fill",
      prompt: "___ (aceitar)-se cartões.",
      answers: [["Aceitam", "aceitam"]],
    },
    {
      type: "listen",
      intro: "Anúncios no rádio.",
      lines: [
        {
          s: "Locutor",
          t: "Atenção, atenção! Liquidação de verão na Loja Bela Vista! Tudo com até cinquenta por cento de desconto.",
        },
        {
          s: "Locutor",
          t: "Aceitam-se todos os cartões, e você pode pagar parcelado em até dez vezes sem juros.",
        },
        {
          s: "Locutora",
          t: "E mais: na Pizzaria Bella Napoli, a pizza é feita no forno a lenha e entregue em até quarenta minutos.",
        },
        {
          s: "Locutora",
          t: "Pedidos são aceitos pelo telefone ou pelo aplicativo. Precisa-se de entregadores com moto!",
        },
      ],
      questions: [
        {
          q: "Qual é o desconto máximo na Loja Bela Vista?",
          options: ["Trinta por cento.", "Cinquenta por cento.", "Setenta por cento."],
          answer: 1,
        },
        {
          q: "Em quantas vezes se pode parcelar?",
          options: ["Em até cinco vezes.", "Em até dez vezes.", "Em até doze vezes."],
          answer: 1,
        },
        {
          q: "O que a pizzaria procura?",
          options: ["Pizzaiolos.", "Garçons.", "Entregadores com moto."],
          answer: 2,
        },
      ],
    },
    {
      type: "dictation",
      text: "O prédio foi construído nos anos sessenta e foi reformado no ano passado.",
      translation: "The building was built in the sixties and was renovated last year.",
    },
  ],
};

export default lesson;
