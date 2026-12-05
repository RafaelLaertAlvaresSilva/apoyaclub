import { distanciaKm, type Coordenadas, type Negocio } from "@/lib/buscar-empresas";

/**
 * La llamada a Google Places (API nueva, «Text Search»).
 *
 * Cada llamada es una consulta facturable: con teléfono y nota entra en
 * el tramo «Enterprise», 1.000 gratis al mes para toda la cuenta de
 * ApoyaClub. Por eso el panel pone un tope por club.
 *
 * La clave va en la variable GOOGLE_PLACES_API_KEY (Vercel → Settings →
 * Environment Variables). Nunca en el código ni en el navegador: esta
 * llamada solo se hace desde el servidor.
 */

const CAMPOS = [
  "places.id",
  "places.displayName",
  "places.shortFormattedAddress",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.location",
  "places.googleMapsUri",
  "places.businessStatus",
].join(",");

type LugarDeGoogle = {
  id?: string;
  displayName?: { text?: string };
  shortFormattedAddress?: string;
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  location?: { latitude?: number; longitude?: number };
  googleMapsUri?: string;
  businessStatus?: string;
};

/** Pasa un lugar de Google a nuestro formato. Aparte para poder probarlo. */
export function negocioDesdeGoogle(lugar: LugarDeGoogle, club: Coordenadas | null): Negocio | null {
  const nombre = lugar.displayName?.text?.trim();
  if (!lugar.id || !nombre) return null;
  if (lugar.businessStatus && lugar.businessStatus !== "OPERATIONAL") return null;
  const lat = lugar.location?.latitude;
  const lng = lugar.location?.longitude;
  return {
    id: lugar.id,
    nombre,
    direccion: lugar.shortFormattedAddress ?? lugar.formattedAddress ?? null,
    telefono: lugar.nationalPhoneNumber ?? null,
    web: lugar.websiteUri ?? null,
    nota: typeof lugar.rating === "number" ? lugar.rating : null,
    resenas: lugar.userRatingCount ?? 0,
    distanciaKm:
      club && typeof lat === "number" && typeof lng === "number"
        ? Math.round(distanciaKm(club, { lat, lng }) * 10) / 10
        : null,
    enlaceMapa: lugar.googleMapsUri ?? null,
  };
}

/**
 * Busca un tipo de negocio cerca del club. Con coordenadas, «cafeterías»
 * con preferencia por un círculo de 3 km; sin ellas, «cafeterías en
 * Benidorm».
 */
export async function buscarEnGooglePlaces(opciones: {
  clave: string;
  consulta: string;
  ciudad: string | null;
  club: Coordenadas | null;
  idioma: string;
  region: string;
}): Promise<Negocio[]> {
  const { clave, consulta, ciudad, club, idioma, region } = opciones;
  const cuerpo: Record<string, unknown> = {
    textQuery: club || !ciudad ? consulta : `${consulta} ${ciudad}`,
    languageCode: idioma,
    regionCode: region,
    pageSize: 20,
  };
  if (club) {
    cuerpo.locationBias = { circle: { center: { latitude: club.lat, longitude: club.lng }, radius: 3000 } };
  }

  const respuesta = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": clave,
      "X-Goog-FieldMask": CAMPOS,
    },
    body: JSON.stringify(cuerpo),
    cache: "no-store",
  });
  if (!respuesta.ok) {
    throw new Error(`Google Places respondió ${respuesta.status}`);
  }
  const datos = (await respuesta.json()) as { places?: LugarDeGoogle[] };
  return (datos.places ?? [])
    .map((lugar) => negocioDesdeGoogle(lugar, club))
    .filter((n): n is Negocio => n !== null);
}
