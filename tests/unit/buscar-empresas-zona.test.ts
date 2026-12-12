import { describe, expect, it } from "vitest";
import {
  esDistancia,
  limpiarLocalidad,
  marcarPatrocinadores,
  nombreParaComparar,
  ordenarNegocios,
  type Negocio,
} from "@/lib/buscar-empresas";

const negocio = (nombre: string, distanciaKm: number | null = 1): Negocio => ({
  id: nombre,
  nombre,
  direccion: null,
  telefono: null,
  web: null,
  nota: 4.5,
  resenas: 100,
  distanciaKm,
  enlaceMapa: null,
});

describe("hasta dónde se busca", () => {
  it("solo vale una de las distancias del selector", () => {
    expect(esDistancia(30)).toBe(true);
    expect(esDistancia(500)).toBe(false);
    expect(esDistancia("30")).toBe(false);
  });

  it("la distancia elegida quita los más lejanos; en otra localidad no se quita ninguno", () => {
    const lista = [negocio("A", 4), negocio("B", 20), negocio("C", 45)];
    expect(ordenarNegocios(lista, 5).map((n) => n.nombre)).toEqual(["A"]);
    expect(ordenarNegocios(lista, 50)).toHaveLength(3);
    expect(ordenarNegocios(lista, null)).toHaveLength(3);
  });

  it("la otra localidad se limpia y si es muy corta no cuenta", () => {
    expect(limpiarLocalidad("  Elche   ")).toBe("Elche");
    expect(limpiarLocalidad("x")).toBeNull();
    expect(limpiarLocalidad(42)).toBeNull();
    expect(limpiarLocalidad("a".repeat(200))).toHaveLength(80);
  });
});

describe("ya patrocina a un club", () => {
  it("compara nombres sin acentos, signos ni forma jurídica", () => {
    expect(nombreParaComparar("Panadería La Espiga, S.L.")).toBe(nombreParaComparar("PANADERIA LA ESPIGA"));
    expect(nombreParaComparar("Óptica Centro SLU")).toBe("optica centro");
  });

  it("marca los de otros clubes sin decir cuál, y los propios como vuestros", () => {
    const marcados = marcarPatrocinadores(
      [negocio("Panadería La Espiga"), negocio("Taller Hermanos Ruiz Benidorm"), negocio("Bar Central")],
      [
        { nombre: "PANADERIA LA ESPIGA S.L.", propio: false },
        { nombre: "Taller Hermanos Ruiz", propio: true },
      ],
    );
    expect(marcados.map((n) => n.patrocina ?? null)).toEqual(["otro", "vuestro", null]);
  });

  it("los que ya patrocinan a otro club salen primero", () => {
    const lista = [{ ...negocio("Cerca", 0.5) }, { ...negocio("Patrocina", 9), patrocina: "otro" as const }];
    expect(ordenarNegocios(lista, 15)[0].nombre).toBe("Patrocina");
  });

  it("un nombre corto no marca a otro que solo lo contiene", () => {
    const marcados = marcarPatrocinadores([negocio("Bar La Espiga del Puerto")], [{ nombre: "La Espiga", propio: false }]);
    expect(marcados[0].patrocina ?? null).toBeNull();
  });
});

import { resumirEmpresasPorClub } from "@/lib/empresas-del-club";

describe("empresas de cada club, para el administrador", () => {
  it("cuenta por estado, suma las búsquedas del mes y ordena con los acuerdos primero", () => {
    const resumen = resumirEmpresasPorClub(
      [
        { club_id: "a", name: "Óptica Centro", status: "pendiente", updated_at: "2026-12-01" },
        { club_id: "a", name: "Panadería La Espiga", status: "acuerdo", updated_at: "2026-12-05" },
        { club_id: "a", name: "Bar Central", status: "contactado", updated_at: "2026-12-03" },
        { club_id: "b", name: "Taller", status: "raro", updated_at: "2026-12-02" },
      ],
      [{ club_id: "a" }, { club_id: "a" }, { club_id: "c" }],
    );
    const a = resumen.get("a")!;
    expect(a.total).toBe(3);
    expect(a.busquedasMes).toBe(2);
    expect(a.porEstado).toMatchObject({ acuerdo: 1, contactado: 1, pendiente: 1 });
    expect(a.empresas.map((e) => e.nombre)).toEqual(["Panadería La Espiga", "Bar Central", "Óptica Centro"]);
    expect(resumen.get("b")!.porEstado.pendiente).toBe(1);
    expect(resumen.get("c")!.busquedasMes).toBe(1);
  });
});
