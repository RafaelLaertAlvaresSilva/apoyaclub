import { NextResponse } from "next/server";
import { contenidoDelContrato, leerDatosContrato, nombreDeArchivo } from "@/lib/contrato-patrocinio";
import { generarContratoWord } from "@/lib/contrato-docx";
import { generarContratoPdf } from "@/lib/contrato-pdf";
import { descargarImagen } from "@/lib/imagenes-remotas";
import { createClient } from "@/lib/supabase/server";
import { textosDeDocumento } from "@/lib/textos-documento";
import type { Role } from "@/lib/types";

type ParametrosRuta = { params: Promise<{ locale: string }> };

/**
 * Descarga del modelo de contrato de patrocinio, en Word o en PDF (ver
 * `lib/contrato-patrocinio.ts`). Lo pide el formulario de
 * Patrocinadores → Preparar contrato con un POST normal, igual que el
 * informe. No se guarda nada: el contrato es del club.
 */
export async function POST(request: Request, { params }: ParametrosRuta) {
  const { locale } = await params;
  const textos = await textosDeDocumento(locale, "contrato");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || (user.app_metadata?.role as Role | undefined) !== "club") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const formData = await request.formData();
  // Sin marcar que lo va a revisar con un abogado o un gestor, no hay
  // contrato (lo pide también el formulario; esto es por si se salta).
  if (formData.get("revisara") !== "on") {
    return NextResponse.json({ error: "Falta confirmar la revisión" }, { status: 400 });
  }

  const datos = leerDatosContrato(formData);
  if ("error" in datos) {
    return NextResponse.json({ error: datos.error }, { status: 400 });
  }

  const contenido = contenidoDelContrato(datos, textos.t, (iso) => textos.fechaLarga(new Date(`${iso}T12:00:00`)));
  const nombre = nombreDeArchivo(datos.empresa.nombre);

  // El escudo arriba a la derecha, si el club lo quiere. Se coge el de
  // su ficha (no una dirección que venga del formulario).
  let escudo = null;
  if (formData.get("conEscudo") === "on") {
    const { data: club } = await supabase
      .from("clubs")
      .select("logo_url")
      .eq("id", user.id)
      .maybeSingle<{ logo_url: string | null }>();
    escudo = await descargarImagen(club?.logo_url);
  }

  if (formData.get("formato") === "word") {
    const word = await generarContratoWord(contenido, escudo);
    return new NextResponse(new Uint8Array(word), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${nombre}.docx"`,
        "Content-Length": String(word.length),
      },
    });
  }

  const pdf = await generarContratoPdf(contenido, escudo);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${nombre}.pdf"`,
      "Content-Length": String(pdf.length),
    },
  });
}
