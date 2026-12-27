import type { Guia } from "@/lib/guias/tipos";

/**
 * La primera guía del botón «Ideas de patrocinio» (Rafael, 18/12/2026).
 * Las ideas salen del catálogo de la plataforma (`lib/catalogo-ideas.ts`
 * y `messages/es/ideas.json`), resumidas: son las mismas que el club
 * encuentra luego en su panel. Sin precios: cada club pone los suyos.
 */
export const ideasDePatrocinio: Guia = {
  slug: "ideas-de-patrocinio-para-clubes-deportivos",
  categoria: "ideas",
  titulo: "50 ideas de patrocinio para clubes deportivos (ordenadas por tipo)",
  tituloSeo: "50 ideas de patrocinio para clubes deportivos",
  descripcion:
    "Ideas de patrocinio para clubes deportivos: equipación, instalaciones, descanso, redes, cantera, torneos, familias y patrocinio en especie. Y cómo elegir las tuyas.",
  entradilla:
    "La camiseta no es lo único que puede ofrecer un club. Un torneo, el descanso de los partidos, las redes, la cantera o un descuento para las familias también son propuestas que una empresa entiende y paga. Aquí tienes cincuenta, ordenadas por tipo.",
  portada: "/guias/ideas-de-patrocinio.webp",
  portadaAlt: "Un portátil con los tipos de patrocinio (equipación, eventos, instalaciones, visibilidad de marca, actividades sociales) junto a balones de fútbol, baloncesto y tenis",
  publicada: "2026-12-19",
  actualizada: "2026-12-19",
  resumen: [
    "Un club puede ofrecer mucho más que la camiseta: instalaciones, el descanso de los partidos, redes, cantera, torneos, ventajas para las familias y patrocinio en especie.",
    "Conviene tener entre cinco y diez propuestas de tamaños distintos, para que quepan varias empresas a la vez.",
    "Cada propuesta debe decir qué recibe la empresa: dónde sale su marca, cuántas veces y durante cuánto tiempo.",
    "El precio lo pone cada club, según su tamaño, su categoría y su público.",
  ],
  cuerpo: [
  {
    tipo: "parrafo",
    texto: "Una empresa no dice que sí a «colaborar con el club»: dice que sí a **algo concreto que se puede imaginar**. Por eso conviene tener varias propuestas distintas, de tamaños distintos, para que cada negocio encuentre la suya. Aquí tienes 50 ideas ordenadas por tipo. Elige las que encajen con tu club y ponles tú las condiciones."
  },
  {
    tipo: "apartado",
    id: "equipacion",
    titulo: "Equipación"
  },
  {
    tipo: "parrafo",
    texto: "La camiseta es lo primero que se le ocurre a todo el mundo, pero tiene más huecos de los que parece, y cada uno puede ser de una empresa distinta."
  },
  {
    tipo: "lista",
    elementos: [
      "**Pecho de la camiseta de juego:** el hueco más visible, el que sale en cada foto y en cada retransmisión.",
      "**Espalda de la camiseta:** el segundo hueco más valioso, y el que mejor se lee desde la grada.",
      "**Manga de la camiseta:** un hueco pequeño y asequible para un comercio del barrio que no puede ir al pecho.",
      "**Pantalón de juego:** otro hueco que casi ningún club vende, normalmente porque no se le ocurre.",
      "**Camiseta de entrenamiento:** se ve menos en los partidos, pero se usa varios días por semana.",
      "**Chándal y mochilas del club:** lo que los jugadores llevan al colegio, al trabajo y de viaje durante años."
    ]
  },
  {
    tipo: "apartado",
    id: "instalaciones",
    titulo: "Instalaciones y partidos"
  },
  {
    tipo: "parrafo",
    texto: "Cada partido en casa reúne a la misma gente durante horas en el mismo sitio: es el escaparate más constante del club."
  },
  {
    tipo: "lista",
    elementos: [
      "**Lona o valla publicitaria:** publicidad fija en el campo o el pabellón, visible en todos los partidos de casa.",
      "**Nombre del campo o del pabellón:** el recinto se llama con el nombre de la empresa en todo lo que publica el club.",
      "**Marcador o pantalla:** el sitio al que todo el mundo mira varias veces por partido.",
      "**Menciones por megafonía:** el speaker nombra a la empresa en las alineaciones, el descanso y el final.",
      "**Puesto de la empresa un día de partido:** una mesa o un pequeño puesto para que el negocio se presente en persona.",
      "**Patrocinador de un partido:** un partido concreto lleva el nombre de la empresa, con saque de honor y fotos."
    ]
  },
  {
    tipo: "apartado",
    id: "descanso",
    titulo: "El descanso"
  },
  {
    tipo: "parrafo",
    texto: "Diez o quince minutos con todo el público mirando a la pista y sin nada que hacer. Es tiempo que se puede ofrecer."
  },
  {
    tipo: "lista",
    elementos: [
      "**Patrocinador del descanso:** el descanso de toda la temporada lleva el nombre de una empresa.",
      "**Sorteo en el descanso:** se sortea un producto o servicio de la empresa entre el público.",
      "**El reto del descanso:** un espectador intenta un tiro o un reto, con premio de la empresa si lo consigue.",
      "**Minipartido de la cantera:** los más pequeños juegan unos minutos en la pista grande, con sus familias en la grada.",
      "**Degustación:** una panadería, una heladería o un bar reparte muestras entre el público.",
      "**Premio al jugador del partido:** alguien de la empresa baja a la pista y entrega el premio al mejor del partido."
    ]
  },
  {
    tipo: "consejo",
    titulo: "Lo pequeño también vende",
    texto: "Un sorteo o una degustación en el descanso cuestan poco a la empresa y son una buena primera colaboración. Si sale bien, al año siguiente es más fácil proponerle algo más grande."
  },
  {
    tipo: "apartado",
    id: "redes",
    titulo: "Redes sociales y directos"
  },
  {
    tipo: "parrafo",
    texto: "Las redes del club llegan a familias, exjugadores y vecinos que no siempre van al campo. Y lo que se publica se puede medir."
  },
  {
    tipo: "lista",
    elementos: [
      "**Publicaciones semanales con la marca:** un número fijo de publicaciones al mes en las que aparece la empresa.",
      "**Stories durante los partidos:** la empresa acompaña la previa, el descanso y el resultado.",
      "**Empresa de la semana:** cada semana se presenta a un negocio del barrio que apoya al club.",
      "**Sorteo conjunto:** el club sortea un producto o servicio de la empresa entre sus seguidores.",
      "**Patrocinador del directo:** si el club retransmite partidos, aunque sea por YouTube, el directo lleva patrocinador.",
      "**Resumen y mejores jugadas:** los vídeos del partido que se publican después, con la marca del patrocinador."
    ]
  },
  {
    tipo: "apartado",
    id: "cantera",
    titulo: "Cantera"
  },
  {
    tipo: "parrafo",
    texto: "La base es lo que más familias mueve y lo que más gasta. A muchas empresas les gusta asociarse con la formación de los niños y niñas de su zona."
  },
  {
    tipo: "lista",
    elementos: [
      "**Patrocinador de la cantera:** una empresa apoya a todos los equipos de formación a la vez.",
      "**Patrocinador de una categoría:** alevín, infantil, cadete: una empresa se queda con un equipo de formación.",
      "**Empresa amiga de la cantera:** varios negocios con una aportación pequeña cada uno, para los que no pueden poner mucho.",
      "**Jugador o jugadora del mes:** un reconocimiento mensual a alguien de la base, entregado por la empresa.",
      "**Charla para familias:** un profesional habla a los padres de alimentación, lesiones, descanso o uso del móvil.",
      "**Patrocinador del campus o la escuela:** la escuela de verano, el campus de Navidad o las actividades en colegios."
    ]
  },
  {
    tipo: "apartado",
    id: "eventos",
    titulo: "Eventos y torneos"
  },
  {
    tipo: "parrafo",
    texto: "Un torneo o un evento tiene fecha, público y resultado: es lo más fácil de explicar a una empresa que nunca ha patrocinado."
  },
  {
    tipo: "lista",
    elementos: [
      "**El torneo con el nombre de la empresa:** el torneo del club se llama como su patrocinador principal.",
      "**Trofeos y medallas:** la empresa los costea y aparece en ellos.",
      "**Camisetas del torneo:** todos los participantes se llevan una camiseta con la marca.",
      "**Patrocinador de la final:** el partido con más gente del torneo, ofrecido aparte.",
      "**Comida y bebida del evento:** un bar o un catering pone la comida de la gala o del torneo a cambio de visibilidad.",
      "**Día del club:** la jornada en la que juegan todos los equipos y viene todo el mundo."
    ]
  },
  {
    tipo: "apartado",
    id: "familias",
    titulo: "Familias, socios y barrio"
  },
  {
    tipo: "parrafo",
    texto: "Lo que más le interesa a un comercio es que la gente del club entre por su puerta. Estas ideas están pensadas para eso."
  },
  {
    tipo: "lista",
    elementos: [
      "**Descuento para socios y familias:** la empresa hace un precio especial a la gente del club, y el club lo comunica.",
      "**Ventajas del carnet de socio:** varios comercios dan ventajas a quien enseñe el carnet del club.",
      "**Cupones en los partidos:** vales de la empresa que se reparten a los asistentes.",
      "**El club en el escaparate:** camiseta firmada, trofeos y el cartel del próximo partido en el local del patrocinador.",
      "**Acción solidaria conjunta:** una recogida de alimentos, de juguetes o de material entre el club y la empresa.",
      "**Un producto con el escudo del club:** la panadería saca el bollo del club, la heladería un sabor con el nombre del equipo."
    ]
  },
  {
    tipo: "consejo",
    titulo: "El descuento para las familias mide el resultado",
    texto: "Si la empresa da un código o un descuento solo para la gente del club, sabe cuántas personas le han llegado gracias al patrocinio. Es el mejor argumento para que renueve."
  },
  {
    tipo: "apartado",
    id: "especie",
    titulo: "Patrocinio en especie"
  },
  {
    tipo: "parrafo",
    texto: "No todo tiene que ser dinero. Muchas empresas prefieren aportar lo que hacen, y al club le ahorra un gasto que tendría igualmente."
  },
  {
    tipo: "lista",
    elementos: [
      "**Fisioterapia o servicio médico:** atención de lesiones o reconocimientos de temporada.",
      "**Autobús para los desplazamientos:** una empresa de transporte lleva al equipo a los partidos de fuera.",
      "**Fotógrafo o vídeo:** fotos y resúmenes de los partidos de casa cada semana.",
      "**Imprenta y rotulación:** carteles, lonas, vinilos y dorsales a lo largo del año.",
      "**Material deportivo:** balones, conos, petos y redes para la temporada.",
      "**Comida y alojamiento:** bocadillos para los viajes o alojamiento para torneos fuera.",
      "**Gestoría o asesoría:** llevar las cuentas o el papeleo del club.",
      "**Web, informática o redes:** mantener la web del club o echar una mano con las publicaciones."
    ]
  },
  {
    tipo: "apartado",
    id: "como-elegir",
    antetitulo: "Antes de ofrecerlas",
    titulo: "Cómo elegir y preparar tus propuestas"
  },
  {
    tipo: "lista",
    numerada: true,
    elementos: [
      "**Elige entre cinco y diez:** las que de verdad puedes cumplir con la gente y el tiempo que tiene el club.",
      "**Mezcla tamaños:** alguna pequeña o en especie para empezar, alguna mediana y una grande para el patrocinador principal.",
      "**Escribe qué recibe la empresa:** dónde sale su marca, cuántas veces y durante cuánto tiempo.",
      "**Ponles precio tú:** según tu club, tu categoría y tu público. No hay una tarifa que valga para todos.",
      "**Prepara un dossier para cada empresa** con las propuestas que le encajan a ella, no con las 50."
    ]
  },
  {
    tipo: "error",
    titulo: "El error típico: ofrecer solo «la camiseta»",
    texto: "Si solo tienes un hueco para vender, solo puedes tener un patrocinador. Con varias propuestas de tamaños distintos, caben muchas empresas a la vez, y cada una paga por lo que de verdad le interesa."
  },
  {
    tipo: "parrafo",
    texto: "Si quieres saber cómo presentarlas, tienes la [guía para hacer un dossier de patrocinio](/guias/como-hacer-un-dossier-de-patrocinio-deportivo) y la [guía para conseguir patrocinadores](/guias/como-conseguir-patrocinadores-para-un-club-deportivo). Y si buscas ideas para tu deporte, en [las guías por deporte](/guias?tema=clubes) tienes las de fútbol, baloncesto, balonmano, voleibol y otros ocho deportes."
  },
  {
    tipo: "llamada",
    titulo: "Más de 100 ideas, ya escritas con los datos de tu club",
    texto: "En ApoyaClub pulsas un botón y te proponemos ideas de patrocinio adaptadas a tu deporte. Eliges las que te encajan, les pones precio y las publicas en la página de tu club."
  }
],
  preguntas: [
    {
      pregunta: "¿Qué puede ofrecer un club deportivo a un patrocinador?",
      respuesta:
        "Huecos en la equipación, publicidad en las instalaciones, el descanso de los partidos, publicaciones en redes, la cantera, torneos y eventos, ventajas para las familias del club y propuestas en especie. Lo importante es que cada una diga qué recibe la empresa.",
    },
    {
      pregunta: "¿Cuántas propuestas de patrocinio debe tener un club?",
      respuesta:
        "Entre cinco y diez, de tamaños distintos: alguna pequeña o en especie para empezar, alguna mediana y una grande para el patrocinador principal. Así caben varias empresas a la vez.",
    },
    {
      pregunta: "¿Qué es el patrocinio en especie?",
      respuesta:
        "Es cuando la empresa aporta lo que hace en vez de dinero: el autobús, la fisioterapia, la imprenta, el material o la comida de un torneo. Al club le ahorra un gasto que tendría igualmente, y la empresa aparece como colaboradora.",
    },
    {
      pregunta: "¿Cuánto cobrar por cada idea de patrocinio?",
      respuesta:
        "No hay una tarifa que valga para todos: cada club pone sus precios según su tamaño, su categoría y a cuánta gente llega. Empieza por lo que puedes cumplir y ajusta con la experiencia.",
    },
  ],
  relacionadas: [
    "como-organizar-un-torneo-deportivo",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "tipos-de-patrocinio-deportivo",
  ],
};
