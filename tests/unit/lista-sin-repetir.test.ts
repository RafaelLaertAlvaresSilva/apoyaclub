import { describe, expect, it } from "vitest";
import { sonElMismoNombre, nombreParaComparar } from "@/lib/buscar-empresas";
import {
  buscarEnLaLista,
  contarPorEstado,
  digitosDelTelefono,
  filtrarLista,
  type EmpresaDeLaLista,
  type Prospecto,
} from "@/lib/prospectos";

const lista: EmpresaDeLaLista[] = [
  { nombre: "Cafetería El Puerto, S.L.", contacto: "+34 965 12 34 56", estado: "contactado" },
  { nombre: "Óptica Nueva Visión", contacto: "info@optica.es", estado: "descartado" },
];

describe("no apuntar dos veces la misma empresa", () => {
  it("la reconoce por el nombre, sin tildes, mayúsculas ni S.L.", () => {
    expect(buscarEnLaLista(lista, { nombre: "cafeteria el puerto" })?.estado).toBe("contactado");
    expect(buscarEnLaLista(lista, { nombre: "OPTICA NUEVA VISION" })?.estado).toBe("descartado");
  });

  it("la reconoce por el teléfono aunque cambie el nombre", () => {
    expect(buscarEnLaLista(lista, { nombre: "Bar Puerto", telefono: "965123456" })?.nombre).toBe(
      "Cafetería El Puerto, S.L.",
    );
  });

  it("no confunde negocios que solo se parecen", () => {
    expect(buscarEnLaLista(lista, { nombre: "Cafetería La Plaza", telefono: "966000000" })).toBeNull();
    expect(buscarEnLaLista(lista, { nombre: "Óptica", telefono: null })).toBeNull();
  });

  it("un correo o un número corto no cuentan como teléfono", () => {
    expect(digitosDelTelefono("info@bar123.com")).toBeNull();
    expect(digitosDelTelefono("0034 965-12-34-56")).toBe("965123456");
    expect(digitosDelTelefono(null)).toBeNull();
  });

  it("nombres largos que empiezan igual son la misma empresa; cortos, no", () => {
    expect(sonElMismoNombre(nombreParaComparar("Taller Hermanos Ruiz"), nombreParaComparar("Taller Hermanos Ruiz Benidorm"))).toBe(true);
    expect(sonElMismoNombre(nombreParaComparar("La Espiga"), nombreParaComparar("La Espiga del Puerto"))).toBe(false);
  });
});

function prospecto(id: string, estado: Prospecto["estado"], proximoPaso: string | null = null): Prospecto {
  return {
    id,
    clubId: "c",
    nombre: id,
    sector: null,
    contactoNombre: null,
    contactoDatos: null,
    origen: "otro",
    estado,
    notas: null,
    proximoPaso,
    creadoEn: "2026-12-01T00:00:00Z",
  };
}

describe("contadores y filtro de la lista", () => {
  const todas = [
    prospecto("a", "pendiente"),
    prospecto("b", "contactado", "2026-12-10"),
    prospecto("c", "contactado", "2026-12-20"),
    prospecto("d", "descartado", "2026-12-01"),
    prospecto("e", "acuerdo"),
  ];

  it("cuenta cuántas hay en cada estado", () => {
    expect(contarPorEstado(todas)).toEqual({ pendiente: 1, contactado: 2, interesado: 0, acuerdo: 1, descartado: 1 });
  });

  it("filtra por estado y por «toca hoy» (solo las abiertas)", () => {
    expect(filtrarLista(todas, "contactado", "2026-12-12").map((p) => p.id)).toEqual(["b", "c"]);
    expect(filtrarLista(todas, "hoy", "2026-12-12").map((p) => p.id)).toEqual(["b"]);
    expect(filtrarLista(todas, "todas", "2026-12-12")).toHaveLength(5);
  });
});
