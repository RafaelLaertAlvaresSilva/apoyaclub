import type { Guia } from "@/lib/guias/tipos";

/**
 * Las dos primeras guías para empresas (Rafael, 18/12/2026).
 *
 * A las empresas no se les habla del «club de tu barrio» sino del «club
 * deportivo que está cerca de tu empresa» (Rafael, 19/12/2026): no todas
 * están en un barrio (polígonos, pueblos). La dirección de la guía se
 * queda como estaba para no perder lo que Google ya conoce.
 *
 * La fiscal se escribió comprobando cada dato en fuentes oficiales: la
 * web de un club decía que el patrocinio se factura «sin IVA» y que se
 * deduce «hasta un 30 %», y las dos cosas eran falsas o estaban
 * desactualizadas. Si cambia la ley, hay que revisar sobre todo los
 * porcentajes de la Ley 49/2002 (art. 19 y 20) y la fecha `actualizada`.
 *
 * - Comparación con 1.000 euros (20/12/2026): tipo general del IS del
 *   25 % (Ley 27/2014); los donativos no son gasto deducible (art. 15.e
 *   LIS); deducción del art. 20 de la Ley 49/2002.
 * Fuentes comprobadas el 18/12/2026:
 * - Ley 49/2002, arts. 2, 16 y 25 (hacienda.gob.es).
 * - Agencia Tributaria: novedades del Real Decreto-ley 6/2023 en IRPF y
 *   en Impuesto sobre Sociedades (porcentajes desde el 1/1/2024).
 * - Dirección General de Tributos, consulta V1342-25 (16/7/2025): el
 *   patrocinio publicitario de un club tributa al 21 %; el convenio de
 *   colaboración del art. 25 con una entidad de la Ley 49 no lleva IVA.
 */

