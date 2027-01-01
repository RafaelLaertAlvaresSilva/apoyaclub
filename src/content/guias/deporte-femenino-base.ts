import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: patrocinar el deporte femenino de base (Rafael,
 * 1/1/2027).
 *
 * Fuentes (comprobadas el 1/1/2027):
 * - Licencias: el 25,5 % de las licencias federadas de 2025 son de
 *   mujeres (MEFD/CSD, Estadística de Deporte Federado 2025). Más de un
 *   millón de federadas desde 2023 (nota del Ministerio, octubre 2025).
 * - OMS Europa: el 84,7 % de las chicas y el 77,6 % de los chicos
 *   adolescentes no llegan a la actividad física recomendada.
 * - Entrenadoras: el CSD convoca ayudas para que haya más mujeres en
 *   cuerpos técnicos (misma nota del Ministerio).
 * - «¿Sabías que…?»: Iberdrola dio nombre a la liga femenina de fútbol
 *   en agosto de 2016 (Primera Iberdrola) y hoy apoya a más de 800.000
 *   deportistas de 35 federaciones (web de Iberdrola y su nota del
 *   25/11/2025). El 42 % de crecimiento de licencias es lo que dice la
 *   propia Iberdrola (nota del 28/2/2022), y así se cuenta.
 */
