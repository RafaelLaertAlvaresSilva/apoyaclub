import { Fragment } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/Header";
import { LOCALE_CONFIG } from "@/config/locales";
import type { AppLocale } from "@/i18n/routing";
import { CLASES_NIVEL_PATROCINIO, esPorPlazas, plazasLibres } from "@/lib/opportunities";
import { etiquetador } from "@/lib/etiquetas-traducidas";
import { formatoDeValor, textoDelPrecio, tienePrecio } from "@/lib/format";
import { BotonInformacion } from "@/components/BotonInformacion";
import { agruparEquiposPorSexo, agruparPatrocinadoresPorNivel } from "@/lib/club-mappers";
import { SITE_URL } from "@/lib/site";
import type { SocialLinks } from "@/lib/types";
import { BarraDePlazas } from "@/components/BarraDePlazas";
import { BotonFavorito } from "@/components/Favoritos";
import { Link } from "@/i18n/navigation";
import { CompartirBoton } from "./CompartirBoton";
import { DatosDeContacto } from "./DatosDeContacto";
import { FotoAmpliable } from "./FotoAmpliable";
import { DatosDestacados, datosDestacados } from "./DatosDestacados";
import { IndiceDeSecciones } from "./IndiceDeSecciones";
import { ListaConVerMas } from "./ListaConVerMas";
import { RegistrarVisita } from "./RegistrarVisita";
import { SolicitarContactoBoton } from "./SolicitarContactoBoton";
import { sinLineaDeDatos } from "@/lib/generador-oportunidades";
import { deportesDelClub, type ClubPublico } from "../data";

/** El orden en que salen las redes. El nombre de cada una no se
 * traduce, pero va en `common.etiquetas.redSocial` con los demás. */
const REDES: (keyof SocialLinks)[] = ["instagram", "facebook", "twitter", "tiktok", "youtube"];

/**
 * La ficha pública de un club, sin la ruta alrededor: la usan la página
 * pública (`/club/[slug]`) y la vista previa del propio club
 * (`/vista-previa`), que tienen que enseñar exactamente lo mismo.
 *
 * En la vista previa los enlaces a las oportunidades llevan a la vista
 * previa (las públicas darían "no encontrada") y la visita no se cuenta.
 */
