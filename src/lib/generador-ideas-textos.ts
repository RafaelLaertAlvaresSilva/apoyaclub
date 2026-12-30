/**
 * Los textos del generador de ideas público (Rafael, 30/12/2026), en
 * español (España), portugués de Portugal y portugués de Brasil, como la
 * calculadora. Las ideas, los deportes y los tipos de idea salen de los
 * mensajes que ya usa el panel (`ideas`, `common.etiquetas.deporte` y
 * `home.categoriasIdea`).
 */
export type IdiomaGenerador = "es" | "pt" | "br";

export function hayGeneradorEn(idioma: string): idioma is IdiomaGenerador {
  return idioma === "es" || idioma === "pt" || idioma === "br";
}

type Textos = {
  metaTitulo: string;
  metaDescripcion: string;
  etiqueta: string;
  titulo: string;
  entradilla: string;
  gratis: string;
  deporte: string;
  elegirDeporte: string;
  tipo: string;
  todas: string;
  generar: string;
  resultado: (n: number, deporte: string | null) => string;
  queRecibe: string;
  duracion: string;
  otras: string;
  enApoyaClub: string;
  nota: string;
  ctaTitulo: string;
  ctaTexto: string;
  ctaBoton: (campana: boolean) => string;
  herramientas: string;
  calculadora: string;
  guiaIdeas: { href: string; texto: string };
  /** La guía de cada deporte, donde la hay. */
  guiasDeDeporte: Record<string, string>;
  guiaDeDeporte: (deporte: string) => string;
};

