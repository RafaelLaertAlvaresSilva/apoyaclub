import type { Nivel } from "./calculadora-patrocinio";

/**
 * La calculadora existe en español (España), portugués de Portugal y
 * portugués de Brasil. Portugal, en euros como España (Rafael,
 * 27/12/2026).
 */
export type IdiomaCalculadora = "es" | "pt" | "br";

export function hayCalculadoraEn(idioma: string): idioma is IdiomaCalculadora {
  return idioma === "es" || idioma === "pt" || idioma === "br";
}

type Textos = {
  intl: string;
  moneda: "EUR" | "BRL";
  metaTitulo: string;
  metaDescripcion: string;
  etiqueta: string;
  titulo: string;
  entradilla: string;
  gratis: string;
  paso1: string;
  paso1Ayuda: string;
  gastos: { id: string; texto: string }[];
  paso2: string;
  paso2Ayuda: string;
  ingresos: { id: string; texto: string }[];
  paso3: string;
  paso3Ayuda: string;
  cubrir: string;
  cuantos: string;
  partePct: string;
  niveles: Record<Nivel, { nombre: string; ejemplo: string; incluye: string[] }>;
  resultado: string;
  totalGastos: string;
  totalIngresos: string;
  falta: string;
  objetivo: string;
  porPatrocinador: string;
  patrocinadores: (n: number) => string;
  sinFalta: string;
  vacio: string;
  nota: string;
  redondeo: string;
  queIncluir: string;
  ctaTitulo: string;
  ctaTexto: string;
  ctaBoton: (campana: boolean) => string;
  comoFunciona: string;
  explicacion: string[];
  sigueLeyendo: string;
  guias: { href: string; texto: string }[];
  ponerAcero: string;
};

