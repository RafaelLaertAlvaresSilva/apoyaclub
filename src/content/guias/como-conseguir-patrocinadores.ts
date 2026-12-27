import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía principal para clubes (la que apunta a «conseguir patrocinio
 * deportivo»). Reforzada el 26/12/2026: resumen de los 7 pasos, datos con
 * fuente, forma de medir para la empresa y preguntas de Search Console.
 *
 * Fuentes (abiertas el 26/12/2026):
 * - CSD, Estadística de Deporte Federado 2025: 4.381,2 mil licencias
 *   federadas en 2025. (El número de clubes no se usa: bajó por un cambio
 *   en el registro, lo dice la propia estadística.)
 *   https://www.educacionfpydeportes.gob.es/va/dam/jcr:502bb031-390e-4eb7-8152-866d1c9a9632/estadistica-de-deporte-federado-2025.pdf
 * - Nielsen, Global Trust in Advertising 2015: el 83 % confía en las
 *   recomendaciones de amigos y familia.
 *   https://www.nielsen.com/insights/2015/global-trust-in-advertising/
 */
export const comoConseguirPatrocinadores: Guia = {
  slug: "como-conseguir-patrocinadores-para-un-club-deportivo",
  categoria: "clubes",
  titulo: "Cómo conseguir patrocinio deportivo para tu club: guía paso a paso",
  tituloSeo: "Cómo conseguir patrocinio deportivo para tu club (guía paso a paso)",
  descripcion:
    "Cómo conseguir patrocinio deportivo para tu club en 7 pasos: qué ofrecer, dónde buscar patrocinadores, cómo pedirlo con modelos de mensaje y cómo renovar.",
  entradilla:
    "Tu club tiene más valor del que crees para una empresa. El problema casi nunca es eso: es pedir el patrocinio de una forma que la empresa entienda. Estos son los siete pasos para conseguir patrocinio deportivo que funcionan, tengas el club que tengas, con modelos de mensaje para copiar.",
  portada: "/guias/como-conseguir-patrocinadores.webp",
  portadaAlt: "El dueño de un negocio local, sonriente en la grada de un pabellón, con la camiseta del equipo que patrocina",
  publicada: "2026-11-25",
  actualizada: "2026-12-26",
  resumen: [
    "Para conseguir patrocinio deportivo hay que cambiar el enfoque: una empresa no patrocina para «ayudar», sino para llegar a las familias de su zona y que la recuerden. Tu trabajo es enseñarle qué recibe a cambio.",
    "Haz inventario de lo que tiene tu club (jugadores, familias, partidos, redes, eventos) y conviértelo en propuestas concretas: la equipación del infantil, el torneo de Navidad, tres publicaciones en redes.",
    "Empieza por quien ya te conoce (familias del club y comercios del barrio), prepara un dossier distinto para cada empresa y pide en persona, con una propuesta corta y por escrito.",
    "Lo que hace que un patrocinador repita es que vea lo que ha recibido: cumple lo prometido, guarda las pruebas y enséñaselas antes de pedir la renovación.",
  ],
  cuerpo: [
    { tipo: "parrafo", texto: "**Los siete pasos, de un vistazo** (abajo tienes cada uno explicado, con ejemplos):" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Haz inventario** de lo que tiene tu club: equipos, familias, partidos, redes y eventos.",
        "**Conviértelo en propuestas concretas**, de distintos tamaños, que digan qué recibe la empresa.",
        "**Empieza por quien ya te conoce**: familias del club y comercios del barrio.",
        "**Prepara un dossier distinto** para cada empresa.",
        "**Pide en persona** o con un mensaje corto y una propuesta concreta.",
        "**Cierra el acuerdo por escrito.**",
        "**Cumple, demuéstralo y pide la renovación** con tiempo.",
      ],
    },
    {
      tipo: "apartado",
      id: "que-busca-una-empresa",
      antetitulo: "Antes de empezar",
      titulo: "Lo que de verdad busca una empresa",
    },
    {
      tipo: "parrafo",
      texto:
        "Casi todos los clubes piden patrocinio igual: un correo que dice «somos un club humilde y necesitamos ayuda». Y casi todos reciben la misma respuesta: ninguna. No es que a la empresa no le importe el deporte base. Es que no sabe **qué está comprando**.",
    },
    {
      tipo: "parrafo",
      texto:
        "Un negocio de barrio que patrocina a un club busca, sobre todo, tres cosas: que **las familias de la zona le conozcan** y le elijan, una **imagen de negocio cercano** que apoya a los niños y niñas del barrio, y una **relación** con un grupo de personas que compran, recomiendan y vuelven. Tu club tiene las tres. Solo hay que contarlo bien.",
    },
    {
      tipo: "parrafo",
      texto:
        "Y no es poca gente: en España hay más de **4,3 millones de licencias federadas** ([Consejo Superior de Deportes, 2025](https://www.educacionfpydeportes.gob.es/va/dam/jcr:502bb031-390e-4eb7-8152-866d1c9a9632/estadistica-de-deporte-federado-2025.pdf)), y detrás de cada deportista de base hay una familia que compra en su barrio. Además, la recomendación de alguien conocido es la publicidad en la que más se confía: el 83 % de las personas confía en lo que le recomiendan amigos y familia ([Nielsen, 2015](https://www.nielsen.com/insights/2015/global-trust-in-advertising/)). Eso es justo lo que pasa en un club: las familias se recomiendan entre ellas los negocios que les apoyan.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👨‍👩‍👧", titulo: "Familias de la zona", texto: "Cada fin de semana, cientos de padres, madres y abuelos en el pabellón o en el campo." },
        { icono: "📱", titulo: "Redes que se comparten", texto: "Lo que publica un club lo comparten las familias en sus grupos y perfiles." },
        { icono: "💙", titulo: "Imagen cercana", texto: "Apoyar al club del barrio dice más de un negocio que cualquier anuncio." },
      ],
    },
    {
      tipo: "apartado",
      id: "paso-1-inventario",
      antetitulo: "Paso 1",
      titulo: "Haz inventario de lo que tiene tu club",
    },
    {
      tipo: "parrafo",
      texto:
        "Antes de pedir nada, apunta con números lo que tiene tu club. Es lo primero que te preguntará cualquier empresa y lo que convierte un «somos un club pequeño» en «llegamos a 300 familias de tu barrio».",
    },
    {
      tipo: "checklist",
      titulo: "Los datos que debes tener a mano",
      elementos: [
        "Número de equipos, jugadores y categorías (y cuántos son de cantera).",
        "Cuántas familias hay detrás: una estimación sencilla es jugadores × 2.",
        "Partidos en casa por temporada y cuánta gente viene a verlos.",
        "Seguidores en Instagram, Facebook o TikTok, y cuánta gente ve una publicación normal.",
        "Eventos propios: torneos, campus, fiesta de fin de temporada, presentación de equipos.",
        "Dónde entrenáis y jugáis: el pabellón o el campo, y quién más pasa por allí.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "No inventes ni redondees hacia arriba",
      texto:
        "Si un día la empresa va a un partido y ve 40 personas donde le dijiste 400, has perdido el patrocinio y la confianza. Mejor un dato modesto y verdadero que uno grande que no se sostiene. Y si tus números son pequeños, empieza por darte a conocer: lo explicamos en [cómo promocionar un club deportivo](/guias/como-promocionar-un-club-deportivo).",
    },
    {
      tipo: "apartado",
      id: "paso-2-oportunidades",
      antetitulo: "Paso 2",
      titulo: "Convierte ese inventario en propuestas concretas",
    },
    {
      tipo: "parrafo",
      texto:
        "Una empresa no dice que sí a «colaborar con el club». Dice que sí a algo que puede imaginar: **su logo en la camiseta del infantil**, **el nombre del torneo de Navidad**, **tres publicaciones en vuestras redes**. Cada una de esas cosas es una oportunidad de patrocinio.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Oportunidad", "Qué recibe la empresa", "A quién le encaja"],
        ["Equipación de un equipo", "Su marca en cada partido y en cada foto", "Comercios con clientes familiares"],
        ["Valla o lona en el pabellón", "Visibilidad toda la temporada ante el público", "Talleres, inmobiliarias, gimnasios"],
        ["Publicaciones en redes", "Llegar a las familias en el móvil, con enlace", "Bares, restaurantes, tiendas"],
        ["Torneo o campus", "Nombre del evento y presencia ese día", "Negocios que quieren un gesto visible"],
        ["Calendario o lotería del club", "Su logo en las casas durante semanas", "Panaderías, ópticas, peluquerías"],
        ["Patrocinio en especie", "Lo mismo, pagado con producto o servicio", "Imprentas, fisioterapia, transporte"],
      ],
      nota: "Una misma empresa puede elegir una sola oportunidad o varias. Cuantas más opciones de distinto tamaño tengas, más fácil es que encuentre la suya.",
    },
    {
      tipo: "parrafo",
      texto:
        "Los distintos tipos de patrocinio (en dinero o en especie, por niveles, para un equipo o para un evento) los tienes ordenados en [tipos de patrocinio deportivo](/guias/tipos-de-patrocinio-deportivo). Para saber cuánto pedir en cada nivel, prueba nuestra [calculadora de patrocinio](/calculadora-patrocinio): parte de lo que cuesta vuestra temporada. Si no sabes por dónde empezar, en [ApoyaClub](/para-clubes) tienes más de 100 ideas de patrocinio: eliges las que encajan con tu club y decides las condiciones de cada una.",
    },
    {
      tipo: "consejo",
      titulo: "Dale a la empresa una forma de saber que le compensa",
      texto:
        "Lo que más convence a un comercio es poder contar lo que le trae el club. Propón un descuento o una ventaja solo para las familias del club: cada vez que alguien lo usa, la empresa sabe que llega por el patrocinio. Lo explicamos para las empresas en [cómo medir el retorno de un patrocinio](/guias/retorno-del-patrocinio-deportivo), y puedes enseñárselo.",
    },
    {
      tipo: "apartado",
      id: "paso-3-a-quien-escribir",
      antetitulo: "Paso 3",
      titulo: "Dónde buscar patrocinadores deportivos: a quién escribir primero",
    },
    {
      tipo: "parrafo",
      texto:
        "El error más común es empezar por las grandes marcas. Reciben cientos de peticiones y tienen su presupuesto comprometido con meses de antelación. Los primeros «sí» casi siempre llegan de cerca. Empieza en este orden:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Las familias del club.** Padres y madres con negocio, o que trabajan en una empresa de la zona. Ya os conocen y ya confían en vosotros.",
        "**Los comercios del barrio.** Los que ven pasar a vuestras familias cada sábado: el bar de al lado del pabellón, la panadería, la óptica, el taller.",
        "**Empresas que ya patrocinan a otro club.** No hace falta convencerlas de la idea: ya creen en el patrocinio deportivo. Solo tienes que ofrecerles algo mejor o distinto.",
        "**Empresas de tu ciudad que quieren llegar a familias.** Clínicas, academias, inmobiliarias, concesionarios.",
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "Cómo hacer la lista de empresas a las que pedir patrocinio",
    },
    {
      tipo: "parrafo",
      texto:
        "Si buscas patrocinadores y no sabes por dónde empezar, haz el recorrido que hacen tus familias: los negocios que hay entre su casa y el pabellón o el campo. Apunta nombre, teléfono y quién decide (el dueño, el gerente). Mira también quién patrocina ya a otros clubes de tu zona: sus logos están en las camisetas, en las vallas y en las redes de esos clubes.",
    },
    {
      tipo: "parrafo",
      texto:
        "En ApoyaClub, «Buscar empresas» te enseña los negocios de tu zona por tipo (cafeterías, talleres, clínicas…), hasta 50 km o en otra localidad, con su teléfono. Los que te interesan pasan a tu lista con un toque, y los que ya patrocinan a algún club de ApoyaClub salen marcados.",
    },
    {
      tipo: "consejo",
      titulo: "Haz una lista y llévala al día",
      texto:
        "Apunta cada empresa con su contacto, cuándo le escribiste y cuándo toca volver a llamar. En la herramienta «A quién escribir» de ApoyaClub tienes esa lista, el correo ya redactado para cada situación y recordatorios para no dejar ninguna a medias.",
    },
    {
      tipo: "apartado",
      id: "paso-4-dossier",
      antetitulo: "Paso 4",
      titulo: "Prepara un dossier distinto para cada empresa",
    },
    {
      tipo: "parrafo",
      texto:
        "El dossier de patrocinio es el documento que le dejas a la empresa para que lo lea con calma y lo enseñe a quien decide. No tiene que ser largo: **cuatro o cinco páginas bien hechas** convencen más que veinte genéricas. Y no debe ser el mismo para todas: a la panadería le enseñas lo que le interesa a la panadería. Tienes la estructura página a página y un ejemplo en la guía [cómo hacer un dossier de patrocinio deportivo](/guias/como-hacer-un-dossier-de-patrocinio-deportivo).",
    },
    {
      tipo: "checklist",
      titulo: "Qué debe llevar un buen dossier de patrocinio",
      elementos: [
        "Quiénes sois: el club en dos líneas, con su historia y lo que os hace especiales.",
        "Vuestros números: equipos, jugadores, familias, partidos y redes (el inventario del paso 1).",
        "Fotos reales: el equipo, el pabellón con gente, un torneo. Una foto vale más que un párrafo.",
        "Solo las oportunidades que encajan con esa empresa, explicando qué recibe con cada una.",
        "Un contacto claro: nombre, teléfono y correo de quien lleva el patrocinio.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En ApoyaClub el dossier se monta solo con los datos de tu club: para cada empresa eliges qué oportunidades le enseñas y en qué orden, y lo descargas en PDF o en Word, listo para enviar.",
    },
    {
      tipo: "llamada",
      titulo: "Prepara tu primer dossier en una tarde",
      texto: "Crea la página de tu club, elige tus oportunidades de patrocinio y descarga un dossier distinto para cada empresa.",
    },
    {
      tipo: "apartado",
      id: "paso-5-contactar",
      antetitulo: "Paso 5",
      titulo: "Cómo pedir patrocinio deportivo: en persona y con una propuesta corta",
    },
    {
      tipo: "parrafo",
      texto:
        "Un correo frío se borra en segundos. Una visita de diez minutos con el dossier en la mano se recuerda. Siempre que puedas, **ve en persona** o pide a alguien del club que conozca al dueño que os presente. Si tienes que escribir, que sea corto, personal y con una propuesta concreta. Tienes siete modelos para cada situación en [cómo pedir patrocinio por correo](/guias/como-pedir-patrocinio-por-correo-modelos).",
    },
    {
      tipo: "ejemplo",
      titulo: "Ejemplo de correo para pedir patrocinio",
      lineas: [
        "Asunto: El infantil del Club Deportivo Las Palmeras y tu panadería",
        "",
        "Hola, Marta:",
        "",
        "Soy Luis, de la directiva del Club Deportivo Las Palmeras. Muchas de nuestras 180 familias compran cada semana en tu panadería, y nos encantaría que este año fueras parte del club.",
        "",
        "Te propongo dos opciones: tu logo en la equipación del equipo infantil, o el nombre de nuestro torneo de Navidad, que reúne a más de 300 personas en el pabellón. Te adjunto un dossier de cuatro páginas con todos los detalles.",
        "",
        "¿Te viene bien que me pase el jueves por la tarde diez minutos y lo vemos juntos?",
        "",
        "Gracias,",
        "Luis · 600 000 000",
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "Por qué funciona este correo",
    },
    {
      tipo: "lista",
      elementos: [
        "Habla de **ella y de sus clientes**, no de las necesidades del club.",
        "Da **dos opciones concretas** en lugar de pedir «ayuda».",
        "Pide **un siguiente paso pequeño y con fecha**: diez minutos el jueves.",
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "Si vas en persona: qué decir en el primer minuto",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Quién eres y de qué club**, en una frase.",
        "**Qué tiene que ver el club con su negocio**: «muchas de nuestras familias viven en este barrio y compran aquí».",
        "**Una o dos propuestas concretas**, con lo que recibe con cada una.",
        "**Deja el dossier** y pregunta cuándo puedes volver a pasar o llamar para que te diga algo.",
      ],
    },
    {
      tipo: "ejemplo",
      titulo: "Ejemplo de mensaje de WhatsApp (a alguien que ya conoces)",
      lineas: [
        "Hola, Javier. Soy Ana, la madre de Hugo, del alevín del Club Deportivo Las Palmeras.",
        "",
        "Estamos buscando patrocinio para la temporada y he pensado en tu taller: cada sábado pasan por el pabellón muchas familias de la zona.",
        "",
        "¿Te puedo enseñar en cinco minutos lo que proponemos? Me paso por el taller cuando te venga bien.",
      ],
    },
    {
      tipo: "error",
      titulo: "No te rindas al primer silencio",
      texto:
        "La mayoría de los patrocinios no se cierran al primer contacto. Si no hay respuesta en una semana, vuelve a llamar o pásate por el negocio. Un recordatorio amable no molesta; desaparecer sí hace que la empresa se olvide de ti.",
    },
    {
      tipo: "apartado",
      id: "paso-6-acuerdo",
      antetitulo: "Paso 6",
      titulo: "Cierra el acuerdo por escrito",
    },
    {
      tipo: "parrafo",
      texto:
        "Cuando la empresa diga que sí, deja por escrito lo que habéis acordado, aunque sea en un correo o en un documento de una página. Evita malentendidos y demuestra que el club se toma en serio el compromiso. Tienes las cláusulas y un modelo en la guía del [contrato de patrocinio deportivo](/guias/contrato-de-patrocinio-deportivo).",
    },
    {
      tipo: "checklist",
      titulo: "Lo que debe quedar claro",
      elementos: [
        "Qué recibe la empresa, con detalle: dónde va el logo, cuántas publicaciones, qué eventos.",
        "Durante cuánto tiempo: una temporada, un evento, un año natural.",
        "Qué aporta la empresa y cuándo: dinero, producto o servicio, y en qué fechas.",
        "Quién es el contacto de cada parte.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Pregunta a tu gestoría",
      texto:
        "Cómo se factura el patrocinio y qué impuestos tiene depende de la forma jurídica de tu club y de la empresa. Antes de firmar el primero, consúltalo con quien os lleve las cuentas. Si es la empresa la que pregunta por los impuestos, mándale la guía de [ventajas fiscales del patrocinio deportivo](/guias/ventajas-fiscales-del-patrocinio-deportivo).",
    },
    {
      tipo: "apartado",
      id: "paso-7-cumplir-y-renovar",
      antetitulo: "Paso 7",
      titulo: "Cumple, demuéstralo y renueva",
    },
    {
      tipo: "parrafo",
      texto:
        "Conseguir un patrocinador cuesta mucho más que mantenerlo. Y el que no ve lo que ha recibido, no repite. Por eso el trabajo de verdad empieza después de firmar:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Apunta todo lo que prometiste** y ve marcándolo cuando esté hecho.",
        "**Guarda una prueba de cada cosa**: la foto del equipo con la camiseta, el enlace de cada publicación, la foto de la valla.",
        "**Dale las gracias en público**: una publicación mencionando al negocio, una foto en la entrega de trofeos.",
        "**Al final de la temporada, mándale un informe** con todo lo cumplido y las pruebas. Es el mejor argumento para renovar.",
        "**Pide la renovación con tiempo**, uno o dos meses antes de que acabe el acuerdo, no la semana anterior. Lo explicamos paso a paso en la guía de [cómo conseguir que tu patrocinador renueve](/guias/como-conseguir-que-el-patrocinador-renueve).",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En ApoyaClub llevas el seguimiento de cada patrocinador (lo prometido, las tareas, las fechas y las renovaciones) y, al final, le mandas un informe en PDF con todo lo cumplido.",
    },
    {
      tipo: "apartado",
      id: "errores",
      antetitulo: "Para terminar",
      titulo: "Los cinco errores más comunes",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🙏", titulo: "Pedir «una ayuda»", texto: "La empresa no sabe qué recibe. Ofrece siempre algo concreto." },
        { icono: "📄", titulo: "El mismo dossier para todos", texto: "Una panadería y un taller no buscan lo mismo. Adapta lo que enseñas." },
        { icono: "📧", titulo: "Solo correos en frío", texto: "Lo que funciona es la visita en persona o la presentación de alguien conocido." },
        { icono: "🔢", titulo: "No dar datos", texto: "Sin jugadores, familias ni seguidores, la empresa no puede valorar la propuesta." },
        { icono: "🫥", titulo: "Desaparecer después de cobrar", texto: "Sin fotos, publicaciones ni informe, no hay renovación." },
      ],
    },
  ],
  preguntas: [
    {
      pregunta: "Busco patrocinio deportivo para mi club: ¿por dónde empiezo?",
      respuesta:
        "Por apuntar lo que tiene tu club (equipos, familias, partidos, redes) y convertirlo en dos o tres propuestas concretas, por ejemplo la equipación de un equipo o el nombre de un torneo. Después, haz una lista de negocios cercanos, empezando por los de las familias del club, y ve a verlos con un dossier corto.",
    },
    {
      pregunta: "¿Qué empresas suelen estar interesadas en patrocinar a un club deportivo?",
      respuesta:
        "Sobre todo negocios que quieren llegar a las familias de su zona: bares y restaurantes, panaderías, ópticas, clínicas de fisioterapia o dentales, academias, autoescuelas, talleres, inmobiliarias y gimnasios. También las empresas que ya patrocinan a otros clubes, porque ya creen en el patrocinio deportivo.",
    },
    {
      pregunta: "¿Dónde puedo buscar patrocinio deportivo para mi club?",
      respuesta:
        "Empieza por lo más cercano: las familias del club que tienen negocio o trabajan en empresas de la zona, y los comercios del barrio que ven pasar a vuestras familias cada semana. Después, empresas que ya patrocinan a otros clubes y negocios de tu ciudad que quieren llegar a familias, como clínicas, academias o inmobiliarias.",
    },
    {
      pregunta: "¿Cómo pido patrocinio deportivo por correo o por carta?",
      respuesta:
        "Corto y personal: di quién eres, qué relación tiene el club con su negocio, propón una o dos oportunidades concretas y pide un siguiente paso con fecha, como pasarte diez minutos a enseñarle el dossier. Evita el «somos un club humilde y necesitamos ayuda»: la empresa tiene que ver qué recibe.",
    },
    {
      pregunta: "¿Cuánto dinero puedo pedir a un patrocinador?",
      respuesta:
        "Depende de tu club, de lo que ofreces y de la empresa. Lo más eficaz es preparar opciones de distinto tamaño, desde algo pequeño (unas publicaciones en redes) hasta el patrocinio principal, y dejar que la empresa elija. También puedes aceptar patrocinio en especie: producto o servicios que el club necesita.",
    },
    {
      pregunta: "¿Cuándo es el mejor momento para buscar patrocinadores?",
      respuesta:
        "Antes de que empiece la temporada, cuando las empresas deciden en qué invierten y el club tiene equipaciones y eventos por delante. También funcionan muy bien los eventos con fecha, como un torneo de Navidad o el campus de verano.",
    },
    {
      pregunta: "¿Un club pequeño puede conseguir patrocinadores?",
      respuesta:
        "Sí. Para un negocio de barrio, un club pequeño es muy valioso: reúne a las familias de su zona cada fin de semana. La clave es empezar por los comercios cercanos y por las familias del propio club, no por las grandes marcas.",
    },
    {
      pregunta: "¿Qué hago si una empresa me dice que no?",
      respuesta:
        "Agradécelo y pregunta qué tendría que cambiar para que le interesara, o si prefiere que le escribas más adelante. Un «no» de hoy puede ser un «sí» la temporada que viene, sobre todo si ve que otras empresas os apoyan.",
    },
    {
      pregunta: "¿Cuántas empresas tengo que contactar para conseguir un patrocinador?",
      respuesta:
        "No hay un número fijo, pero es normal que solo una parte diga que sí. Por eso conviene tener una lista amplia, empezar por los contactos más cercanos y hacer seguimiento a cada uno en lugar de escribir una vez y esperar.",
    },
    {
      pregunta: "¿Hay alguna plataforma para buscar patrocinadores deportivos?",
      respuesta:
        "Sí. En ApoyaClub el club crea su página y sus oportunidades de patrocinio, prepara un dossier para cada empresa, busca negocios de su zona con su teléfono y lleva el control de a quién ha escrito y quién ha contestado. Las empresas también pueden encontrar clubes de su zona y contactarles directamente, sin comisión.",
    },
    {
      pregunta: "¿Y si busco patrocinio como deportista, no para un club?",
      respuesta:
        "Los pasos son los mismos: piensa qué puede recibir la empresa (tu imagen en competiciones, tus redes, charlas o eventos), empieza por los negocios que ya te conocen y ofrece algo concreto en lugar de pedir ayuda. Lleva tus resultados y tus números de redes por escrito y cuenta después lo que la empresa ha recibido.",
    },
    {
      pregunta: "¿Necesito un dossier de patrocinio?",
      respuesta:
        "Sí, aunque sea corto. Es lo que la empresa lee con calma y enseña a quien decide. Cuatro o cinco páginas con vuestros datos, fotos reales y las oportunidades que encajan con esa empresa son suficientes.",
    },
  ],
  relacionadas: [
    "subvenciones-para-clubes-deportivos",
    "como-pedir-patrocinio-por-correo-modelos",
    "como-conseguir-que-el-patrocinador-renueve",
    "ideas-de-patrocinio-para-clubes-deportivos",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "como-promocionar-un-club-deportivo",
  ],
};
