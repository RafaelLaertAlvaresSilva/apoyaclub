import { describe, expect, it } from "vitest";
import {
  BUSQUEDAS_AL_MES,
  DISTANCIA_MAXIMA_KM,
  busquedasQueQuedan,
  distanciaKm,
  esTipoDeNegocio,
  inicioDelMes,
  ordenarNegocios,
  puntuacion,
  type Negocio,
} from "@/lib/buscar-empresas";
import { negocioDesdeGoogle } from "@/lib/google-places";

const negocio = (parte: Partial<Negocio>): Negocio => ({
  id: "x",
  nombre: "Negocio",
  direccion: null,
  telefono: null,
  web: null,
  nota: 4.5,
  resenas: 100,
  distanciaKm: 1,
  enlaceMapa: null,
  ...parte,
});

describe("buscar negocios cerca del club", () => {
  it("calcula la distancia entre Benidorm y Alicante (~40 km)", () => {
    const km = distanciaKm({ lat: 38.5411, lng: -0.1225 }, { lat: 38.3452, lng: -0.481 });
    expect(km).toBeGreaterThan(35);
    expect(km).toBeLessThan(45);
  });

  it("a igual nota y reseñas, el más cercano va primero", () => {
    const cerca = negocio({ id: "cerca", distanciaKm: 0.5 });
    const lejos = negocio({ id: "lejos", distanciaKm: 5 });
    expect(ordenarNegocios([lejos, cerca]).map((n) => n.id)).toEqual(["cerca", "lejos"]);
  });

  it("miles de reseñas lejos no tapan al bar del barrio", () => {
    const barrio = negocio({ id: "barrio", nota: 4.5, resenas: 170, distanciaKm: 0.3 });
    const turistas = negocio({ id: "turistas", nota: 4.5, resenas: 2500, distanciaKm: 4 });
    expect(puntuacion(barrio)).toBeGreaterThan(puntuacion(turistas));
  });

  it("quita los que están demasiado lejos", () => {
    const lejisimos = negocio({ id: "lejos", distanciaKm: DISTANCIA_MAXIMA_KM + 1 });
    expect(ordenarNegocios([lejisimos])).toEqual([]);
  });

  it("cuenta las búsquedas que quedan sin bajar de cero", () => {
    expect(busquedasQueQuedan(0)).toBe(BUSQUEDAS_AL_MES);
    expect(busquedasQueQuedan(BUSQUEDAS_AL_MES + 5)).toBe(0);
  });

  it("el mes empieza el día 1", () => {
    expect(inicioDelMes(new Date("2026-12-17T10:00:00Z"))).toBe("2026-12-01T00:00:00.000Z");
  });

  it("solo acepta los tipos de la lista", () => {
    expect(esTipoDeNegocio("opticas")).toBe(true);
    expect(esTipoDeNegocio("casinos")).toBe(false);
  });

  it("pasa un lugar de Google a nuestro formato y descarta los cerrados", () => {
    const club = { lat: 38.5465, lng: -0.1175 };
    const abierto = negocioDesdeGoogle(
      {
        id: "abc",
        displayName: { text: "Bar Barrio" },
        shortFormattedAddress: "Av. Ciudad Deportiva, 2",
        nationalPhoneNumber: "671 39 60 32",
        rating: 4.5,
        userRatingCount: 170,
        location: { latitude: 38.5456, longitude: -0.1349 },
        googleMapsUri: "https://maps.google.com/?cid=1",
        businessStatus: "OPERATIONAL",
      },
      club,
    );
    expect(abierto).toMatchObject({ nombre: "Bar Barrio", telefono: "671 39 60 32", nota: 4.5, resenas: 170 });
    expect(abierto?.distanciaKm).toBeGreaterThan(1);
    expect(abierto?.distanciaKm).toBeLessThan(2);

    expect(
      negocioDesdeGoogle({ id: "z", displayName: { text: "Cerrado" }, businessStatus: "CLOSED_PERMANENTLY" }, club),
    ).toBeNull();
  });
});
