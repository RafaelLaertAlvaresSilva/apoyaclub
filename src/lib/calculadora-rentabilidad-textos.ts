/**
 * Textos de la calculadora de rentabilidad para empresas en página propia
 * (/calculadora-rentabilidad-patrocinio, Rafael, 30/12/2026).
 *
 * La cuenta es la de /para-empresas (`CalculadoraRentabilidad`, textos en
 * `home.paraEmpresas.calculadora`); aquí solo lo que rodea a la cuenta.
 * Para las empresas todo es gratis: quien paga es el club. Por eso el
 * botón principal lleva a /buscar y la línea para clubes, al registro.
 *
 * Nada fiscal concreto fuera de España: en Portugal y Brasil se manda a
 * su contabilista. Lo de España sale de la guía de ventajas fiscales
 * (`src/content/guias/para-empresas.ts`, fuentes comprobadas allí).
 */
export type IdiomaRentabilidad = "es" | "pt" | "br";

export function hayRentabilidadEn(idioma: string): idioma is IdiomaRentabilidad {
  return idioma === "es" || idioma === "pt" || idioma === "br";
}

type Textos = {
  metaTitulo: string;
  metaDescripcion: string;
  etiqueta: string;
  titulo: string;
  entradilla: string;
  gratis: string;
  ejemploTitulo: string;
  ejemplo: string[];
  ejemploNota: string;
  fueraTitulo: string;
  fuera: { titulo: string; texto: string }[];
  contarTitulo: string;
  contarTexto: string;
  contar: { titulo: string; texto: string }[];
  sigueLeyendo: string;
  enlaces: { href: string; texto: string }[];
  ctaTitulo: string;
  ctaTexto: string;
  ctaBoton: string;
  clubTitulo: string;
  clubTexto: string;
  clubBoton: (campana: boolean) => string;
};

