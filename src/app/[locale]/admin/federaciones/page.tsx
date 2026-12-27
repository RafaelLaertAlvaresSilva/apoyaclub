import { AvisoError, AvisoExito } from "@/components/AvisoError";
import { CerrarSesionBoton } from "@/components/CerrarSesionBoton";
import { soloAdministrador } from "@/lib/acceso-admin-servidor";
import { obtenerUsuariosPorRol } from "@/lib/admin-users";
import {
  MESES_DE_PRUEBA_FEDERACION,
  PRECIO_FEDERADO,
  comisionAnualDeLaFederacion,
  federacionDeLaCuenta,
} from "@/lib/federaciones";
import { listarFederaciones } from "@/lib/federaciones-servidor";
import { BANDERA_DEL_PAIS, NOMBRE_DEL_PAIS, PAISES } from "@/lib/paises";
import { PRECIOS_BRL, PLANES, esPlanValido, monedaDelPais, type Moneda } from "@/lib/planes";
import { SITE_URL } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { AdminNav } from "../components/AdminNav";
import { CABECERA_TABLA } from "../components/estilos";
import { cambiarEstadoFederacion, crearFederacion } from "./actions";

const AVISOS: Record<string, { texto: string; bien: boolean }> = {
  creada: {
    texto: "Federación dada de alta, PAUSADA. Su código todavía no vale: actívala cuando el acuerdo esté firmado.",
    bien: true,
  },
  activada: { texto: "Código activado. Desde ahora, los clubes que se registren con él tienen el precio de la federación.", bien: true },
  pausada: {
    texto: "Código pausado. Ya no sirve para registrarse; los clubes que entraron con él conservan su precio.",
    bien: true,
  },
  datos: { texto: "Revisa el código (de 3 a 12 letras o números), el nombre y el país.", bien: false },
  "ya-existe": { texto: "Ya hay una federación con ese código.", bien: false },
  "sin-tabla": { texto: "Falta ejecutar en Supabase la migración 0069 (federaciones).", bien: false },
  fallo: { texto: "No se ha podido hacer. Inténtalo otra vez en un rato.", bien: false },
  "no-admin": { texto: "Tu sesión ha caducado. Vuelve a iniciar sesión.", bien: false },
};

const IDIOMA_DEL_PAIS = { ES: "es", PT: "pt", BR: "br" } as const;

const euros = (centimos: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(centimos / 100);

const reales = (centimos: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 }).format(centimos / 100);

const importe = (centimos: number, moneda: Moneda) => (moneda === "BRL" ? reales(centimos) : euros(centimos));

/** Lo que paga al año un club federado según su plan (en euros con IVA; en reales, sin IVA). */
function pagoAnualDelClub(plan: string | null, moneda: Moneda): number {
  const mensual = moneda === "BRL" ? PRECIOS_BRL.mensual : PLANES.mensual.precioCentimos;
  const fundador = moneda === "BRL" ? PRECIOS_BRL.fundador : PLANES.fundador.precioCentimos;
  if (plan === "mensual") return mensual * 12;
  if (esPlanValido(plan) && plan === "fundador") return fundador;
  return PRECIO_FEDERADO[moneda];
}

/**
 * Las federaciones con acuerdo (migración 0069). Solo del administrador.
 *
 * Mientras no haya ninguna ACTIVA, la web no cambia: el registro no
 * enseña la casilla del código.
 */
