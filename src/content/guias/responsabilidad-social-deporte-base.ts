import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: responsabilidad social (RSC) con el deporte de
 * base (Rafael, 1/1/2027). Para la empresa que quiere hacer algo por su
 * zona que se note de verdad, no solo poner un logo.
 *
 * Fuentes (comprobadas el 1/1/2027):
 * - ONU: el párrafo 37 de la Agenda 2030 (2015) reconoce el deporte como
 *   facilitador del desarrollo sostenible (un.org/es/node/22577).
 * - OMS/OPS, 9/11/2026: uno de cada cuatro adolescentes de 11 a 17 años
 *   no hizo 60 minutos de actividad física ningún día de la semana
 *   anterior; solo el 14 % los siete días (paho.org). Chicas menos
 *   activas: 84,7 % frente a 77,6 % de chicos sin llegar al mínimo, en
 *   la ficha de la OMS Europa.
 * - «¿Sabías que…?»: el FC Barcelona llevó el logo de UNICEF en la
 *   camiseta desde 2006 y además donaba 1,5 millones de euros al año
 *   (Fundación FC Barcelona, «Our History»).
 * - Patrocinio o donación: se remite a la guía que ya lo explica.
 */
export const responsabilidadSocialDeporteBase: Guia = {
  slug: "responsabilidad-social-empresas-deporte-base",
  categoria: "empresas",
  titulo: "Responsabilidad social (RSC) y deporte base: cómo ayudar de verdad a un club de tu zona",
  tituloSeo: "Responsabilidad social (RSC) y deporte base: guía para empresas",
  descripcion:
    "Cómo hacer responsabilidad social (RSC) con el deporte de base: qué proyectos apoyar, patrocinio o donación, y cómo medirlo y contarlo sin que parezca marketing.",
  entradilla:
    "Muchas empresas quieren hacer algo por su entorno y no saben por dónde empezar. El club de deporte de base de tu zona es una de las opciones más cercanas: niños y niñas que se mueven, familias del barrio y un proyecto que se ve cada semana. Esta guía te explica qué proyectos encajan, cómo plantearlo y cómo contarlo sin que parezca solo marketing.",
  portada: "/guias/responsabilidad-social-deporte-base.webp",
  portadaAlt:
    "Portada de la guía «Responsabilidad social (RSC) y deporte base» con proyectos que puede apoyar una empresa: becas, equipo femenino, deporte inclusivo y hábitos saludables",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "El deporte de base encaja con la responsabilidad social: la ONU lo reconoce como un facilitador del desarrollo sostenible, y la mayoría de los adolescentes se mueve menos de lo recomendado.",
    "Funciona mejor un proyecto concreto (becas, un equipo femenino, deporte inclusivo) que un logo suelto.",
    "Puede ser patrocinio, con visibilidad a cambio, o donación, sin contraprestación: cada uno se trata distinto y conviene verlo con tu gestor.",
    "Pon números sencillos desde el principio (cuántos niños, cuántas becas, cuántas horas) para poder contarlo con datos.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "por-que", antetitulo: "El porqué", titulo: "Por qué el deporte de base encaja con la responsabilidad social" },
    {
      tipo: "parrafo",
      texto:
        "La responsabilidad social (en las empresas grandes la llaman RSC, responsabilidad social corporativa) es lo que una empresa hace por su entorno más allá de vender. El deporte de base tiene algo difícil de encontrar: **es cercano, se ve y llega a familias de todo tipo**. Y no es una idea nuestra: la Agenda 2030 de Naciones Unidas dedica su párrafo 37 al deporte y lo reconoce como un facilitador del desarrollo sostenible ([Naciones Unidas](https://www.un.org/es/node/22577)).",
    },
    {
      tipo: "parrafo",
      texto:
        "Además, hace falta. Según las estimaciones de la OMS publicadas en noviembre de 2026, **uno de cada cuatro adolescentes de 11 a 17 años no hizo al menos 60 minutos de actividad física ningún día de la semana anterior**, y solo el 14 % los hizo los siete días ([OPS/OMS](https://www.paho.org/es/noticias/9-11-2026-uno-cada-cuatro-adolescentes-todo-mundo-declaro-no-haber-tenido-ningun-dia)). Y las chicas se mueven menos que los chicos: en las estimaciones anteriores de la OMS, no llegaban al mínimo recomendado el 84,7 % de ellas frente al 77,6 % de ellos ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Un club que entrena tres tardes a la semana es justo lo contrario.",
    },
    {
      tipo: "consejo",
      titulo: "¿Sabías que…?",
      texto:
        "En 2006 el FC Barcelona puso el logo de UNICEF en su camiseta y, en vez de cobrar por ello, se comprometió a donar 1,5 millones de euros al año a sus proyectos ([Fundación FC Barcelona](https://foundation.fcbarcelona.com/en/card/3991648)). El mundo al revés: el club pagaba por llevar el logo. No hace falta llegar a tanto, pero dice mucho de lo que vale unir una marca a una causa.",
    },
    { tipo: "apartado", id: "proyectos", antetitulo: "Ideas concretas", titulo: "Qué proyectos puedes apoyar" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎟️", titulo: "Becas para familias", texto: "Pagar la cuota de los niños cuyas familias no pueden. Es de lo que más se agradece y se mide fácil." },
        { icono: "⚽", titulo: "El equipo femenino", texto: "Ayudar a que haya equipo de chicas o a que no desaparezca: ficha, material, viajes." },
        { icono: "♿", titulo: "Deporte inclusivo", texto: "Un grupo de deporte adaptado o la integración de chicos y chicas con discapacidad en los equipos." },
        { icono: "🍎", titulo: "Hábitos saludables", texto: "Charlas de alimentación o prevención de lesiones para las familias, con profesionales de tu empresa o de fuera." },
        { icono: "🤝", titulo: "Voluntariado", texto: "Que tu equipo ayude en un torneo o en una jornada del club. Une a tu plantilla con el barrio." },
        { icono: "🏫", titulo: "Deporte en el colegio", texto: "Que el club lleve actividades a un colegio o a un barrio donde no hay oferta deportiva." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Muchos clubes ya hacen acción social por su cuenta: visitas a asociaciones, campañas de recogida, jornadas con colegios. **Pregunta qué hacen ya**: apoyar algo que funciona suele dar más resultado que inventar un proyecto desde cero.",
    },
    { tipo: "apartado", id: "patrocinio-o-donacion", antetitulo: "La forma", titulo: "¿Patrocinio o donación?" },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocinio", "Donación"],
        ["Qué recibes", "Visibilidad: tu marca en la camiseta, en redes, en el torneo", "Nada a cambio, o solo un agradecimiento"],
        ["Cuándo encaja", "Quieres que se te asocie con el proyecto", "Quieres ayudar sin hacer publicidad"],
        ["Impuestos", "Es un servicio de publicidad y lleva IVA", "Solo desgrava si el club está acogido a la Ley 49/2002, por ejemplo por estar declarado de utilidad pública"],
      ],
      nota: "Son dos cosas distintas para Hacienda. Lo explicamos en [patrocinio, donación o mecenazgo](/guias/patrocinio-donacion-o-mecenazgo-club-deportivo) y en [ventajas fiscales del patrocinio](/guias/ventajas-fiscales-del-patrocinio-deportivo). Confírmalo con tu gestor.",
    },
    { tipo: "apartado", id: "medir", antetitulo: "Con datos", titulo: "Cómo medirlo y contarlo" },
    {
      tipo: "parrafo",
      texto:
        "La responsabilidad social que no se puede contar con datos se queda en una foto. Acuerda con el club, desde el principio, **tres o cuatro números sencillos** y que te los mande al final de la temporada.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Proyecto", "Qué medir"],
        ["Becas", "Cuántos niños han jugado gracias a ellas y cuántas temporadas"],
        ["Equipo femenino", "Cuántas chicas hay inscritas y cuántas había antes"],
        ["Deporte inclusivo", "Cuántos participantes y cuántas sesiones"],
        ["Hábitos saludables", "Cuántas charlas y cuántas familias asistieron"],
        ["Voluntariado", "Cuántas personas de tu empresa y cuántas horas"],
      ],
      nota: "Números que el club pueda contar sin esfuerzo. Mejor pocos y reales que muchos e inventados.",
    },
    {
      tipo: "checklist",
      titulo: "Para contarlo bien",
      elementos: [
        "Cuenta el proyecto y a quién ayuda, no solo que tu empresa está detrás",
        "Usa los números que acordasteis, con la temporada a la que se refieren",
        "Si salen menores en fotos o vídeos, el club necesita el permiso de sus padres o tutores",
        "Deja que hable el club: su agradecimiento convence más que tu anuncio",
        "Repítelo cada temporada: la ayuda de un año y fuera no se la cree nadie",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Mira qué acción social hacen los clubes de tu zona",
      texto:
        "En ApoyaClub los clubes cuentan en su página lo que hacen fuera del campo, además de lo que ofrecen a las empresas y lo que necesitan. Así encuentras un proyecto que ya funciona. Buscar es gratis y no hace falta registrarse.",
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores que conviene evitar" },
    {
      tipo: "error",
      titulo: "Llamar responsabilidad social a un logo",
      texto: "Si solo pones tu marca en la camiseta, es patrocinio, y está bien. Llamarlo responsabilidad social sin un proyecto detrás se nota y resta.",
    },
    {
      tipo: "error",
      titulo: "Prometer y desaparecer",
      texto: "Unas becas un año y nada el siguiente dejan a familias colgadas. Si no puedes seguir, avísalo con tiempo.",
    },
    {
      tipo: "error",
      titulo: "Usar imágenes de menores sin permiso",
      texto: "Antes de publicar fotos o vídeos de niños, confirma con el club que tiene el permiso de sus padres o tutores.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Apoyar a un club de deporte base cuenta como responsabilidad social?",
      respuesta:
        "Sí, si hay un proyecto detrás: becas para familias, un equipo femenino, deporte inclusivo, hábitos saludables o voluntariado. Solo poner un logo es patrocinio, no responsabilidad social.",
    },
    {
      pregunta: "¿Es mejor patrocinio o donación?",
      respuesta:
        "Depende de lo que quieras: con patrocinio recibes visibilidad y lleva IVA; con donación no recibes nada a cambio, y solo desgrava si el club está acogido a la Ley 49/2002, por ejemplo por estar declarado de utilidad pública. Confírmalo con tu gestor.",
    },
    {
      pregunta: "¿Cómo demuestro el impacto?",
      respuesta:
        "Acordando con el club tres o cuatro números sencillos desde el principio, como cuántos niños se han beneficiado o cuántas horas de voluntariado, y pidiéndoselos al final de la temporada.",
    },
  ],
  relacionadas: [
    "patrocinio-donacion-o-mecenazgo-club-deportivo",
    "por-que-patrocinar-un-club-deportivo-de-tu-barrio",
    "ventajas-fiscales-del-patrocinio-deportivo",
  ],
};
