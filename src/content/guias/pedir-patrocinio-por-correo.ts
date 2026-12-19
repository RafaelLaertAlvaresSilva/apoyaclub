import type { Guia } from "@/lib/guias/tipos";

/**
 * Modelos de correo para pedir patrocinio (Rafael, 19/12/2026).
 *
 * Los siete casos son los mismos que las plantillas del panel («A quién
 * escribir», `src/lib/plantillas-correo-club.ts`), para que la guía y la
 * herramienta digan lo mismo. Los ejemplos usan el club inventado de las
 * otras guías (Club Deportivo Las Palmeras) y no llevan cifras de dinero:
 * cada club pone las suyas.
 */
export const pedirPatrocinioPorCorreo: Guia = {
  slug: "como-pedir-patrocinio-por-correo-modelos",
  categoria: "clubes",
  titulo: "Cómo pedir patrocinio por correo: 7 modelos para copiar",
  tituloSeo: "Carta para pedir patrocinio deportivo: 7 modelos de correo",
  descripcion:
    "Siete correos para pedir patrocinio a una empresa: si os conoce o no, pedir un servicio, insistir, contestar, renovar y qué escribir cuando dicen que no.",
  entradilla:
    "La mayoría de los correos para pedir patrocinio se parecen: «somos un club humilde y necesitamos vuestra ayuda». Y la mayoría se quedan sin respuesta. Aquí tienes siete modelos para las situaciones de verdad, con lo que funciona y lo que no en cada uno, listos para cambiar los nombres y enviar.",
  portada: "/guias/pedir-patrocinio-por-correo.webp",
  portadaAlt: "Persona con la chaqueta de un club deportivo escribiendo en el portátil un correo para pedir patrocinio, con balones y el dossier de patrocinio sobre la mesa",
  publicada: "2026-12-19",
  actualizada: "2026-12-19",
  resumen: [
    "Un buen correo de patrocinio es corto: quién eres, qué tiene que ver el club con esa empresa, una o dos propuestas concretas y un siguiente paso con fecha.",
    "No se escribe igual a una empresa que ya os conoce que a una que no: a la primera se le recuerda el vínculo, a la segunda se le explica en una frase por qué le escribes a ella.",
    "Si no contestan, se vuelve a escribir a los siete o diez días con un mensaje más corto todavía. Un recordatorio no molesta; desaparecer hace que se olviden del club.",
    "El correo abre la puerta, pero lo que cierra el acuerdo suele ser una llamada o una visita de diez minutos con el dossier.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "antes-de-escribir", antetitulo: "Antes de escribir", titulo: "Las cinco partes de un buen correo de patrocinio" },
    {
      tipo: "parrafo",
      texto:
        "Quien recibe tu correo tiene un negocio que llevar y poco tiempo. En los primeros segundos decide si lo lee o lo deja para «luego», que suele ser nunca. Por eso **cada correo tiene que caber en una pantalla del móvil** y responder a una sola pregunta: ¿qué gana esta empresa si dice que sí?",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Un asunto con el nombre del club y algo suyo:** «El infantil de Las Palmeras y tu panadería» se abre; «Solicitud de patrocinio» no.",
        "**Quién eres, en una frase:** tu nombre, tu papel en el club y el club.",
        "**Por qué le escribes a esa empresa y no a otra:** vuestras familias compran allí, estáis en el mismo barrio, ya patrocina a otro deporte…",
        "**Una o dos propuestas concretas,** con lo que recibe con cada una. Nunca «cualquier ayuda es bienvenida».",
        "**Un siguiente paso pequeño y con fecha:** «¿me paso el jueves diez minutos y te lo enseño?».",
      ],
    },
    {
      tipo: "error",
      titulo: "Lo que hace que un correo se borre",
      texto:
        "Empezar contando la historia del club, hablar solo de lo que necesitáis, mandar el mismo texto a cincuenta empresas con todas en copia, adjuntar un PDF de veinte páginas sin haber hablado antes y no poner un teléfono. Si tu correo tiene alguna de estas cosas, cámbiala antes de enviarlo.",
    },
    {
      tipo: "consejo",
      titulo: "Escribe desde el correo del club, con firma",
      texto:
        "Un correo de «clubdeportivo@…» o con la firma del club (nombre, cargo, teléfono y la web del club) da más confianza que uno personal sin firma. Y la respuesta llega a donde el club la va a ver.",
    },

    { tipo: "apartado", id: "empresa-que-os-conoce", antetitulo: "Modelo 1", titulo: "A una empresa que ya os conoce" },
    {
      tipo: "parrafo",
      texto:
        "El padre de un jugador que tiene un taller, el bar de enfrente del pabellón, un antiguo jugador que ahora tiene una clínica. Es **el correo con más posibilidades**, porque ya hay confianza. Recuerda el vínculo en la primera línea y ve al grano.",
    },
    {
      tipo: "ejemplo",
      titulo: "Correo a una empresa que os conoce",
      lineas: [
        "Asunto: Hugo, el alevín y tu taller",
        "",
        "Hola, Javier:",
        "",
        "Soy Ana, de la directiva del Club Deportivo Las Palmeras (y la madre de Lucía, compañera de Hugo en el alevín).",
        "",
        "Estamos preparando la temporada y he pensado en tu taller: cada sábado pasan por el pabellón muchas familias del barrio que tienen coche y necesitan quien se lo revise.",
        "",
        "Te propongo dos opciones: tu logo en las camisetas de entrenamiento del alevín, o una lona en el pabellón durante toda la temporada. En las dos, tu taller sale en la web y en las redes del club.",
        "",
        "¿Te viene bien que me pase el martes a última hora y lo vemos en cinco minutos?",
        "",
        "Un abrazo,",
        "Ana · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },

    { tipo: "apartado", id: "empresa-que-no-os-conoce", antetitulo: "Modelo 2", titulo: "A una empresa que no os conoce" },
    {
      tipo: "parrafo",
      texto:
        "Es el correo más difícil. La empresa no sabe quién eres, así que **la primera frase tiene que darle un motivo para seguir leyendo**: algo que tenga que ver con su negocio. Si puedes, busca antes a alguien del club que la conozca y pídele que os presente: funciona mucho mejor que cualquier correo.",
    },
    {
      tipo: "ejemplo",
      titulo: "Correo a una empresa que no os conoce",
      lineas: [
        "Asunto: 180 familias del barrio y tu clínica",
        "",
        "Hola, Marta:",
        "",
        "Soy Luis, de la directiva del Club Deportivo Las Palmeras. Entrenamos a cinco minutos de tu clínica y cada semana pasan por el pabellón unas 180 familias del barrio.",
        "",
        "Muchos de nuestros jugadores y sus padres necesitan fisioterapia en algún momento de la temporada. Por eso pensamos que tiene sentido que tu clínica sea la del club: tu nombre en la equipación del primer equipo y un descuento para las familias, para que veas cuántas llegan gracias al acuerdo.",
        "",
        "Te dejo el enlace a la página del club, donde están todas las opciones. ¿Te puedo llamar el jueves por la mañana para contártelo en cinco minutos?",
        "",
        "Gracias,",
        "Luis · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Pon solo datos que sean verdad",
      texto:
        "Las 180 familias del ejemplo son eso, un ejemplo. Pon las de tu club, o el número de jugadores, o la gente que va a los partidos. Si no lo sabes, quita la frase: un dato inventado se nota y es lo primero que una empresa comprueba si le interesa.",
    },

    { tipo: "apartado", id: "pedir-un-servicio", antetitulo: "Modelo 3", titulo: "Pedir un servicio en vez de dinero" },
    {
      tipo: "parrafo",
      texto:
        "Muchas empresas que no pueden dar dinero sí pueden dar **lo que hacen**: la imprenta, la furgoneta para los desplazamientos, las comidas de un torneo, el fisio. Para el club es igual de valioso y a la empresa le cuesta menos decir que sí. Es el **patrocinio en especie**.",
    },
    {
      tipo: "ejemplo",
      titulo: "Correo para pedir un servicio",
      lineas: [
        "Asunto: El torneo de Navidad de Las Palmeras y tu imprenta",
        "",
        "Hola, Pedro:",
        "",
        "Soy Ana, del Club Deportivo Las Palmeras. En diciembre organizamos nuestro torneo de Navidad, con equipos de toda la comarca y el pabellón lleno de familias.",
        "",
        "Necesitamos los carteles y las acreditaciones, y nos encantaría que los hiciera tu imprenta. A cambio, tu logo saldría en todos los carteles, en la web del torneo y en las publicaciones del club, y te nombraríamos por megafonía en la final.",
        "",
        "¿Te puedo llamar esta semana y te cuento qué haría falta?",
        "",
        "Gracias,",
        "Ana · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },

    { tipo: "apartado", id: "volver-a-intentarlo", antetitulo: "Modelo 4", titulo: "Volver a escribir cuando no contestan" },
    {
      tipo: "parrafo",
      texto:
        "Que no contesten no quiere decir que no les interese: lo más normal es que lo hayan leído con prisa y se les haya pasado. Espera **entre siete y diez días** y vuelve a escribir, contestando a tu propio correo para que vean el primero debajo. Más corto todavía, y con una pregunta fácil de contestar.",
    },
    {
      tipo: "ejemplo",
      titulo: "Correo para volver a intentarlo",
      lineas: [
        "Asunto: Re: 180 familias del barrio y tu clínica",
        "",
        "Hola, Marta:",
        "",
        "Te escribí la semana pasada sobre el Club Deportivo Las Palmeras. Sé que andarás con mucho lío, así que te lo dejo fácil:",
        "",
        "¿Te interesa que te lo cuente, o prefieres que te escriba más adelante?",
        "",
        "Con un «sí» o un «más adelante» me vale.",
        "",
        "Gracias,",
        "Luis · 600 000 000",
      ],
    },
    {
      tipo: "error",
      titulo: "No insistas más de dos veces por correo",
      texto:
        "Si después del segundo correo sigue sin haber respuesta, cambia de camino: llama por teléfono o pásate por el negocio. Un tercer y un cuarto correo iguales ya no ayudan.",
    },

    { tipo: "apartado", id: "contestar-a-quien-pregunta", antetitulo: "Modelo 5", titulo: "Contestar a una empresa que os ha escrito" },
    {
      tipo: "parrafo",
      texto:
        "Cuando es la empresa la que pregunta, ya tienes medio camino hecho. Y aun así es **el correo que más clubes estropean**: tardan días en contestar, mandan un texto larguísimo o responden «lo que tú veas». Contesta en el mismo día si puedes, da las gracias, propón dos opciones y pide hablar.",
    },
    {
      tipo: "ejemplo",
      titulo: "Respuesta a una empresa interesada",
      lineas: [
        "Asunto: Re: Patrocinio del Club Deportivo Las Palmeras",
        "",
        "Hola, Carmen:",
        "",
        "¡Muchas gracias por escribirnos! Nos hace mucha ilusión que tu academia quiera apoyar al club.",
        "",
        "Por lo que nos cuentas, creo que te encajan dos opciones: el nombre de nuestro campus de verano, que reúne a niños de seis a doce años del barrio, o tu logo en la equipación de las categorías de cantera. Te adjunto una página con lo que incluye cada una.",
        "",
        "¿Hablamos por teléfono mañana o el viernes? Dime qué hora te viene mejor.",
        "",
        "Un saludo,",
        "Luis · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },

    { tipo: "apartado", id: "renovar", antetitulo: "Modelo 6", titulo: "Renovar con un patrocinador que ya os apoya" },
    {
      tipo: "parrafo",
      texto:
        "Es más fácil que siga una empresa que ya os apoya que conseguir una nueva. Pero hay que pedirlo **antes de que acabe la temporada**, no en septiembre, cuando ya ha decidido en qué gasta. Y hay que hacerlo contando lo que ha recibido: las fotos, las publicaciones, el torneo con su nombre.",
    },
    {
      tipo: "ejemplo",
      titulo: "Correo para renovar",
      lineas: [
        "Asunto: Gracias por esta temporada, Marta",
        "",
        "Hola, Marta:",
        "",
        "Antes de que termine la temporada queríamos darte las gracias. Este año tu clínica ha estado en la equipación del primer equipo en todos los partidos, en la web del club y en las publicaciones de cada jornada. Te adjunto un resumen con las fotos y los enlaces.",
        "",
        "Nos encantaría seguir contigo la temporada que viene. Si te parece, te propongo lo mismo y añadimos una charla de prevención de lesiones para las familias, dada por tu equipo.",
        "",
        "¿Nos vemos la semana que viene y lo hablamos?",
        "",
        "Un abrazo,",
        "Luis · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },
    {
      tipo: "consejo",
      titulo: "El resumen de la temporada es lo que más convence",
      texto:
        "Una empresa renueva cuando ve lo que recibió. Ve guardando durante el año las fotos con su logo, los enlaces a las publicaciones y lo que se hizo en cada evento. En ApoyaClub lo vas apuntando y al final sale el informe para el patrocinador ya hecho.",
    },

    { tipo: "apartado", id: "cuando-dicen-que-no", antetitulo: "Modelo 7", titulo: "Qué contestar cuando una empresa dice que no" },
    {
      tipo: "parrafo",
      texto:
        "Un «no» de este año puede ser un «sí» el año que viene. Lo peor que puedes hacer es no contestar o contestar molesto. Da las gracias, pregunta qué cambiaría su respuesta y **deja la puerta abierta** con una fecha.",
    },
    {
      tipo: "ejemplo",
      titulo: "Respuesta a un «no»",
      lineas: [
        "Asunto: Re: El infantil de Las Palmeras y tu panadería",
        "",
        "Hola, Carlos:",
        "",
        "Muchas gracias por contestar y por decírnoslo claro, lo entendemos perfectamente.",
        "",
        "Si te parece, te escribo en mayo, cuando preparamos la temporada que viene. Y si hay algo que haría que os encajara más (otro equipo, un evento concreto, algo para tus clientes), dímelo y lo tenemos en cuenta.",
        "",
        "Mientras tanto, estáis invitados a cualquier partido.",
        "",
        "Un saludo,",
        "Luis · Club Deportivo Las Palmeras · 600 000 000",
      ],
    },

    { tipo: "apartado", id: "despues-de-enviar", antetitulo: "Después de enviar", titulo: "Cómo llevar el control de a quién has escrito" },
    {
      tipo: "parrafo",
      texto:
        "Cuando escribes a diez o veinte empresas, es fácil perder la cuenta: a quién le tocaba volver a escribir, quién dijo «más adelante», a quién había que llamar el jueves. Apúntalo todo en una lista sencilla.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Empresa", "Contacto", "Qué le enviaste", "Fecha", "Próximo paso"],
        ["Taller del barrio", "Javier (padre de Hugo)", "Modelo 1", "Lunes", "Pasar el martes"],
        ["Clínica de fisioterapia", "Recepción", "Modelo 2", "Martes", "Volver a escribir en 7 días"],
        ["Imprenta", "Pedro", "Modelo 3", "Martes", "Llamar el viernes"],
      ],
      nota: "Una hoja de cálculo o un cuaderno sirven. Lo importante es apuntar el próximo paso con su fecha.",
    },
    {
      tipo: "llamada",
      titulo: "Los siete correos, ya escritos con los datos de tu club",
      texto:
        "En «A quién escribir» de ApoyaClub tienes tu lista de empresas con su seguimiento y estos siete correos, que se rellenan solos con los datos de tu club. Tú los repasas y los envías desde tu propio correo.",
    },
    {
      tipo: "checklist",
      titulo: "Antes de darle a enviar",
      elementos: [
        "El asunto lleva el nombre del club y algo de la empresa.",
        "Pones el nombre de la persona, no «Estimados señores».",
        "Cabe en una pantalla del móvil.",
        "Hay una o dos propuestas concretas, no «cualquier ayuda».",
        "Todos los datos del club son reales.",
        "Pides un siguiente paso con fecha.",
        "Lleva tu nombre, tu cargo y un teléfono.",
        "Has apuntado cuándo volver a escribir.",
      ],
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cómo se escribe una carta para pedir patrocinio deportivo?",
      respuesta:
        "Corta y personal: quién eres y de qué club, por qué le escribes a esa empresa en concreto, una o dos propuestas con lo que recibe a cambio y un siguiente paso con fecha, como una llamada o una visita de diez minutos. Evita empezar por la historia del club o por lo que necesitáis.",
    },
    {
      pregunta: "¿Es mejor una carta en papel o un correo?",
      respuesta:
        "Para la mayoría de las empresas, un correo o un mensaje es más rápido y más fácil de contestar. Una carta en papel puede funcionar si la llevas tú en persona al negocio con el dossier. Lo que nunca falla es la visita o la llamada: el correo sirve para abrir la puerta.",
    },
    {
      pregunta: "¿Adjunto el dossier en el primer correo?",
      respuesta:
        "Si la empresa no os conoce, mejor no: un PDF de una empresa desconocida se abre poco. Pon un enlace a la página del club y deja el dossier para cuando ya hayáis hablado. Si ya os conoce o os lo ha pedido, adjúntalo, pero que sea corto.",
    },
    {
      pregunta: "¿Cuántas veces puedo volver a escribir si no contestan?",
      respuesta:
        "Una vez más por correo, a los siete o diez días, con un mensaje muy corto. Si tampoco contestan, cambia de camino: llama o pásate por el negocio. Insistir por correo más de dos veces ya no suele ayudar.",
    },
    {
      pregunta: "¿Puedo mandar el mismo correo a todas las empresas?",
      respuesta:
        "Puedes usar la misma estructura, pero cambia en cada uno el nombre de la persona, la frase de por qué le escribes a ella y las propuestas que le encajan. Y nunca pongas a todas las empresas en copia en el mismo correo.",
    },
    {
      pregunta: "¿Desde qué correo tengo que escribir?",
      respuesta:
        "Mejor desde el correo del club o, si no tenéis, desde el tuyo con una firma que diga tu cargo en el club, tu teléfono y la web del club. Así la empresa sabe con quién habla y la respuesta llega a quien la tiene que ver.",
    },
  ],
  relacionadas: [
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "ideas-de-patrocinio-para-clubes-deportivos",
  ],
};
