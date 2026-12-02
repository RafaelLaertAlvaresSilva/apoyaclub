import { Document, Image, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import type { ContenidoContrato } from "@/lib/contrato-patrocinio";
import { ESCUDO_ALTO, ESCUDO_ANCHO } from "@/lib/contrato-docx";
import { encajarEn, type ImagenDescargada } from "@/lib/imagenes-remotas";

/**
 * El modelo de contrato en PDF. Mismo texto que el Word
 * (`contrato-docx.ts`); el aviso de «modelo orientativo» va en un
 * recuadro arriba y al pie de cada página.
 */

const NAVY = "#14304f";

const estilos = StyleSheet.create({
  pagina: { paddingTop: 48, paddingBottom: 56, paddingHorizontal: 56, fontFamily: "Helvetica", fontSize: 10, color: "#18181b" },
  aviso: { backgroundColor: "#fef3c7", borderWidth: 1.5, borderColor: "#f59e0b", borderRadius: 4, padding: 10, marginBottom: 20 },
  avisoTitulo: { fontFamily: "Helvetica-Bold", fontSize: 10, color: "#92400e" },
  avisoTexto: { fontSize: 8.5, color: "#92400e", marginTop: 4, lineHeight: 1.35 },
  titulo: { fontFamily: "Helvetica-Bold", fontSize: 14, color: NAVY, textAlign: "center", marginBottom: 16 },
  lugar: { marginBottom: 14 },
  apartado: { fontFamily: "Helvetica-Bold", fontSize: 11, color: NAVY, marginTop: 14, marginBottom: 6 },
  clausula: { fontFamily: "Helvetica-Bold", fontSize: 10.5, color: NAVY, marginTop: 10, marginBottom: 4 },
  parrafo: { fontSize: 10, lineHeight: 1.35, marginBottom: 7 },
  punto: { flexDirection: "row", gap: 6, marginBottom: 3, paddingLeft: 8 },
  vineta: { width: 4, height: 4, borderRadius: 2, backgroundColor: "#52525b", marginTop: 5 },
  firmas: { flexDirection: "row", gap: 30, marginTop: 50 },
  firma: { flexGrow: 1, flexBasis: 0, borderTopWidth: 1, borderTopColor: "#a1a1aa", paddingTop: 6 },
  firmaLinea: { fontSize: 9 },
  pie: { position: "absolute", bottom: 22, left: 56, right: 56, fontSize: 7, color: "#71717a", textAlign: "center" },
});

function Contrato({ c, escudo }: { c: ContenidoContrato; escudo?: ImagenDescargada | null }) {
  // El PDF no sabe pintar GIF; un escudo en GIF sale solo en el Word.
  const escudoPdf = escudo && escudo.tipo !== "gif" ? escudo : null;
  const medidas = escudoPdf ? encajarEn(escudoPdf, ESCUDO_ANCHO, ESCUDO_ALTO) : null;
  return (
    <Document title={c.titulo}>
      <Page size="A4" style={estilos.pagina}>
        {escudoPdf && medidas && (
          <Image
            src={{ data: escudoPdf.data, format: escudoPdf.tipo === "png" ? "png" : "jpg" }}
            style={{ width: medidas.ancho, height: medidas.alto, marginBottom: 14, alignSelf: "flex-end" }}
          />
        )}
        <View style={estilos.aviso} wrap={false}>
          <Text style={estilos.avisoTitulo}>{c.aviso[0]}</Text>
          {c.aviso.slice(1).map((linea) => (
            <Text key={linea} style={estilos.avisoTexto}>
              {linea}
            </Text>
          ))}
        </View>

        <Text style={estilos.titulo}>{c.titulo.toUpperCase()}</Text>
        <Text style={estilos.lugar}>{c.lugarYFecha}</Text>

        <Text style={estilos.apartado}>{c.apartados.reunidos}</Text>
        {c.reunidos.map((linea) => (
          <Text key={linea} style={estilos.parrafo}>
            {linea}
          </Text>
        ))}

        <Text style={estilos.apartado}>{c.apartados.exponen}</Text>
        {c.exponen.map((linea) => (
          <Text key={linea} style={estilos.parrafo}>
            {linea}
          </Text>
        ))}

        <Text style={estilos.apartado}>{c.apartados.clausulas}</Text>
        {c.clausulas.map((clausula) => (
          <View key={clausula.titulo} wrap={false}>
            <Text style={estilos.clausula} minPresenceAhead={40}>
              {clausula.titulo}
            </Text>
            {clausula.parrafos.map((linea) => (
              <Text key={linea} style={estilos.parrafo}>
                {linea}
              </Text>
            ))}
            {(clausula.lista ?? []).map((punto, i) => (
              <View key={`${i}-${punto}`} style={estilos.punto}>
                <View style={estilos.vineta} />
                <Text style={{ flexGrow: 1, flexShrink: 1 }}>{punto}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={estilos.firmas} wrap={false}>
          {[c.firmaClub, c.firmaEmpresa].map((firma) => (
            <View key={firma} style={estilos.firma}>
              {firma.split("\n").map((linea, i) => (
                <Text key={linea} style={[estilos.firmaLinea, i === 0 ? { fontFamily: "Helvetica-Bold" } : {}]}>
                  {linea}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <Text style={estilos.pie} fixed>
          {c.pie}
        </Text>
      </Page>
    </Document>
  );
}

export async function generarContratoPdf(contenido: ContenidoContrato, escudo?: ImagenDescargada | null): Promise<Buffer> {
  return renderToBuffer(<Contrato c={contenido} escudo={escudo} />);
}