export const TEXTOS_RENTABILIDAD: Record<IdiomaRentabilidad, Textos> = {
  es: {
    metaTitulo: "¿Te sale rentable patrocinar un club? Calculadora para empresas",
    metaDescripcion:
      "Calculadora gratuita: pon lo que cuesta el patrocinio, lo que gasta un cliente y tu margen, y mira cuántos clientes del club necesitas para que te salga gratis.",
    etiqueta: "Para empresas · gratis",
    titulo: "¿Te sale rentable patrocinar un club? Haz la cuenta",
    entradilla:
      "Antes de patrocinar al club deportivo que está cerca de tu empresa, mira con tus propios números cuántos clientes tienen que llegar a través del club para recuperar lo que pagas.",
    gratis: "Gratis, sin registrarte y sin guardar ningún dato.",
    ejemploTitulo: "Un ejemplo",
    ejemplo: [
      "El patrocinio cuesta 500 € por una temporada de 10 meses.",
      "Un cliente gasta de media 30 € y te queda limpio el 40 %: 12 € por compra.",
      "Das un 10 % de descuento a la gente del club: 3 € menos.",
      "Cada compra te deja 9 €. Necesitas 56 compras: unos 6 clientes del club al mes.",
    ],
    ejemploNota: "Son números de ejemplo para entender la cuenta, no un precio orientativo. Prueba con los tuyos arriba.",
    fueraTitulo: "Lo que no entra en la cuenta",
    fuera: [
      {
        titulo: "La visibilidad de tu marca",
        texto:
          "Tu nombre en la camiseta, en el campo y en las redes del club lo ven cada semana familias de tu zona, aunque ese mes no te compren.",
      },
      {
        titulo: "Los clientes que repiten",
        texto:
          "La calculadora cuenta una compra al mes por cliente. Si alguien vuelve más veces, o sigue comprando cuando acaba el patrocinio, suma a tu favor.",
      },
      {
        titulo: "Los impuestos",
        texto:
          "El patrocinio publicitario, con cualquier club, es para tu empresa un gasto de publicidad (con IVA). Las deducciones por donativo solo existen con entidades de la Ley 49/2002. Confírmalo con tu asesoría.",
      },
    ],
    contarTitulo: "Para que los clientes se puedan contar",
    contarTexto: "La cuenta solo sirve si sabes qué clientes llegan por el club. Tres formas sencillas:",
    contar: [
      { titulo: "Un código del club", texto: "Un descuento que solo tengan las familias y socios. Cada vez que se usa, es un cliente del patrocinio." },
      { titulo: "Un vale en los partidos", texto: "Se reparte en el pabellón o en el campo, y llega a tu puerta en la mano del cliente." },
      { titulo: "El carnet de socio", texto: "Una ventaja para quien lo enseña. Sabes quién viene por el club sin pedir nada más." },
    ],
    sigueLeyendo: "Sigue leyendo",
    enlaces: [
      { href: "/guias/retorno-del-patrocinio-deportivo", texto: "Retorno del patrocinio: cómo saber si te compensa" },
      { href: "/guias/ventajas-fiscales-del-patrocinio-deportivo", texto: "Ventajas fiscales del patrocinio deportivo" },
      { href: "/guias/por-que-patrocinar-un-club-deportivo-de-tu-barrio", texto: "Por qué patrocinar al club que está cerca de tu empresa" },
      { href: "/para-empresas", texto: "Cómo funciona ApoyaClub para empresas" },
    ],
    ctaTitulo: "Busca un club cerca de tu empresa",
    ctaTexto:
      "En ApoyaClub ves los clubes de tu zona, qué ofrecen y cuánto cuesta cada patrocinio, y les escribes directamente. Para las empresas es gratis.",
    ctaBoton: "Ver clubes cerca de mí",
    clubTitulo: "¿Eres un club?",
    clubTexto:
      "Usa esta calculadora con la empresa delante: le enseñas el patrocinio con sus propios números. Y en ApoyaClub preparas las oportunidades con su precio y un dossier para cada empresa.",
    clubBoton: (c) => (c ? "Crea tu página: 6 meses gratis" : "Crea tu página: 1 mes gratis"),
  },
  pt: {
    metaTitulo: "Compensa patrocinar um clube? Calculadora para empresas",
    metaDescripcion:
      "Calculadora gratuita: indique o custo do patrocínio, quanto gasta um cliente e a sua margem, e veja quantos clientes do clube precisa para que lhe saia de graça.",
    etiqueta: "Para empresas · grátis",
    titulo: "Compensa patrocinar um clube? Faça as contas",
    entradilla:
      "Antes de patrocinar o clube desportivo perto da sua empresa, veja com os seus próprios números quantos clientes têm de chegar através do clube para recuperar o que paga.",
    gratis: "Grátis, sem registo e sem guardar nenhum dado.",
    ejemploTitulo: "Um exemplo",
    ejemplo: [
      "O patrocínio custa 500 € por uma época de 10 meses.",
      "Um cliente gasta em média 30 € e fica-lhe limpo 40 %: 12 € por compra.",
      "Dá 10 % de desconto ao pessoal do clube: menos 3 €.",
      "Cada compra deixa-lhe 9 €. Precisa de 56 compras: uns 6 clientes do clube por mês.",
    ],
    ejemploNota: "São números de exemplo para perceber a conta, não um preço de referência. Experimente com os seus acima.",
    fueraTitulo: "O que não entra na conta",
    fuera: [
      {
        titulo: "A visibilidade da sua marca",
        texto:
          "O seu nome na camisola, no campo e nas redes do clube é visto todas as semanas por famílias da sua zona, mesmo que nesse mês não lhe comprem.",
      },
      {
        titulo: "Os clientes que voltam",
        texto:
          "A calculadora conta uma compra por mês por cliente. Se alguém volta mais vezes, ou continua a comprar quando o patrocínio acaba, conta a seu favor.",
      },
      {
        titulo: "Os impostos",
        texto:
          "Dependem da forma de apoio (patrocínio publicitário ou donativo) e de o clube poder passar recibo de mecenato. Confirme com o seu contabilista.",
      },
    ],
    contarTitulo: "Para que os clientes se possam contar",
    contarTexto: "A conta só serve se souber que clientes chegam pelo clube. Três formas simples:",
    contar: [
      { titulo: "Um código do clube", texto: "Um desconto que só as famílias e os sócios têm. Cada vez que é usado, é um cliente do patrocínio." },
      { titulo: "Um vale nos jogos", texto: "É distribuído no pavilhão ou no campo, e chega à sua porta na mão do cliente." },
      { titulo: "O cartão de sócio", texto: "Uma vantagem para quem o mostra. Sabe quem vem pelo clube sem pedir mais nada." },
    ],
    sigueLeyendo: "Continue a ler",
    enlaces: [
      { href: "/guias/mecenato-desportivo-donativos-clubes", texto: "Mecenato desportivo: donativos a clubes" },
      { href: "/para-empresas", texto: "Como funciona a ApoyaClub para empresas" },
      { href: "/patrocinar", texto: "Clubes por desporto e zona" },
    ],
    ctaTitulo: "Procure um clube perto da sua empresa",
    ctaTexto:
      "Na ApoyaClub vê os clubes da sua zona, o que oferecem e quanto custa cada patrocínio, e escreve-lhes diretamente. Para as empresas é grátis.",
    ctaBoton: "Ver clubes perto de mim",
    clubTitulo: "É um clube?",
    clubTexto:
      "Use esta calculadora com a empresa à frente: mostra-lhe o patrocínio com os números dela. E na ApoyaClub prepara as oportunidades com preço e um dossier para cada empresa.",
    clubBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
  },
  br: {
    metaTitulo: "Vale a pena patrocinar um clube? Calculadora para empresas",
    metaDescripcion:
      "Calculadora gratuita: coloque o custo do patrocínio, quanto um cliente gasta e a sua margem, e veja quantos clientes do clube você precisa para sair de graça.",
    etiqueta: "Para empresas · grátis",
    titulo: "Vale a pena patrocinar um clube? Faça as contas",
    entradilla:
      "Antes de patrocinar o clube esportivo perto da sua empresa, veja com os seus próprios números quantos clientes precisam chegar pelo clube para recuperar o que você paga.",
    gratis: "Grátis, sem cadastro e sem guardar nenhum dado.",
    ejemploTitulo: "Um exemplo",
    ejemplo: [
      "O patrocínio custa R$ 1.500 por uma temporada de 10 meses.",
      "Um cliente gasta em média R$ 60 e sobra limpo 40 %: R$ 24 por compra.",
      "Você dá 10 % de desconto ao pessoal do clube: R$ 6 a menos.",
      "Cada compra deixa R$ 18. Você precisa de 84 compras: uns 9 clientes do clube por mês.",
    ],
    ejemploNota: "São números de exemplo para entender a conta, não um preço de referência. Teste com os seus acima.",
    fueraTitulo: "O que não entra na conta",
    fuera: [
      {
        titulo: "A visibilidade da sua marca",
        texto:
          "O seu nome na camisa, no campo e nas redes do clube é visto toda semana por famílias da sua região, mesmo que naquele mês não comprem de você.",
      },
      {
        titulo: "Os clientes que voltam",
        texto:
          "A calculadora considera uma compra por mês por cliente. Se alguém volta mais vezes, ou continua comprando quando o patrocínio acaba, conta a seu favor.",
      },
      {
        titulo: "Os impostos",
        texto:
          "Dependem da forma de apoio (patrocínio, doação ou projeto da Lei de Incentivo ao Esporte) e do regime da sua empresa. Confirme com o seu contador.",
      },
    ],
    contarTitulo: "Para os clientes poderem ser contados",
    contarTexto: "A conta só serve se você souber quais clientes chegam pelo clube. Três formas simples:",
    contar: [
      { titulo: "Um código do clube", texto: "Um desconto que só as famílias e os sócios têm. Cada vez que é usado, é um cliente do patrocínio." },
      { titulo: "Um cupom nos jogos", texto: "É distribuído no ginásio ou no campo, e chega à sua porta na mão do cliente." },
      { titulo: "A carteirinha de sócio", texto: "Uma vantagem para quem mostra. Você sabe quem vem pelo clube sem pedir mais nada." },
    ],
    sigueLeyendo: "Continue lendo",
    enlaces: [
      { href: "/guias/lei-de-incentivo-ao-esporte-para-clubes", texto: "Lei de Incentivo ao Esporte: como funciona" },
      { href: "/para-empresas", texto: "Como a ApoyaClub funciona para empresas" },
      { href: "/patrocinar", texto: "Clubes por esporte e estado" },
    ],
    ctaTitulo: "Procure um clube perto da sua empresa",
    ctaTexto:
      "Na ApoyaClub você vê os clubes da sua região, o que oferecem e quanto custa cada patrocínio, e escreve direto para eles. Para as empresas é grátis.",
    ctaBoton: "Ver clubes perto de mim",
    clubTitulo: "Você é de um clube?",
    clubTexto:
      "Use esta calculadora com a empresa do lado: mostre o patrocínio com os números dela. E na ApoyaClub você prepara as oportunidades com preço e um dossiê para cada empresa.",
    clubBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
  },
};
