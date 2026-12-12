import type { ClubCaptado } from "@/lib/captacion";
import { FEDERACIONES_BALONMANO } from "@/lib/federaciones-balonmano";

/**
 * Cuántos clubes federados de balonmano hay en tu lista, por federación
 * y provincia (Rafael, 12/12/2026: «me importa saber cuántos clubes están
 * federados, por cuál federación»).
 */
export function ResumenFederados({ clubes }: { clubes: ClubCaptado[] }) {
  const federados = clubes.filter((c) => c.federacion);
  const filas = FEDERACIONES_BALONMANO.map((f) => {
    const suyos = federados.filter((c) => c.federacion === f.nombre);
    const porProvincia = new Map<string, number>();
    for (const c of suyos) porProvincia.set(c.provincia ?? "Sin provincia", (porProvincia.get(c.provincia ?? "Sin provincia") ?? 0) + 1);
    const contactados = suyos.filter((c) => c.estado !== "pendiente").length;
    return { nombre: f.nombre, total: suyos.length, contactados, porProvincia: [...porProvincia].sort((a, b) => b[1] - a[1]) };
  }).sort((a, b) => b.total - a.total);

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-zinc-200 border-l-[6px] border-l-orange-500 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-900">Clubes federados de balonmano</h2>
        <p className="text-sm text-zinc-600">
          <b className="text-2xl font-bold text-zinc-900">{federados.length}</b> en tu lista
        </p>
      </div>
      <p className="text-sm text-zinc-600">
        Del listado oficial de cada federación territorial. Para trabajarlos, elige la federación en los filtros de «Tu lista de clubes».
      </p>
      {federados.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wide text-zinc-500">
                <th className="py-2 pr-3">Federación</th>
                <th className="py-2 pr-3 text-right">Clubes</th>
                <th className="py-2 pr-3 text-right">Contactados</th>
                <th className="py-2">Por provincia</th>
              </tr>
            </thead>
            <tbody>
              {filas
                .filter((f) => f.total > 0)
                .map((f) => (
                  <tr key={f.nombre} className="border-b border-zinc-100 last:border-0">
                    <td className="py-2 pr-3 font-semibold text-zinc-900">{f.nombre}</td>
                    <td className="py-2 pr-3 text-right tabular-nums">{f.total}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-zinc-600">{f.contactados}</td>
                    <td className="py-2 text-xs text-zinc-600">
                      {f.porProvincia.length > 1 ? f.porProvincia.map(([p, n]) => `${p} ${n}`).join(" · ") : ""}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
