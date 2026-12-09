import { INSIGNIA_DE_RED, TRAZOS_DE_ICONO, type NombreDeIcono } from "@/lib/iconos-cifras";

/**
 * El icono de una cifra en la web, dentro de un círculo verde suave: el
 * mismo que lleva esa cifra en el dossier (`lib/iconos-cifras.ts`).
 */
export function IconoCifra({ nombre, className = "size-9" }: { nombre: NombreDeIcono; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-1/2"
      >
        {TRAZOS_DE_ICONO[nombre].map((pieza, i) =>
          pieza.tipo === "path" ? (
            <path key={i} d={pieza.d} />
          ) : pieza.tipo === "circle" ? (
            <circle key={i} cx={pieza.cx} cy={pieza.cy} r={pieza.r} />
          ) : (
            <rect key={i} x={pieza.x} y={pieza.y} width={pieza.width} height={pieza.height} rx={pieza.rx} />
          ),
        )}
      </svg>
    </span>
  );
}

/** La insignia de una red: su color y sus siglas (no su logo, que es marca registrada). */
export function InsigniaDeRed({ red, className = "size-9" }: { red: string; className?: string }) {
  const insignia = INSIGNIA_DE_RED[red] ?? INSIGNIA_DE_RED.web;
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${className}`}
      // Blanco siempre, también en modo oscuro: va sobre el color de la red.
      style={{ backgroundColor: insignia.color, color: "#FFFFFF" }}
    >
      {insignia.siglas}
    </span>
  );
}