export const TEXTOS_GENERADOR: Record<IdiomaGenerador, Textos> = {
  es: {
    metaTitulo: "Generador de ideas de patrocinio para clubes deportivos (gratis)",
    metaDescripcion:
      "Elige tu deporte y te damos ideas de patrocinio para tu club: equipación, redes, cantera, torneos, familias y más. Gratis y sin registro.",
    etiqueta: "Herramienta gratis",
    titulo: "Generador de ideas de patrocinio",
    entradilla:
      "Elige tu deporte y, si quieres, un tipo de idea. Te proponemos qué puede ofrecer tu club a una empresa y qué recibe ella a cambio.",
    gratis: "Gratis y sin registro.",
    deporte: "Deporte",
    elegirDeporte: "Cualquier deporte",
    tipo: "Tipo de idea",
    todas: "Un poco de todo",
    generar: "Ver ideas",
    resultado: (n, d) => (d ? `${n} ideas para un club de ${d.toLowerCase()}` : `${n} ideas para tu club`),
    enApoyaClub:
      "Son una muestra. En ApoyaClub tienes más de 100 ideas, adaptadas a lo que tiene tu club: eliges las que te encajan, les pones precio y salen en la página de tu club para que las empresas te escriban.",
    queRecibe: "Qué recibe la empresa:",
    duracion: "Duración:",
    otras: "Otras ideas",
    nota: "El precio lo pones tú, según tu club y tu público. Para calcularlo, usa la calculadora de patrocinio.",
    ctaTitulo: "Guarda tus ideas en la página de tu club",
    ctaTexto:
      "En ApoyaClub eliges las ideas que te encajan, les pones precio y salen en la página de tu club. Las empresas de tu zona las ven y te escriben, y preparas un dossier a medida de cada una.",
    ctaBoton: (c) => (c ? "Crea tu página: 6 meses gratis" : "Crea tu página: 1 mes gratis"),
    herramientas: "Más ayuda",
    calculadora: "Calculadora de patrocinio: cuánto pedir a cada patrocinador",
    guiaIdeas: { href: "/guias/ideas-de-patrocinio-para-clubes-deportivos", texto: "Guía: 50 ideas de patrocinio, explicadas" },
    guiasDeDeporte: {
      futbol: "/guias/patrocinio-para-clubes-de-futbol",
      futbolSala: "/guias/patrocinio-para-clubes-de-futbol-sala",
      baloncesto: "/guias/patrocinio-para-clubes-de-baloncesto",
      balonmano: "/guias/patrocinio-para-clubes-de-balonmano",
      voleibol: "/guias/patrocinio-para-clubes-de-voleibol",
      rugby: "/guias/patrocinio-para-clubes-de-rugby",
      padel: "/guias/patrocinio-para-clubes-de-padel",
      tenis: "/guias/patrocinio-para-clubes-de-tenis",
      badminton: "/guias/patrocinio-para-clubes-de-badminton",
      natacion: "/guias/patrocinio-para-clubes-de-natacion",
      running: "/guias/patrocinio-para-clubes-de-running",
      airsoft: "/guias/patrocinio-para-equipos-de-speedsoft",
    },
    guiaDeDeporte: (d) => `Guía: patrocinio para clubes de ${d.toLowerCase()}`,
  },
  pt: {
    metaTitulo: "Gerador de ideias de patrocínio para clubes desportivos (grátis)",
    metaDescripcion:
      "Escolha a sua modalidade e damos-lhe ideias de patrocínio para o clube: equipamento, redes, formação, torneios, famílias e mais. Grátis e sem registo.",
    etiqueta: "Ferramenta gratuita",
    titulo: "Gerador de ideias de patrocínio",
    entradilla:
      "Escolha a modalidade e, se quiser, um tipo de ideia. Propomos o que o seu clube pode oferecer a uma empresa e o que ela recebe em troca.",
    gratis: "Grátis e sem registo.",
    deporte: "Modalidade",
    elegirDeporte: "Qualquer modalidade",
    tipo: "Tipo de ideia",
    todas: "Um pouco de tudo",
    generar: "Ver ideias",
    resultado: (n, d) => (d ? `${n} ideias para um clube de ${d.toLowerCase()}` : `${n} ideias para o seu clube`),
    enApoyaClub:
      "São uma amostra. Na ApoyaClub tem mais de 100 ideias, adaptadas ao que o seu clube tem: escolhe as que encaixam, põe-lhes preço e aparecem na página do clube para as empresas lhe escreverem.",
    queRecibe: "O que recebe a empresa:",
    duracion: "Duração:",
    otras: "Outras ideias",
    nota: "O preço define-o o clube, de acordo com o tamanho e o público. Para o calcular, use a calculadora de patrocínio.",
    ctaTitulo: "Guarde as suas ideias na página do clube",
    ctaTexto:
      "Na ApoyaClub escolhe as ideias que encaixam, põe-lhes preço e aparecem na página do clube. As empresas da zona veem-nas e escrevem-lhe, e prepara um dossier à medida de cada uma.",
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    herramientas: "Mais ajuda",
    calculadora: "Calculadora de patrocínio: quanto pedir a cada patrocinador",
    guiaIdeas: { href: "/guias/ideias-de-patrocinio-para-clubes-desportivos", texto: "Guia: 50 ideias de patrocínio, explicadas" },
    guiasDeDeporte: {},
    guiaDeDeporte: (d) => d,
  },
  br: {
    metaTitulo: "Gerador de ideias de patrocínio para clubes esportivos (grátis)",
    metaDescripcion:
      "Escolha a sua modalidade e receba ideias de patrocínio para o clube: uniforme, redes, categorias de base, torneios, famílias e mais. Grátis e sem cadastro.",
    etiqueta: "Ferramenta grátis",
    titulo: "Gerador de ideias de patrocínio",
    entradilla:
      "Escolha a modalidade e, se quiser, um tipo de ideia. Mostramos o que o seu clube pode oferecer a uma empresa e o que ela recebe em troca.",
    gratis: "Grátis e sem cadastro.",
    deporte: "Modalidade",
    elegirDeporte: "Qualquer modalidade",
    tipo: "Tipo de ideia",
    todas: "Um pouco de tudo",
    generar: "Ver ideias",
    resultado: (n, d) => (d ? `${n} ideias para um clube de ${d.toLowerCase()}` : `${n} ideias para o seu clube`),
    enApoyaClub:
      "São uma amostra. Na ApoyaClub você tem mais de 100 ideias, adaptadas ao que o seu clube tem: escolhe as que combinam, coloca o valor e elas aparecem na página do clube para as empresas entrarem em contato.",
    queRecibe: "O que a empresa recebe:",
    duracion: "Duração:",
    otras: "Outras ideias",
    nota: "O valor quem define é o clube, de acordo com o tamanho e o público. Para calcular, use a calculadora de patrocínio.",
    ctaTitulo: "Guarde as suas ideias na página do clube",
    ctaTexto:
      "Na ApoyaClub você escolhe as ideias que combinam, coloca o valor e elas aparecem na página do clube. As empresas da região veem e entram em contato, e você prepara um mídia kit para cada uma.",
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    herramientas: "Mais ajuda",
    calculadora: "Calculadora de patrocínio: quanto pedir a cada patrocinador",
    guiaIdeas: { href: "/guias/ideias-de-patrocinio-para-clubes-esportivos", texto: "Guia: 50 ideias de patrocínio, explicadas" },
    guiasDeDeporte: {},
    guiaDeDeporte: (d) => d,
  },
};
