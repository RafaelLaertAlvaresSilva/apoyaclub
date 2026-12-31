/**
 * Textos de «¿A cuánta gente llega tu club?» (/alcance-club-deportivo,
 * Rafael, 31/12/2026). Las frases y los nombres de las cifras salen del
 * panel (`panel.alcance.informe`), para que digan lo mismo que el dossier.
 */
export type IdiomaAlcance = "es" | "pt" | "br";

export function hayAlcancePublicoEn(idioma: string): idioma is IdiomaAlcance {
  return idioma === "es" || idioma === "pt" || idioma === "br";
}

type Campo = { etiqueta: string; ayuda: string };

type Textos = {
  metaTitulo: string;
  metaDescripcion: string;
  etiqueta: string;
  titulo: string;
  entradilla: string;
  gratis: string;
  campos: Record<"jugadores" | "familias" | "socios" | "publico" | "red" | "seguidores", Campo>;
  boton: string;
  vacio: string;
  frasesTitulo: string;
  frasesNota: string;
  distintasTitulo: string;
  distintasTexto: string;
  cifrasTitulo: string;
  suma: string;
  corta: (minimo: string) => string;
  dentroTitulo: string;
  dentro: string[];
  ctaBoton: (campana: boolean) => string;
  sigueLeyendo: string;
  enlaces: { href: string; texto: string }[];
};