export const porQuePatrocinarUnClub: Guia = {
  slug: "por-que-patrocinar-un-club-deportivo-de-tu-barrio",
  categoria: "empresas",
  titulo: "Por qué patrocinar al club deportivo que está cerca de tu empresa (y qué recibes a cambio)",
  tituloSeo: "Patrocinar un club deportivo: ventajas para tu empresa",
  descripcion:
    "Qué gana una empresa al patrocinar un club deportivo de su zona, qué puede recibir a cambio, cuánto implica y cómo elegir el club y la propuesta adecuados.",
  entradilla:
    "Un club deportivo de base reúne cada semana a cientos de familias de tu zona: jugadores, padres, abuelos y vecinos que también son tus clientes. Patrocinarlo no es una donación a fondo perdido: bien planteado, es publicidad cercana, imagen de empresa comprometida y una relación que dura años.",
  portada: "/guias/patrocinar-club-barrio.webp",
  portadaAlt: "Camiseta de un club con el cartel «Tu empresa aquí» junto a lo que recibe una empresa patrocinadora: visibilidad, valores, promoción, imagen y clientes locales",
  publicada: "2026-12-19",
  actualizada: "2026-12-31",
  resumen: [
    "Un club de base te pone delante de las familias de tu zona cada semana, en un ambiente en el que la gente agradece a quien apoya a sus hijos.",
    "A cambio de tu apoyo puedes recibir tu logo en la equipación o en el campo, presencia en la web y las redes del club, un partido o un torneo con tu nombre y un informe de lo cumplido.",
    "No hace falta un gran presupuesto: hay propuestas pequeñas, en especie o con descuentos para las familias, y otras más grandes para el primer equipo o un torneo.",
    "Elige un club cercano a tus clientes, pide propuestas concretas por escrito y un resumen al final de la temporada.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "que-gana", antetitulo: "Lo que gana tu empresa", titulo: "Qué gana una empresa al patrocinar un club de base" },
    {
      tipo: "parrafo",
      texto:
        "La publicidad de siempre llega a mucha gente que no está cerca de tu negocio. Un club de base es lo contrario: **llega a pocas personas, pero son justo las de tu zona**, y las ve cada semana. Además lo hace en un momento en que están contentas, viendo jugar a sus hijos, y con un mensaje que se recuerda: «esta empresa apoya a nuestro club».",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📍", titulo: "Clientes de tu zona", texto: "Familias, vecinos y aficionados que viven, compran y trabajan cerca de ti." },
        { icono: "🤝", titulo: "Imagen de empresa comprometida", texto: "Apoyar al deporte de los niños de tu zona se agradece y se recuerda." },
        { icono: "🔁", titulo: "Presencia todo el año", texto: "Cada partido, cada entrenamiento y cada publicación del club, durante la temporada." },
        { icono: "📣", titulo: "Boca a boca", texto: "Las familias del club se lo cuentan a otras familias. Es la publicidad que más convence." },
        { icono: "👥", titulo: "Contactos con otras empresas", texto: "Muchos clubes reúnen a sus patrocinadores: es una forma de conocer a otros negocios de la zona." },
        { icono: "💼", titulo: "Orgullo para tu equipo", texto: "A tus empleados también les gusta trabajar en una empresa que apoya a su ciudad." },
      ],
    },
    { tipo: "apartado", id: "que-recibe", antetitulo: "A cambio", titulo: "Qué puede ofrecerte un club a cambio de tu apoyo" },
    {
      tipo: "parrafo",
      texto:
        "Cada club tiene sus propias propuestas, pero la mayoría ofrecen cosas de esta lista. Lo importante es que **sepas desde el principio qué vas a recibir**, por escrito.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Tu logo en la equipación:** de un equipo de cantera, de todo el club o del primer equipo.",
        "**Presencia en las instalaciones:** lonas o carteles en el campo o en el pabellón, que salen en las fotos de cada partido.",
        "**Web y redes del club:** tu empresa en la página de patrocinadores y menciones en las publicaciones de la temporada.",
        "**Un partido o un torneo con tu nombre:** megafonía, saque de honor, fotos y publicaciones de ese día.",
        "**Encuentros con otras empresas:** algunos clubes organizan reuniones de patrocinadores para que se conozcan entre ellos.",
        "**Noticias y entrevistas:** la presentación del acuerdo, o una entrevista a alguien de tu empresa en la web del club.",
        "**Un informe al final de la temporada:** lo que el club cumplió, con fotos y enlaces, para que veas qué recibiste.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Pide también algo para tus clientes",
      texto:
        "Un descuento para las familias del club, o un código que solo tengan ellas, te dice cuántas personas llegan a tu negocio gracias al patrocinio. Es la forma más sencilla de medirlo.",
    },
    { tipo: "apartado", id: "cuanto", antetitulo: "Presupuesto", titulo: "Cuánto cuesta patrocinar un club de base" },
    {
      tipo: "parrafo",
      texto:
        "No hay un precio fijo: **cada club pone los suyos**, según su tamaño, su categoría y lo que ofrece. Lo que sí hay son tamaños de patrocinio distintos, para que cualquier negocio encuentre el suyo:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Tamaño", "Ejemplos", "Para quién"],
        ["Pequeño o en especie", "Material, transporte, comida para un torneo, un descuento para las familias", "Comercios que quieren empezar sin arriesgar"],
        ["Mediano", "La equipación de un equipo de cantera, una lona, un partido patrocinado", "Negocios de la zona que quieren verse toda la temporada"],
        ["Grande", "El primer equipo, todo el club o un torneo con tu nombre", "Empresas que quieren ser «la empresa del club»"],
      ],
      nota: "Pregunta siempre qué incluye cada propuesta. Dos propuestas al mismo precio pueden dar cosas muy distintas. Si quieres aportar producto o servicio en vez de dinero, mira la guía del [patrocinio en especie](/guias/patrocinio-en-especie-productos-o-servicios).",
    },
    {
      tipo: "parrafo",
      texto:
        "Patrocinar también tiene consecuencias fiscales: el IVA, si es un gasto deducible o si hay deducciones por donar. Lo explicamos en la [guía de ventajas fiscales del patrocinio deportivo](/guias/ventajas-fiscales-del-patrocinio-deportivo), y es importante que lo confirmes con tu gestor.",
    },
    { tipo: "apartado", id: "como-elegir", antetitulo: "Antes de decir que sí", titulo: "Cómo elegir el club y la propuesta" },
    {
      tipo: "checklist",
      titulo: "Lo que conviene comprobar",
      elementos: [
        "El club está cerca de tus clientes: juega o entrena en tu zona.",
        "Te ofrece algo concreto, con lo que incluye y su precio.",
        "Te da sus números reales: equipos, jugadores, familias y seguidores.",
        "El acuerdo queda por escrito, con lo que recibes y hasta cuándo.",
        "Se compromete a enseñarte lo cumplido, con fotos y enlaces.",
      ],
    },
    {
      tipo: "error",
      titulo: "El error típico: patrocinar «a ver qué pasa»",
      texto:
        "Dar el dinero sin saber qué recibes, sin contrato y sin que nadie te cuente qué se hizo. Al año siguiente no sabes si sirvió. Pide siempre la propuesta por escrito y el resumen final.",
    },
    {
      tipo: "parrafo",
      texto:
        "Si dudas entre varios clubes, en la guía [cómo elegir qué club patrocinar](/guias/como-elegir-que-club-patrocinar) tienes las preguntas que conviene hacer, las señales de alarma y una tabla para compararlos.",
    },
    { tipo: "apartado", id: "como-empezar", antetitulo: "Primer paso", titulo: "Cómo encontrar un club para patrocinar" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Pregunta en tu entorno:** empleados, clientes y proveedores con hijos que juegan en algún club.",
        "**Busca clubes de tu zona en [ApoyaClub](/buscar):** por deporte y por localidad, gratis y sin crear cuenta. Cada club enseña lo que ofrece y su precio.",
        "**Escribe al club:** desde su página de ApoyaClub le escribes directamente, sin intermediarios.",
        "**Pide su dossier y una reunión:** que te expliquen las propuestas que encajan con tu negocio.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Encuentra clubes cerca de tu empresa",
      texto:
        "En ApoyaClub los clubes de tu zona enseñan qué ofrecen y a qué precio. Buscar es gratis, no hace falta registrarse y escribes directamente al club.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué gana una empresa al patrocinar un club deportivo?",
      respuesta:
        "Visibilidad ante las familias y los vecinos de su zona cada semana, una imagen de empresa comprometida con su zona y, según la propuesta, presencia en la equipación, las instalaciones, la web y las redes del club.",
    },
    {
      pregunta: "¿Cuánto cuesta patrocinar un club de deporte base?",
      respuesta:
        "Depende del club y de lo que ofrezca: cada club pone sus precios. Hay propuestas pequeñas o en especie para empezar, y otras más grandes para el primer equipo o un torneo.",
    },
    {
      pregunta: "¿Puede una empresa pequeña patrocinar un club?",
      respuesta:
        "Sí. Para un comercio o una pyme, patrocinar un club pequeño que está cerca es una forma sencilla de darse a conocer en su zona, y hay propuestas que se pagan en especie o con un descuento para las familias del club.",
    },
    {
      pregunta: "¿Dónde puedo encontrar clubes para patrocinar?",
      respuesta:
        "En ApoyaClub puedes buscar clubes por deporte y por localidad, ver lo que ofrece cada uno y escribirles directamente, gratis y sin registrarte. También puedes preguntar en los clubes donde juegan los hijos de tus empleados o clientes.",
    },
  ],
  relacionadas: ["como-elegir-que-club-patrocinar", "ventajas-fiscales-del-patrocinio-deportivo", "retorno-del-patrocinio-deportivo"],
};

