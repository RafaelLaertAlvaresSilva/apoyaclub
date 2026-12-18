import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import { cuerpoIndexNow, direccionesCambiadas, ENDPOINT_INDEXNOW } from "@/lib/indexnow";
import { avisarDeFallo } from "@/lib/monitoring";
import { SITE_URL } from "@/lib/site";

/**
 * Avisa cada día por IndexNow de las páginas que han cambiado en el
 * último día (clubes, empresas y guías con fecha). Con `?todas=1` avisa
 * de todo el mapa del sitio, para el primer envío.
 *
 * Protegido con `CRON_SECRET`, como el resto de tareas de Vercel Cron.
 */
export async function GET(request: Request) {
  const secreto = process.env.CRON_SECRET;
  if (!secreto || request.headers.get("authorization") !== `Bearer ${secreto}`) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }
  // Solo desde la web publicada: desde una copia de pruebas no se avisa.
  if (!SITE_URL.startsWith("https://")) {
    return NextResponse.json({ enviadas: 0, motivo: "Sin dirección pública." });
  }

  const entradas = await sitemap();
  const todas = new URL(request.url).searchParams.get("todas") === "1";
  const urls = todas ? entradas.map((entrada) => entrada.url) : direccionesCambiadas(entradas, new Date());
  if (urls.length === 0) return NextResponse.json({ enviadas: 0 });

  const cuerpo = cuerpoIndexNow(SITE_URL, urls);
  try {
    const respuesta = await fetch(ENDPOINT_INDEXNOW, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(cuerpo),
    });
    // 200 y 202 son «recibido»; el resto, un aviso para mirarlo.
    if (respuesta.status !== 200 && respuesta.status !== 202) {
      avisarDeFallo("indexnow", `IndexNow respondió ${respuesta.status}`, await respuesta.text());
      return NextResponse.json({ error: `IndexNow respondió ${respuesta.status}.` }, { status: 502 });
    }
    return NextResponse.json({ enviadas: cuerpo.urlList.length });
  } catch (error) {
    avisarDeFallo("indexnow", "No se ha podido avisar a IndexNow", error);
    return NextResponse.json({ error: "No se ha podido avisar a IndexNow." }, { status: 502 });
  }
}
