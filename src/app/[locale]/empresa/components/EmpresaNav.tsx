import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const ENLACES = [
  { id: "ofertas", href: "/empresa", clave: "loQueOfrezco" },
  { id: "ficha", href: "/empresa/ficha", clave: "miFicha" },
] as const;

export type SeccionEmpresa = (typeof ENLACES)[number]["id"];

/** Navegación entre las secciones del panel de empresa. */
export function EmpresaNav({ activo }: { activo: SeccionEmpresa }) {
  const t = useTranslations("empresa.panel");
  return (
    <nav className="flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-3">
      {ENLACES.map((enlace) => (
        <Link
          key={enlace.id}
          href={enlace.href}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            activo === enlace.id ? "bg-accion text-sobre-color" : "text-zinc-600 hover:bg-zinc-100"
          }`}
        >
          {t(enlace.clave)}
        </Link>
      ))}

      {/* Lo de fuera del panel que la empresa usa a diario (22/12/2026:
          «Guardados» y la red no estaban en ningún sitio del panel). */}
      <div className="flex flex-wrap gap-1 sm:ml-auto">
        <Link href="/buscar" className="rounded-lg px-3 py-1.5 text-sm font-medium text-accion-tinta hover:bg-zinc-100">
          {t("buscarClubes")}
        </Link>
        <Link href="/favoritos" className="rounded-lg px-3 py-1.5 text-sm font-medium text-accion-tinta hover:bg-zinc-100">
          ♥ {t("guardados")}
        </Link>
        <Link href="/red-de-empresas" className="rounded-lg px-3 py-1.5 text-sm font-medium text-accion-tinta hover:bg-zinc-100">
          {t("redEmpresas")}
        </Link>
      </div>
    </nav>
  );
}
