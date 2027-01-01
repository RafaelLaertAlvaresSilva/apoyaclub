import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: patrocinar o esporte feminino de base (Rafael,
 * 1/1/2027). Adaptada da de Espanha, não traduzida.
 *
 * Fontes (1/1/2027): ficha da OMS Europa (84,7% das meninas e 77,6% dos
 * meninos adolescentes abaixo da atividade recomendada); Agência Gov
 * (17/5/2024: o Brasil vai sediar a Copa do Mundo Feminina de 2027, a
 * primeira na América do Sul). Sem dados de federados por sexo do
 * Brasil: não encontrei uma fonte oficial recente, por isso não há
 * número.
 */
export const esporteFemininoDeBaseBr: Guia = {
  slug: "patrocinar-esporte-feminino-de-base",
  categoria: "empresas",
  titulo: "Patrocinar o esporte feminino de base: por que agora e como fazer direito",
  tituloSeo: "Patrocinar esporte feminino de base: guia para empresas",
  descripcion:
    "Por que patrocinar um time feminino de base no ano da Copa do Mundo no Brasil: o que patrocinar, como fazer com respeito e que erros evitar. Com fontes.",
  entradilla:
    "No esporte de base, os times de meninas costumam ser os que têm menos apoio: menos times, menos patrocinadores e menos dinheiro para viagens ou uniformes. Para uma empresa é uma oportunidade de ajudar onde mais faz diferença e de a marca se destacar. E 2027 é um ano especial: a Copa do Mundo Feminina é no Brasil. Este guia explica como fazer direito.",
  portada: "/guias/br/esporte-feminino.webp",
  portadaAlt:
    "Capa do guia «Patrocinar o esporte feminino de base» com o que uma empresa pode patrocinar: uniformes, inscrições, um torneio e treinadoras",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "As meninas se mexem menos que os meninos e os times femininos costumam ter menos apoio: sua ajuda faz mais diferença.",
    "Em 2027 o Brasil recebe a Copa do Mundo Feminina, a primeira na América do Sul: um ano especial para o futebol feminino.",
    "Trate o time feminino igual ao masculino: mesmas condições, mesmo conteúdo e nada de tratar como caridade.",
    "Comprometa-se pelo menos uma temporada e peça números simples, como quantas meninas jogam, para poder divulgar.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "por-que", antetitulo: "Os dados", titulo: "Por que o esporte feminino de base precisa de apoio" },
    {
      tipo: "parrafo",
      texto:
        "Começa cedo: segundo a OMS, **84,7% das meninas adolescentes não chegam à atividade física recomendada**, contra 77,6% dos meninos ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Um time de meninas que treina e joga toda semana ajuda exatamente aí. E, em muitos clubes, é o time com menos patrocinadores.",
    },
    {
      tipo: "consejo",
      titulo: "Você sabia?",
      texto:
        "Em maio de 2024 o Congresso da Fifa escolheu o Brasil para sediar a Copa do Mundo Feminina de 2027, a décima edição e a primeira na América do Sul ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202405/a-copa-do-mundo-feminina-de-futebol-2027-vai-ser-no-brasil-1)). Um bom ano para a sua marca estar ao lado do time de meninas do bairro.",
    },
    { tipo: "apartado", id: "por-que-vale", antetitulo: "Para a sua empresa", titulo: "Por que vale a pena para o seu negócio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "✨", titulo: "Sua marca se destaca", texto: "Em muitos clubes o time feminino tem poucos patrocinadores ou nenhum: sua marca não se perde no meio de outras." },
        { icono: "👨‍👩‍👧", titulo: "Você chega às famílias", texto: "Por trás de cada atleta há pais, mães, avós e amigos que vão aos jogos e veem você." },
        { icono: "🤝", titulo: "Uma mensagem coerente", texto: "Apoiar a igualdade com algo concreto, no seu bairro, é entendido e lembrado melhor do que um anúncio." },
      ],
    },
    { tipo: "apartado", id: "o-que-patrocinar", antetitulo: "Ideias concretas", titulo: "O que você pode patrocinar" },
    {
      tipo: "tabla",
      filas: [
        ["O quê", "Por que ajuda", "O que você recebe"],
        ["Os uniformes do time", "Um uniforme próprio dá identidade de time", "Sua marca na camisa que elas usam o ano todo"],
        ["As inscrições", "É o que faz um time existir ou não", "Seu nome ligado a o time poder competir"],
        ["As viagens", "Os jogos fora estão entre os maiores gastos", "Sua marca nas fotos e vídeos de cada viagem"],
        ["Um torneio de meninas", "Dá visibilidade e atrai mais meninas", "O nome do torneio, faixas e redes"],
        ["A formação de treinadoras", "Prepara quem vai treinar os próximos times de meninas", "Um apoio que o clube conta na página e no mídia kit"],
        ["Um dia de «traga uma amiga»", "É assim que muitas meninas entram num esporte", "Sua marca no dia e na divulgação"],
      ],
      nota: "Pergunte ao clube o que falta de verdade. O que um time de meninas mais precisa nem sempre é o mesmo que um de meninos.",
    },
    { tipo: "apartado", id: "fazer-direito", antetitulo: "Com respeito", titulo: "Como fazer direito" },
    {
      tipo: "checklist",
      titulo: "Antes de assinar",
      elementos: [
        "As mesmas condições que você teria com um time masculino: o mesmo tipo de visibilidade e o mesmo tratamento",
        "O conteúdo fala do esporte: jogos, esforço, resultados, não da aparência das atletas",
        "Se forem menores, o clube precisa da autorização dos pais ou responsáveis para fotos e vídeos",
        "Pelo menos uma temporada inteira: um time não se monta nem se mantém em três meses",
        "Números simples para o fim: quantas meninas jogam e quantas havia antes",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Se quiser que o seu apoio faça parte da responsabilidade social da empresa, o guia de [responsabilidade social e esporte de base](/guias/responsabilidade-social-empresas-esporte-de-base) explica como medir e divulgar. E se preferir oferecer material ou um serviço em vez de dinheiro, veja o [patrocínio por permuta](/guias/patrocinio-em-produtos-ou-servicos-permuta).",
    },
    {
      tipo: "llamada",
      titulo: "Encontre clubes com time feminino perto de você",
      texto:
        "No ApoyaClub cada clube mostra seus times, também os femininos, com a categoria, e o que oferece às empresas com o preço. Assim você vê quem pode apoiar. Buscar é grátis e não precisa se cadastrar.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros para evitar" },
    {
      tipo: "error",
      titulo: "Tratar como caridade",
      texto: "Um time feminino não é uma obra de caridade: compete, treina e tem o seu público. Trate como um patrocínio normal, com o que você dá e o que recebe.",
    },
    {
      tipo: "error",
      titulo: "Olhar a aparência e não o esporte",
      texto: "Conteúdo que fala da aparência das atletas e não de como elas jogam prejudica o time e a sua marca.",
    },
    {
      tipo: "error",
      titulo: "Um ano e pronto",
      texto: "Se o time se acostuma com seus uniformes ou suas viagens e eles somem de repente, pode ficar sem competir. Avise com antecedência se não for continuar.",
    },
  ],
  preguntas: [
    {
      pregunta: "Por que patrocinar um time feminino de base?",
      respuesta:
        "Porque costuma ter menos apoio: sua ajuda faz mais diferença, sua marca se destaca entre menos patrocinadores e você chega às famílias das atletas. E em 2027 a Copa do Mundo Feminina é no Brasil.",
    },
    {
      pregunta: "O que dá para patrocinar num time feminino?",
      respuesta:
        "O que mais custa manter: uniformes, inscrições, viagens, um torneio de meninas, a formação de treinadoras ou um dia para novas meninas experimentarem o esporte.",
    },
    {
      pregunta: "Custa o mesmo que patrocinar um time masculino?",
      respuesta:
        "Cada clube define o seu preço conforme o que oferece e quantas pessoas alcança. Pergunte o mesmo que perguntaria a qualquer time: o que inclui, quantas pessoas veem e quanto tempo dura.",
    },
  ],
  relacionadas: [
    "responsabilidade-social-empresas-esporte-de-base",
    "quanto-custa-patrocinar-um-time-de-base",
    "como-escolher-qual-clube-patrocinar",
  ],
};