export const TEXTOS_ALCANCE: Record<IdiomaAlcance, Textos> = {
  es: {
    metaTitulo: "¿A cuánta gente llega tu club? Calcula su alcance gratis",
    metaDescripcion:
      "Pon los jugadores, familias, socios, público y seguidores de tu club y mira a cuánta gente llega, qué cifras convencen a una empresa y cómo decirlas.",
    etiqueta: "Para clubes · gratis",
    titulo: "¿A cuánta gente llega tu club?",
    entradilla:
      "Es lo primero que pregunta una empresa antes de patrocinar. Pon vuestros números y te decimos cómo contarlos sin inflarlos y cuáles ya convencen.",
    gratis: "Gratis, sin registrarte y sin guardar ningún dato.",
    campos: {
      jugadores: { etiqueta: "Jugadores", ayuda: "De todos los equipos, cantera incluida." },
      familias: { etiqueta: "Familias", ayuda: "Las de los jugadores de base. Si no lo sabes, déjalo vacío." },
      socios: { etiqueta: "Socios", ayuda: "Opcional." },
      publico: { etiqueta: "Público de media por partido", ayuda: "La gente que suele haber en un partido en casa." },
      red: { etiqueta: "Vuestra red con más seguidores", ayuda: "Solo una: sumar redes es contar dos veces a la misma persona." },
      seguidores: { etiqueta: "Seguidores en esa red", ayuda: "Opcional." },
    },
    boton: "Ver a cuánta gente llega",
    vacio: "Rellena al menos un número y pulsa el botón.",
    frasesTitulo: "Así se lo contarías a una empresa",
    frasesNota: "Frases listas para el dossier o para un mensaje. Son las mismas que pone ApoyaClub.",
    distintasTitulo: "Personas distintas, como mínimo",
    distintasTexto:
      "Es vuestro grupo más grande, no la suma de todos: un socio puede ser también padre de un jugador. Los seguidores no entran, porque muchas cuentas son de fuera. Una empresa se fía más de una cifra así que de un total inflado.",
    cifrasTitulo: "¿Qué cifras convencen ya?",
    suma: "Ponla delante",
    corta: (m) => `Aún corta: por debajo de ${m}, a una empresa le resta más de lo que suma. Mejor no destacarla.`,
    dentroTitulo: "Dentro de ApoyaClub, vuestros números trabajan solos",
    dentro: [
      "Apuntáis el público de cada partido y la cifra pasa de «declarada» a «contada», que es la que más convence.",
      "Vuestros números salen solos en el dossier y en cada oportunidad de patrocinio, sin escribirlos otra vez.",
      "Al final de la temporada, un informe para el patrocinador con lo que se ha cumplido.",
    ],
    ctaBoton: (c) => (c ? "Crea la página de tu club: 6 meses gratis" : "Crea la página de tu club: 1 mes gratis"),
    sigueLeyendo: "Sigue leyendo",
    enlaces: [
      { href: "/guias/como-hacer-un-dossier-de-patrocinio-deportivo", texto: "Cómo hacer un dossier de patrocinio" },
      { href: "/calculadora-patrocinio", texto: "Calculadora: cuánto cobrar por un patrocinio" },
      { href: "/generador-carta-patrocinio", texto: "Carta para pedir patrocinio" },
    ],
  },
  pt: {
    metaTitulo: "A quantas pessoas chega o seu clube? Calcule o alcance grátis",
    metaDescripcion:
      "Indique os jogadores, famílias, sócios, público e seguidores do seu clube e veja a quantas pessoas chega, que números convencem uma empresa e como dizê-los.",
    etiqueta: "Para clubes · grátis",
    titulo: "A quantas pessoas chega o seu clube?",
    entradilla:
      "É a primeira coisa que uma empresa pergunta antes de patrocinar. Indique os vossos números e dizemos-lhe como contá-los sem os inflacionar e quais já convencem.",
    gratis: "Grátis, sem registo e sem guardar nenhum dado.",
    campos: {
      jugadores: { etiqueta: "Jogadores", ayuda: "De todas as equipas, formação incluída." },
      familias: { etiqueta: "Famílias", ayuda: "As dos jogadores da formação. Se não souber, deixe vazio." },
      socios: { etiqueta: "Sócios", ayuda: "Opcional." },
      publico: { etiqueta: "Público médio por jogo", ayuda: "As pessoas que costumam estar num jogo em casa." },
      red: { etiqueta: "A vossa rede com mais seguidores", ayuda: "Só uma: somar redes é contar duas vezes a mesma pessoa." },
      seguidores: { etiqueta: "Seguidores nessa rede", ayuda: "Opcional." },
    },
    boton: "Ver a quantas pessoas chega",
    vacio: "Preencha pelo menos um número e carregue no botão.",
    frasesTitulo: "Assim o contaria a uma empresa",
    frasesNota: "Frases prontas para o dossier ou para uma mensagem. São as mesmas que a ApoyaClub usa.",
    distintasTitulo: "Pessoas diferentes, no mínimo",
    distintasTexto:
      "É o vosso grupo maior, não a soma de todos: um sócio pode ser também pai de um jogador. Os seguidores não entram, porque muitas contas são de fora. Uma empresa confia mais num número assim do que num total inflacionado.",
    cifrasTitulo: "Que números já convencem?",
    suma: "Ponha-o à frente",
    corta: (m) => `Ainda curto: abaixo de ${m}, a uma empresa tira mais do que dá. Melhor não o destacar.`,
    dentroTitulo: "Na ApoyaClub, os vossos números trabalham sozinhos",
    dentro: [
      "Registam o público de cada jogo e o número passa de «declarado» a «contado», que é o que mais convence.",
      "Os vossos números aparecem sozinhos no dossier e em cada oportunidade de patrocínio, sem os escrever outra vez.",
      "No fim da época, um relatório para o patrocinador com o que foi cumprido.",
    ],
    ctaBoton: (c) => (c ? "Crie a página do seu clube: 6 meses grátis" : "Crie a página do seu clube: 1 mês grátis"),
    sigueLeyendo: "Continue a ler",
    enlaces: [
      { href: "/guias/como-fazer-um-dossier-de-patrocinio-desportivo", texto: "Como fazer um dossier de patrocínio" },
      { href: "/calculadora-patrocinio", texto: "Calculadora: quanto cobrar por um patrocínio" },
      { href: "/generador-carta-patrocinio", texto: "Carta para pedir patrocínio" },
    ],
  },
  br: {
    metaTitulo: "Quantas pessoas o seu clube alcança? Calcule grátis",
    metaDescripcion:
      "Coloque os jogadores, famílias, sócios, público e seguidores do seu clube e veja quantas pessoas ele alcança, quais números convencem uma empresa e como dizê-los.",
    etiqueta: "Para clubes · grátis",
    titulo: "Quantas pessoas o seu clube alcança?",
    entradilla:
      "É a primeira coisa que uma empresa pergunta antes de patrocinar. Coloque os seus números e dizemos como contá-los sem inflar e quais já convencem.",
    gratis: "Grátis, sem cadastro e sem guardar nenhum dado.",
    campos: {
      jugadores: { etiqueta: "Jogadores", ayuda: "De todas as equipes, categorias de base incluídas." },
      familias: { etiqueta: "Famílias", ayuda: "As dos jogadores da base. Se não souber, deixe vazio." },
      socios: { etiqueta: "Sócios", ayuda: "Opcional." },
      publico: { etiqueta: "Público médio por jogo", ayuda: "As pessoas que costumam estar em um jogo em casa." },
      red: { etiqueta: "A sua rede com mais seguidores", ayuda: "Só uma: somar redes é contar duas vezes a mesma pessoa." },
      seguidores: { etiqueta: "Seguidores nessa rede", ayuda: "Opcional." },
    },
    boton: "Ver quantas pessoas alcança",
    vacio: "Preencha pelo menos um número e clique no botão.",
    frasesTitulo: "Assim você contaria para uma empresa",
    frasesNota: "Frases prontas para o mídia kit ou para uma mensagem. São as mesmas que a ApoyaClub usa.",
    distintasTitulo: "Pessoas diferentes, no mínimo",
    distintasTexto:
      "É o seu grupo maior, não a soma de todos: um sócio pode ser também pai de um jogador. Os seguidores não entram, porque muitas contas são de fora. Uma empresa confia mais em um número assim do que em um total inflado.",
    cifrasTitulo: "Quais números já convencem?",
    suma: "Coloque na frente",
    corta: (m) => `Ainda baixo: abaixo de ${m}, para uma empresa tira mais do que soma. Melhor não destacar.`,
    dentroTitulo: "Na ApoyaClub, os seus números trabalham sozinhos",
    dentro: [
      "Vocês registram o público de cada jogo e o número passa de «declarado» a «contado», que é o que mais convence.",
      "Os seus números aparecem sozinhos no dossiê e em cada oportunidade de patrocínio, sem escrever de novo.",
      "No fim da temporada, um relatório para o patrocinador com o que foi cumprido.",
    ],
    ctaBoton: (c) => (c ? "Crie a página do seu clube: 6 meses grátis" : "Crie a página do seu clube: 1 mês grátis"),
    sigueLeyendo: "Continue lendo",
    enlaces: [
      { href: "/guias/como-fazer-midia-kit-para-clube-esportivo", texto: "Como fazer o mídia kit do clube" },
      { href: "/calculadora-patrocinio", texto: "Calculadora: quanto cobrar de patrocínio" },
      { href: "/generador-carta-patrocinio", texto: "Carta para pedir patrocínio" },
    ],
  },
};
