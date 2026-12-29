import type { Guia } from "@/lib/guias/tipos";

/**
 * Como conseguir patrocínio para um clube desportivo (Portugal; Rafael,
 * 27/12/2026). En portugués de Portugal, con datos de Portugal. No es
 * traducción de la guía de España ni de la de Brasil.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - INE, «Desporto em Números 2025»: en 2024 había 11.684 clubes y
 *   844.186 praticantes inscritos en federaciones.
 *   https://www.ine.pt/ine_novidades/Desporto_Numeros_2025/35/
 * - IPDJ, Estatísticas do Desporto 2025 (vía DN): 860.886 praticantes
 *   federados en 2025, máximo histórico.
 *   https://www.dn.pt/desporto/desporto-federado-atinge-mximo-histrico-com-mais-de-860-mil-praticantes
 * - Estatuto dos Benefícios Fiscais, art. 61.º (donativo: sin
 *   contrapartidas comerciales), según la redacción del Decreto-Lei
 *   167/2026: ver la guía de mecenato.
 */
export const comoConseguirPatrocinioPt: Guia = {
  slug: "como-conseguir-patrocinio-para-um-clube-desportivo",
  categoria: "clubes",
  titulo: "Como conseguir patrocínio para um clube desportivo: guia passo a passo",
  tituloSeo: "Como conseguir patrocínio para um clube desportivo: passo a passo",
  descripcion:
    "Como conseguir patrocinadores para o seu clube desportivo em Portugal: o que oferecer, a que empresas pedir, como abordá-las, o contrato e a renovação.",
  entradilla:
    "A maioria dos clubes pede patrocínio da mesma forma: uma carta genérica para muitas empresas, e quase ninguém responde. Resulta muito melhor oferecer algo concreto a quem já está perto do clube. Aqui está o passo a passo, do que oferecer até fazer o patrocinador voltar na época seguinte.",
  portada: "/guias/pt/como-conseguir-patrocinio.webp",
  portadaAlt: "Como conseguir patrocínio para um clube desportivo: o que oferecer, a quem pedir, como abordar e como renovar",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Antes de pedir, defina o que o clube oferece e por quanto: a marca na camisola, uma lona no pavilhão, publicações nas redes, um torneio com o nome da empresa.",
    "Comece pelas empresas que já conhecem o clube: os pais dos atletas, o comércio do bairro e quem já trabalha convosco.",
    "Escreva a cada empresa uma mensagem curta e personalizada, com o dossier e um pedido de dez minutos de conversa.",
    "Feche por escrito, cumpra o que prometeu e envie um relatório no fim da época. Se a empresa não quer publicidade, o caminho é o mecenato desportivo.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-oferecer", antetitulo: "Passo 1", titulo: "Defina o que o clube oferece" },
    {
      tipo: "parrafo",
      texto:
        "Em Portugal há mais de 11 mil clubes inscritos em federações e mais de 840 mil praticantes federados ([INE, Desporto em Números 2025](https://www.ine.pt/ine_novidades/Desporto_Numeros_2025/35/)). Para se destacar, o seu clube tem de mostrar à empresa **o que ela ganha**: opções concretas, cada uma com o que inclui e quanto custa. Assim o empresário consegue dizer que sim sem ter de imaginar nada.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👕", titulo: "Equipamentos", texto: "A marca na frente da camisola, na manga ou nos calções, de uma ou de todas as equipas." },
        { icono: "🏟️", titulo: "Pavilhão ou campo", texto: "Lonas, placas e o nome no marcador ou na vedação." },
        { icono: "📱", titulo: "Redes sociais", texto: "Publicações de agradecimento, a marca nos resultados e nas histórias dos jogos." },
        { icono: "🏆", titulo: "Eventos", texto: "O nome do torneio, a entrega de medalhas, um espaço para a empresa." },
        { icono: "👨‍👩‍👧", titulo: "Famílias", texto: "Um desconto exclusivo para os sócios e as famílias do clube." },
        { icono: "📦", titulo: "Em espécie", texto: "Material, transporte, lanches ou fisioterapia em troca de visibilidade." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Ofereça vários níveis de valor",
      texto:
        "Um patrocinador principal, alguns oficiais e vários colaboradores. Assim cabem desde a maior empresa da terra até à pastelaria da esquina. Para saber quanto pedir em cada nível, use a nossa [calculadora de patrocínio](/calculadora-patrocinio), que parte de quanto custa a vossa época, e o guia [quanto cobrar por um patrocínio](/guias/quanto-cobrar-por-um-patrocinio-desportivo).",
    },

    { tipo: "apartado", id: "a-quem-pedir", antetitulo: "Passo 2", titulo: "Escolha bem a quem pedir" },
    {
      tipo: "parrafo",
      texto: "As primeiras empresas a dizer que sim costumam ser as que já têm relação com o clube. Faça uma lista por esta ordem:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Os pais e as mães dos atletas** que têm negócio ou trabalham em empresas da zona.",
        "**O comércio do bairro** onde o clube treina: ginásio, pastelaria, farmácia, oficina, loja de desporto.",
        "**Quem já trabalha com o clube:** a gráfica dos equipamentos, a empresa do autocarro, o restaurante depois dos jogos.",
        "**Negócios que querem chegar às famílias:** escolas, clínicas, imobiliárias, escolas de condução, seguros.",
        "**As maiores empresas do concelho**, para os níveis mais altos.",
      ],
    },

    { tipo: "apartado", id: "como-abordar", antetitulo: "Passo 3", titulo: "Aborde da forma certa" },
    {
      tipo: "parrafo",
      texto:
        "Com o comércio local, uma mensagem curta e pessoal costuma resultar melhor do que uma carta formal. Diga quem é, que relação tem o clube com o negócio, proponha uma ou duas opções concretas e peça um próximo passo com data.",
    },
    {
      tipo: "ejemplo",
      titulo: "Exemplo de primeira mensagem",
      lineas: [
        "Olá, [nome]! Sou o [o seu nome], do [clube]. Temos [número] atletas de [modalidade] a treinar aqui em [localidade], muitos deles clientes vossos.",
        "Estamos à procura de empresas da zona para a próxima época e pensei na [empresa]: a vossa marca nos equipamentos e nas publicações dos jogos, que as famílias acompanham todas as semanas.",
        "Envio-lhe o dossier com as opções. Posso passar aí dez minutos esta semana para lhe explicar?",
      ],
    },
    {
      tipo: "error",
      titulo: "O erro mais comum",
      texto:
        "Enviar a mesma mensagem a 50 empresas, sem nome e sem dizer o que a empresa ganha. Dez mensagens personalizadas, com o dossier e um pedido de conversa, costumam render mais do que cem genéricas.",
    },

    { tipo: "apartado", id: "dossier", antetitulo: "Passo 4", titulo: "Prepare um dossier curto" },
    {
      tipo: "checklist",
      titulo: "O que não pode faltar no dossier",
      elementos: [
        "Quem é o clube, em poucas linhas, e a modalidade.",
        "Números verdadeiros: atletas, equipas, jogos por época e seguidores nas redes.",
        "Fotografias dos equipamentos, do pavilhão e dos jogos.",
        "As opções de patrocínio, com o que inclui cada uma e o preço.",
        "Como falar convosco: nome, telefone, email e redes.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Modelo grátis",
      texto:
        "Página a página, com um exemplo e um modelo em Word para descarregar: [como fazer um dossier de patrocínio desportivo](/guias/como-fazer-um-dossier-de-patrocinio-desportivo).",
    },

    { tipo: "apartado", id: "fechar", antetitulo: "Passo 5", titulo: "Feche por escrito e cumpra o que prometeu" },
    {
      tipo: "parrafo",
      texto:
        "Mesmo com o comércio do bairro, ponha por escrito o que a empresa recebe, durante quanto tempo, quanto paga e quando. Um contrato simples evita mal-entendidos e mostra que o clube é sério. Para as questões fiscais e de faturação, fale com o contabilista certificado do clube.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Durante a época:** identifique a empresa nas publicações, envie fotografias da marca nos jogos e convide o patrocinador para um jogo.",
        "**No fim da época:** um relatório curto com o que foi cumprido: publicações, jogos, quantas pessoas viram a marca.",
        "**Antes da época seguinte:** proponha a renovação com tempo e, se possível, com algo a mais.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "E se a empresa não quer publicidade?",
      texto:
        "Há empresas que querem apoiar o clube sem contrapartidas comerciais. Nesse caso não é patrocínio, é mecenato, e pode ter benefícios fiscais se o clube cumprir os requisitos. Explicamos em [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes).",
    },
    {
      tipo: "llamada",
      titulo: "Faça tudo isto num só sítio",
      texto:
        "Na ApoyaClub cria a página do clube com as opções de patrocínio e o preço, a partir de mais de 100 ideias. Procura negócios perto do clube, prepara um dossier à medida de cada empresa e acompanha o que promete a cada patrocinador para enviar o relatório no fim. E há mais ferramentas lá dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como conseguir patrocínio para um clube pequeno?",
      respuesta:
        "Comece pelas empresas que já conhecem o clube: pais dos atletas, comércio do bairro e fornecedores. Ofereça opções concretas (equipamentos, lonas, redes sociais, eventos) com o que inclui cada uma e o preço, aborde com uma mensagem personalizada e envie um dossier curto.",
    },
    {
      pregunta: "O que oferecer a um patrocinador?",
      respuesta:
        "Visibilidade e relação com as famílias: a marca na camisola e no pavilhão, publicações nas redes, o nome de um torneio, um desconto exclusivo para os sócios do clube. Também pode aceitar patrocínio em espécie, com produtos ou serviços de que o clube precisa.",
    },
    {
      pregunta: "Qual é a diferença entre patrocínio e mecenato?",
      respuesta:
        "No patrocínio a empresa recebe contrapartidas comerciais, como a marca na camisola. No mecenato faz um donativo sem contrapartidas comerciais e, se o clube cumprir os requisitos do Estatuto dos Benefícios Fiscais, pode ter vantagens fiscais.",
    },
    {
      pregunta: "É preciso contrato para um patrocínio?",
      respuesta:
        "É recomendável sempre: o que a empresa recebe, durante quanto tempo, o valor e as datas de pagamento. Evita mal-entendidos e transmite seriedade. Para impostos e faturação, consulte o contabilista certificado do clube.",
    },
  ],
  relacionadas: ["ideias-de-patrocinio-para-clubes-desportivos", "como-fazer-um-dossier-de-patrocinio-desportivo", "mecenato-desportivo-donativos-clubes"],
};
