import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { logosDelIdioma } from "@/lib/logos";
import { createClient } from "@/lib/supabase/server";
import { RUTA_POR_ROL, type Role } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { CerrarSesionBoton } from "@/components/CerrarSesionBoton";
import { MenuDeLaCabecera } from "@/components/MenuDeLaCabecera";
import { SelectorDeIdioma } from "@/components/SelectorDeIdioma";
import { hayGuiasEn } from "@/lib/guias";
import { hayCalculadoraEn } from "@/lib/calculadora-textos";
import type { Herramienta } from "@/components/MenuDeLaCabecera";

/**
 * Cabecera pública compartida.
 *
 * Antes vivía copiada a mano dentro de la landing y no existía en el
 * resto de páginas públicas (buscador, ficha de club, legales), que se
 * quedaban sin forma de volver al inicio o acceder.
 *
 * Hoy es una sola fila a cualquier ancho: el logo, un botón verde y el
 * menú. Lo que hay detrás de ese menú está en `MenuDeLaCabecera`, y la
 * razón de que esté ahí y no desplegado aquí está explicada en ese
 * archivo.
 *
 * Los enlaces cambian según haya sesión o no. Quien no ha entrado ve
 * las dos puertas por su nombre —"Para clubes" y "Para empresas"—
 * porque todavía no sabe cuál es la suya. Un club con la sesión abierta
 * no necesita que le expliquen qué es ApoyaClub: ahí salen las
 * herramientas, el buscador y el directorio de empresas.
 *
 * El logo cambia con el idioma, porque el eslogan va dentro de la
 * imagen (`lib/logos.ts`). El de español (`public/logo-full-claro.webp`)
 * es el del usuario, con el
 * fondo blanco quitado
 * recortado y reescalado en alta resolución, con el eslogan
 * "CONECTA · IMPULSA · CRECE" incluido. `next/image` sirve el tamaño
 * justo para cada pantalla, así que no pesa lo que pesa el archivo
 * original en `public/`.
 *
 * No se usa en /panel, /empresa ni /admin: esas zonas tienen su propia
 * navegación (PanelNav, EmpresaNav, AdminNav), ni en las páginas de
 * autenticación, que mantienen a propósito un layout mínimo sin nav.
 */

/** Sin sesión: las dos puertas y el buscador. Nada más, porque quien
 * acaba de llegar todavía no sabe cuál de las dos es la suya y un quinto
 * enlace solo le retrasa la decisión. */
const ENLACES_DE_VISITA = [
  { href: "/para-clubes", clave: "paraClubes" },
  { href: "/para-empresas", clave: "paraEmpresas" },
  { href: "/buscar", clave: "buscarClubes" },
  // Las empresas que ayudan, también sin sesión (Rafael, 28/12/2026):
  // un club que todavía no se ha registrado ve a quién podría escribir,
  // y una empresa ve que hay otras apoyando.
  { href: "/empresas", clave: "empresas" },
  { href: "/quienes-somos", clave: "quienesSomos" },
] as const;

/** Con sesión: las herramientas. El directorio de empresas vuelve
 * aquí —es a quién escribir, y lo mira un club que ya está dentro— sin
 * competir con "Para empresas", que a estas alturas ya sobra. */
const ENLACES_CON_SESION = [
  { href: "/buscar", clave: "buscarClubes" },
  { href: "/empresas", clave: "empresas" },
] as const;

/** Una empresa con sesión no busca «empresas que ayudan» (eso es para
 * los clubes): lo suyo es la red entre empresas (22/12/2026). */
const ENLACES_DE_EMPRESA = [
  { href: "/buscar", clave: "buscarClubes" },
  { href: "/red-de-empresas", clave: "redDeEmpresas" },
] as const;

