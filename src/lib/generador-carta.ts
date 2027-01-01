/**
 * El generador de cartas para pedir patrocinio, público (Rafael,
 * 30/12/2026): gratis y sin cuenta, como la calculadora y el generador
 * de ideas, para atraer clubes desde Google.
 *
 * Solo da el primer correo a una empresa que no conoce al club. Lo demás
 * (siete modelos con los datos del club, el WhatsApp ya escrito y la
 * lista «A quién escribir» con el seguimiento) es de dentro de
 * ApoyaClub: «que no todo sea gratis».
 *
 * El texto se arma en el navegador: lo que escribe el club (su nombre,
 * el de la empresa) no viaja a ningún sitio ni queda en la dirección.
 *
 * Como en las plantillas del panel, no se deja ningún hueco: lo que el
 * club no rellena, desaparece de la frase.
 */
/** «de el barrio del Carmen» → «del barrio del Carmen» (solo en español). */
export function deLugar(lugar: string): string {
  return /^el\s/i.test(lugar) ? `del ${lugar.slice(3)}` : `de ${lugar}`;
}

export type IdiomaCarta = "es" | "pt" | "br";

export function hayCartaEn(idioma: string): idioma is IdiomaCarta {
  return idioma === "es" || idioma === "pt" || idioma === "br";
}

export const PROPUESTAS = ["equipacion", "lona", "redes", "torneo", "descuento", "especie"] as const;
export type Propuesta = (typeof PROPUESTAS)[number];

export type DatosCarta = {
  club: string;
  /** El nombre del deporte ya en el idioma de la carta («fútbol sala»). */
  deporte: string;
  ciudad: string;
  empresa: string;
  propuesta: Propuesta;
  personas: string;
  nombre: string;
};

type Plantilla = {
  asunto: (d: DatosCarta) => string;
  saludo: (empresa: string) => string;
  presentacion: (d: DatosCarta) => string;
  porQue: (ciudad: string) => string;
  personas: (n: string) => string;
  propuestas: Record<Propuesta, string>;
  peticion: string;
  sinCompromiso: string;
  despedida: string;
};

const limpio = (texto: string) => texto.trim().replace(/\s+/g, " ");

