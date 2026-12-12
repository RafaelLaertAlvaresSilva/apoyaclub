import { describe, expect, it } from "vitest";
import {
  FILTROS_VACIOS,
  consultaDeClubes,
  contactosDesdeHtml,
  contarCaptados,
  esMovilEspanol,
  filtrarCaptados,
  provinciaNormal,
  redesDesdeLaWeb,
  webSegura,
  yaEnApoyaClub,
  yaEnLaLista,
  type ClubCaptado,
} from "@/lib/captacion";
import { clubDesdeGoogle } from "@/lib/google-places";

describe("la búsqueda en Google", () => {
  it("arma la frase con deporte, ciudad y provincia", () => {
    expect(consultaDeClubes({ deporte: "balonmano", provincia: "Alicante", ciudad: "Elche" })).toBe(
      "club de balonmano Elche, Alicante",
    );
    expect(consultaDeClubes({ deporte: "todos", provincia: "Murcia", ciudad: null })).toBe("club deportivo Murcia");
  });

  it("sin provincia ni ciudad no busca", () => {
    expect(consultaDeClubes({ deporte: "futbol", provincia: null, ciudad: " " })).toBeNull();
  });

  it("lee ciudad y provincia de la dirección de Google y descarta los cerrados", () => {
    const club = clubDesdeGoogle({
      id: "abc",
      displayName: { text: "Club Balonmano Elche" },
      formattedAddress: "C/ Mayor 1, 03201 Elche, Alicante, España",
      nationalPhoneNumber: "965 00 00 00",
      addressComponents: [
        { longText: "Elche", types: ["locality", "political"] },
        { longText: "Alicante", types: ["administrative_area_level_2", "political"] },
      ],
    });
    expect(club).toMatchObject({ ciudad: "Elche", provincia: "Alicante", telefono: "965 00 00 00" });
    expect(clubDesdeGoogle({ id: "x", displayName: { text: "Cerrado" }, businessStatus: "CLOSED_PERMANENTLY" })).toBeNull();
  });

  it("une los nombres de provincia que da Google", () => {
    expect(provinciaNormal("Alacant")).toBe("Alicante");
    expect(provinciaNormal("Provincia de Castellón")).toBe("Castellón");
    expect(provinciaNormal("VALENCIA")).toBe("Valencia");
    expect(provinciaNormal("Islas Baleares")).toBe("Illes Balears");
    expect(provinciaNormal("")).toBeNull();
  });
});

describe("correo y redes desde la web del club", () => {
  it("saca el correo y los perfiles, y no los botones de compartir", () => {
    const html = `
      <a href="mailto:info@cbelche.es?subject=hola">Escríbenos</a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=x">Compartir</a>
      <a href="https://www.instagram.com/cbelche/">Instagram</a>
      <a href="https://es-es.facebook.com/cbelche">Facebook</a>
      <a href="https://www.facebook.com/ClubBalonmanoElche/">Facebook</a>`;
    expect(contactosDesdeHtml(html)).toEqual({
      email: "info@cbelche.es",
      instagram: "https://www.instagram.com/cbelche",
      facebook: "https://www.facebook.com/ClubBalonmanoElche",
    });
  });

  it("no se queda con correos de ejemplo ni nombres de imágenes", () => {
    expect(contactosDesdeHtml('<img src="logo@2x.png"> tu@example.com').email).toBeNull();
  });

  it("si la web de Google es su Facebook, la usa como Facebook", () => {
    expect(redesDesdeLaWeb("https://www.facebook.com/clubx")).toEqual({ facebook: "https://www.facebook.com/clubx" });
  });

  it("no lee direcciones de la red local", () => {
    expect(webSegura("http://localhost:3000")).toBeNull();
    expect(webSegura("http://192.168.1.1/admin")).toBeNull();
    expect(webSegura("ftp://club.es")).toBeNull();
    expect(webSegura("https://club.es/contacto")).toBe("https://club.es/contacto");
  });
});

describe("móviles para WhatsApp", () => {
  it("6 y 7 son móviles; 9 es fijo", () => {
    expect(esMovilEspanol("+34 612 34 56 78")).toBe(true);
    expect(esMovilEspanol("711 222 333")).toBe(true);
    expect(esMovilEspanol("965 12 34 56")).toBe(false);
    expect(esMovilEspanol(null)).toBe(false);
  });
});