export async function Header() {
  const t = await getTranslations("common.cabecera");
  const locale = await getLocale();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const rol = user?.app_metadata?.role as Role | undefined;
  const accesoDirecto =
    user && rol ? { href: RUTA_POR_ROL[rol], etiqueta: t("irAMiPanel") } : null;
  const enlaces: { href: string; etiqueta: string }[] = (accesoDirecto ? (rol === "empresa" ? ENLACES_DE_EMPRESA : ENLACES_CON_SESION) : ENLACES_DE_VISITA).map((enlace) => ({
    href: enlace.href,
    etiqueta: t(enlace.clave),
  }));
  // Las guías, aparte y destacadas en el menú (Rafael, 31/12/2026).
  const guias = hayGuiasEn(locale) ? { href: "/guias", etiqueta: t("guias"), detalle: t("guiasSub") } : null;
  // Las herramientas gratuitas, en cuadrados dentro del menú (Rafael,
  // 31/12/2026): enganchan con una muestra y lo completo está dentro.
  // Antes solo salía la calculadora de patrocinio. A una empresa con
  // sesión solo le sirve la suya; las demás son para clubes.
  const herramientas: Herramienta[] = !hayCalculadoraEn(locale)
    ? []
    : rol === "empresa"
      ? [{ href: "/calculadora-rentabilidad-patrocinio", etiqueta: t("hRentabilidad"), icono: "rentabilidad" }]
      : [
          { href: "/calculadora-patrocinio", etiqueta: t("hCobrar"), icono: "cobrar" },
          { href: "/generador-ideas-patrocinio", etiqueta: t("hIdeas"), icono: "ideas" },
          { href: "/generador-carta-patrocinio", etiqueta: t("hCarta"), icono: "carta" },
          { href: "/alcance-club-deportivo", etiqueta: t("hAlcance"), icono: "alcance" },
          { href: "/calculadora-rentabilidad-patrocinio", etiqueta: t("hRentabilidad"), icono: "rentabilidad" },
        ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white print:hidden">
      <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6">
        {/* Una sola fila, a cualquier ancho: el logo a la izquierda y a
            la derecha el botón verde y el menú.
            *
            * Antes aquí se intentaba meter todo —tres enlaces, los
            * guardados, la sesión y el botón— y no cabía hasta los
            * 1.280 px. Por debajo de eso había que partirlo en dos
            * filas, y ese reparto se rompía solo cada vez que se
            * añadía un enlace: a 640 px "Guardados" llegó a salir
            * escrito encima de "Para empresas" durante semanas.
            *
            * Con todo dentro del menú ya no hay nada que medir, y la
            * cabecera ocupa lo mismo en un teléfono que en un
            * ordenador.
            *
            * Fuera se queda un solo botón, el verde: es la única cosa
            * de esta barra que no es navegar. Un botón de color solo,
            * en una barra blanca, se ve antes que cinco compitiendo. */}
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="min-w-0 shrink">
            <Image
              src={logosDelIdioma(locale).claro}
              alt="ApoyaClub"
              // El tamaño al que se ve como mucho (48 px de alto en el
              // ordenador), no el del archivo (950 × 210). Con 950, Next
              // servía el logo a 1920 px de ancho en los móviles (hasta
              // 111 KB en la prueba de Lighthouse), en cada página y
              // compitiendo con la foto de portada. Con 218 × 48 sirve
              // 256 y 640 px: igual de nítido en pantallas de alta
              // densidad y bastante más ligero.
              width={218}
              height={48}
              priority
              className="h-10 w-auto sm:h-12"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Por debajo de 640 px no cabe junto al logo y al menú, y
                ahí vive dentro del cajón. El envoltorio lo esconde en
                vez de hacerlo el propio botón: `hidden` y el
                `inline-flex` que lleva de serie son los dos reglas de
                `display`, y cuál gana depende del orden en que Tailwind
                las escriba, no del orden en que se pongan aquí. */}
            {/* Con la sesión abierta, la salida al lado de la entrada.
                Hasta ahora, desde las páginas públicas no había ninguna
                forma de cerrar sesión: había que entrar al panel para
                encontrarla. */}
            {accesoDirecto && (
              <span className="hidden sm:block">
                <CerrarSesionBoton />
              </span>
            )}

            {/* Entrar, al lado de «Crea tu página» (Rafael, 31/12/2026): dentro
                del menú había quedado muy abajo. Desde `md`, porque a 640 px
                no cabe junto al logo, el botón verde y el idioma. Con borde y
                no verde: el botón de color sigue siendo uno solo. */}
            {!accesoDirecto && (
              <span className="hidden md:block">
                <Link
                  href="/login"
                  className="inline-flex min-h-9 items-center rounded-lg border border-zinc-300 px-3.5 text-sm font-semibold text-titular transition-colors hover:bg-zinc-50"
                >
                  {t("iniciarSesion")}
                </Link>
              </span>
            )}

            <span className="hidden sm:block">
              <Button
                href={accesoDirecto ? accesoDirecto.href : "/registro"}
                size="sm"
              >
                {accesoDirecto ? accesoDirecto.etiqueta : t("creaTuPagina")}
              </Button>
            </span>

            {/* El idioma, a la vista y no dentro del menú: quien no lee
                español no va a abrir un menú que no entiende para
                buscarlo. */}
            <SelectorDeIdioma compacto />

            <MenuDeLaCabecera enlaces={enlaces} guias={guias} herramientas={herramientas} accesoDirecto={accesoDirecto} />
          </div>
        </div>
      </div>
    </header>
  );
}