export const PLANTILLAS_CARTA: Record<IdiomaCarta, Plantilla> = {
  es: {
    asunto: (d) => (d.empresa ? `${d.club}: una propuesta de patrocinio para ${d.empresa}` : `${d.club}: una propuesta de patrocinio`),
    saludo: (empresa) => (empresa ? `Hola, equipo de ${empresa}:` : "Hola:"),
    presentacion: (d) => {
      const quien = d.nombre ? `Soy ${d.nombre}, del ${d.club}` : `Os escribimos desde el ${d.club}`;
      const que = d.deporte ? `, un club de ${d.deporte.toLowerCase()}` : "";
      const donde = d.ciudad ? ` ${deLugar(d.ciudad)}` : "";
      return `${quien}${que}${donde}.`;
    },
    porQue: (ciudad) =>
      ciudad
        ? `Os escribo porque sois ${deLugar(ciudad)} y creemos que os puede encajar: la publicidad en un club de la zona la ve la gente que luego entra por vuestra puerta.`
        : "Os escribo porque sois de la zona y creemos que os puede encajar: la publicidad en un club cercano la ve la gente que luego entra por vuestra puerta.",
    personas: (n) => `Entre jugadores y familias somos unas ${n} personas.`,
    propuestas: {
      equipacion: "Os proponemos que vuestra marca salga en la camiseta de nuestros equipos durante toda la temporada: en cada partido, en cada foto y en nuestras redes.",
      lona: "Os proponemos una lona con vuestra marca en nuestro campo o pabellón, a la vista en todos los partidos que jugamos en casa.",
      redes: "Os proponemos publicaciones fijas con vuestra marca en nuestras redes, que siguen las familias del club y la gente del barrio.",
      torneo: "Os proponemos que nuestro próximo torneo lleve vuestro nombre: en los trofeos, en el cartel y en todo lo que publiquemos ese día.",
      descuento: "Os proponemos un descuento para las familias del club: nosotros lo damos a conocer y vosotros veis cuántos clientes os llegan gracias a él.",
      especie: "Os proponemos colaborar con lo que hacéis, en vez de con dinero, a cambio de la misma visibilidad que tendría un patrocinador.",
    },
    peticion: "¿Os parece que lo hablemos diez minutos esta semana? Os lo cuento en persona o por teléfono, como mejor os venga.",
    sinCompromiso: "Y si no es el momento, decídmelo también y no os molesto más.",
    despedida: "Gracias,",
  },
  pt: {
    asunto: (d) => (d.empresa ? `${d.club}: uma proposta de patrocínio para ${d.empresa}` : `${d.club}: uma proposta de patrocínio`),
    saludo: (empresa) => (empresa ? `Olá, equipa de ${empresa}:` : "Olá:"),
    presentacion: (d) => {
      const quien = d.nombre ? `Sou ${d.nombre}, do ${d.club}` : `Escrevemos-vos do ${d.club}`;
      const que = d.deporte ? `, um clube de ${d.deporte.toLowerCase()}` : "";
      const donde = d.ciudad ? ` de ${d.ciudad}` : "";
      return `${quien}${que}${donde}.`;
    },
    porQue: (ciudad) =>
      ciudad
        ? `Escrevo-vos porque são de ${ciudad} e achamos que vos pode interessar: a publicidade num clube da zona é vista pelas pessoas que depois vos entram pela porta.`
        : "Escrevo-vos porque são da zona e achamos que vos pode interessar: a publicidade num clube próximo é vista pelas pessoas que depois vos entram pela porta.",
    personas: (n) => `Entre atletas e famílias somos cerca de ${n} pessoas.`,
    propuestas: {
      equipacion: "Propomos que a vossa marca apareça na camisola das nossas equipas durante toda a época: em cada jogo, em cada fotografia e nas nossas redes.",
      lona: "Propomos uma lona com a vossa marca no nosso campo ou pavilhão, à vista em todos os jogos em casa.",
      redes: "Propomos publicações fixas com a vossa marca nas nossas redes, que são seguidas pelas famílias do clube e pelas pessoas da zona.",
      torneo: "Propomos que o nosso próximo torneio tenha o vosso nome: nos troféus, no cartaz e em tudo o que publicarmos nesse dia.",
      descuento: "Propomos um desconto para as famílias do clube: nós divulgamo-lo e vocês veem quantos clientes vos chegam graças a ele.",
      especie: "Propomos colaborarem com o que fazem, em vez de dinheiro, em troca da mesma visibilidade que teria um patrocinador.",
    },
    peticion: "Podemos falar dez minutos esta semana? Explico-vos pessoalmente ou por telefone, como vos for mais prático.",
    sinCompromiso: "E se não for o momento, digam-me também e não volto a incomodar.",
    despedida: "Obrigado,",
  },
  br: {
    asunto: (d) => (d.empresa ? `${d.club}: uma proposta de patrocínio para ${d.empresa}` : `${d.club}: uma proposta de patrocínio`),
    saludo: (empresa) => (empresa ? `Olá, equipe de ${empresa}!` : "Olá!"),
    presentacion: (d) => {
      const quien = d.nombre ? `Sou ${d.nombre}, do ${d.club}` : `Escrevemos do ${d.club}`;
      const que = d.deporte ? `, um clube de ${d.deporte.toLowerCase()}` : "";
      const donde = d.ciudad ? ` de ${d.ciudad}` : "";
      return `${quien}${que}${donde}.`;
    },
    porQue: (ciudad) =>
      ciudad
        ? `Estou escrevendo porque vocês são de ${ciudad} e achamos que pode combinar: a publicidade num clube da região é vista pelas pessoas que depois entram pela porta de vocês.`
        : "Estou escrevendo porque vocês são da região e achamos que pode combinar: a publicidade num clube próximo é vista pelas pessoas que depois entram pela porta de vocês.",
    personas: (n) => `Entre atletas e famílias somos cerca de ${n} pessoas.`,
    propuestas: {
      equipacion: "Propomos que a marca de vocês apareça na camisa das nossas equipes durante toda a temporada: em cada jogo, em cada foto e nas nossas redes.",
      lona: "Propomos uma faixa com a marca de vocês no nosso campo ou ginásio, à vista em todos os jogos em casa.",
      redes: "Propomos posts fixos com a marca de vocês nas nossas redes, que são seguidas pelas famílias do clube e pelo pessoal do bairro.",
      torneo: "Propomos que o nosso próximo torneio leve o nome de vocês: nos troféus, no cartaz e em tudo o que publicarmos nesse dia.",
      descuento: "Propomos um desconto para as famílias do clube: a gente divulga e vocês veem quantos clientes chegam graças a ele.",
      especie: "Propomos uma permuta: vocês colaboram com o que fazem, em vez de dinheiro, e recebem a mesma visibilidade de um patrocinador.",
    },
    peticion: "Podemos conversar dez minutos esta semana? Explico pessoalmente ou por telefone, como for melhor para vocês.",
    sinCompromiso: "E se não for o momento, é só me dizer que não incomodo mais.",
    despedida: "Obrigado,",
  },
};

/** El correo entero. Lo que el club no ha rellenado no sale. */
export function escribirCarta(idioma: IdiomaCarta, datos: DatosCarta): { asunto: string; cuerpo: string } {
  const d: DatosCarta = {
    ...datos,
    club: limpio(datos.club),
    deporte: limpio(datos.deporte),
    ciudad: limpio(datos.ciudad),
    empresa: limpio(datos.empresa),
    nombre: limpio(datos.nombre),
    personas: datos.personas.replace(/[^\d.]/g, ""),
  };
  const p = PLANTILLAS_CARTA[idioma];
  const presentacion = [p.presentacion(d), p.porQue(d.ciudad), d.personas ? p.personas(d.personas) : ""].filter(Boolean).join(" ");
  const firma = [d.nombre, d.club].filter(Boolean).join("\n");
  const cuerpo = [p.saludo(d.empresa), presentacion, p.propuestas[d.propuesta], `${p.peticion} ${p.sinCompromiso}`, `${p.despedida}\n${firma}`].join("\n\n");
  return { asunto: p.asunto(d), cuerpo };
}
