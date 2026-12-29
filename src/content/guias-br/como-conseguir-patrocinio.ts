import type { Guia } from "@/lib/guias/tipos";

/**
 * Como conseguir patrocínio para clube esportivo (Rafael, 27/12/2026).
 *
 * El guía principal de Brasil. No es traducción del español: el
 * mercado brasileño se mueve por WhatsApp, casi todas las empresas
 * pequeñas son del Simples Nacional o MEI (sin deducción por la Lei de
 * Incentivo) y las grandes pueden usar la Lei de Incentivo, que tiene
 * su guía aparte.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - IBGE, PNAD Contínua TIC 2025 (02/07/2026): 95,3 % de los usuarios de
 *   internet hacen llamadas de voz o vídeo y 90,2 % envían mensajes por
 *   aplicaciones (sin contar el correo).
 *   https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/47408-proporcao-de-usuarios-da-internet-no-pais-ultrapassou-90-da-populacao-de-10-anos-ou-mais-em-2025
 *   https://teletime.com.br/02/07/2026/usuarios-internet-brasil-ultrapassa-90/
 * - Portal Reforma Tributária, con datos de la Receita Federal: MEI y
 *   Simples Nacional reúnen más del 90 % de las empresas.
 *   https://www.reformatributaria.com/brasil/286-das-empresas-estao-no-simples-so-230-mil-estao-no-lucro-real/
 * - Lei Complementar 222/2025 (Lei de Incentivo ao Esporte), art. 9º:
 *   la deducción es solo para empresas del lucro real.
 *   https://planalto.gov.br/ccivil_03/leis/lcp/Lcp222.htm
 */
