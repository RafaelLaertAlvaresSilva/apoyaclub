import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { createPublicClient } from "@/lib/supabase/public";
import { TituloConResalte } from "../components/secciones";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("buscar.redDeEmpresas");
  return { title: t("metaTitulo"), description: t("metaDescripcion") };
}

export const dynamic = "force-dynamic";

type ParametrosURL = { [clave: string]: string | string[] | undefined };

type EmpresaDeLaRed = {
  id: string;
  slug: string;
  name: string;
  sector: string | null;
  city: string | null;
  province: string | null;
  logo_url: string | null;
  red_ofrece: string | null;
  red_ventaja: string | null;
};

function unParametro(valor: string | string[] | undefined): string | undefined {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  return texto?.trim() || undefined;
}

/** Quita lo que rompería un filtro `ilike` de PostgREST. */
function textoSeguro(texto: string): string {
  return texto.replace(/[%,()*]/g, " ").slice(0, 60);
}

/**
 * La red de empresas que apoyan el deporte (migración 0063).
 *
 * Rafael, 29/11/2026: que una empresa de ApoyaClub tenga una razón más
 * para estar: encontrar a otras empresas de su zona que también apoyan
 * el deporte, que son clientes unas de otras. Cada una dice qué ofrece
 * a otros negocios y, si quiere, una ventaja para los de la red.
 *
 * Solo salen las que lo han pedido (`en_red`) y tienen ficha pública
 * (la vista ya deja fuera a las suspendidas y a las de pruebas). Para
 * hablar con una, su ficha tiene el botón de contacto de siempre.
 */
export default async function PaginaRedDeEmpresas({ searchParams }: { searchParams: Promise<ParametrosURL> }) {
  const params = await searchParams;
  const t = await getTranslations("buscar.redDeEmpresas");
  const provincia = unParametro(params.provincia);
  const busqueda = unParametro(params.q);

  const supabase = createPublicClient();
  let consulta = supabase
    .from("company_public_profiles")
    .select("id, slug, name, sector, city, province, logo_url, red_ofrece, red_ventaja")
    .eq("en_red", true)
    .order("created_at", { ascending: false })
    .limit(200);
  if (provincia) consulta = consulta.eq("province", provincia);
  if (busqueda) {
    const q = textoSeguro(busqueda);
    consulta = consulta.or(`name.ilike.%${q}%,sector.ilike.%${q}%,red_ofrece.ilike.%${q}%,city.ilike.%${q}%`);
  }
  const { data } = await consulta;
  const empresas = (data ?? []) as EmpresaDeLaRed[];

  const { data: todas } = await supabase.from("company_public_profiles").select("province").eq("en_red", true);
  const provincias = [...new Set((todas ?? []).map((fila) => fila.province).filter(Boolean) as string[])].sort((a, b) =>
    a.localeCompare(b),
  );

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />
      <main id="contenido" className="flex flex-1 flex-col">
        <header className="relative isolate overflow-hidden border-b border-zinc-200 bg-gradient-to-br from-white via-white to-brand-teal-light/50 py-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-brand-teal/20 blur-3xl"
          />
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("etiqueta")}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-titular sm:text-4xl">
              <TituloConResalte texto={t("titulo")} resalta={t("resalta")} />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">{t("texto")}</p>
            <p className="mt-3 max-w-2xl text-sm text-zinc-500">
              {t.rich("otroDirectorio", {
                enlace: (trozo) => (
                  <Link href="/empresas" className="font-medium text-accion-tinta underline">
                    {trozo}
                  </Link>
                ),
              })}
            </p>
            <ul className="mt-6 flex flex-col gap-2 text-zinc-700 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {(t.raw("ventajas") as string[]).map((ventaja) => (
                <li key={ventaja} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="flex size-5 items-center justify-center rounded-md bg-brand-teal-light text-xs font-bold text-accion-tinta"
                  >
                    ✓
                  </span>
                  {ventaja}
                </li>
              ))}
            </ul>
            <Link
              href="/registro-empresa?desde=red"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-teal-dark px-7 py-3 font-bold text-sobre-color shadow-lg shadow-brand-teal/30 transition-colors hover:bg-brand-navy"
            >
              {t("cta")} <span aria-hidden="true" className="ml-1.5">→</span>
            </Link>
            <p className="mt-3 text-sm text-zinc-500">{t("ctaPie")}</p>
          </div>
        </header>

        <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
          <form className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-end">
            <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-zinc-700">
              {t("buscar")}
              <input
                name="q"
                defaultValue={busqueda ?? ""}
                placeholder={t("buscarEjemplo")}
                className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 sm:w-56">
              {t("provincia")}
              <select
                name="provincia"
                defaultValue={provincia ?? ""}
                className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal"
              >
                <option value="">{t("todas")}</option>
                {provincias.map((nombre) => (
                  <option key={nombre} value={nombre}>
                    {nombre}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-lg bg-brand-teal-dark px-5 py-2.5 font-bold text-sobre-color transition-colors hover:bg-brand-navy"
            >
              {t("filtrar")}
            </button>
          </form>

          {empresas.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center">
              <p className="font-semibold text-titular">{busqueda || provincia ? t("sinResultados") : t("vacioTitulo")}</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">{t("vacioTexto")}</p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {empresas.map((empresa) => (
                <li key={empresa.id}>
                  <Link
                    href={`/empresas/${empresa.slug}`}
                    className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-teal/50"
                  >
                    <div className="flex items-center gap-3">
                      {empresa.logo_url ? (
                        <Image
                          src={empresa.logo_url}
                          alt=""
                          width={48}
                          height={48}
                          className="size-12 rounded-lg border border-zinc-200 bg-white object-contain p-0.5"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex size-12 items-center justify-center rounded-lg bg-brand-teal-light text-lg font-extrabold text-accion-tinta"
                        >
                          {empresa.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-bold text-titular">{empresa.name}</p>
                        <p className="truncate text-sm text-zinc-500">
                          {[empresa.sector, empresa.city ?? empresa.province].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                    </div>
                    {empresa.red_ofrece && (
                      <p className="mt-4 text-sm text-zinc-700">
                        <span className="font-semibold text-titular">{t("ofrece")} </span>
                        {empresa.red_ofrece}
                      </p>
                    )}
                    {empresa.red_ventaja && (
                      <p className="mt-3 self-start rounded-full bg-brand-teal-light px-3 py-1 text-sm font-semibold text-accion-tinta">
                        {t("ventaja")}: {empresa.red_ventaja}
                      </p>
                    )}
                    <span className="mt-auto pt-4 text-sm font-semibold text-accion-tinta">
                      {t("verFicha")} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