export const ventajasFiscalesDelPatrocinio: Guia = {
  slug: "ventajas-fiscales-del-patrocinio-deportivo",
  categoria: "empresas",
  titulo: "Ventajas fiscales del patrocinio deportivo: lo que tu empresa debe saber",
  tituloSeo: "Ventajas fiscales del patrocinio deportivo: IVA, gasto y deducciones",
  descripcion:
    "¿Desgrava patrocinar un club deportivo? Cuándo es gasto de publicidad, cuándo lleva IVA y cuándo donar da deducción, con la ley y las consultas de Hacienda.",
  entradilla:
    "Hay tres formas de apoyar a un club deportivo, y cada una tributa de forma distinta. Lo más habitual es el patrocinio publicitario, que vale con cualquier club. Las deducciones por donativos solo existen con algunos clubes y entidades. Te lo explicamos con los datos vigentes.",
  portada: "/guias/ventajas-fiscales-patrocinio.webp",
  portadaAlt: "Un balón, una calculadora y una lista de ventajas fiscales del patrocinio deportivo sobre una mesa",
  publicada: "2026-12-19",
  actualizada: "2026-12-20",
  resumen: [
    "El patrocinio publicitario es lo más habitual: el club factura un servicio de publicidad con el 21 % de IVA, y para tu empresa es un gasto de publicidad.",
    "Las deducciones por donativos (40 % en el Impuesto sobre Sociedades, 50 % si repites tres años) solo existen si el club está acogido a la Ley 49/2002: fundaciones, asociaciones de utilidad pública y federaciones.",
    "Un club deportivo normal, que no esté declarado de utilidad pública, no da derecho a esas deducciones.",
    "Esta guía es informativa: confirma siempre tu caso con tu asesor o gestor.",
  ],
  cuerpo: [
    {
      tipo: "consejo",
      titulo: "Antes de nada: confírmalo con tu gestor",
      texto:
        "Esta guía resume las normas generales para que sepas qué preguntar. Es importante que consultes con tu gestor o asesor fiscal para confirmar esta información en el caso de tu empresa antes de firmar cualquier acuerdo con un club.",
    },
    { tipo: "apartado", id: "tres-formas", antetitulo: "Lo básico", titulo: "Tres formas de apoyar a un club, tres tratamientos fiscales" },
    {
      tipo: "tabla",
      filas: [
        ["Forma", "Con qué clubes", "IVA", "Para tu empresa"],
        ["Patrocinio publicitario", "Con cualquier club", "Sí, 21 % (IGIC en Canarias)", "Gasto de publicidad"],
        ["Donación", "Solo con entidades de la Ley 49/2002", "No (no hay factura)", "Deducción del 40 % o 50 % en la cuota"],
        ["Convenio de colaboración", "Solo con entidades de la Ley 49/2002", "No", "Gasto deducible"],
      ],
      nota: "En las tres, lo importante es tenerlo por escrito: contrato y factura en el patrocinio, certificado del donativo en la donación y el convenio firmado en la colaboración.",
    },
    { tipo: "apartado", id: "patrocinio", antetitulo: "La forma más habitual", titulo: "El patrocinio publicitario: con IVA y como gasto de publicidad" },
    {
      tipo: "parrafo",
      texto:
        "Es lo que hacen la mayoría de las empresas: pagan al club y, a cambio, el club les hace publicidad (logo en la equipación, lonas, redes…). Para Hacienda, **el club presta un servicio de publicidad**, y eso lleva **IVA al tipo general del 21 %**. Así lo confirmó la Dirección General de Tributos a un club deportivo en julio de 2025 ([consulta V1342-25](https://www.sennferrero.com/wp-content/uploads/2025/10/V1342-25.pdf)).",
    },
    {
      tipo: "parrafo",
      texto:
        "Que lleve IVA no suele ser un problema: si tu empresa repercute IVA en sus ventas, **se deduce el IVA de la factura del club** como el de cualquier otro proveedor. Y el importe del patrocinio, como cualquier gasto de publicidad relacionado con tu actividad, es en general un **gasto deducible** en el Impuesto sobre Sociedades o, si eres autónomo, en tu rendimiento de la actividad.",
    },
    {
      tipo: "consejo",
      titulo: "En Canarias, Ceuta y Melilla no hay IVA",
      texto:
        "Allí se aplica otro impuesto: en Canarias, el IGIC (su tipo general es del 7 %); en Ceuta y Melilla, el IPSI. Si el club y la empresa están en territorios distintos, por ejemplo uno en Canarias y otro en la península, pregunta a tu gestor cómo hay que facturarlo.",
    },
    {
      tipo: "checklist",
      titulo: "Para que no haya problemas con Hacienda",
      elementos: [
        "Un contrato de patrocinio con lo que el club te ofrece y lo que pagas.",
        "Una factura del club con su IVA.",
        "Pruebas de que se cumplió: fotos de la equipación, de las lonas, enlaces a las publicaciones.",
        "Un precio razonable para lo que recibes.",
      ],
    },
    { tipo: "apartado", id: "donacion", antetitulo: "Sin publicidad a cambio", titulo: "La donación: deducciones, pero solo con algunas entidades" },
    {
      tipo: "parrafo",
      texto:
        "Si tu empresa **da dinero sin recibir publicidad a cambio**, es una donación. Las donaciones tienen deducciones en la Ley 49/2002 de mecenazgo, pero **solo si la entidad que la recibe está acogida a esa ley**. Según su artículo 2, son las fundaciones, **las asociaciones declaradas de utilidad pública** y las federaciones deportivas, entre otras ([Ley 49/2002](https://www.hacienda.gob.es/DocLeyes/onlinelt/c12.01.2002.12.23.ley.49.mecenazgo_te_105.htm)). La ley no menciona a los clubes deportivos: un club solo entra si está declarado de utilidad pública.",
    },
    { tipo: "subtitulo", titulo: "Cuánto se deduce desde 2024" },
    {
      tipo: "tabla",
      filas: [
        ["Quién dona", "Deducción", "Límite"],
        ["Empresa (Impuesto sobre Sociedades)", "40 % de lo donado; 50 % si también donó a la misma entidad en los dos años anteriores (tres años seguidos), sin bajar el importe de un año a otro", "15 % de la base imponible"],
        ["Persona física (IRPF)", "80 % de los primeros 250 euros; 40 % del resto (45 % si repite tres años)", "10 % de la base liquidable"],
      ],
      nota: "Porcentajes de los artículos 19 y 20 de la Ley 49/2002, con los cambios del Real Decreto-ley 6/2023 en vigor desde el 1 de enero de 2024, según la Agencia Tributaria. Hace falta el certificado de la donación que emite la entidad.",
    },
    {
      tipo: "parrafo",
      texto:
        "Fuentes: Agencia Tributaria, novedades en el [Impuesto sobre Sociedades](https://sede.agenciatributaria.gob.es/Sede/impuesto-sobre-sociedades/novedades-impuesto-sobre-sociedades/novedades-normativa-2023/principales-novedades-real-decreto-ley-6-19-diciembre.html) y en el [IRPF](https://sede.agenciatributaria.gob.es/Sede/irpf/novedades-impuesto/novedades-normativa-2023/principales-novedades-real-decreto-ley-6-19-diciembre.html).",
    },
    { tipo: "apartado", id: "convenio", antetitulo: "La tercera vía", titulo: "El convenio de colaboración empresarial" },
    {
      tipo: "parrafo",
      texto:
        "Es un punto intermedio que regula el artículo 25 de la Ley 49/2002: la empresa ayuda a una actividad de interés general y **la entidad se compromete por escrito a dar a conocer esa colaboración**. Para la empresa, lo que aporta es **gasto deducible**, y según la consulta V1342-25 **no lleva IVA**. Pero, igual que la donación, **solo es posible con entidades acogidas a la Ley 49/2002**, y no se puede sumar a la deducción por donativos.",
    },
    { tipo: "apartado", id: "que-sale-mas-a-cuenta", antetitulo: "Con números", titulo: "¿Qué le sale más a cuenta a tu empresa?" },
    {
      tipo: "parrafo",
      texto:
        "Un ejemplo con 1.000 euros, para una sociedad que tributa al tipo general del Impuesto sobre Sociedades, el 25 % (las empresas pequeñas pueden tener un tipo menor). Los números son orientativos: tu gestor los ajusta a tu caso.",
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocinio", "Donación", "Convenio de colaboración"],
        ["Con qué clubes", "Con cualquiera", "Solo acogidos a la Ley 49/2002", "Solo acogidos a la Ley 49/2002"],
        ["Qué recibe tu empresa", "Publicidad", "Nada a cambio", "Que el club dé a conocer tu ayuda"],
        ["Cómo desgrava", "Es un gasto: baja tu beneficio", "Se resta de lo que pagas de impuesto", "Es un gasto: baja tu beneficio"],
        ["Ahorro en el impuesto", "250 euros (el 25 %)", "400 euros (500 el tercer año seguido)", "250 euros (el 25 %)"],
        ["IVA", "21 %, que recuperas si tu actividad lleva IVA", "No", "No"],
        ["Coste real", "750 euros, con publicidad", "600 euros (o 500)", "750 euros, con difusión"],
      ],
      nota: "La donación no es un gasto deducible (artículo 15 de la Ley del Impuesto sobre Sociedades): desgrava solo por la deducción del artículo 20 de la Ley 49/2002, con el límite del 15 % de la base imponible.",
    },
    {
      tipo: "parrafo",
      texto:
        "**La donación es la que más desgrava**, pero solo con clubes acogidos a la Ley 49/2002, tu empresa no recibe publicidad a cambio y tiene un límite. **El patrocinio es lo que encaja con casi todos los clubes**: vale con cualquiera y tu empresa recibe algo a cambio, que es lo que hace que compense y que se renueve.",
    },
    {
      tipo: "parrafo",
      texto:
        "Los impuestos son solo una parte de la cuenta. Para saber si el patrocinio te trae clientes y te compensa, mira [cómo medir el retorno de un patrocinio deportivo](/guias/retorno-del-patrocinio-deportivo).",
    },
    {
      tipo: "consejo",
      titulo: "Si tu empresa no puede recuperar el IVA",
      texto:
        "Algunas actividades no llevan IVA en sus ventas (por ejemplo, la sanidad, parte de la enseñanza, los seguros o la banca), y esas empresas no recuperan el IVA de lo que pagan. Para ellas el patrocinio cuesta un 21 % más. Si el club está acogido a la Ley 49/2002, el convenio de colaboración les sale mejor: también es gasto deducible y no lleva IVA.",
    },
    {
      tipo: "parrafo",
      texto:
        "**Si eres autónomo**, el patrocinio también es un gasto de tu actividad y desgrava según tu tramo de IRPF; la donación, con los porcentajes del IRPF de la tabla de arriba.",
    },
    { tipo: "apartado", id: "como-saberlo", antetitulo: "Antes de firmar", titulo: "Cómo saber qué te corresponde" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Pregunta al club qué es:** una asociación deportiva normal, una asociación declarada de utilidad pública, una fundación o una federación.",
        "**Si es un club normal:** lo que encaja es el patrocinio publicitario, con contrato y factura con IVA.",
        "**Si está acogido a la Ley 49/2002:** puedes elegir entre donación (con certificado) o convenio de colaboración. Pídele que te lo acredite.",
        "**Confírmalo con tu asesor** antes de firmar, sobre todo si el importe es alto.",
      ],
    },
    {
      tipo: "error",
      titulo: "Dos ideas que circulan y no son ciertas",
      texto:
        "«El club te puede facturar el patrocinio sin IVA»: el patrocinio publicitario lleva IVA del 21 %. Solo el convenio de colaboración con una entidad de la Ley 49/2002 no lo lleva. «Se deduce hasta un 30 %»: los porcentajes actuales son otros (40 % o 50 % para empresas) y solo para donaciones a entidades acogidas a esa ley.",
    },
    {
      tipo: "consejo",
      titulo: "Aviso importante",
      texto:
        "Esta guía explica las normas generales vigentes en diciembre de 2026 en territorio común. ApoyaClub no es un asesor fiscal y esto no es asesoramiento. País Vasco y Navarra tienen sus propias normas. Consulta siempre tu caso con tu asesor o gestor.",
    },
    {
      tipo: "llamada",
      titulo: "Encuentra clubes cerca de tu empresa",
      texto:
        "En ApoyaClub los clubes de tu zona enseñan qué ofrecen y a qué precio. Buscar es gratis, no hace falta registrarse y escribes directamente al club.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué desgrava más: patrocinar o donar a un club?",
      respuesta:
        "La donación desgrava más (el 40 % o el 50 % de lo donado se resta del impuesto, frente al 25 % que ahorra un gasto en una sociedad con el tipo general), pero solo con clubes acogidos a la Ley 49/2002 y sin recibir publicidad a cambio. El patrocinio vale con cualquier club y tu empresa recibe publicidad. Confírmalo con tu gestor.",
    },
    {
      pregunta: "¿El patrocinio de un club deportivo lleva IVA?",
      respuesta:
        "Sí. Cuando el club hace publicidad a cambio del dinero, presta un servicio de publicidad que tributa al 21 %. La empresa puede deducirse ese IVA si repercute IVA en sus ventas.",
    },
    {
      pregunta: "¿Es deducible el patrocinio deportivo para una empresa?",
      respuesta:
        "En general, sí: el patrocinio publicitario es un gasto de publicidad deducible si está relacionado con la actividad de la empresa y está documentado con contrato y factura. Confírmalo con tu asesor.",
    },
    {
      pregunta: "¿Cuánto se deduce una empresa por donar a un club deportivo?",
      respuesta:
        "Solo hay deducción si el club está acogido a la Ley 49/2002 (por ejemplo, si está declarado de utilidad pública). Desde 2024, la empresa se deduce el 40 % de lo donado, o el 50 % si repite tres años con la misma entidad, con un límite del 15 % de su base imponible.",
    },
    {
      pregunta: "¿Todos los clubes deportivos dan derecho a deducción por donativos?",
      respuesta:
        "No. Solo las entidades acogidas a la Ley 49/2002: fundaciones, asociaciones declaradas de utilidad pública y federaciones deportivas, entre otras. Un club que no esté declarado de utilidad pública no da derecho a esa deducción.",
    },
  ],
  relacionadas: ["retorno-del-patrocinio-deportivo", "por-que-patrocinar-un-club-deportivo-de-tu-barrio", "ideas-de-patrocinio-para-clubes-deportivos"],
};