export const deporteFemeninoBase: Guia = {
  slug: "patrocinar-deporte-femenino-de-base",
  categoria: "empresas",
  titulo: "Patrocinar el deporte femenino de base: por qué ahora y cómo hacerlo bien",
  tituloSeo: "Patrocinar deporte femenino de base: guía para empresas",
  descripcion:
    "Por qué patrocinar un equipo femenino de base: datos de licencias, qué puedes patrocinar, cómo hacerlo con respeto y qué errores evitar. Con ejemplos y fuentes.",
  entradilla:
    "En el deporte de base, los equipos de chicas suelen ser los que menos apoyo tienen: menos equipos, menos patrocinadores y menos dinero para viajes o equipaciones. Para una empresa es una oportunidad de ayudar donde más se nota y de que su marca destaque. Esta guía te explica por qué es un buen momento y cómo hacerlo bien.",
  portada: "/guias/deporte-femenino-base.webp",
  portadaAlt:
    "Portada de la guía «Patrocinar el deporte femenino de base» con lo que puede patrocinar una empresa: equipaciones, fichas, un torneo y entrenadoras",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "Solo una de cada cuatro licencias federadas en España es de una mujer: hay menos equipos de chicas y suelen tener menos apoyo.",
    "Puedes patrocinar lo que más cuesta mantener: equipaciones, fichas, viajes, un torneo de chicas o la formación de entrenadoras.",
    "Trata al equipo femenino igual que al masculino: mismas condiciones, mismos contenidos y nada de tratarlo como caridad.",
    "Comprométete al menos una temporada y pide números sencillos, como cuántas chicas juegan, para poder contarlo.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "por-que", antetitulo: "Los datos", titulo: "Por qué el deporte femenino de base necesita apoyo" },
    {
      tipo: "parrafo",
      texto:
        "En 2025, **solo el 25,5 % de las licencias federadas en España eran de mujeres**, frente al 74,5 % de hombres ([Estadística de Deporte Federado 2025](https://www.educacionfpydeportes.gob.es/va/dam/jcr:502bb031-390e-4eb7-8152-866d1c9a9632/estadistica-de-deporte-federado-2025.pdf)). Va a mejor: desde 2023 hay más de un millón de mujeres federadas, máximos históricos ([Ministerio de Educación, FP y Deportes](https://www.educacionfpydeportes.gob.es/en/prensa/actualidad/2025/10/20251026-lideres.html)). Pero la diferencia sigue siendo grande.",
    },
    {
      tipo: "parrafo",
      texto:
        "Y empieza pronto: según la OMS, el **84,7 % de las chicas adolescentes no llega a la actividad física recomendada**, frente al 77,6 % de los chicos ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Un equipo de chicas que entrena y compite cada semana ayuda justo ahí.",
    },
    {
      tipo: "consejo",
      titulo: "¿Sabías que…?",
      texto:
        "En agosto de 2016 Iberdrola le puso su nombre a la liga de fútbol femenino, que pasó a llamarse Primera Iberdrola ([Iberdrola](https://www.iberdrola.com/te-interesa/lifestyle/ligas-futbol-femenino-2017-2018)). Hoy apoya a más de 800.000 deportistas de 35 federaciones y da nombre a más de 100 competiciones ([Iberdrola](https://www.iberdrola.com/sala-comunicacion/noticias/detalle/iberdrola-renueva-su-impulso-al-futbol-femenino-hasta-2030)). Según la propia empresa, desde 2016 las licencias femeninas de las federaciones que apoya han crecido un 42 % ([Iberdrola](https://www.iberdrola.com/sala-comunicacion/noticias/detalle/iberdrola-extiende-compromiso-igualdad-mas-600000-mujeres-deportistas)). Empezó por una liga.",
    },
    { tipo: "apartado", id: "por-que-te-conviene", antetitulo: "Para tu empresa", titulo: "Por qué le conviene a tu negocio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "✨", titulo: "Tu marca destaca", texto: "En muchos clubes el equipo femenino tiene pocos patrocinadores o ninguno: tu marca no se pierde entre otras." },
        { icono: "👨‍👩‍👧", titulo: "Llegas a las familias", texto: "Detrás de cada jugadora hay padres, madres, abuelos y amigos que van a los partidos y te ven." },
        { icono: "🤝", titulo: "Un mensaje coherente", texto: "Apoyar la igualdad con algo concreto, en tu barrio, se entiende y se recuerda mejor que un anuncio." },
      ],
    },
    { tipo: "apartado", id: "que-patrocinar", antetitulo: "Ideas concretas", titulo: "Qué puedes patrocinar" },
    {
      tipo: "tabla",
      filas: [
        ["Qué", "Por qué ayuda", "Qué recibes"],
        ["Las equipaciones del equipo", "Una equipación propia les da identidad de equipo", "Tu logo en la camiseta que llevan todo el año"],
        ["Las fichas e inscripciones", "Es lo que hace que un equipo exista o no", "Tu nombre asociado a que el equipo pueda competir"],
        ["Los viajes", "Los partidos de fuera son de los mayores gastos", "Tu marca en las fotos y vídeos de cada salida"],
        ["Un torneo de chicas", "Da visibilidad y atrae a más niñas", "El nombre del torneo, lonas y redes"],
        ["La formación de entrenadoras", "El CSD tiene ayudas para que haya más mujeres en los cuerpos técnicos: todavía faltan", "Un apoyo que el club cuenta en su página y en el dossier"],
        ["Una jornada de «trae a una amiga»", "Es como entran muchas niñas en un deporte", "Tu marca en la jornada y en su difusión"],
      ],
      nota: "Pregunta al club qué le falta de verdad. Lo que más necesita un equipo de chicas no siempre es lo mismo que uno de chicos.",
    },
    { tipo: "apartado", id: "hacerlo-bien", antetitulo: "Con respeto", titulo: "Cómo hacerlo bien" },
    {
      tipo: "checklist",
      titulo: "Antes de firmar",
      elementos: [
        "Mismas condiciones que tendrías con un equipo masculino: mismo tipo de visibilidad y mismo trato",
        "Los contenidos hablan del deporte: partidos, esfuerzo, resultados, no del aspecto de las jugadoras",
        "Si son menores, el club necesita el permiso de sus padres o tutores para fotos y vídeos",
        "Al menos una temporada entera: un equipo no se monta ni se mantiene en tres meses",
        "Números sencillos para el final: cuántas chicas juegan y cuántas había antes",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Si además quieres que tu apoyo forme parte de la responsabilidad social de tu empresa, en la guía de [responsabilidad social y deporte base](/guias/responsabilidad-social-empresas-deporte-base) tienes cómo medirlo y contarlo. Y si lo que quieres es aportar material o un servicio en vez de dinero, mira el [patrocinio en especie](/guias/patrocinio-en-especie-productos-o-servicios).",
    },
    {
      tipo: "llamada",
      titulo: "Encuentra clubes con equipo femenino cerca de ti",
      texto:
        "En ApoyaClub cada club enseña sus equipos, también los femeninos, con su categoría, y lo que ofrece a las empresas con su precio. Así ves a quién puedes apoyar. Buscar es gratis y no hace falta registrarse.",
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores que conviene evitar" },
    {
      tipo: "error",
      titulo: "Tratarlo como caridad",
      texto: "Un equipo femenino no es una obra benéfica: compite, entrena y tiene su público. Plantéalo como un patrocinio normal, con lo que das y lo que recibes.",
    },
    {
      tipo: "error",
      titulo: "Fijarse en la imagen y no en el deporte",
      texto: "Los contenidos que hablan del aspecto de las jugadoras y no de cómo juegan hacen daño al equipo y a tu marca.",
    },
    {
      tipo: "error",
      titulo: "Un año y fuera",
      texto: "Si el equipo se acostumbra a tus equipaciones o tus viajes y desaparecen de golpe, puede quedarse sin competir. Avisa con tiempo si no vas a seguir.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Por qué patrocinar un equipo femenino de base?",
      respuesta:
        "Porque tiene menos apoyo: solo una de cada cuatro licencias federadas en España es de una mujer. Tu ayuda se nota más, tu marca destaca entre menos patrocinadores y llegas a las familias de las jugadoras.",
    },
    {
      pregunta: "¿Qué se puede patrocinar en un equipo femenino?",
      respuesta:
        "Lo que más cuesta mantener: equipaciones, fichas e inscripciones, viajes, un torneo de chicas, la formación de entrenadoras o una jornada para que nuevas niñas prueben el deporte.",
    },
    {
      pregunta: "¿Cuesta lo mismo que patrocinar un equipo masculino?",
      respuesta:
        "Cada club pone su precio según lo que ofrece y a cuánta gente llega. Pide lo mismo que pedirías a cualquier equipo: qué incluye, cuánta gente lo ve y cuánto dura.",
    },
  ],
  relacionadas: [
    "responsabilidad-social-empresas-deporte-base",
    "cuanto-cuesta-patrocinar-un-equipo-de-base",
    "como-elegir-que-club-patrocinar",
  ],
};
