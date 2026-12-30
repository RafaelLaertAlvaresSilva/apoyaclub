import type { IdiomaCarta, Propuesta } from "./generador-carta";

/**
 * Los textos de la página del generador de cartas (Rafael, 30/12/2026),
 * en español (España), portugués de Portugal y portugués de Brasil.
 */
type Textos = {
  metaTitulo: string;
  metaDescripcion: string;
  etiqueta: string;
  titulo: string;
  entradilla: string;
  gratis: string;
  campos: {
    club: string;
    deporte: string;
    elegirDeporte: string;
    ciudad: string;
    empresa: string;
    propuesta: string;
    personas: string;
    personasAyuda: string;
    nombre: string;
  };
  ejemplos: { club: string; ciudad: string; empresa: string; nombre: string };
  propuestas: Record<Propuesta, string>;
  tuCorreo: string;
  asunto: string;
  cuerpo: string;
  copiar: string;
  copiado: string;
  abrirCorreo: string;
  faltaClub: string;
  consejosTitulo: string;
  consejos: string[];
  dentroTitulo: string;
  dentro: string[];
  ctaBoton: (campana: boolean) => string;
  masAyuda: string;
  guia: { href: string; texto: string };
  generadorIdeas: string;
  calculadora: string;
};

export const TEXTOS_CARTA: Record<IdiomaCarta, Textos> = {
  es: {
    metaTitulo: "Carta para pedir patrocinio: generador gratis para clubes deportivos",
    metaDescripcion:
      "Escribe en un minuto el correo para pedir patrocinio a una empresa: rellenas los datos de tu club y te damos el texto listo para copiar. Gratis y sin registro.",
    etiqueta: "Herramienta gratis",
    titulo: "Generador de cartas para pedir patrocinio",
    entradilla:
      "Rellena los datos de tu club y a quién escribes, y te damos el correo listo para copiar: corto, con lo que recibe la empresa y una petición concreta.",
    gratis: "Gratis y sin registro. Lo que escribes no se guarda ni se envía a ningún sitio.",
    campos: {
      club: "Nombre del club",
      deporte: "Deporte",
      elegirDeporte: "Elige el deporte",
      ciudad: "Ciudad o barrio",
      empresa: "Empresa a la que escribes",
      propuesta: "Qué le propones",
      personas: "Personas en el club (opcional)",
      personasAyuda: "Jugadores y familias, aproximado. Si no lo sabes, déjalo vacío.",
      nombre: "Tu nombre (opcional)",
    },
    ejemplos: { club: "CD Ejemplo", ciudad: "Benidorm", empresa: "Panadería La Espiga", nombre: "Laura Pérez" },
    propuestas: {
      equipacion: "Su marca en la camiseta",
      lona: "Una lona en el campo o pabellón",
      redes: "Publicaciones en nuestras redes",
      torneo: "Ponerle su nombre a un torneo",
      descuento: "Un descuento para las familias",
      especie: "Colaborar con lo que hace (en especie)",
    },
    tuCorreo: "Tu correo",
    asunto: "Asunto",
    cuerpo: "Texto",
    copiar: "Copiar el correo",
    copiado: "Copiado",
    abrirCorreo: "Abrir en mi correo",
    faltaClub: "Escribe el nombre del club para ver tu correo.",
    consejosTitulo: "Antes de enviarlo",
    consejos: [
      "Mejor una llamada o pasarte por el local antes del correo: así no llega de un desconocido.",
      "Una sola propuesta por correo. Si le interesa, en la conversación le enseñas el resto.",
      "Si no contesta en una semana, escribe una vez más, corto. Solo una.",
    ],
    dentroTitulo: "Dentro de ApoyaClub, mucho más",
    dentro: [
      "Siete modelos de correo, rellenados con los datos reales de tu club: para quien ya os conoce, en frío, para pedir un servicio, para insistir, para contestar, para renovar y para cuando dicen que no.",
      "El mensaje de WhatsApp ya escrito, para enviarlo en un toque.",
      "La lista «A quién escribir»: a qué empresas has escrito, cuándo y a cuáles toca volver a escribir.",
      "Tu página con tus oportunidades y precios, y un dossier a medida de cada empresa para acompañar el correo.",
    ],
    ctaBoton: (c) => (c ? "Crea tu página: 6 meses gratis" : "Crea tu página: 1 mes gratis"),
    masAyuda: "Más ayuda",
    guia: { href: "/guias/como-pedir-patrocinio-por-correo-modelos", texto: "Guía: cómo pedir patrocinio por correo, con modelos" },
    generadorIdeas: "Generador de ideas de patrocinio",
    calculadora: "Calculadora de patrocinio: cuánto pedir",
  },
  pt: {
    metaTitulo: "Carta para pedir patrocínio: gerador grátis para clubes desportivos",
    metaDescripcion:
      "Escreva num minuto o email para pedir patrocínio a uma empresa: preenche os dados do clube e damos-lhe o texto pronto a copiar. Grátis e sem registo.",
    etiqueta: "Ferramenta gratuita",
    titulo: "Gerador de cartas para pedir patrocínio",
    entradilla:
      "Preencha os dados do clube e a quem escreve, e damos-lhe o email pronto a copiar: curto, com o que a empresa recebe e um pedido concreto.",
    gratis: "Grátis e sem registo. O que escreve não é guardado nem enviado para lado nenhum.",
    campos: {
      club: "Nome do clube",
      deporte: "Modalidade",
      elegirDeporte: "Escolha a modalidade",
      ciudad: "Cidade ou localidade",
      empresa: "Empresa a quem escreve",
      propuesta: "O que lhe propõe",
      personas: "Pessoas no clube (opcional)",
      personasAyuda: "Atletas e famílias, aproximado. Se não souber, deixe em branco.",
      nombre: "O seu nome (opcional)",
    },
    ejemplos: { club: "Clube Exemplo", ciudad: "Braga", empresa: "Pastelaria Central", nombre: "Ana Ferreira" },
    propuestas: {
      equipacion: "A marca na camisola",
      lona: "Uma lona no campo ou pavilhão",
      redes: "Publicações nas nossas redes",
      torneo: "Dar o nome a um torneio",
      descuento: "Um desconto para as famílias",
      especie: "Colaborar com o que faz (em espécie)",
    },
    tuCorreo: "O seu email",
    asunto: "Assunto",
    cuerpo: "Texto",
    copiar: "Copiar o email",
    copiado: "Copiado",
    abrirCorreo: "Abrir no meu email",
    faltaClub: "Escreva o nome do clube para ver o seu email.",
    consejosTitulo: "Antes de o enviar",
    consejos: [
      "Melhor um telefonema ou uma visita antes do email: assim não chega de um desconhecido.",
      "Uma só proposta por email. Se lhe interessar, mostra o resto na conversa.",
      "Se não responder numa semana, escreva mais uma vez, curto. Só uma.",
    ],
    dentroTitulo: "Dentro da ApoyaClub, muito mais",
    dentro: [
      "Sete modelos de email, preenchidos com os dados reais do clube: para quem já vos conhece, a frio, para pedir um serviço, para insistir, para responder, para renovar e para quando dizem que não.",
      "A mensagem de WhatsApp já escrita, para enviar num toque.",
      "A lista «A quem escrever»: a que empresas escreveu, quando e a quais tem de voltar a escrever.",
      "A página do clube com as oportunidades e os preços, e um dossier à medida de cada empresa para acompanhar o email.",
    ],
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    masAyuda: "Mais ajuda",
    guia: { href: "/guias/como-conseguir-patrocinio-para-um-clube-desportivo", texto: "Guia: como conseguir patrocínio para um clube desportivo" },
    generadorIdeas: "Gerador de ideias de patrocínio",
    calculadora: "Calculadora de patrocínio: quanto pedir",
  },
  br: {
    metaTitulo: "Carta para pedir patrocínio: gerador grátis para clubes esportivos",
    metaDescripcion:
      "Escreva em um minuto o e-mail para pedir patrocínio a uma empresa: preencha os dados do clube e receba o texto pronto para copiar. Grátis e sem cadastro.",
    etiqueta: "Ferramenta grátis",
    titulo: "Gerador de carta para pedir patrocínio",
    entradilla:
      "Preencha os dados do clube e para quem você está escrevendo, e receba o e-mail pronto para copiar: curto, com o que a empresa recebe e um pedido concreto.",
    gratis: "Grátis e sem cadastro. O que você escreve não é salvo nem enviado para lugar nenhum.",
    campos: {
      club: "Nome do clube",
      deporte: "Modalidade",
      elegirDeporte: "Escolha a modalidade",
      ciudad: "Cidade ou bairro",
      empresa: "Empresa para quem você escreve",
      propuesta: "O que você propõe",
      personas: "Pessoas no clube (opcional)",
      personasAyuda: "Atletas e famílias, aproximado. Se não souber, deixe em branco.",
      nombre: "Seu nome (opcional)",
    },
    ejemplos: { club: "EC Exemplo", ciudad: "Campinas", empresa: "Padaria Pão Quente", nombre: "Carla Souza" },
    propuestas: {
      equipacion: "A marca na camisa",
      lona: "Uma faixa no campo ou ginásio",
      redes: "Posts nas nossas redes",
      torneo: "Dar o nome a um torneio",
      descuento: "Um desconto para as famílias",
      especie: "Permuta: colaborar com o que faz",
    },
    tuCorreo: "Seu e-mail",
    asunto: "Assunto",
    cuerpo: "Texto",
    copiar: "Copiar o e-mail",
    copiado: "Copiado",
    abrirCorreo: "Abrir no meu e-mail",
    faltaClub: "Escreva o nome do clube para ver o seu e-mail.",
    consejosTitulo: "Antes de enviar",
    consejos: [
      "Melhor uma ligação ou uma visita antes do e-mail: assim ele não chega de um desconhecido.",
      "Uma proposta só por e-mail. Se a empresa se interessar, você mostra o resto na conversa.",
      "Se não responder em uma semana, escreva mais uma vez, curto. Só uma.",
    ],
    dentroTitulo: "Dentro da ApoyaClub, muito mais",
    dentro: [
      "Sete modelos de e-mail, preenchidos com os dados reais do clube: para quem já conhece vocês, a frio, para pedir um serviço, para insistir, para responder, para renovar e para quando dizem não.",
      "A mensagem de WhatsApp já escrita, para enviar com um toque.",
      "A lista «A quem escrever»: para quais empresas você escreveu, quando e para quais precisa escrever de novo.",
      "A página do clube com as oportunidades e os valores, e um dossiê para cada empresa junto com o e-mail.",
    ],
    ctaBoton: (c) => (c ? "Crie a sua página: 6 meses grátis" : "Crie a sua página: 1 mês grátis"),
    masAyuda: "Mais ajuda",
    guia: { href: "/guias/como-conseguir-patrocinio-para-clube-esportivo", texto: "Guia: como conseguir patrocínio para clube esportivo" },
    generadorIdeas: "Gerador de ideias de patrocínio",
    calculadora: "Calculadora de patrocínio: quanto pedir",
  },
};
