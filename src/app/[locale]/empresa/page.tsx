import { getTranslations } from "next-intl/server";
import { BotonInformacion } from "@/components/BotonInformacion";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";
import { CerrarSesionBoton } from "@/components/CerrarSesionBoton";
import { obtenerOfertasDeLaEmpresa } from "@/lib/empresas";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { EmpresaNav } from "./components/EmpresaNav";
import { OfertasManager } from "./components/OfertasManager";
import { TraerGuardados } from "./components/TraerGuardados";
import { esPaisValido, paisDelIdioma } from "@/lib/paises";
import { monedaDelPais } from "@/lib/planes";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("empresa.panel");
  return { title: t("loQueOfrezco") };
}

type FilaEmpresa = {
  name: string | null;
  sector: string | null;
  city: string | null;
  slug: string | null;
  open_to_sponsor: boolean;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  contact_public_consent: boolean;
};

/**
 * El panel de la empresa (migración 0046).
 *
 * Lo primero y casi lo único: lo que ofrece. La ficha está en otra
 * pestaña porque es lo de menos — una empresa que publica una oferta
 * ya vale, aunque no rellene nada más.
 */
export default async function EmpresaPage() {
  const t = await getTranslations("empresa.panel");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // El layout ya protege esta ruta; segunda capa por si se renderiza en
  // otro contexto.
  if (!user) {
    const locale = await getLocale();
    return redirect({ href: "/login", locale });
  }

  // La empresa que se apuntó desde la red de empresas (migración 0063)
  // entra la primera vez directo en su ficha, en el apartado de la red:
  // aquí, en «Lo que ofrezco», que es la parte pensada para los clubes,
  // se perdía. Solo una vez: la marca se borra al usarla.
  if (user.app_metadata?.desde_red) {
    try {
      await createAdminClient().auth.admin.updateUserById(user.id, {
        app_metadata: { ...user.app_metadata, desde_red: false },
      });
    } catch {
      // Si no se puede borrar, la próxima vez vuelve a ir a la ficha;
      // no es grave.
    }
    const locale = await getLocale();
    return redirect({ href: "/empresa/ficha?red=1", locale });
  }

  // El país de la empresa (migración 0070): el de su cuenta o, en las
  // que se registraron antes de elegirlo, el del idioma de la web en que
  // se registraron. Lo mismo que hace el trigger de la base de datos.
  const paisDeLaEmpresa = esPaisValido(user.app_metadata?.pais)
    ? user.app_metadata.pais
    : paisDelIdioma(String(user.user_metadata?.idioma ?? "es"));

  const [{ data: empresa }, ofertas] = await Promise.all([
    supabase
      .from("companies")
      .select("name, sector, city, slug, open_to_sponsor, contact_name, contact_email, contact_phone, contact_public_consent")
      .eq("id", user.id)
      .maybeSingle<FilaEmpresa>(),
    obtenerOfertasDeLaEmpresa(supabase, user.id),
  ]);

  const publicadas = ofertas.filter((oferta) => !oferta.archivadaEn).length;
  // Primeros pasos (22/12/2026): la primera vez caía directa en un
  // formulario largo sin saber para qué era la cuenta. Se quita sola
  // cuando la ficha tiene algo y ya hay algo publicado.
  const fichaHecha = Boolean(empresa?.sector || empresa?.city);
  const verPrimerosPasos = !(fichaHecha && ofertas.length > 0);

  const contacto = {
    nombre: empresa?.contact_name ?? null,
    email: empresa?.contact_email ?? null,
    telefono: empresa?.contact_phone ?? null,
    publico: empresa?.contact_public_consent ?? true,
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 bg-zinc-50 px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-teal-700">{t("panelDeEmpresa")}</p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900">
            {empresa?.name ?? t("tuEmpresa")}{" "}
            <BotonInformacion texto={t("puedesPonerPidesCambio")} />
          </h1>
        </div>
        <CerrarSesionBoton />
      </div>

      <EmpresaNav activo="ofertas" />

      <TraerGuardados />

      {verPrimerosPasos && (
        <section className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold text-zinc-900">{t("bienvenidaTitulo")}</h2>
          <p className="mt-1 text-sm text-zinc-600">{t("bienvenidaTexto")}</p>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { n: 1, titulo: t("paso1Titulo"), texto: t("paso1Texto"), href: "/buscar", boton: t("buscarClubes"), hecho: false },
              { n: 2, titulo: t("paso2Titulo"), texto: t("paso2Texto"), href: "/empresa/ficha", boton: t("miFicha"), hecho: fichaHecha },
              { n: 3, titulo: t("paso3Titulo"), texto: t("paso3Texto"), href: "#publicar", boton: t("irAPublicar"), hecho: ofertas.length > 0 },
            ].map((paso) => (
              <li key={paso.n} className="flex flex-col rounded-lg border border-zinc-200 bg-zinc-50/60 p-4">
                <p className="flex items-center gap-2 font-semibold text-zinc-900">
                  <span
                    aria-hidden="true"
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      paso.hecho ? "bg-accion text-sobre-color" : "bg-brand-teal-light text-accion-tinta"
                    }`}
                  >
                    {paso.hecho ? "✓" : paso.n}
                  </span>
                  {paso.titulo}
                </p>
                <p className="mt-2 flex-1 text-sm text-zinc-600">{paso.texto}</p>
                {paso.hecho ? (
                  <p className="mt-3 text-sm font-medium text-accion-tinta">{t("hecho")}</p>
                ) : paso.href.startsWith("#") ? (
                  <a href={paso.href} className="mt-3 text-sm font-semibold text-accion-tinta hover:underline">
                    {paso.boton} →
                  </a>
                ) : (
                  <Link href={paso.href} className="mt-3 text-sm font-semibold text-accion-tinta hover:underline">
                    {paso.boton} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Solo cuando hay algo publicado: el enlace a una ficha vacía no
          le sirve de nada a nadie. */}
      {publicadas > 0 && empresa?.slug && (
        <p className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
          {t.rich("fichaPublica", {
            enlace: (trozo) => (
              <Link href={`/empresas/${empresa.slug}`} className="font-medium underline">
                {trozo}
              </Link>
            ),
          })}
        </p>
      )}

      <div id="publicar" className="scroll-mt-24">
        <OfertasManager ofertas={ofertas} contacto={contacto} moneda={monedaDelPais(paisDeLaEmpresa)} />
      </div>
    </div>
  );
}