export default async function FederacionesPage({ searchParams }: { searchParams: Promise<{ aviso?: string }> }) {
  await soloAdministrador();
  const { aviso } = await searchParams;
  const mensaje = aviso ? AVISOS[aviso] : undefined;

  const admin = createAdminClient();
  const [federaciones, clubes] = await Promise.all([listarFederaciones(admin), obtenerUsuariosPorRol("club")]);

  const clubesFederados = clubes.filter((club) => federacionDeLaCuenta(club.appMetadata) !== null);
  const ids = clubesFederados.map((club) => club.id);
  const { data: filas } = ids.length
    ? await admin
        .from("clubs")
        .select("id, plan, subscription_status, admin_test_mode")
        .in("id", ids)
        .returns<{ id: string; plan: string | null; subscription_status: string | null; admin_test_mode: boolean | null }[]>()
    : { data: [] };
  const filaPorId = new Map((filas ?? []).map((fila) => [fila.id, fila]));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 bg-zinc-50 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">Panel de administración</p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900">Federaciones</h1>
        </div>
        <CerrarSesionBoton />
      </div>

      <AdminNav activo="federaciones" />

      {mensaje && (mensaje.bien ? <AvisoExito mensaje={mensaje.texto} /> : <AvisoError mensaje={mensaje.texto} />)}

      <section className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-600">
        <h2 className="text-base font-semibold text-zinc-900">Cómo funciona</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            El club que se registra con el código de su federación tiene {MESES_DE_PRUEBA_FEDERACION} meses gratis (o
            los 6 del piloto, si le tocan) y el plan anual más barato de por vida, sin gastar plazas de Fundador: en
            España y Portugal {euros(PRECIO_FEDERADO.EUR)} (20 % menos), en Brasil {reales(PRECIO_FEDERADO.BRL)} (25 %
            menos). El mensual sigue a su precio.
          </li>
          <li>
            A la federación le toca el 10 % de lo que pagan sus clubes, sin IVA (en Brasil no hay); el 15 % a partir de
            20 clubes de pago. El código solo vale para clubes de su mismo país.
          </li>
          <li>Se da de alta pausada. Hasta que actives al menos una, el registro no enseña la casilla del código.</li>
          <li>
            Antes de activar la primera de cada moneda, hace falta su precio anual en Stripe y su id en Vercel:{" "}
            {euros(PRECIO_FEDERADO.EUR)} como <span className="font-mono">STRIPE_PRICE_FEDERADO</span> y{" "}
            {reales(PRECIO_FEDERADO.BRL)} como <span className="font-mono">STRIPE_PRICE_FEDERADO_BRL</span>.
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="text-base font-semibold text-zinc-900">Dar de alta una federación</h2>
        <form action={crearFederacion} className="mt-4 grid gap-3 sm:grid-cols-[8rem_minmax(0,2fr)_minmax(0,1fr)_8rem_auto] sm:items-end">
          <div>
            <label htmlFor="fed-codigo" className="block text-sm font-medium text-zinc-700">
              Código
            </label>
            <input
              id="fed-codigo"
              name="codigo"
              required
              maxLength={12}
              placeholder="FBMCV"
              autoComplete="off"
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm uppercase shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="fed-nombre" className="block text-sm font-medium text-zinc-700">
              Nombre
            </label>
            <input
              id="fed-nombre"
              name="nombre"
              required
              maxLength={160}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="fed-deporte" className="block text-sm font-medium text-zinc-700">
              Deporte
            </label>
            <input
              id="fed-deporte"
              name="deporte"
              maxLength={60}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="fed-pais" className="block text-sm font-medium text-zinc-700">
              País
            </label>
            <select
              id="fed-pais"
              name="pais"
              defaultValue="ES"
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm"
            >
              {PAISES.map((pais) => (
                <option key={pais} value={pais}>
                  {NOMBRE_DEL_PAIS[pais]}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-brand-teal-dark px-4 py-2 text-sm font-medium text-sobre-color transition-colors hover:bg-brand-navy"
          >
            Dar de alta
          </button>
        </form>
      </section>

      {federaciones.length === 0 ? (
        <p className="text-sm text-zinc-500">Todavía no hay ninguna federación.</p>
      ) : (
        <div className="relative overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className={CABECERA_TABLA}>
              <tr>
                <th className="px-4 py-3 font-medium">Federación</th>
                <th className="px-4 py-3 font-medium">Enlace para sus clubes</th>
                <th className="px-4 py-3 font-medium">Clubes</th>
                <th className="px-4 py-3 font-medium">Su parte al año</th>
                <th className="px-4 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {federaciones.map((federacion) => {
                const suyos = clubesFederados.filter((club) => federacionDeLaCuenta(club.appMetadata) === federacion.codigo);
                // De pago: con la suscripción en marcha y sin el modo de pruebas.
                const dePago = suyos
                  .map((club) => filaPorId.get(club.id))
                  .filter((fila) => fila?.subscription_status === "active" && !fila.admin_test_mode);
                const moneda = monedaDelPais(federacion.pais);
                const { porcentaje, baseSinIva, comision } = comisionAnualDeLaFederacion(
                  dePago.map((fila) => pagoAnualDelClub(fila?.plan ?? null, moneda)),
                  federacion,
                  moneda,
                );
                const enlace = `${SITE_URL}/${IDIOMA_DEL_PAIS[federacion.pais as keyof typeof IDIOMA_DEL_PAIS] ?? "es"}/registro-club?f=${federacion.codigo}`;

                return (
                  <tr key={federacion.codigo} className="align-top">
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-900">{federacion.nombre}</p>
                      <p className="text-xs text-zinc-500">
                        <span className="font-mono">{federacion.codigo}</span>
                        {federacion.deporte && ` · ${federacion.deporte}`} ·{" "}
                        {BANDERA_DEL_PAIS[federacion.pais as keyof typeof BANDERA_DEL_PAIS] ?? ""}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="break-all font-mono text-xs text-accion-tinta">{enlace}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-600">
                      <p className="tabular-nums">{suyos.length} registrados</p>
                      <p className="tabular-nums">{dePago.length} de pago</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-600">
                      <p className="text-sm font-medium tabular-nums text-zinc-900">{importe(comision, moneda)}</p>
                      <p className="tabular-nums">
                        {porcentaje} % de {importe(baseSinIva, moneda)}
                        {moneda === "EUR" ? " sin IVA" : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <form action={cambiarEstadoFederacion} className="flex flex-wrap items-center gap-2">
                        <input type="hidden" name="codigo" value={federacion.codigo} />
                        <input type="hidden" name="activa" value={federacion.activa ? "0" : "1"} />
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            federacion.activa ? "bg-teal-50 text-teal-700" : "bg-zinc-100 text-zinc-600"
                          }`}
                        >
                          {federacion.activa ? "Activa" : "Pausada"}
                        </span>
                        <button
                          type="submit"
                          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-accion-tinta"
                        >
                          {federacion.activa ? "Pausar" : "Activar"}
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
