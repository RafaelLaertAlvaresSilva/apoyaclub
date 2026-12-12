import { useTranslations } from "next-intl";
import type { ResumenEmpresasDelClub } from "@/lib/empresas-del-club";
import { CLASES_ESTADO, ESTADOS } from "@/lib/prospectos";

/**
 * Las empresas del club en «A quién escribir», para el administrador
 * (Rafael, 12/12/2026): cuántas búsquedas ha hecho este mes, cuántas
 * empresas tiene en cada estado y, desplegando, la lista con el estado
 * de cada una. Solo nombres y estados (ver `lib/empresas-del-club.ts`).
 */
export function EmpresasDelClub({ resumen }: { resumen: ResumenEmpresasDelClub }) {
  const t = useTranslations("admin.clubes.empresasDelClub");
  const tEstado = useTranslations("admin.clubes.empresasDelClub.estados");

  return (
    <div className="mt-2 min-w-40 space-y-1 border-t border-zinc-200 pt-2">
      <p className={resumen.busquedasMes > 0 ? "text-teal-700" : "text-zinc-400"}>
        <span aria-hidden="true">{resumen.busquedasMes > 0 ? "✓" : "○"}</span> {t("busquedas", { n: resumen.busquedasMes })}
      </p>
      {resumen.total === 0 ? (
        <p className="text-zinc-400">
          <span aria-hidden="true">○</span> {t("ninguna")}
        </p>
      ) : (
        <details className="group">
          <summary className="cursor-pointer list-none">
            <span className="font-medium text-zinc-700">{t("total", { n: resumen.total })}</span>{" "}
            <span className="text-teal-700 underline group-open:hidden">{t("ver")}</span>
            <span className="mt-1 flex flex-wrap gap-1">
              {ESTADOS.filter((estado) => resumen.porEstado[estado.id] > 0).map((estado) => (
                <span key={estado.id} className={`rounded px-1.5 py-0.5 tabular-nums ${CLASES_ESTADO[estado.id]}`}>
                  {t(`contador.${estado.id}`, { n: resumen.porEstado[estado.id] })}
                </span>
              ))}
            </span>
          </summary>
          <ul className="mt-2 max-h-64 space-y-1 overflow-y-auto pr-1">
            {resumen.empresas.map((empresa, i) => (
              <li key={`${empresa.nombre}-${i}`} className="flex items-start justify-between gap-2">
                <span className="text-zinc-800">{empresa.nombre}</span>
                <span className={`shrink-0 rounded px-1.5 py-0.5 ${CLASES_ESTADO[empresa.estado]}`}>{tEstado(empresa.estado)}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
      {resumen.porEstado.acuerdo > 0 && <p className="rounded bg-teal-100 px-1.5 py-0.5 font-medium text-teal-900">{t("casoReal")}</p>}
    </div>
  );
}