export const TEXTOS_CALCULADORA: Record<IdiomaCalculadora, Textos> = {
  es: {
    intl: "es-ES",
    moneda: "EUR",
    metaTitulo: "Calculadora de patrocinio deportivo: cuánto pedir a cada patrocinador",
    metaDescripcion:
      "Calculadora gratuita para clubes: pon lo que cuesta tu temporada y lo que ya ingresas, y descubre cuánto pedir al patrocinador principal, a los oficiales y a los colaboradores.",
    etiqueta: "Herramienta gratuita",
    titulo: "¿Cuánto pido a cada patrocinador?",
    entradilla:
      "Pon lo que cuesta tu temporada y lo que ya tienes. La calculadora reparte lo que falta entre un patrocinador principal, varios oficiales y colaboradores, para que cada empresa sepa qué se le pide y qué recibe.",
    gratis: "Gratis, sin registrarte y sin guardar ningún dato.",
    paso1: "1. Lo que cuesta la temporada",
    paso1Ayuda: "En euros. Deja en blanco lo que no tengáis.",
    gastos: [
      { id: "licencias", texto: "Fichas, licencias e inscripciones" },
      { id: "equipaciones", texto: "Equipaciones y material" },
      { id: "desplazamientos", texto: "Desplazamientos" },
      { id: "arbitrajes", texto: "Arbitrajes" },
      { id: "instalaciones", texto: "Alquiler de instalaciones" },
      { id: "entrenadores", texto: "Entrenadores y monitores" },
      { id: "otros", texto: "Otros gastos" },
    ],
    paso2: "2. Lo que ya tenéis",
    paso2Ayuda: "Lo que entra sin patrocinadores.",
    ingresos: [
      { id: "cuotas", texto: "Cuotas de socios y familias" },
      { id: "subvenciones", texto: "Subvenciones" },
      { id: "otrosIngresos", texto: "Otros ingresos (lotería, bar, eventos)" },
    ],
    paso3: "3. Cómo lo queréis repartir",
    paso3Ayuda: "Puedes cambiar cuántos patrocinadores quieres de cada tipo y qué parte pone cada nivel.",
    cubrir: "Parte de lo que falta que queréis cubrir con patrocinio",
    cuantos: "Cuántos",
    partePct: "Parte del total (%)",
    niveles: {
      principal: {
        nombre: "Patrocinador principal",
        ejemplo: "Una sola empresa, la más visible.",
        incluye: ["Su marca en el pecho de la camiseta", "El nombre de un torneo o del club en las redes", "Una lona en el sitio más visible"],
      },
      oficial: {
        nombre: "Patrocinadores oficiales",
        ejemplo: "Pocas empresas, con buen sitio.",
        incluye: ["Su marca en la manga o la espalda", "Una lona en la instalación", "Publicaciones en las redes del club"],
      },
      colaborador: {
        nombre: "Colaboradores",
        ejemplo: "Comercios del barrio, cuotas pequeñas.",
        incluye: ["Su logo en la web y en las redes", "Un descuento para las familias del club", "Su nombre en el cartel de los torneos"],
      },
    },
    resultado: "Lo que pediría a cada uno",
    totalGastos: "Gastos de la temporada",
    totalIngresos: "Lo que ya tenéis",
    falta: "Lo que falta",
    objetivo: "Objetivo con patrocinio",
    porPatrocinador: "por patrocinador",
    patrocinadores: (n) => (n === 1 ? "1 patrocinador" : `${n} patrocinadores`),
    sinFalta: "Con lo que ya tenéis, la temporada está cubierta. Los patrocinadores os servirían para crecer: más equipos, mejor material o un torneo.",
    vacio: "Pon al menos un gasto para ver el resultado.",
    nota: "Es un punto de partida con vuestros números, no un precio de mercado. Ajustadlo a lo que pueden pagar las empresas de vuestra zona y a lo que de verdad podéis ofrecer.",
    redondeo: "Los precios se redondean hacia arriba para que sean fáciles de decir.",
    queIncluir: "Qué puede incluir",
    ctaTitulo: "Pon estas opciones en la página de tu club",
    ctaTexto:
      "En ApoyaClub cada opción es una oportunidad con lo que incluye y su precio. Las empresas de tu zona la ven y te escriben, y tú preparas un dossier a medida de cada una. Y hay más herramientas dentro.",
    ctaBoton: (c) => (c ? "Crea tu página: 6 meses gratis" : "Crea tu página: 1 mes gratis"),
    comoFunciona: "Cómo funciona la calculadora",
    explicacion: [
      "Suma lo que cuesta la temporada y le resta lo que ya entra sin patrocinadores: cuotas, subvenciones y otros ingresos. Eso es lo que falta.",
      "De lo que falta, coge la parte que queréis cubrir con patrocinio y la reparte entre tres niveles. Para empezar propone 40 % el principal, 35 % los oficiales y 25 % los colaboradores, pero lo podéis cambiar.",
      "Divide lo de cada nivel entre el número de patrocinadores y redondea hacia arriba. No usa precios de otros clubes: solo vuestros números.",
    ],
    sigueLeyendo: "Para ponerlo en práctica",
    guias: [
      { href: "/guias/como-conseguir-patrocinadores-para-un-club-deportivo", texto: "Cómo conseguir patrocinadores para un club deportivo" },
      { href: "/guias/ideas-de-patrocinio-para-clubes-deportivos", texto: "Más de 100 ideas de patrocinio" },
      { href: "/guias/como-hacer-un-dossier-de-patrocinio-deportivo", texto: "Cómo hacer un dossier de patrocinio" },
    ],
    ponerAcero: "Empezar de nuevo",
  },
  pt: {
    intl: "pt-PT",
    moneda: "EUR",
    metaTitulo: "Calculadora de patrocínio desportivo: quanto pedir a cada patrocinador",
    metaDescripcion:
      "Calculadora grátis para clubes: indique quanto custa a sua época e o que já recebe, e descubra quanto pedir ao patrocinador principal, aos oficiais e aos colaboradores.",
    etiqueta: "Ferramenta grátis",
    titulo: "Quanto peço a cada patrocinador?",
    entradilla:
      "Indique quanto custa a sua época e o que já tem. A calculadora divide o que falta entre um patrocinador principal, alguns oficiais e colaboradores, para que cada empresa saiba o que se lhe pede e o que recebe.",
    gratis: "Grátis, sem registo e sem guardar nenhum dado.",
    paso1: "1. Quanto custa a época",
    paso1Ayuda: "Em euros. Deixe em branco o que não tiverem.",
    gastos: [
      { id: "licencias", texto: "Inscrições, licenças e seguros" },
      { id: "equipaciones", texto: "Equipamentos e material" },
      { id: "desplazamientos", texto: "Deslocações" },
      { id: "arbitrajes", texto: "Arbitragens" },
      { id: "instalaciones", texto: "Aluguer de pavilhão ou campo" },
      { id: "entrenadores", texto: "Treinadores e monitores" },
      { id: "otros", texto: "Outras despesas" },
    ],
    paso2: "2. O que já têm",
    paso2Ayuda: "O que entra sem patrocinadores.",
    ingresos: [
      { id: "cuotas", texto: "Quotas de sócios e famílias" },
      { id: "subvenciones", texto: "Apoios da câmara municipal e outros subsídios" },
      { id: "otrosIngresos", texto: "Outras receitas (rifas, bar, eventos)" },
    ],
    paso3: "3. Como querem dividir",
    paso3Ayuda: "Pode mudar quantos patrocinadores quer de cada tipo e que parte põe cada nível.",
    cubrir: "Parte do que falta que querem cobrir com patrocínio",
    cuantos: "Quantos",
    partePct: "Parte do total (%)",
    niveles: {
      principal: {
        nombre: "Patrocinador principal",
        ejemplo: "Uma só empresa, a mais visível.",
        incluye: ["A marca na frente da camisola", "O nome de um torneio ou destaque nas redes", "Uma lona no sítio mais visível"],
      },
      oficial: {
        nombre: "Patrocinadores oficiais",
        ejemplo: "Poucas empresas, com bom espaço.",
        incluye: ["A marca na manga ou nas costas", "Uma lona no pavilhão ou no campo", "Publicações nas redes do clube"],
      },
      colaborador: {
        nombre: "Colaboradores",
        ejemplo: "Comércio do bairro, valores mais pequenos.",
        incluye: ["O logótipo no site e nas redes", "Um desconto para as famílias do clube", "O nome no cartaz dos torneios"],
      },
    },
    resultado: "Quanto pedir a cada um",
    totalGastos: "Despesas da época",
    totalIngresos: "O que já têm",
    falta: "O que falta",
    objetivo: "Objetivo com patrocínio",
    porPatrocinador: "por patrocinador",
    patrocinadores: (n) => (n === 1 ? "1 patrocinador" : `${n} patrocinadores`),
    sinFalta: "Com o que já têm, a época está coberta. Os patrocinadores serviriam para crescer: mais equipas, melhor material ou um torneio.",
    vacio: "Indique pelo menos uma despesa para ver o resultado.",
    nota: "É um ponto de partida com os vossos números, não um preço de mercado. Ajustem-no ao que as empresas da vossa zona podem pagar e ao que podem realmente oferecer.",
    redondeo: "Os valores são arredondados para cima para serem fáceis de dizer.",
    queIncluir: "O que pode incluir",
    ctaTitulo: "Ponha estas opções na página do seu clube",
    ctaTexto:
      "Na ApoyaClub cada opção é uma oportunidade com o que inclui e o preço. As empresas da sua zona veem-na e escrevem-lhe, e prepara um dossiê à medida de cada uma. E há mais ferramentas lá dentro.",
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    comoFunciona: "Como funciona a calculadora",
    explicacion: [
      "Soma quanto custa a época e tira o que já entra sem patrocinadores: quotas, apoios públicos e outras receitas. Isso é o que falta.",
      "Do que falta, pega na parte que querem cobrir com patrocínio e divide-a por três níveis. Para começar, propõe 40% para o principal, 35% para os oficiais e 25% para os colaboradores, mas podem mudar.",
      "Divide o valor de cada nível pelo número de patrocinadores e arredonda para cima. Não usa preços de outros clubes: só os vossos números.",
    ],
    sigueLeyendo: "Para pôr em prática",
    guias: [
      { href: "/guias/como-conseguir-patrocinio-para-um-clube-desportivo", texto: "Como conseguir patrocínio para um clube desportivo" },
      { href: "/guias/mecenato-desportivo-donativos-clubes", texto: "Mecenato desportivo: donativos com benefícios fiscais" },
    ],
    ponerAcero: "Começar de novo",
  },
  br: {
    intl: "pt-BR",
    moneda: "BRL",
    metaTitulo: "Calculadora de patrocínio esportivo: quanto pedir a cada patrocinador",
    metaDescripcion:
      "Calculadora grátis para clubes: coloque quanto custa a sua temporada e o que já entra, e descubra quanto pedir ao patrocinador master, aos oficiais e aos apoiadores.",
    etiqueta: "Ferramenta grátis",
    titulo: "Quanto peço a cada patrocinador?",
    entradilla:
      "Coloque quanto custa a temporada e o que vocês já têm. A calculadora divide o que falta entre um patrocinador master, alguns oficiais e apoiadores, para que cada empresa saiba o que se pede e o que recebe.",
    gratis: "Grátis, sem cadastro e sem guardar nenhum dado.",
    paso1: "1. Quanto custa a temporada",
    paso1Ayuda: "Em reais. Deixe em branco o que vocês não têm.",
    gastos: [
      { id: "licencias", texto: "Inscrições e taxas de federação" },
      { id: "equipaciones", texto: "Uniformes e material" },
      { id: "desplazamientos", texto: "Transporte e viagens" },
      { id: "arbitrajes", texto: "Arbitragem" },
      { id: "instalaciones", texto: "Aluguel de quadra ou campo" },
      { id: "entrenadores", texto: "Professores e treinadores" },
      { id: "otros", texto: "Outros gastos" },
    ],
    paso2: "2. O que vocês já têm",
    paso2Ayuda: "O que entra sem patrocinadores.",
    ingresos: [
      { id: "cuotas", texto: "Mensalidades de sócios e famílias" },
      { id: "subvenciones", texto: "Apoio da prefeitura ou do estado" },
      { id: "otrosIngresos", texto: "Outras receitas (rifas, cantina, eventos)" },
    ],
    paso3: "3. Como vocês querem dividir",
    paso3Ayuda: "Você pode mudar quantos patrocinadores quer de cada tipo e quanto cada nível coloca.",
    cubrir: "Parte do que falta que vocês querem cobrir com patrocínio",
    cuantos: "Quantos",
    partePct: "Parte do total (%)",
    niveles: {
      principal: {
        nombre: "Patrocinador master",
        ejemplo: "Uma só empresa, a mais visível.",
        incluye: ["A marca na frente da camisa", "O nome de um torneio ou destaque nas redes", "Uma faixa no lugar mais visível"],
      },
      oficial: {
        nombre: "Patrocinadores oficiais",
        ejemplo: "Poucas empresas, com bom espaço.",
        incluye: ["A marca na manga ou nas costas", "Uma faixa no ginásio ou no campo", "Posts nas redes do clube"],
      },
      colaborador: {
        nombre: "Apoiadores",
        ejemplo: "Comércio do bairro, cotas menores.",
        incluye: ["O logo no site e nas redes", "Um desconto para as famílias do clube", "O nome no cartaz dos torneios"],
      },
    },
    resultado: "Quanto pedir a cada um",
    totalGastos: "Gastos da temporada",
    totalIngresos: "O que vocês já têm",
    falta: "O que falta",
    objetivo: "Meta com patrocínio",
    porPatrocinador: "por patrocinador",
    patrocinadores: (n) => (n === 1 ? "1 patrocinador" : `${n} patrocinadores`),
    sinFalta: "Com o que vocês já têm, a temporada está coberta. Os patrocinadores serviriam para crescer: mais equipes, material melhor ou um torneio.",
    vacio: "Coloque pelo menos um gasto para ver o resultado.",
    nota: "É um ponto de partida com os números de vocês, não um preço de mercado. Ajustem ao que as empresas da região podem pagar e ao que vocês realmente podem oferecer.",
    redondeo: "Os valores são arredondados para cima para ficarem fáceis de falar.",
    queIncluir: "O que pode incluir",
    ctaTitulo: "Coloque estas opções na página do seu clube",
    ctaTexto:
      "Na ApoyaClub cada opção é uma oportunidade com o que inclui e o valor. As empresas da sua região veem e falam com vocês, e você prepara um dossiê sob medida para cada uma. E tem mais ferramentas lá dentro.",
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    comoFunciona: "Como a calculadora funciona",
    explicacion: [
      "Soma quanto custa a temporada e tira o que já entra sem patrocinadores: mensalidades, apoio público e outras receitas. Isso é o que falta.",
      "Do que falta, pega a parte que vocês querem cobrir com patrocínio e divide entre três níveis. Para começar, propõe 40% para o master, 35% para os oficiais e 25% para os apoiadores, mas vocês podem mudar.",
      "Divide o valor de cada nível pelo número de patrocinadores e arredonda para cima. Não usa preços de outros clubes: só os números de vocês.",
    ],
    sigueLeyendo: "Para colocar em prática",
    guias: [
      { href: "/guias/como-conseguir-patrocinio-para-clube-esportivo", texto: "Como conseguir patrocínio para clube esportivo" },
      { href: "/guias/lei-de-incentivo-ao-esporte-para-clubes", texto: "Lei de Incentivo ao Esporte: como captar recursos" },
    ],
    ponerAcero: "Começar de novo",
  },
};