export async function FichaDelClub({
  locale,
  datos,
  vistaPrevia = false,
}: {
  locale: AppLocale;
  datos: ClubPublico;
  vistaPrevia?: boolean;
}) {
  const t = await getTranslations("club");
  const tc = await getTranslations("club.paginaClub");
  const E = etiquetador(await getTranslations("common.etiquetas"));
  const tDestacados = await getTranslations("club.destacados");
  const tSexo = await getTranslations("panel.perfil.sexo");
  // Se guardan en español (`club_teams.gender`); lo escrito a mano, tal cual.
  const sexoDelEquipo = (valor: string) =>
    valor === "Masculino" || valor === "Femenino" || valor === "Mixto" ? tSexo(valor) : valor;
  const formatoNumero = new Intl.NumberFormat(LOCALE_CONFIG[locale].intlLocale);
  // En la moneda del club (su país), no en la del idioma.
  const precio = formatoDeValor(locale, datos.perfil.country);
  const tPrecio = await getTranslations("common.precio");
  const textosPrecio = { necesidad: tPrecio("necesidad"), aConvenir: tPrecio("aConvenir") };

  // Los niveles fijos de patrocinador vienen en español de `lib/`; el
  // nombre que el club haya escrito a mano para su nivel se deja tal cual.
  const NIVELES_FIJOS: Record<string, "principal" | "oficial" | "colaborador"> = {
    "Patrocinador principal": "principal",
    "Patrocinador oficial": "oficial",
    Colaborador: "colaborador",
  };
  const traducirNivelDePatrocinador = (etiqueta: string) =>
    NIVELES_FIJOS[etiqueta] ? E.nivelPatrocinio(NIVELES_FIJOS[etiqueta]) : etiqueta;

  const { perfil, equipos, patrocinadores } = datos;
  // La vista previa trae también las reservadas y cerradas (para poder
  // abrirlas sueltas); en la ficha, como en público, solo las disponibles.
  const oportunidades = datos.oportunidades.filter((una) => una.status === "available");
  const base = vistaPrevia ? "/vista-previa" : `/club/${perfil.slug}`;
  // Servicios que el club busca (migración 0016): la puerta de entrada
  // de la empresa que no tiene presupuesto de patrocinio pero sí un
  // servicio que ofrecer.

  const deportes = deportesDelClub(equipos).map(E.deporte);
  const ubicacion = [perfil.city, perfil.province].filter(Boolean).join(", ");
  // La ficha en una línea, debajo del logo. Solo con lo que el club
  // haya rellenado: ver `DatosDestacados`.
  const destacados = datosDestacados(
    perfil,
    equipos,
    deportes,
    ubicacion,
    {
      deporte: tDestacados("deporte"),
      deportes: tDestacados("deportes"),
      maximaCategoria: tDestacados("maximaCategoria"),
      jugadores: tDestacados("jugadores"),
      equiposCantera: tDestacados("equiposCantera"),
      dondeEsta: tDestacados("dondeEsta"),
      masculino: tDestacados("masculino"),
      femenino: tDestacados("femenino"),
    },
    LOCALE_CONFIG[locale].intlLocale,
  );
  const urlPublica = `${SITE_URL}/${locale}/club/${perfil.slug}`;

  // La portada es ahora un campo propio (migración 0025). Si el club
  // todavía no ha subido ninguna, se sigue usando la primera foto de la
  // galería, como hasta ahora, para que ninguna ficha se quede sin
  // cabecera de un día para otro.
  const portada = perfil.coverUrl ?? perfil.photoUrls[0] ?? null;
  const galeria = perfil.coverUrl ? perfil.photoUrls : perfil.photoUrls.slice(1);

  const redesSociales = (Object.entries(perfil.socialLinks) as [keyof SocialLinks, string | undefined][])
    .filter((entrada): entrada is [keyof SocialLinks, string] => !!entrada[1]);

  // Cada red con lo que se sepa de ella: el enlace, los seguidores o
  // ambos. Antes los enlaces vivían en la cabecera y los seguidores en
  // "Audiencia", así que la empresa tenía que cruzar dos sitios para
  // saber si el Instagram de 4.000 seguidores era el del club.
  const redes = REDES
    .map((red) => ({
      red,
      url: perfil.socialLinks[red] ?? null,
      seguidores: perfil.followersByNetwork[red] ?? null,
    }))
    .filter((entrada) => !!entrada.url || entrada.seguidores != null);

  const mostrarEnlaces = !!perfil.website || !!perfil.videoUrl || redesSociales.length > 0;
  const mostrarQuienesSomos = !!perfil.description || galeria.length > 0;
  const mostrarCantera =
    perfil.youthTeamsCount != null || perfil.youthPlayersCount != null || perfil.youthFamiliesCount != null;
  const mostrarPalmares =
    !!perfil.topCategory ||
    !!perfil.topCategoryMale ||
    !!perfil.topCategoryFemale ||
    !!perfil.competitions ||
    !!perfil.achievements;
  const mostrarHistoria = perfil.foundingYear != null || perfil.milestones.length > 0;
  const mostrarInstalaciones =
    !!perfil.facilities || !!perfil.facilitiesAddress || perfil.facilitiesPhotos.length > 0;

  const estadisticasAudiencia = [
    // Los socios van los primeros: es la cifra que mejor dice a cuánta
    // gente del pueblo llega el club. Y van sueltos, sin sumarse con
    // jugadores ni familias, porque muchos padres son también socios.
    perfil.membersCount != null
      ? { etiqueta: t("secciones.socios"), valor: formatoNumero.format(perfil.membersCount) }
      : null,
    perfil.estimatedReach != null
      ? { etiqueta: t("secciones.alcanceEstimado"), valor: formatoNumero.format(perfil.estimatedReach) }
      : null,
    perfil.averageAttendance != null
      ? { etiqueta: t("secciones.asistenciaMedia"), valor: formatoNumero.format(perfil.averageAttendance) }
      : null,
  ].filter((estadistica): estadistica is { etiqueta: string; valor: string } => estadistica !== null);

  const datosEstructurados = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: perfil.name,
    url: urlPublica,
    logo: perfil.logoUrl ?? undefined,
    image: portada ?? perfil.logoUrl ?? undefined,
    description: perfil.description ?? undefined,
    sport: deportes.length > 0 ? deportes.join(", ") : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: perfil.city,
      addressRegion: perfil.province ?? undefined,
      postalCode: perfil.postalCode ?? undefined,
      addressCountry: "ES",
    },
    sameAs: redesSociales.map(([, url]) => url),
  };

  /**
   * Las secciones de la ficha, en el orden en que se leen y solo las que
   * este club tiene rellenadas.
   *
   * Está en una lista y no escrito a mano en el JSX porque el índice de
   * botones de la cabecera se construye de aquí: así ningún botón puede
   * llevar a una sección que no existe, y cambiar el orden es mover una
   * línea en vez de mover cien de maquetación.
   */
  /**
   * Cuántas tarjetas se ven en el ordenador antes del botón "Ver más",
   * y la rejilla que usan las tres listas de esta zona.
   *
   * `lg:grid-cols-1` es la clave: a partir de esa anchura las dos
   * columnas —lo que el club ofrece y lo que busca— se ponen una al
   * lado de la otra, y dentro de cada una las tarjetas van en vertical.
   * Sin eso saldrían cuatro tarjetas por fila, estrechas y sin leerse.
   */
  const VISIBLES_EN_ORDENADOR = 2;
  const REJILLA_TARJETAS = "grid gap-3 sm:grid-cols-2 lg:grid-cols-1";

  const secciones: {
    id: string;
    etiqueta: string;
    nodo: React.ReactNode;
    /** Las secciones con el mismo grupo se pintan una al lado de la
     * otra en el ordenador. */
    grupo?: string;
  }[] = [];

  // Las dos direcciones, separadas (migración 0038): lo que el club
  // ofrece a cambio de dinero y lo que necesita a cambio de visibilidad.
  const loQueOfrece = oportunidades.filter((oportunidad) => !oportunidad.esNecesidad);
  const loQueNecesita = oportunidades.filter((oportunidad) => oportunidad.esNecesidad);

  secciones.push({
    id: "oportunidades",
    etiqueta: t("oportunidades.titulo"),
    grupo: "ofrece-y-busca",
    nodo: (
      <section id="oportunidades" className="scroll-mt-24 pt-8">
        {/* El recuadro verde solo aparece si hay algo que enseñar en
            él. Un club que únicamente ha publicado necesidades no debe
            ver un "todavía no hay oportunidades" encima de las suyas. */}
        {(loQueOfrece.length > 0 || oportunidades.length === 0) && (
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8">
          {/* Al mismo tamaño que "Quiénes somos" o "Palmarés". Era una
              línea diminuta en mayúsculas, así que al bajar por la ficha
              lo único que la empresa puede hacer parecía un pie de foto
              y lo que solo informa parecía lo principal. */}
          <h2 className="text-xl font-semibold text-accion-tinta sm:text-2xl">
            {t("oportunidades.titulo")}
          </h2>
          {loQueOfrece.length === 0 ? (
            <p className="mt-2 text-zinc-700">{t("oportunidades.vacio")}</p>
          ) : (
            <div className="mt-4">
            <ListaConVerMas
              clasesLista={REJILLA_TARJETAS}
              visiblesEnOrdenador={VISIBLES_EN_ORDENADOR}
              textoVerMas={tc("verLasOportunidades", { n: loQueOfrece.length })}
              tono="verde"
              href={`${base}/oportunidades`}
              cuantasEnTotal={loQueOfrece.length}
            >
              {loQueOfrece.map((oportunidad) => (
                <div
                  key={oportunidad.id}
                  className="flex flex-col gap-2 rounded-xl border border-teal-100 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-zinc-900">{oportunidad.title}</p>
                      {/* La flecha al revés: el club necesita esto y da
                          visibilidad a cambio (migración 0038). Se marca
                          en ámbar y no en verde para que se distinga de
                          un golpe de lo que el club ofrece. */}
                      {oportunidad.esNecesidad && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                          {tc("loNecesitamos")}
                          {oportunidad.categoriaNecesidad
                            ? ` · ${E.categoriaNecesidad(oportunidad.categoriaNecesidad)}`
                            : ""}
                        </span>
                      )}
                      {oportunidad.sponsorLevel !== "libre" && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            CLASES_NIVEL_PATROCINIO[oportunidad.sponsorLevel]
                          }`}
                        >
                          {E.nivelPatrocinio(oportunidad.sponsorLevel)}
                        </span>
                      )}
                    </div>
                    <p className="whitespace-nowrap text-lg font-bold text-teal-700">
                      {textoDelPrecio(oportunidad, precio, textosPrecio)}
                      {esPorPlazas(oportunidad) && tienePrecio(oportunidad) && (
                        <span className="ml-1 text-xs font-medium text-zinc-500">
                          {t("oportunidades.porEmpresa")}
                        </span>
                      )}
                      {tienePrecio(oportunidad) && (
                        <span className="ml-1 align-middle font-normal">
                          <BotonInformacion texto={tPrecio("notaIva")} />
                        </span>
                      )}
                    </p>
                  </div>
                  {oportunidad.description && (
                    <p className="text-sm text-zinc-600">{sinLineaDeDatos(oportunidad.description, perfil.name)}</p>
                  )}
                  {oportunidad.exclusivity && (
                    <p className="text-xs font-medium text-accion-tinta">
                      {t("oportunidades.exclusiva", { sector: oportunidad.exclusivity })}
                    </p>
                  )}
                  {esPorPlazas(oportunidad) && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-accion-tinta">
                        {t("oportunidades.plazas", {
                          libres: plazasLibres(oportunidad),
                          total: oportunidad.slotsTotal ?? 0,
                        })}
                      </p>
                      <BarraDePlazas
                        slotsTotal={oportunidad.slotsTotal}
                        slotsTaken={oportunidad.slotsTaken}
                        etiqueta={oportunidad.esNecesidad ? "colaboradores" : "plazas"}
                      />
                    </div>
                  )}
                  {oportunidad.duration && (
                    <p className="text-xs font-medium text-zinc-500">{oportunidad.duration}</p>
                  )}
                  <div className="mt-1 flex flex-wrap gap-2">
                    <SolicitarContactoBoton
                      clubId={perfil.id}
                      clubName={perfil.name}
                      opportunityId={oportunidad.id}
                      opportunityTitle={oportunidad.title}
                      variante="secundaria"
                    >
                      {t("oportunidades.solicitar")}
                    </SolicitarContactoBoton>
                    {/* A su propia ficha, donde está el detalle de qué
                        recibe la empresa y quién hace cada cosa, y desde
                        donde se puede compartir esta sola. */}
                    <Link
                      href={`${base}/oportunidad/${oportunidad.id}`}
                      className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-accion-tinta hover:text-accion-tinta"
                    >
                      {tc("verFicha")}
                    </Link>
                  </div>
                </div>
              ))}
            </ListaConVerMas>
            </div>
          )}
        </div>
        )}

      </section>
    ),
  });

  // Los servicios van pegados a las oportunidades y no al final: son
  // las dos caras de lo mismo —lo que el club ofrece y lo que el club
  // necesita— y son la única parte de la ficha donde una empresa puede
  // hacer algo. El resto es lo que la convence de hacerlo.
  // Todo lo que el club necesita, en la misma columna.
  //
  // Estaban en dos sitios: las oportunidades marcadas como necesidad
  // colgando de "Oportunidades disponibles", y los servicios en su
  // propia sección. Para una empresa son lo mismo —cosas que el club
  // pide y que puede aportar— y verlas separadas por media pantalla no
  // ayudaba a nadie. Ahora la ficha se lee en dos columnas: a la
  // izquierda lo que se compra, a la derecha lo que se ofrece.
  //
  // En verde, como las oportunidades. Lo tuve en ámbar para que el
  // color dijera la dirección; con las dos cosas juntas en su columna y
  // bajo su título, el color ya no tiene que decirlo. Lo que separa una
  // columna de la otra a simple vista es el precio: a la izquierda lo
  // llevan todas, a la derecha ninguna.
  if (loQueNecesita.length > 0) {
    secciones.push({
      id: "servicios",
      etiqueta: t("servicios.titulo"),
      grupo: "ofrece-y-busca",
      nodo: (
        <section id="servicios" className="scroll-mt-24 pt-8">
          <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-accion-tinta sm:text-2xl">
              {t("servicios.titulo")}
            </h2>
            <p className="mt-2 text-sm text-zinc-700">{t("servicios.descripcion")}</p>
            <div className="mt-4">
            <ListaConVerMas
              clasesLista={REJILLA_TARJETAS}
              visiblesEnOrdenador={VISIBLES_EN_ORDENADOR}
              textoVerMas={tc("verLasNecesidades", { n: loQueNecesita.length })}
              tono="verde"
              href={`${base}/necesidades`}
              cuantasEnTotal={loQueNecesita.length}
            >
              {loQueNecesita.map((oportunidad) => (
                <div
                  key={oportunidad.id}
                  className="flex flex-col gap-2 rounded-xl border border-teal-100 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-zinc-900">{oportunidad.title}</p>
                    {oportunidad.categoriaNecesidad && (
                      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
                        {E.categoriaNecesidad(oportunidad.categoriaNecesidad)}
                      </span>
                    )}
                  </div>

                  {oportunidad.description && (
                    <p className="text-sm text-zinc-600">{sinLineaDeDatos(oportunidad.description, perfil.name)}</p>
                  )}

                  {esPorPlazas(oportunidad) && (
                    <BarraDePlazas
                      slotsTotal={oportunidad.slotsTotal}
                      slotsTaken={oportunidad.slotsTaken}
                      etiqueta="colaboradores"
                    />
                  )}

                  {oportunidad.duration && (
                    <p className="text-xs font-medium text-zinc-500">{oportunidad.duration}</p>
                  )}

                  <div className="mt-1 flex flex-wrap gap-2">
                    <SolicitarContactoBoton
                      clubId={perfil.id}
                      clubName={perfil.name}
                      opportunityId={oportunidad.id}
                      opportunityTitle={oportunidad.title}
                      variante="primaria"
                    >
                      {t("oportunidades.solicitar")}
                    </SolicitarContactoBoton>
                    {/* A su propia ficha, donde está el detalle de qué
                        recibe la empresa y quién hace cada cosa, y desde
                        donde se puede compartir esta sola. */}
                    <Link
                      href={`${base}/oportunidad/${oportunidad.id}`}
                      className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-accion-tinta hover:text-accion-tinta"
                    >
                      {tc("verFicha")}
                    </Link>
                  </div>
                </div>
              ))}
            </ListaConVerMas>
            </div>
          </div>
        </section>
      ),
    });
  }

  if (mostrarQuienesSomos) {
    secciones.push({
      id: "quienes-somos",
      etiqueta: t("secciones.quienesSomos"),
      nodo: (
        <Seccion id="quienes-somos" titulo={t("secciones.quienesSomos")}>
          {perfil.description && (
            <p className="whitespace-pre-line text-[17px] leading-8 text-zinc-700">{perfil.description}</p>
          )}
          {galeria.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {galeria.map((foto) => (
                <div key={foto} className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-100 shadow-sm">
                  <Image
                    src={foto}
                    alt={tc("fotoDe", { club: perfil.name })}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {/* Recortadas a cuadrado se pierde medio equipo. Sin
                      rótulo: seis rótulos taparían justo lo que se
                      quiere mirar. */}
                  <FotoAmpliable
                    src={foto}
                    alt={t("portada.verFoto", { club: perfil.name })}
                    textoAbrir={t("portada.verFotoCompleta")}
                    textoCerrar={t("portada.cerrarFoto")}
                  />
                </div>
              ))}
            </div>
          )}
        </Seccion>
      ),
    });
  }

  if (equipos.length > 0) {
    secciones.push({
      id: "equipos",
      etiqueta: t("secciones.equipos"),
      nodo: (
        <Seccion id="equipos" titulo={t("secciones.equipos")}>
          {/* Agrupados por sexo (migración 0038). Antes iban todos
              revueltos y una empresa que solo quiere patrocinar deporte
              femenino tenía que ir leyendo tarjeta por tarjeta. Los
              grupos solo aparecen cuando hay más de uno: un club con
              equipos solo masculinos no necesita un titular que se lo
              recuerde. */}
          {agruparEquiposPorSexo(equipos).map(({ titulo, equipos: delGrupo }) => (
            <div key={titulo ?? "sin-grupo"} className={titulo ? "mb-6 last:mb-0" : ""}>
              {titulo && (
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {tc.has(`gruposEquipos.${titulo}`) ? tc(`gruposEquipos.${titulo}`) : titulo}
                </h3>
              )}
              {/* `items-start`: una tarjeta sin foto no se estira hasta la
                  altura de la de al lado y se queda en un recuadro vacío. */}
              <ul className="grid gap-3 sm:grid-cols-2 sm:items-start">
                {delGrupo.map((equipo) => (
              <li key={equipo.id} className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                {equipo.photoUrl ? (
                  <Image
                    src={equipo.photoUrl}
                    alt={`${equipo.sport}${equipo.category ? ` · ${equipo.category}` : ""}`}
                    width={640}
                    height={320}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  // Sin foto, una franja de color: la tarjeta sigue
                  // teniendo cabeza y no parece un recuadro vacío.
                  <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-teal-500 to-teal-800" />
                )}
                <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">{E.deporte(equipo.sport)}</p>
                <p className="mt-0.5 text-lg font-bold text-zinc-900">
                  {equipo.category || E.nivelEquipo(equipo.teamLevel)}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-medium text-zinc-600">
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1">{E.nivelEquipo(equipo.teamLevel)}</span>
                  {equipo.gender && <span className="rounded-full bg-zinc-100 px-2.5 py-1">{sexoDelEquipo(equipo.gender)}</span>}
                  {equipo.playerCount != null && (
                    <span className="rounded-full bg-teal-50 px-2.5 py-1 text-teal-800">
                      {tc("jugadores", { n: formatoNumero.format(equipo.playerCount) })}
                    </span>
                  )}
                </div>
                {equipo.competitionLevel && (
                  <p className="mt-3 text-sm font-semibold text-accion-tinta">
                    {equipo.competitionLevel}
                  </p>
                )}
                {equipo.achievements && (
                  <p className="mt-1 whitespace-pre-line text-sm text-zinc-600">
                    {equipo.achievements}
                  </p>
                )}
                </div>
              </li>
                ))}
              </ul>
            </div>
          ))}
        </Seccion>
      ),
    });
  }

  if (redes.length > 0) {
    secciones.push({
      id: "redes-sociales",
      etiqueta: tc("redesSociales"),
      nodo: (
        <Seccion
          id="redes-sociales"
          titulo={tc("redesSociales")}
          descripcion={tc("redesDescripcion")}
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {redes.map(({ red, url, seguidores }) => (
              <li
                key={red}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 p-4"
              >
                <div className="min-w-0">
                  <p className="font-medium text-zinc-900">{red === "twitter" ? "X / Twitter" : E.redSocial(red)}</p>
                  {seguidores != null && (
                    <p className="text-sm text-zinc-600">
                      {tc("seguidores", { n: formatoNumero.format(seguidores) })}
                    </p>
                  )}
                </div>
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
                  >
                    {tc("verPerfil")}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Seccion>
      ),
    });
  }

  if (mostrarInstalaciones) {
    secciones.push({
      id: "instalaciones",
      etiqueta: t("secciones.instalaciones"),
      nodo: (
        <Seccion id="instalaciones" titulo={t("secciones.instalaciones")}>
          {perfil.facilitiesAddress && (
            <p className="font-medium text-zinc-900">{perfil.facilitiesAddress}</p>
          )}
          {perfil.facilities && (
            <p className="mt-2 whitespace-pre-line text-zinc-700">{perfil.facilities}</p>
          )}
          {perfil.facilitiesPhotos.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {perfil.facilitiesPhotos.map((foto) => (
                <div key={foto} className="relative aspect-video overflow-hidden rounded-lg bg-zinc-100">
                  <Image
                    src={foto}
                    alt={tc("instalacionesDe", { club: perfil.name })}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </Seccion>
      ),
    });
  }

  if (mostrarCantera) {
    secciones.push({
      id: "cantera",
      etiqueta: t("secciones.cantera"),
      nodo: (
        <Seccion id="cantera" titulo={t("secciones.cantera")} descripcion={t("secciones.canteraDescripcion")}>
          <div className="flex flex-wrap gap-3">
            {perfil.youthTeamsCount != null && (
              <TarjetaEstadistica etiqueta={t("secciones.canteraEquipos")} valor={formatoNumero.format(perfil.youthTeamsCount)} />
            )}
            {perfil.youthPlayersCount != null && (
              <TarjetaEstadistica etiqueta={t("secciones.canteraJugadores")} valor={formatoNumero.format(perfil.youthPlayersCount)} />
            )}
            {perfil.youthFamiliesCount != null && (
              <TarjetaEstadistica etiqueta={t("secciones.canteraFamilias")} valor={formatoNumero.format(perfil.youthFamiliesCount)} />
            )}
          </div>
        </Seccion>
      ),
    });
  }

  if (mostrarPalmares) {
    secciones.push({
      id: "palmares",
      etiqueta: t("secciones.palmares"),
      nodo: (
        <Seccion id="palmares" titulo={t("secciones.palmares")}>
          <div className="space-y-4">
            {/* Una línea por equipo desde la migración 0035. Si el club
                todavía no ha repartido su categoría entre masculino y
                femenino, se enseña la de antes tal cual: su ficha no
                puede quedarse en blanco esperando a que edite algo. */}
            {(perfil.topCategoryMale || perfil.topCategoryFemale) && (
              <div className="grid gap-4 sm:grid-cols-2">
                {perfil.topCategoryMale && (
                  <EquipoDestacado
                    etiqueta={`${t("secciones.maximaCategoria")} · ${tc("masculino")}`}
                    categoria={perfil.topCategoryMale}
                    foto={perfil.topCategoryMalePhoto}
                    pie={perfil.topCategoryMalePhotoNote}
                  />
                )}
                {perfil.topCategoryFemale && (
                  <EquipoDestacado
                    etiqueta={`${t("secciones.maximaCategoria")} · ${tc("femenino")}`}
                    categoria={perfil.topCategoryFemale}
                    foto={perfil.topCategoryFemalePhoto}
                    pie={perfil.topCategoryFemalePhotoNote}
                  />
                )}
              </div>
            )}
            {!perfil.topCategoryMale && !perfil.topCategoryFemale && perfil.topCategory && (
              <div className="rounded-xl border-l-4 border-teal-600 bg-zinc-50 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{t("secciones.maximaCategoria")}</p>
                <p className="mt-1 font-semibold text-zinc-900">{perfil.topCategory}</p>
              </div>
            )}
            {perfil.competitions && (
              <div className="rounded-xl border-l-4 border-teal-600 bg-zinc-50 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{t("secciones.competiciones")}</p>
                <p className="mt-1 whitespace-pre-line font-semibold text-zinc-900">{perfil.competitions}</p>
              </div>
            )}
            {perfil.achievements && (
              <div className="rounded-xl border-l-4 border-amber-400 bg-zinc-50 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{t("secciones.logros")}</p>
                <p className="mt-1 whitespace-pre-line font-semibold text-zinc-900">{perfil.achievements}</p>
              </div>
            )}
          </div>
        </Seccion>
      ),
    });
  }

  if (mostrarHistoria) {
    secciones.push({
      id: "historia",
      etiqueta: t("secciones.historia"),
      nodo: (
        <Seccion id="historia" titulo={t("secciones.historia")}>
          {perfil.foundingYear != null && (
            // El año grande, como un sello: "desde 1998" dice solidez
            // a una empresa antes de leer nada más.
            <div className="inline-flex items-baseline gap-3 rounded-xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white px-5 py-4">
              <span className="text-sm font-medium text-zinc-600">{t("secciones.fundadoEn")}</span>
              <span className="text-3xl font-extrabold tabular-nums tracking-tight text-teal-800">{perfil.foundingYear}</span>
            </div>
          )}
          {perfil.milestones.length > 0 && (
            <ul className="mt-6 space-y-4 border-l-2 border-teal-200 pl-5">
              {perfil.milestones
                .slice()
                .sort((a, b) => a.year - b.year)
                .map((hito, indice) => (
                  <li key={`${hito.year}-${indice}`} className="flex items-start gap-3">
                    {hito.photoUrl && (
                      <Image
                        src={hito.photoUrl}
                        alt=""
                        width={72}
                        height={72}
                        className="h-18 w-18 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p>
                        <span className="font-semibold text-teal-700">{hito.year}</span>{" "}
                        <span className="text-zinc-700">{hito.text}</span>
                      </p>
                      {hito.videoUrl && (
                        <a
                          href={hito.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-teal-700 hover:underline"
                        >
                          {t("secciones.verVideo")}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </Seccion>
      ),
    });
  }

  if (estadisticasAudiencia.length > 0) {
    secciones.push({
      id: "audiencia",
      etiqueta: t("secciones.audiencia"),
      nodo: (
        <Seccion id="audiencia" titulo={t("secciones.audiencia")}>
          <div className="flex flex-wrap gap-3">
            {estadisticasAudiencia.map((estadistica) => (
              <TarjetaEstadistica
                key={estadistica.etiqueta}
                etiqueta={estadistica.etiqueta}
                valor={estadistica.valor}
              />
            ))}
          </div>
        </Seccion>
      ),
    });
  }

  if (perfil.communityActions.length > 0) {
    secciones.push({
      id: "comunidad",
      etiqueta: t("secciones.comunidad"),
      nodo: (
        <Seccion id="comunidad" titulo={t("secciones.comunidad")} descripcion={t("secciones.comunidadDescripcion")}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {perfil.communityActions.map((accion, indice) => (
              <li
                key={`${accion.title}-${indice}`}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
              >
                {accion.photo && (
                  <Image
                    src={accion.photo}
                    alt={accion.title}
                    width={640}
                    height={320}
                    className="h-40 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <p className="font-medium text-zinc-900">{accion.title}</p>
                  {accion.description && (
                    <p className="mt-1 text-sm text-zinc-600">{accion.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Seccion>
      ),
    });
  }

  if (patrocinadores.length > 0) {
    secciones.push({
      id: "patrocinadores",
      etiqueta: t("secciones.patrocinadores"),
      nodo: (
        <Seccion id="patrocinadores" titulo={t("secciones.patrocinadores")}>
          <div className="space-y-6">
            {agruparPatrocinadoresPorNivel(patrocinadores).map((grupo) => (
              <div key={grupo.etiqueta}>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {traducirNivelDePatrocinador(grupo.etiqueta)}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {grupo.patrocinadores.map((patrocinador) => (
                    <li
                      key={patrocinador.id}
                      className="flex items-start gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
                    >
                      {patrocinador.logoUrl ? (
                        <Image
                          src={patrocinador.logoUrl}
                          alt={patrocinador.name}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-lg border border-zinc-200 bg-white object-contain p-1"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-base font-bold text-teal-700">
                          {patrocinador.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-zinc-900">
                          {patrocinador.name}
                          {patrocinador.sinceYear && (
                            <span className="ml-2 text-xs font-normal text-zinc-500">
                              desde {patrocinador.sinceYear}
                            </span>
                          )}
                        </p>
                        {patrocinador.description && (
                          <p className="mt-1 text-sm text-zinc-600">{patrocinador.description}</p>
                        )}
                        {patrocinador.website && (
                          <a
                            href={patrocinador.website}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-teal-700 hover:underline"
                          >
                            {patrocinador.website.replace(/^https?:\/\//, "")}
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Seccion>
      ),
    });
  }

  // El contacto va siempre y va el último: es el final del recorrido.
  secciones.push({
    id: "contacto",
    etiqueta: t("secciones.contacto"),
    nodo: (
      <Seccion id="contacto" titulo={t("secciones.contacto")}>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
          {/* Nada de esto se pinta en el servidor: si el teléfono o el
              correo quedan escritos en el HTML, los robots que rastrean
              la web se los llevan y el club acaba en listas de spam.
              Sale entero al pulsar el botón — un clic, sin registro.
              De paso es lo que permite contar cuántas empresas llegan
              hasta aquí (migración 0022). */}
          <DatosDeContacto
            slug={perfil.slug}
            textoBoton={t("secciones.verContacto")}
            textoEmail={t("secciones.escribirEmail")}
            textoLlamar={t("secciones.llamar")}
          />

          <div className="mt-4 border-t border-zinc-100 pt-4">
            <SolicitarContactoBoton clubId={perfil.id} clubName={perfil.name} variante="secundaria">
              {t("portada.solicitarContacto")}
            </SolicitarContactoBoton>
          </div>
        </div>
      </Seccion>
    ),
  });

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }}
      />

      {/* La visita del propio club mirándose no cuenta. */}
      {!vistaPrevia && <RegistrarVisita slug={perfil.slug} />}

      <Header />

      <header className="relative">
        {/* Portada de lado a lado.
            En el ordenador es alta a propósito: es lo primero que ve una
            empresa y con 224 px apenas se distinguía la foto.
            En el teléfono no: ahí 256 px se comían media pantalla antes
            de llegar al nombre del club, y lo que una empresa viene a
            leer —quién es y en qué compite— quedaba fuera. 176 px siguen
            siendo una franja que se ve, y quien quiera la foto entera
            tiene "Ver foto completa", que para eso está. */}
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-teal-600 to-teal-800 sm:h-80">
          {portada && (
            <Image
              src={portada}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              // Qué franja de la foto se ve, la que haya elegido el club
              // (migración 0026). 50 % es el centro de siempre.
              style={{ objectPosition: `50% ${perfil.coverPosition}%` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />

          {/* La portada se enseña recortada a una franja apaisada. En un
              teléfono en vertical eso deja fuera casi toda la foto, así
              que al tocarla se abre entera. */}
          {portada && (
            <FotoAmpliable
              src={portada}
              alt={t("portada.verFoto", { club: perfil.name })}
              textoAbrir={t("portada.verFotoCompleta")}
              textoCerrar={t("portada.cerrarFoto")}
              conEtiqueta
            />
          )}
        </div>

        {/* El logo va DEBAJO de la portada, no montado encima: al
            solaparse le tapaba la esquina inferior izquierda de la foto y
            el propio logo quedaba recortado contra ella. */}
        <div className="mx-auto mt-5 flex max-w-5xl flex-col gap-4 px-4 sm:px-6 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {/* `object-contain` y no `object-cover`: el logo de un club
                suele ser un escudo alto o una marca apaisada, y recortarlo
                a un cuadrado le corta el nombre o la mitad del escudo. Se
                enseña entero, con relleno blanco alrededor. */}
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 sm:h-36 sm:w-36">
              {perfil.logoUrl ? (
                <Image
                  src={perfil.logoUrl}
                  alt={tc("logoDe", { club: perfil.name })}
                  width={160}
                  height={160}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-teal-50 text-4xl font-bold text-teal-700">
                  {perfil.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{perfil.name}</h1>
                {perfil.verified && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-700"
                    title={t("portada.verificadoAyuda")}
                  >
                    <span aria-hidden="true">&#10003;</span> {t("portada.verificado")}
                  </span>
                )}
              </div>
              {/* Aquí había una línea gris con "deporte · ciudad". Lo
                  dice ahora la fila de datos de abajo, con su icono y
                  con dos datos más. Repetirlo sería decir lo mismo dos
                  veces en cuatro centímetros. */}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:items-end">
            <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            {/* Guardar el club para luego. Sin cuenta se queda en este
                navegador; con cuenta de empresa, en la cuenta. */}
            <BotonFavorito
              tipo="club"
              id={perfil.id}
              nombre={perfil.name}
              clases="border border-zinc-300 bg-white px-2.5 py-2"
            />
            <CompartirBoton url={urlPublica} titulo={t("portada.compartirTitulo", { club: perfil.name })} />
            {/* Aquí había también un "Solicitar contacto". Estaba dos
                veces en la misma página: "Contactar" baja justo al
                apartado donde vuelve a salir. Dos botones que hacen lo
                mismo, uno al lado del otro, obligan a elegir sin motivo. */}
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg bg-accion px-4 py-2.5 text-sm font-medium text-sobre-color transition-colors hover:bg-accion-fuerte"
              >
                {t("portada.contactar")}
              </a>
            </div>

            {/* El sitio web y el vídeo, debajo de los botones y no en una
                fila propia más abajo. Son enlaces que llevan FUERA de
                ApoyaClub, así que viven con los otros botones de acción
                y no entre el contenido de la ficha. */}
            {mostrarEnlaces && (perfil.website || perfil.videoUrl) && (
              <div className="flex flex-wrap gap-2 sm:justify-end">
                {perfil.website && (
                  <EnlaceSecundario href={perfil.website}>{tc("sitioWeb")}</EnlaceSecundario>
                )}
                {perfil.videoUrl && (
                  <EnlaceSecundario href={perfil.videoUrl}>{tc("videoPresentacion")}</EnlaceSecundario>
                )}
              </div>
            )}
          </div>
        </div>

        {/* La ficha en una línea, debajo del logo. */}
        {destacados.length > 0 && (
          <div className="mx-auto mt-5 max-w-5xl px-4 sm:px-6">
            <DatosDestacados datos={destacados} />
          </div>
        )}

        {/* Índice de la ficha, entre el logo y el contenido. Se construye
            a partir de las secciones que este club tiene rellenadas, así
            que ningún botón lleva a un sitio vacío. Son anclas normales:
            el salto lo hace el propio navegador. */}
        <IndiceDeSecciones secciones={secciones.map(({ id, etiqueta }) => ({ id, etiqueta }))} />

      </header>

      <main id="contenido" className="mx-auto w-full max-w-5xl px-4 sm:px-6 pb-16">
        {agruparParaElOrdenador(secciones).map((grupo) =>
          grupo.length === 1 ? (
            <Fragment key={grupo[0].id}>{grupo[0].nodo}</Fragment>
          ) : (
            // Una al lado de la otra solo a partir de `lg`. Por debajo
            // de esa anchura la rejilla tiene una sola columna, así que
            // en el teléfono sale exactamente igual que antes: una
            // sección detrás de la otra.
            //
            // `items-start` para que la columna corta no se estire
            // hasta el largo de la otra dejando un socavón de color.
            <div
              key={grupo.map((seccion) => seccion.id).join("-")}
              className="grid gap-4 lg:grid-cols-2 lg:items-start"
            >
              {grupo.map((seccion) => (
                <Fragment key={seccion.id}>{seccion.nodo}</Fragment>
              ))}
            </div>
          ),
        )}
      </main>

      <footer className="border-t border-zinc-100 py-8 text-center text-xs text-zinc-500">
        {t("pie", { club: perfil.name })}
      </footer>
    </div>
  );
}

type SeccionDeLaFicha = { id: string; etiqueta: string; nodo: React.ReactNode; grupo?: string };

/**
 * Junta las secciones seguidas que llevan el mismo `grupo`, para
 * pintarlas una al lado de la otra en el ordenador.
 *
 * Solo las seguidas: si un día alguien mete otra sección en medio, el
 * grupo se parte en vez de saltársela y cambiar el orden de la ficha
 * por su cuenta.
 */
function agruparParaElOrdenador(secciones: SeccionDeLaFicha[]): SeccionDeLaFicha[][] {
  const grupos: SeccionDeLaFicha[][] = [];

  for (const seccion of secciones) {
    const ultimo = grupos[grupos.length - 1];
    const sigueElGrupo = !!seccion.grupo && ultimo?.[0]?.grupo === seccion.grupo;

    if (sigueElGrupo) ultimo.push(seccion);
    else grupos.push([seccion]);
  }

  return grupos;
}

/**
 * El icono de cada sección (Lucide, licencia ISC). Antes cada sección
 * era un título suelto y un texto sobre el fondo gris, y la ficha se
 * leía como un documento a medio maquetar. Con su tarjeta blanca y su
 * icono se lee como lo que es: la presentación de un club a una empresa.
 */
const ICONOS_DE_SECCION: Record<string, string> = {
  "quienes-somos":
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  equipos:
    "M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.2a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.4-2.2z",
  "redes-sociales":
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  instalaciones:
    "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
  cantera: "M7 20h10M10 20c5.5-2.5.8-6.4 3-10M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",
  palmares:
    "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z",
  historia: "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  audiencia: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  comunidad:
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  patrocinadores:
    "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526M18 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0",
  contacto:
    "M13.83 16.57a1 1 0 0 0 1.21-.3l.36-.47A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.47.35a1 1 0 0 0-.29 1.23 14 14 0 0 0 6.39 6.39",
};

function Seccion({
  titulo,
  descripcion,
  id,
  children,
}: {
  titulo: string;
  descripcion?: string;
  id?: string;
  children: React.ReactNode;
}) {
  const trazo = id ? ICONOS_DE_SECCION[id] : undefined;
  return (
    <section
      id={id}
      className="mt-6 scroll-mt-24 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm shadow-zinc-900/[0.03] sm:p-8"
    >
      <div className="flex items-start gap-4">
        {trazo && (
          <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 text-sobre-color shadow-md shadow-teal-700/20">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d={trazo} />
            </svg>
          </span>
        )}
        <div className="min-w-0 pt-0.5">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">{titulo}</h2>
          {descripcion && <p className="mt-1 text-sm text-zinc-500">{descripcion}</p>}
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function TarjetaEstadistica({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="min-w-32 flex-1 rounded-xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-5 sm:flex-none">
      <p className="text-3xl font-extrabold tabular-nums tracking-tight text-teal-800">{valor}</p>
      <p className="mt-1 text-sm font-medium text-zinc-600">{etiqueta}</p>
    </div>
  );
}

function EnlaceSecundario({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
    >
      {children} ↗
    </a>
  );
}

/**
 * El equipo de máxima categoría, con su foto si la hay.
 *
 * La foto va encima del texto y no al lado: "Primera Nacional" no le
 * dice nada a quien no es del mundillo, y una empresa que se plantea
 * patrocinar no siempre lo es. Doce personas con la camiseta del club,
 * en cambio, se entienden solas.
 */
function EquipoDestacado({
  etiqueta,
  categoria,
  foto,
  pie,
}: {
  etiqueta: string;
  categoria: string;
  foto: string | null;
  /** Lo que el club cuenta de esta foto (migración 0044). Puede faltar. */
  pie: string | null;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      {foto ? (
        <Image src={foto} alt={pie || etiqueta} width={640} height={320} className="h-44 w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-amber-400 to-teal-700" />
      )}
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{etiqueta}</p>
        <p className="mt-0.5 text-lg font-bold text-zinc-900">{categoria}</p>

        {/* El pie, cuando el club lo ha escrito. "Primera Autonómica"
            no le dice nada a quien no es del mundillo; esta línea sí.
            Va debajo y en pequeño: acompaña a la foto, no la tapa. */}
        {foto && pie && (
          <p className="mt-2 border-t border-zinc-100 pt-2 text-sm text-zinc-600">{pie}</p>
        )}
      </div>
    </div>
  );
}
