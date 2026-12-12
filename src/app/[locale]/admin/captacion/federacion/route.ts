import { NextResponse } from "next/server";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import {
  federacionPorId,
  leerListado,
  provinciaDelAmbito,
  urlDelListado,
} from "@/lib/federaciones-balonmano";

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function leer(url: string): Promise<string | 429 | { fallo: string }> {
  try {
    const respuesta = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ApoyaClub/1.0; +https://apoyaclub.com)", Accept: "text/html" },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (respuesta.status === 429) return 429;
    return respuesta.ok ? await respuesta.text() : { fallo: `respondió ${respuesta.status}` };
  } catch (error) {
    return { fallo: error instanceof Error && error.name === "TimeoutError" ? "tardó demasiado" : "no se pudo conectar" };
  }
}

/**
 * Los clubes federados de balonmano de una federación territorial
 * (`?federacion=33`), con la provincia de cada uno. Solo lee el listado
 * (una página por provincia, despacio); la ficha de cada club se lee al
 * importarlo.
 */
export async function GET(request: Request) {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") {
    return NextResponse.json({ error: "Tu sesión ha caducado. Vuelve a entrar." }, { status: 401 });
  }
  const federacion = federacionPorId(Number(new URL(request.url).searchParams.get("federacion")));
  if (!federacion) return NextResponse.json({ error: "Elige una federación." }, { status: 400 });

  const todo = await leer(urlDelListado(federacion.id));
  if (todo === 429) {
    return NextResponse.json({ error: "La web de la federación pide ir más despacio. Prueba dentro de unos minutos." }, { status: 429 });
  }
  if (typeof todo !== "string") {
    return NextResponse.json({ error: `La web de la federación no ha respondido (${todo.fallo}).` }, { status: 502 });
  }

  const listado = leerListado(todo);
  const provinciaDe = new Map<string, string | null>();
  for (const ambito of listado.ambitos) {
    await espera(1200);
    const html = await leer(urlDelListado(federacion.id, ambito.id));
    if (typeof html !== "string") break; // sin provincia para el resto: no pasa nada
    const provincia = provinciaDelAmbito(federacion.id, ambito.nombre);
    for (const club of leerListado(html).clubes) provinciaDe.set(club.id, provincia);
  }

  const unica = provinciaDelAmbito(federacion.id, null);
  const clubes = listado.clubes.map((club) => ({
    ...club,
    provincia: provinciaDe.get(club.id) ?? unica,
  }));
  return NextResponse.json({ federacion: federacion.nombre, clubes });
}
