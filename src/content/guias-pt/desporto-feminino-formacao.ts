import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: patrocinar o desporto feminino de formação
 * (Rafael, 1/1/2027). Adaptada da de Espanha, não traduzida.
 *
 * Fontes (1/1/2027): ficha da OMS Europa (84,7% das raparigas e 77,6%
 * dos rapazes adolescentes abaixo da atividade recomendada); Iberdrola
 * (deu nome à liga feminina de futebol de Espanha em agosto de 2016 e,
 * desde 2024, patrocina também a federação portuguesa; hoje apoia mais
 * de 800 mil desportistas de 35 federações).
 * Sem dados de licenças de Portugal: não encontrei uma fonte oficial
 * recente por sexo, por isso não há número.
 */
export const desportoFemininoFormacaoPt: Guia = {
  slug: "patrocinar-desporto-feminino-de-formacao",
  categoria: "empresas",
  titulo: "Patrocinar o desporto feminino de formação: porquê agora e como o fazer bem",
  tituloSeo: "Patrocinar desporto feminino de formação: guia para empresas",
  descripcion:
    "Porque patrocinar uma equipa feminina de formação: o que pode patrocinar, como o fazer com respeito e que erros evitar. Com exemplos e fontes.",
  entradilla:
    "No desporto de formação, as equipas de raparigas costumam ser as que têm menos apoio: menos equipas, menos patrocinadores e menos dinheiro para viagens ou equipamentos. Para uma empresa é uma oportunidade de ajudar onde mais se nota e de a sua marca se destacar. Esta guia explica porque é um bom momento e como o fazer bem.",
  portada: "/guias/pt/desporto-feminino.webp",
  portadaAlt:
    "Capa da guia «Patrocinar o desporto feminino de formação» com o que uma empresa pode patrocinar: equipamentos, inscrições, um torneio e treinadoras",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "As raparigas mexem-se menos do que os rapazes e as equipas femininas costumam ter menos apoio: a sua ajuda nota-se mais.",
    "Pode patrocinar o que mais custa manter: equipamentos, inscrições, viagens, um torneio de raparigas ou a formação de treinadoras.",
    "Trate a equipa feminina como a masculina: mesmas condições, mesmos conteúdos e nada de a tratar como caridade.",
    "Comprometa-se pelo menos uma época e peça números simples, como quantas raparigas jogam, para o poder contar.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "porque", antetitulo: "Os dados", titulo: "Porque é que o desporto feminino de formação precisa de apoio" },
    {
      tipo: "parrafo",
      texto:
        "Começa cedo: segundo a OMS, **84,7% das raparigas adolescentes não chegam à atividade física recomendada**, contra 77,6% dos rapazes ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Uma equipa de raparigas que treina e compete todas as semanas ajuda precisamente aí. E, em muitos clubes, é a equipa com menos patrocinadores.",
    },
    {
      tipo: "consejo",
      titulo: "Sabia que…?",
      texto:
        "Em agosto de 2016 a Iberdrola deu o seu nome à liga de futebol feminino de Espanha ([Iberdrola](https://www.iberdrola.com/te-interesa/lifestyle/ligas-futbol-femenino-2017-2018)), e desde 2024 patrocina também a federação portuguesa ([Iberdrola](https://www.iberdrola.com/conocenos/deporte-femenino/futbol-femenino)). Hoje apoia mais de 800 mil desportistas de 35 federações e dá nome a mais de 100 competições ([Iberdrola](https://www.iberdrola.com/sala-comunicacion/noticias/detalle/iberdrola-renueva-su-impulso-al-futbol-femenino-hasta-2030)). Começou por uma liga.",
    },
    { tipo: "apartado", id: "porque-lhe-convem", antetitulo: "Para a sua empresa", titulo: "Porque lhe convém" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "✨", titulo: "A sua marca destaca-se", texto: "Em muitos clubes a equipa feminina tem poucos patrocinadores ou nenhum: a sua marca não se perde entre outras." },
        { icono: "👨‍👩‍👧", titulo: "Chega às famílias", texto: "Por trás de cada atleta há pais, mães, avós e amigos que vão aos jogos e o veem." },
        { icono: "🤝", titulo: "Uma mensagem coerente", texto: "Apoiar a igualdade com algo concreto, no seu bairro, entende-se e lembra-se melhor do que um anúncio." },
      ],
    },
    { tipo: "apartado", id: "o-que-patrocinar", antetitulo: "Ideias concretas", titulo: "O que pode patrocinar" },
    {
      tipo: "tabla",
      filas: [
        ["O quê", "Porque ajuda", "O que recebe"],
        ["Os equipamentos da equipa", "Um equipamento próprio dá identidade de equipa", "O seu logótipo na camisola que usam todo o ano"],
        ["As inscrições", "É o que faz uma equipa existir ou não", "O seu nome associado a a equipa poder competir"],
        ["As viagens", "Os jogos fora são das maiores despesas", "A sua marca nas fotos e vídeos de cada saída"],
        ["Um torneio de raparigas", "Dá visibilidade e atrai mais miúdas", "O nome do torneio, lonas e redes"],
        ["A formação de treinadoras", "Prepara quem vai treinar as próximas equipas de raparigas", "Um apoio que o clube conta na sua página e no dossier"],
        ["Um dia de «traz uma amiga»", "É assim que muitas miúdas entram num desporto", "A sua marca no dia e na divulgação"],
      ],
      nota: "Pergunte ao clube o que lhe falta de verdade. O que uma equipa de raparigas mais precisa nem sempre é o mesmo que uma de rapazes.",
    },
    { tipo: "apartado", id: "fazer-bem", antetitulo: "Com respeito", titulo: "Como o fazer bem" },
    {
      tipo: "checklist",
      titulo: "Antes de assinar",
      elementos: [
        "As mesmas condições que teria com uma equipa masculina: o mesmo tipo de visibilidade e o mesmo trato",
        "Os conteúdos falam do desporto: jogos, esforço, resultados, não do aspeto das atletas",
        "Se forem menores, o clube precisa da autorização dos pais ou tutores para fotos e vídeos",
        "Pelo menos uma época inteira: uma equipa não se monta nem se mantém em três meses",
        "Números simples para o fim: quantas raparigas jogam e quantas havia antes",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Se quiser que o seu apoio faça parte da responsabilidade social da sua empresa, a guia de [responsabilidade social e desporto de formação](/guias/responsabilidade-social-desporto-de-formacao) explica como o medir e contar. E se preferir dar material ou um serviço em vez de dinheiro, veja o [patrocínio em espécie](/guias/patrocinio-em-especie-produtos-ou-servicos).",
    },
    {
      tipo: "llamada",
      titulo: "Encontre clubes com equipa feminina perto de si",
      texto:
        "No ApoyaClub cada clube mostra as suas equipas, também as femininas, com o escalão, e o que oferece às empresas com o seu preço. Assim vê quem pode apoiar. Procurar é grátis e não é preciso registar-se.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros a evitar" },
    {
      tipo: "error",
      titulo: "Tratar como caridade",
      texto: "Uma equipa feminina não é uma obra de beneficência: compete, treina e tem o seu público. Trate-o como um patrocínio normal, com o que dá e o que recebe.",
    },
    {
      tipo: "error",
      titulo: "Olhar para a imagem e não para o desporto",
      texto: "Os conteúdos que falam do aspeto das atletas e não de como jogam fazem mal à equipa e à sua marca.",
    },
    {
      tipo: "error",
      titulo: "Um ano e acabou",
      texto: "Se a equipa se habitua aos seus equipamentos ou viagens e desaparecem de repente, pode ficar sem competir. Avise com tempo se não for continuar.",
    },
  ],
  preguntas: [
    {
      pregunta: "Porquê patrocinar uma equipa feminina de formação?",
      respuesta:
        "Porque costuma ter menos apoio: a sua ajuda nota-se mais, a sua marca destaca-se entre menos patrocinadores e chega às famílias das atletas.",
    },
    {
      pregunta: "O que se pode patrocinar numa equipa feminina?",
      respuesta:
        "O que mais custa manter: equipamentos, inscrições, viagens, um torneio de raparigas, a formação de treinadoras ou um dia para novas miúdas experimentarem o desporto.",
    },
    {
      pregunta: "Custa o mesmo que patrocinar uma equipa masculina?",
      respuesta:
        "Cada clube define o seu preço conforme o que oferece e a quantas pessoas chega. Pergunte o mesmo que a qualquer equipa: o que inclui, quantas pessoas o veem e quanto dura.",
    },
  ],
  relacionadas: [
    "responsabilidade-social-desporto-de-formacao",
    "quanto-custa-patrocinar-uma-equipa-de-formacao",
    "como-escolher-que-clube-patrocinar",
  ],
};
