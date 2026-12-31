import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: quanto custa patrocinar um time de base (Rafael,
 * 31/12/2026). Adaptada da de Espanha, não traduzida.
 *
 * Sem tabela de preços de mercado (não há fonte confiável) e sem dados
 * fiscais do Brasil: nota fiscal, recibo e tributos dependem de como o
 * clube está constituído e do regime da empresa, por isso remete ao
 * contador. Valores do exemplo em «reais» escrito, sem o símbolo. O
 * «Você sabia?» do Democrata de Sete Lagoas sai do Propmark e do 90min.
 */
export const quantoCustaPatrocinarBr: Guia = {
  slug: "quanto-custa-patrocinar-um-time-de-base",
  categoria: "empresas",
  titulo: "Quanto custa patrocinar um time de base? Do que depende e como saber se é um bom preço",
  tituloSeo: "Quanto custa patrocinar um time de base? Guia para empresas",
  descripcion:
    "Quanto custa patrocinar um clube ou time esportivo de base: do que depende o valor, o que costuma incluir, como saber se é razoável e como negociar.",
  entradilla:
    "Quando um negócio pensa em patrocinar um time, a primeira pergunta é quanto vai custar. Quase tudo o que se encontra fala de camisas de grandes clubes e contratos milionários. No esporte de base é outra coisa: há patrocínios do tamanho de um negócio pequeno. Este guia explica do que depende o valor e como saber se o que pedem para você é razoável.",
  portada: "/guias/br/quanto-custa-patrocinar.webp",
  portadaAlt:
    "Capa do guia «Quanto custa patrocinar um time de base?» com o que define o valor: o que você recebe, quantas pessoas veem, quanto dura e a nota fiscal",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Não há tabela oficial: cada clube define o seu valor. No esporte de base há patrocínios pensados para um negócio pequeno.",
    "O valor depende principalmente do que você recebe, de quantas pessoas veem, de quanto tempo dura e do que custa para o clube cumprir (estampar camisas, imprimir uma faixa).",
    "Pergunte sempre se o valor inclui tributos e qual documento o clube emite: nota fiscal ou recibo.",
    "Para saber se é razoável, veja quantas pessoas veem, quantos clientes você precisa para recuperar e compare dois ou três clubes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "resposta-curta", antetitulo: "A resposta curta", titulo: "Não há tabela: cada clube define o seu valor" },
    {
      tipo: "parrafo",
      texto:
        "No esporte de base não existe uma lista oficial de preços. Cada clube decide quanto pede de acordo com o que oferece e o que custa para ele cumprir, e o mesmo «logo na camisa» pode valer muito diferente em uma escolinha de bairro e em um clube com time principal e público toda semana. **O importante não é o valor em si, mas se o que você recebe vale a pena para o seu negócio.**",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎁", titulo: "O que você recebe", texto: "Não é a mesma coisa uma menção nas redes e a camisa do time principal durante a temporada inteira." },
        { icono: "👥", titulo: "Quantas pessoas veem", texto: "Jogadores, famílias, público nos jogos e seguidores: mais gente, mais valor." },
        { icono: "📆", titulo: "Quanto dura", texto: "Um torneio de fim de semana custa muito menos do que estar presente a temporada toda." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Você sabia?",
      texto:
        "O primeiro clube brasileiro a estampar uma marca na camisa não foi um gigante: foi o modesto Democrata de Sete Lagoas, em Minas Gerais, nos anos 80 ([90min](https://www.90min.com/pt-BR/posts/os-6-patrocinios-mais-iconicos-da-historia-do-futebol-brasileiro)). No começo, a publicidade só era permitida nas costas, em cima do número; a frente da camisa foi liberada em 1983 ([Propmark](https://propmark.com.br/anunciantes/acao-da-consul-em-camisa-do-juventus-gera-pr-dizem-especialistas/)). O patrocínio no Brasil começou num clube do interior.",
    },
    { tipo: "apartado", id: "o-que-define-o-valor", antetitulo: "Por dentro", titulo: "O que faz um patrocínio custar mais ou menos" },
    {
      tipo: "tabla",
      filas: [
        ["O que conta", "Custa menos se…", "Custa mais se…"],
        ["Onde a sua marca aparece", "Numa faixa, nas redes ou num torneio", "Na camisa do time principal ou dando nome ao clube"],
        ["Quantas pessoas veem", "Um time com poucos jogos em casa", "Várias equipes, base grande e público toda semana"],
        ["Quanto dura", "Um evento ou alguns meses", "A temporada inteira ou várias"],
        ["Exclusividade", "Você divide espaço com outros patrocinadores", "Você é o único do seu ramo, ou o principal"],
        ["O que custa para o clube", "Não precisa produzir nada", "Precisa estampar uniformes ou imprimir faixas"],
      ],
      nota: "Parte do que você paga não é lucro para o clube: estampar camisas ou imprimir uma faixa tem um custo que o clube adianta.",
    },
    { tipo: "apartado", id: "nota-fiscal", antetitulo: "Atenção", titulo: "Tributos e documento: pergunte antes de fechar" },
    {
      tipo: "parrafo",
      texto:
        "Antes de fechar o valor, pergunte duas coisas: **se o valor inclui tributos** e **qual documento o clube emite** (nota fiscal ou recibo). Depende de como o clube está constituído e da forma do apoio (patrocínio, doação ou projeto da Lei de Incentivo), e muda o que de fato custa para a sua empresa. **Confirme com o seu contador.** Se for por um projeto incentivado, o guia da [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes) explica como funciona.",
    },
    { tipo: "apartado", id: "e-razoavel", antetitulo: "Antes de dizer sim", titulo: "Como saber se o valor é razoável" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Quantas pessoas vão ver.** Peça ao clube os números separados: jogadores, famílias, público médio por jogo e seguidores. Desconfie de um único número enorme que soma tudo.",
        "**Quantos clientes você precisa para recuperar.** Com o valor, o que um cliente gasta e a sua margem, a [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio) diz quantos clientes do clube você precisa por mês para o patrocínio sair de graça.",
        "**Compare dois ou três clubes.** Peça as propostas com o mesmo detalhe e coloque uma ao lado da outra. No guia [como escolher qual clube patrocinar](/guias/como-escolher-qual-clube-patrocinar) tem uma tabela para isso.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Exemplo"],
        ["O valor", "1.500 reais por uma temporada de 10 meses"],
        ["O que um cliente gasta", "60 reais, e sobram limpos 40 %: 24 reais"],
        ["Desconto para o pessoal do clube", "10 %: 6 reais a menos"],
        ["O que cada compra deixa", "18 reais"],
        ["Para recuperar os 1.500 reais", "84 compras: uns 9 clientes do clube por mês"],
      ],
      nota: "Números de exemplo para entender a conta, não um preço de referência. Faça a sua com a calculadora.",
    },
    { tipo: "apartado", id: "negociar", antetitulo: "Sem pechinchar à toa", titulo: "Como negociar o valor" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🧾", titulo: "Peça o detalhe", texto: "Que digam o que inclui cada coisa. Assim você tira o que não interessa em vez de pedir «um desconto»." },
        { icono: "📅", titulo: "Mais tempo, melhor preço", texto: "Fechar por duas temporadas costuma permitir um valor melhor por ano, e dá tranquilidade ao clube." },
        { icono: "💳", titulo: "Pague em parcelas", texto: "Metade na assinatura e metade no meio da temporada, quando você já viu como o clube trabalha." },
        { icono: "🤝", titulo: "Uma parte em permuta", texto: "Material, comida para um torneio ou um serviço podem cobrir uma parte. Coloque por escrito do mesmo jeito que o dinheiro." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "O que de verdade importa para o clube",
      texto:
        "Para um clube de base, uma empresa que renova toda temporada vale mais do que uma que paga muito num ano e some. Se o valor estiver alto para você, proponha começar com algo menor e crescer se funcionar: para o clube é melhor isso do que não fechar nada.",
    },
    { tipo: "apartado", id: "sem-dinheiro", antetitulo: "Outro jeito", titulo: "Patrocinar sem colocar dinheiro" },
    {
      tipo: "parrafo",
      texto:
        "Nem tudo precisa ser dinheiro. Muitos clubes aceitam **permuta de produtos ou serviços**: a loja de esportes que fornece o material, o bar que oferece a confraternização de fim de temporada, a gráfica que faz as faixas ou o fisioterapeuta que dá uma palestra. No guia de [ideias de patrocínio para o seu negócio](/guias/ideias-de-patrocinio-para-empresas-de-acordo-com-o-seu-negocio) tem exemplos para nove tipos de negócio.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros que saem caro" },
    { tipo: "error", titulo: "Escolher só pelo preço", texto: "O mais barato não serve se o público dele não são os seus clientes. Veja primeiro quem o clube alcança e depois o valor." },
    { tipo: "error", titulo: "Pagar sem saber o que recebe", texto: "Sem uma lista do que inclui, com datas, no fim da temporada você não vai saber se foi cumprido nem se valeu a pena." },
    { tipo: "error", titulo: "Não perguntar pelos tributos e pelo documento", texto: "Pode mudar bastante o que você paga. Esclareça antes de fechar o valor e peça sempre nota fiscal ou recibo." },
    {
      tipo: "llamada",
      titulo: "Compare propostas de clubes perto de você",
      texto:
        "Na ApoyaClub os clubes mostram o que oferecem, os seus números e o valor de cada proposta, ou se é a combinar. Assim você compara sem pedir orçamento um por um. Procurar é grátis e não precisa de cadastro.",
    },
  ],
  preguntas: [
    {
      pregunta: "Quanto custa patrocinar um time de base?",
      respuesta:
        "Não há tabela: cada clube define o valor de acordo com o que oferece, quantas pessoas veem e quanto dura. No esporte de base há patrocínios pensados para um negócio pequeno. Para saber se é razoável, veja quantas pessoas o clube alcança e quantos clientes você precisa para recuperar.",
    },
    {
      pregunta: "O clube emite nota fiscal do patrocínio?",
      respuesta:
        "Depende de como o clube está constituído e da forma do apoio. Pergunte sempre qual documento ele emite e se o valor inclui tributos, e confirme com o seu contador.",
    },
    {
      pregunta: "Dá para patrocinar um clube sem dar dinheiro?",
      respuesta:
        "Sim. Muitos clubes aceitam permuta: material, comida para um torneio, impressão de faixas ou uma palestra. Vale colocar por escrito do mesmo jeito que se fosse dinheiro.",
    },
    {
      pregunta: "Como negociar o valor de um patrocínio?",
      respuesta:
        "Peça o detalhe do que inclui e tire o que não interessa, ofereça fechar por mais de uma temporada, proponha pagar em duas parcelas ou cobrir uma parte em permuta.",
    },
  ],
  relacionadas: ["como-escolher-qual-clube-patrocinar", "ideias-de-patrocinio-para-empresas-de-acordo-com-o-seu-negocio"],
};
