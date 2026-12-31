import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: quanto custa patrocinar uma equipa de formação
 * (Rafael, 31/12/2026). Adaptada da de Espanha, não traduzida.
 *
 * Sem tabelas de preços de mercado (não há fonte fiável) e sem dados
 * fiscais de Portugal: se o clube cobra IVA ou passa recibo depende de
 * como está constituído, por isso remete-se para o contabilista. O
 * «Sabia que…?» sai do Record (13/04/2013, «Super presidente»).
 */
export const quantoCustaPatrocinarPt: Guia = {
  slug: "quanto-custa-patrocinar-uma-equipa-de-formacao",
  categoria: "empresas",
  titulo: "Quanto custa patrocinar uma equipa de formação? De que depende e como saber se é um bom preço",
  tituloSeo: "Quanto custa patrocinar uma equipa de formação? Guia para empresas",
  descripcion:
    "Quanto custa patrocinar um clube ou uma equipa de formação: de que depende o preço, o que costuma incluir, como saber se é razoável e como o negociar.",
  entradilla:
    "Quando um negócio pensa em patrocinar uma equipa, a primeira pergunta é quanto vai custar. Quase tudo o que se encontra fala de camisolas de grandes clubes e contratos milionários. No desporto de formação é outra coisa: há patrocínios à medida de um negócio pequeno. Esta guia explica de que depende o preço e como saber se o que lhe pedem é razoável.",
  portada: "/guias/pt/quanto-custa-patrocinar.webp",
  portadaAlt:
    "Capa da guia «Quanto custa patrocinar uma equipa de formação?» com o que define o preço: o que recebe, quantas pessoas veem, quanto dura e a fatura",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Não há uma tabela oficial: cada clube define o seu preço. No desporto de formação há patrocínios pensados para um negócio pequeno.",
    "O preço depende sobretudo do que recebe, de quantas pessoas o veem, de quanto tempo dura e do que custa ao clube cumpri-lo (estampar camisolas, imprimir uma lona).",
    "Pergunte sempre se o preço inclui IVA e que documento o clube passa: fatura ou recibo.",
    "Para saber se é razoável, veja quantas pessoas o veem, quantos clientes precisa para o recuperar e compare dois ou três clubes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "resposta-curta", antetitulo: "A resposta curta", titulo: "Não há tabela: cada clube define o seu preço" },
    {
      tipo: "parrafo",
      texto:
        "No desporto de formação não existe uma lista oficial de preços. Cada clube decide quanto pede conforme o que oferece e o que lhe custa cumprir, e o mesmo «logótipo na camisola» pode valer muito diferente num clube de formação de vila e num com equipa sénior e público todas as semanas. **O importante não é o preço em si, mas se o que recebe vale a pena para o seu negócio.**",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎁", titulo: "O que recebe", texto: "Não é o mesmo uma menção nas redes que a camisola da equipa principal durante a época toda." },
        { icono: "👥", titulo: "Quantas pessoas veem", texto: "Jogadores, famílias, público nos jogos e seguidores: mais pessoas, mais valor." },
        { icono: "📆", titulo: "Quanto dura", texto: "Um torneio de fim de semana custa muito menos do que estar presente dez meses." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Sabia que…?",
      texto:
        "Nos anos 80, até no FC Porto, a publicidade ainda se angariava quase porta a porta: o restaurante oferecia o jantar a quem marcasse o golo da vitória e a oficina premiava-o com um jogo de pneus novos ([Record](https://www.record.pt/especial/detalhe/super-presidente-815547)). O patrocínio começou, e continua, muito perto dos negócios do bairro.",
    },
    { tipo: "apartado", id: "o-que-define-o-preco", antetitulo: "Por dentro", titulo: "O que faz um patrocínio custar mais ou menos" },
    {
      tipo: "tabla",
      filas: [
        ["O que conta", "Custa menos se…", "Custa mais se…"],
        ["Onde aparece a sua marca", "Numa lona, nas redes ou num torneio", "Na camisola da equipa principal ou dando nome ao clube"],
        ["Quantas pessoas veem", "Uma equipa com poucos jogos em casa", "Várias equipas, formação grande e público todas as semanas"],
        ["Quanto dura", "Um evento ou alguns meses", "A época toda ou várias"],
        ["Exclusividade", "Partilha espaço com outros patrocinadores", "É o único do seu setor, ou o principal"],
        ["O que custa ao clube", "Não tem de fabricar nada", "Tem de estampar equipamentos ou imprimir lonas"],
      ],
      nota: "Parte do que paga não é lucro para o clube: estampar camisolas ou imprimir uma lona tem um custo que o clube adianta.",
    },
    { tipo: "apartado", id: "fatura", antetitulo: "Atenção", titulo: "IVA e documento: pergunte antes de fechar" },
    {
      tipo: "parrafo",
      texto:
        "Antes de fechar o preço, pergunte duas coisas: **se o valor inclui IVA** e **que documento o clube passa** (fatura ou recibo). Depende de como o clube está constituído e da forma do apoio (patrocínio ou donativo), e muda o que custa de facto à sua empresa. **Confirme com o seu contabilista.** Se for um donativo, a guia de [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes) explica como funciona.",
    },
    { tipo: "apartado", id: "e-razoavel", antetitulo: "Antes de dizer que sim", titulo: "Como saber se o preço é razoável" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Quantas pessoas o vão ver.** Peça ao clube os números em separado: jogadores, famílias, público médio por jogo e seguidores. Desconfie de um único número enorme que soma tudo.",
        "**Quantos clientes precisa para o recuperar.** Com o preço, o que gasta um cliente e a sua margem, a [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio) diz-lhe quantos clientes do clube precisa por mês para que lhe saia de graça.",
        "**Compare dois ou três clubes.** Peça as propostas com o mesmo detalhe e ponha-as lado a lado. Na guia [como escolher que clube patrocinar](/guias/como-escolher-que-clube-patrocinar) tem uma tabela para o fazer.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Exemplo"],
        ["O preço", "500 euros por uma época de 10 meses"],
        ["O que gasta um cliente", "30 euros, e fica-lhe limpo 40 %: 12 euros"],
        ["Desconto para o pessoal do clube", "10 %: menos 3 euros"],
        ["O que lhe deixa cada compra", "9 euros"],
        ["Para recuperar os 500 euros", "56 compras: uns 6 clientes do clube por mês"],
      ],
      nota: "Números de exemplo para perceber a conta, não um preço de referência. Faça a sua com a calculadora.",
    },
    { tipo: "apartado", id: "negociar", antetitulo: "Sem regatear por regatear", titulo: "Como negociar o preço" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🧾", titulo: "Peça o detalhe", texto: "Que lhe digam o que inclui cada coisa. Assim pode tirar o que não lhe interessa em vez de pedir «um desconto»." },
        { icono: "📅", titulo: "Mais tempo, melhor preço", texto: "Comprometer-se por duas épocas costuma permitir um preço melhor por ano, e dá tranquilidade ao clube." },
        { icono: "💳", titulo: "Pague em prestações", texto: "Metade ao assinar e metade a meio da época, quando já viu como o clube trabalha." },
        { icono: "🤝", titulo: "Uma parte em espécie", texto: "Material, comida para um torneio ou um serviço podem cobrir uma parte. Ponha por escrito tal como o dinheiro." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "O que importa de verdade ao clube",
      texto:
        "Para um clube de formação, uma empresa que repete todas as épocas vale mais do que uma que paga muito num ano e desaparece. Se o preço lhe parecer alto, proponha começar com algo mais pequeno e crescer se funcionar: para o clube é melhor isso do que não fechar nada.",
    },
    { tipo: "apartado", id: "sem-dinheiro", antetitulo: "Outra forma", titulo: "Patrocinar sem pôr dinheiro" },
    {
      tipo: "parrafo",
      texto:
        "Nem tudo tem de ser dinheiro. Muitos clubes aceitam **produtos ou serviços**: a loja de desporto que dá o material, o café que oferece o jantar de fim de época, a gráfica que faz as lonas ou o fisioterapeuta que dá uma palestra. Na guia de [ideias de patrocínio para o seu negócio](/guias/ideias-de-patrocinio-para-empresas-segundo-o-seu-negocio) tem exemplos para nove tipos de negócio.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros que saem caros" },
    { tipo: "error", titulo: "Escolher só pelo preço", texto: "O mais barato não serve se o público dele não são os seus clientes. Veja primeiro a quem chega o clube e depois o preço." },
    { tipo: "error", titulo: "Pagar sem saber o que recebe", texto: "Sem uma lista do que inclui, com datas, no fim da época não vai saber se foi cumprido nem se valeu a pena." },
    { tipo: "error", titulo: "Não perguntar pelo IVA e pelo documento", texto: "Pode mudar bastante o que paga. Esclareça antes de fechar o preço e peça sempre fatura ou recibo." },
    {
      tipo: "llamada",
      titulo: "Compare propostas de clubes perto de si",
      texto:
        "Na ApoyaClub os clubes mostram o que oferecem, os seus números e o preço de cada proposta, ou se é a combinar. Assim compara sem ter de pedir orçamento a um por um. Procurar é grátis e não precisa de registo.",
    },
  ],
  preguntas: [
    {
      pregunta: "Quanto custa patrocinar uma equipa de formação?",
      respuesta:
        "Não há uma tabela: cada clube define o preço conforme o que oferece, quantas pessoas o veem e quanto dura. No desporto de formação há patrocínios pensados para um negócio pequeno. Para saber se é razoável, veja a quantas pessoas chega o clube e quantos clientes precisa para o recuperar.",
    },
    {
      pregunta: "O patrocínio tem IVA?",
      respuesta:
        "Depende de como o clube está constituído e da forma do apoio. Pergunte sempre se o preço inclui IVA e que documento o clube passa, e confirme com o seu contabilista.",
    },
    {
      pregunta: "Posso patrocinar um clube sem dar dinheiro?",
      respuesta:
        "Sim. Muitos clubes aceitam produtos ou serviços: material, comida para um torneio, impressão de lonas ou uma palestra. Convém pôr por escrito tal como se fosse dinheiro.",
    },
    {
      pregunta: "Como negoceio o preço de um patrocínio?",
      respuesta:
        "Peça o detalhe do que inclui e tire o que não lhe interessa, ofereça comprometer-se por mais de uma época, proponha pagar em duas prestações ou cobrir uma parte em espécie.",
    },
  ],
  relacionadas: ["como-escolher-que-clube-patrocinar", "ideias-de-patrocinio-para-empresas-segundo-o-seu-negocio"],
};