export const comoConseguirPatrocinio: Guia = {
  slug: "como-conseguir-patrocinio-para-clube-esportivo",
  categoria: "clubes",
  titulo: "Como conseguir patrocínio para clube esportivo: guia passo a passo",
  tituloSeo: "Como conseguir patrocínio para clube esportivo: passo a passo",
  descripcion:
    "Como conseguir patrocínio para o seu clube esportivo: o que oferecer, a quais empresas pedir, como abordar pelo WhatsApp, o contrato e como renovar.",
  entradilla:
    "A maioria dos clubes de base pede patrocínio do mesmo jeito: um ofício genérico para muitas empresas, e quase ninguém responde. Funciona muito melhor oferecer algo concreto a quem já está perto do clube. Aqui está o passo a passo, do que oferecer até fazer o patrocinador voltar no ano seguinte.",
  portada: "/guias/br/como-conseguir-patrocinio.webp",
  portadaAlt: "Como conseguir patrocínio para clube esportivo: o que oferecer, a quem pedir, como abordar e como renovar",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Antes de pedir, defina o que o clube oferece e por quanto: a marca no uniforme, uma faixa no ginásio, posts nas redes, um torneio com o nome da empresa.",
    "Comece pelas empresas que já conhecem o clube: os pais dos atletas, o comércio do bairro e quem já compra ou vende para vocês.",
    "No Brasil a conversa começa no WhatsApp: mensagem curta, personalizada, com o dossiê em anexo e um pedido de 10 minutos de conversa.",
    "Feche por escrito, entregue o que prometeu e mande um relatório no fim da temporada. Empresas maiores ainda podem apoiar pela Lei de Incentivo ao Esporte.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-oferecer", antetitulo: "Passo 1", titulo: "Defina o que o clube oferece" },
    {
      tipo: "parrafo",
      texto:
        "A empresa não patrocina um clube: patrocina **o que ganha com ele**. Por isso, o primeiro passo é transformar o clube em opções concretas, cada uma com o que inclui e quanto custa. Assim o empresário consegue dizer sim sem precisar imaginar nada.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👕", titulo: "Uniforme", texto: "A marca na frente, na manga ou no short, de uma ou de todas as equipes." },
        { icono: "🏟️", titulo: "Ginásio ou campo", texto: "Faixas, placas e o nome no placar ou no alambrado." },
        { icono: "📱", titulo: "Redes sociais", texto: "Posts de agradecimento, a marca nos resultados e nos stories dos jogos." },
        { icono: "🏆", titulo: "Eventos", texto: "O nome do torneio, a entrega de medalhas, um espaço para a empresa." },
        { icono: "👨‍👩‍👧", titulo: "Famílias", texto: "Um desconto exclusivo para os sócios e as famílias do clube." },
        { icono: "📦", titulo: "Em produtos", texto: "Material, transporte, lanche ou fisioterapia em troca de visibilidade." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Ofereça várias faixas de valor",
      texto:
        "Um patrocinador master, alguns oficiais e vários apoiadores. Assim cabem desde a indústria da cidade até a padaria da esquina, e ninguém fica de fora por não poder pagar a cota mais alta. Para saber quanto pedir em cada nível, use a nossa [calculadora de patrocínio](/calculadora-patrocinio), que parte de quanto custa a temporada de vocês, e o guia [quanto cobrar de patrocínio](/guias/quanto-cobrar-de-patrocinio-esportivo).",
    },

    { tipo: "apartado", id: "a-quem-pedir", antetitulo: "Passo 2", titulo: "Escolha bem a quem pedir" },
    {
      tipo: "parrafo",
      texto:
        "As primeiras empresas a dizer sim costumam ser as que já têm relação com o clube. Faça uma lista nesta ordem:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Os pais e as mães dos atletas** que têm negócio ou trabalham em empresas da região.",
        "**O comércio do bairro** onde o clube treina: academia, padaria, farmácia, oficina, loja de material esportivo.",
        "**Quem já trabalha com o clube:** a gráfica dos uniformes, a empresa do ônibus, o restaurante depois dos jogos.",
        "**Negócios que querem falar com famílias:** escolas, clínicas, imobiliárias, autoescolas, planos de saúde.",
        "**Empresas maiores da cidade**, para cotas maiores ou para projetos pela [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes).",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Pequena empresa: patrocínio direto",
      texto:
        "MEI e empresas do Simples Nacional são mais de 90% das empresas do país, e a dedução da Lei de Incentivo ao Esporte só vale para o lucro real. Com o comércio local, ofereça patrocínio direto em troca de visibilidade, sem falar de dedução de imposto.",
    },

    { tipo: "apartado", id: "como-abordar", antetitulo: "Passo 3", titulo: "Aborde do jeito certo (no Brasil, pelo WhatsApp)" },
    {
      tipo: "parrafo",
      texto:
        "Segundo o IBGE, **90,2% de quem usa a internet no Brasil manda mensagens por aplicativo** e 95,3% faz chamadas de voz ou vídeo ([PNAD Contínua TIC 2025](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/47408-proporcao-de-usuarios-da-internet-no-pais-ultrapassou-90-da-populacao-de-10-anos-ou-mais-em-2025)). Para o comércio local, uma mensagem bem feita costuma funcionar melhor do que um e-mail formal.",
    },
    {
      tipo: "ejemplo",
      titulo: "Exemplo de primeira mensagem",
      lineas: [
        "Olá, [nome]! Aqui é o [seu nome], do [clube]. Temos [número] atletas de [esporte] treinando aqui no [bairro], muitos deles clientes de vocês.",
        "Estamos buscando empresas da região para a temporada e pensei na [empresa]: a marca de vocês no uniforme e nos posts dos jogos, que as famílias acompanham toda semana.",
        "Te mando aqui o dossiê com as opções. Posso passar aí 10 minutos esta semana para te explicar?",
      ],
    },
    {
      tipo: "error",
      titulo: "O erro mais comum",
      texto:
        "Mandar a mesma mensagem para 50 empresas, sem nome e sem dizer o que a empresa ganha. Dez mensagens personalizadas, com o dossiê e um pedido de conversa, costumam render mais do que cem genéricas.",
    },

    { tipo: "apartado", id: "dossie", antetitulo: "Passo 4", titulo: "Prepare um dossiê curto" },
    {
      tipo: "parrafo",
      texto:
        "O dossiê é o que o empresário vai olhar depois da conversa. Bastam poucas páginas: quem é o clube, quantos atletas e famílias, onde aparecem as marcas e as opções com o que inclui cada uma. Fotos reais valem mais do que texto.",
    },
    {
      tipo: "checklist",
      titulo: "O que não pode faltar no dossiê",
      elementos: [
        "Quem é o clube, em poucas linhas, e o esporte que pratica.",
        "Números: atletas, equipes, jogos por temporada e seguidores nas redes.",
        "Fotos dos uniformes, do ginásio e dos jogos.",
        "As opções de patrocínio, com o que inclui cada uma e o valor.",
        "Como falar com vocês: nome, WhatsApp e redes.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Modelo grátis",
      texto:
        "Página por página, com um exemplo e um modelo em Word para baixar: [como fazer um mídia kit para clube esportivo](/guias/como-fazer-midia-kit-para-clube-esportivo).",
    },

    { tipo: "apartado", id: "fechar", antetitulo: "Passo 5", titulo: "Feche por escrito e entregue o que prometeu" },
    {
      tipo: "parrafo",
      texto:
        "Mesmo com o comércio do bairro, coloque por escrito o que a empresa recebe, por quanto tempo, quanto paga e quando. Um contrato simples evita mal-entendidos e mostra que o clube é sério. Na dúvida sobre impostos e notas, fale com o contador do clube.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Durante a temporada:** marque a empresa nos posts, mande fotos da marca nos jogos e convide o patrocinador para um jogo.",
        "**No fim da temporada:** um relatório curto com o que foi entregue, quantos posts, quantos jogos, quantas pessoas viram a marca.",
        "**Antes da próxima temporada:** proponha a renovação com tempo, e se possível com algo a mais.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Faça tudo isso num só lugar",
      texto:
        "Na ApoyaClub você cria a página do clube com as opções de patrocínio e o valor, partindo de mais de 100 ideias. Busca negócios perto do clube, prepara um dossiê sob medida para cada empresa e acompanha o que promete a cada patrocinador para mandar o relatório no final. E tem mais ferramentas lá dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como conseguir patrocínio para um clube esportivo pequeno?",
      respuesta:
        "Comece pelas empresas que já conhecem o clube: pais dos atletas, comércio do bairro e fornecedores. Ofereça opções concretas (uniforme, faixas, redes sociais, eventos) com o que inclui cada uma e o valor, aborde com uma mensagem personalizada e mande um dossiê curto.",
    },
    {
      pregunta: "O que oferecer a um patrocinador?",
      respuesta:
        "Visibilidade e relação com as famílias: a marca no uniforme e no ginásio, posts nas redes, o nome de um torneio, um desconto exclusivo para os sócios do clube. Também é possível oferecer contrapartidas em troca de produtos ou serviços.",
    },
    {
      pregunta: "Empresa pequena pode patrocinar pela Lei de Incentivo ao Esporte?",
      respuesta:
        "Pode apoiar o clube, mas sem a dedução de imposto da lei, que só vale para empresas do lucro real. Empresas do Simples Nacional e MEI patrocinam de forma direta, em troca de visibilidade.",
    },
    {
      pregunta: "Como pedir patrocínio pelo WhatsApp?",
      respuesta:
        "Com uma mensagem curta e personalizada: quem é você, quantos atletas o clube tem, o que a empresa ganha, o dossiê em anexo e um pedido de 10 minutos de conversa. Evite mandar a mesma mensagem genérica para muitas empresas.",
    },
    {
      pregunta: "Precisa de contrato para patrocínio de clube?",
      respuesta:
        "É recomendável sempre: o que a empresa recebe, por quanto tempo, o valor e as datas de pagamento. Evita mal-entendidos e passa seriedade. Para impostos e notas fiscais, consulte o contador do clube.",
    },
  ],
  relacionadas: ["ideias-de-patrocinio-para-clubes-esportivos", "como-fazer-midia-kit-para-clube-esportivo", "lei-de-incentivo-ao-esporte-para-clubes"],
};
