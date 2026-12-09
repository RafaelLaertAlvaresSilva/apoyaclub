import { Circle, Path, Rect, Svg, Text, View } from "@react-pdf/renderer";
import { INSIGNIA_DE_RED, TRAZOS_DE_ICONO, type NombreDeIcono } from "@/lib/iconos-cifras";

export { iconoDeCifra, type NombreDeIcono } from "@/lib/iconos-cifras";

/**
 * Los iconos del dossier en PDF, dibujados con las piezas de SVG de
 * react-pdf a partir de los trazos de `lib/iconos-cifras.ts`: así no
 * hace falta descargar ninguna imagen al generar el PDF.
 */

/** El icono dentro de un círculo de color suave. */
export function IconoEnCirculo({
  nombre,
  color,
  fondo,
  tamano = 22,
}: {
  nombre: NombreDeIcono;
  color: string;
  fondo: string;
  tamano?: number;
}) {
  const dentro = Math.round(tamano * 0.55);
  const trazo = { stroke: color, strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <View
      style={{
        width: tamano,
        height: tamano,
        borderRadius: tamano / 2,
        backgroundColor: fondo,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg width={dentro} height={dentro} viewBox="0 0 24 24">
        {TRAZOS_DE_ICONO[nombre].map((pieza, i) =>
          pieza.tipo === "path" ? (
            <Path key={i} {...trazo} d={pieza.d} />
          ) : pieza.tipo === "circle" ? (
            <Circle key={i} {...trazo} cx={pieza.cx} cy={pieza.cy} r={pieza.r} />
          ) : (
            <Rect key={i} {...trazo} x={pieza.x} y={pieza.y} width={pieza.width} height={pieza.height} rx={pieza.rx} />
          ),
        )}
      </Svg>
    </View>
  );
}

/** Una insignia redonda con el color y las siglas de la red. */
export function InsigniaDeRed({ red, tamano = 22 }: { red: string; tamano?: number }) {
  const insignia = INSIGNIA_DE_RED[red] ?? INSIGNIA_DE_RED.web;
  return (
    <View
      style={{
        width: tamano,
        height: tamano,
        borderRadius: tamano / 2,
        backgroundColor: insignia.color,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontFamily: "Helvetica-Bold",
          fontSize: insignia.siglas.length > 2 ? tamano * 0.28 : tamano * 0.36,
        }}
      >
        {insignia.siglas}
      </Text>
    </View>
  );
}