function club(id: string, extra: Partial<ClubCaptado>): ClubCaptado {
  return {
    id,
    nombre: `Club ${id}`,
    deporte: null,
    ciudad: null,
    provincia: null,
    direccion: null,
    telefono: null,
    email: null,
    web: null,
    instagram: null,
    facebook: null,
    contactoNombre: null,
    googleId: null,
    estado: "pendiente",
    notas: null,
    proximoPaso: null,
    creadoEn: "2026-12-12T10:00:00Z",
    federacion: null,
    federadoId: null,
    equipos: null,
    ...extra,
  };
}

describe("la lista de captación", () => {
  const lista = [
    club("a", { provincia: "Alicante", ciudad: "Elche", deporte: "balonmano" }),
    club("b", { provincia: "Alicante", ciudad: "Benidorm", deporte: "voleibol", estado: "contactado", proximoPaso: "2026-12-10" }),
    club("c", { provincia: "Murcia", ciudad: "Lorca", deporte: "balonmano", estado: "descartado" }),
  ];

  it("filtra por provincia, ciudad, deporte y estado", () => {
    expect(filtrarCaptados(lista, { ...FILTROS_VACIOS, provincia: "Alicante" }, "2026-12-12").map((c) => c.id)).toEqual(["a", "b"]);
    expect(filtrarCaptados(lista, { ...FILTROS_VACIOS, deporte: "balonmano" }, "2026-12-12").map((c) => c.id)).toEqual(["a", "c"]);
    expect(filtrarCaptados(lista, { ...FILTROS_VACIOS, estado: "hoy" }, "2026-12-12").map((c) => c.id)).toEqual(["b"]);
    expect(filtrarCaptados(lista, { ...FILTROS_VACIOS, texto: "lorca" }, "2026-12-12").map((c) => c.id)).toEqual(["c"]);
  });

  it("cuenta por estado y lo que toca hoy", () => {
    expect(contarCaptados(lista, "2026-12-12")).toMatchObject({ total: 3, hoy: 1, pendiente: 1, contactado: 1, descartado: 1 });
  });

  it("reconoce un club ya apuntado o que ya usa ApoyaClub", () => {
    const apuntados = [{ nombre: "Club Balonmano Elche", telefono: "965000000", googleId: "g1", estado: "contactado" as const }];
    expect(yaEnLaLista(apuntados, { nombre: "Otro", telefono: null, googleId: "g1" })?.estado).toBe("contactado");
    expect(yaEnLaLista(apuntados, { nombre: "club balonmano elche", telefono: null, googleId: null })).not.toBeNull();
    expect(yaEnLaLista(apuntados, { nombre: "CB Lorca", telefono: "968111222", googleId: "g2" })).toBeNull();
    expect(yaEnApoyaClub(["CD Maciot Sport"], "cd maciot sport")).toBe(true);
  });
});

describe("afinar lo que da Google", () => {
  it("se queda con los clubes que nombran el deporte (búsqueda real de balonmano en Alicante)", async () => {
    const { nombraElDeporte } = await import("@/lib/captacion");
    const si = ["Club Handbol Sant Joan", "Balonmano Maristas Alicante", "Federación Balonmano Comunidad Valenciana", "C.B.M. Elche", "BM Petrer", "B.M. Novelda"];
    const no = ["Horneo Fresh", "Club de Leones Alicante Costa Blanca", "Judo Club Alicante", "Club Atletismo Alicante", "Real Club de Regatas de Alicante", "Club Bádminton Alicante"];
    expect(si.filter((n) => !nombraElDeporte(n, "balonmano"))).toEqual(["C.B.M. Elche"]);
    expect(no.filter((n) => nombraElDeporte(n, "balonmano"))).toEqual([]);
    expect(nombraElDeporte("Club Bádminton Alicante", "badminton")).toBe(true);
    expect(nombraElDeporte("C.B. Alcoy", "baloncesto")).toBe(true);
    expect(nombraElDeporte("Club Vòlei Benidorm", "voleibol")).toBe(true);
    expect(nombraElDeporte("Lo que sea", "todos")).toBe(true);
  });

  it("une las ciudades con dos nombres", async () => {
    const { ciudadNormal } = await import("@/lib/captacion");
    expect(ciudadNormal("Alacant")).toBe("Alicante");
    expect(ciudadNormal("Elx")).toBe("Elche");
    expect(ciudadNormal("Sant Joan d'Alacant")).toBe("Sant Joan d'Alacant");
    expect(ciudadNormal(" ")).toBeNull();
  });
});
