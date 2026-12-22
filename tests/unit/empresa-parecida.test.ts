import { describe, expect, it } from "vitest";
import { empresaParecida } from "@/lib/tareas-patrocinio";

const conocidas = [
  { id: "1", nombre: "Grupo Roca Inmobiliaria" },
  { id: null, nombre: "Alvamar Construcciones" },
  { id: "3", nombre: "Ferretería Ramírez, S.L." },
];

describe("empresaParecida", () => {
  it("avisa cuando solo cambian «Grupo», mayúsculas o tildes", () => {
    expect(empresaParecida("Roca inmobiliaria", conocidas)?.nombre).toBe("Grupo Roca Inmobiliaria");
    expect(empresaParecida("ferreteria ramirez", conocidas)?.nombre).toBe("Ferretería Ramírez, S.L.");
    expect(empresaParecida("ALVAMAR CONSTRUCCIONES SL", conocidas)?.nombre).toBe("Alvamar Construcciones");
  });

  it("avisa si el nombre corto está dentro del largo", () => {
    expect(empresaParecida("Alvamar", conocidas)?.nombre).toBe("Alvamar Construcciones");
  });

  it("prefiere la que tiene las mismas palabras a la que solo las contiene", () => {
    const dos = [
      { id: "1", nombre: "Grupo Roca Inmobiliaria" },
      { id: null, nombre: "Roca inmobiliaria" },
    ];
    expect(empresaParecida("roca inmobiliaria", dos)?.nombre).toBe("Roca inmobiliaria");
    expect(empresaParecida("Roca", dos)?.nombre).toBe("Grupo Roca Inmobiliaria");
  });

  it("no avisa con empresas distintas", () => {
    expect(empresaParecida("Panadería Lola", conocidas)).toBeNull();
    expect(empresaParecida("Roca Talleres", conocidas)).toBeNull();
  });

  it("no avisa si coincide exactamente con una conocida", () => {
    expect(empresaParecida("Alvamar Construcciones", conocidas)).toBeNull();
  });

  it("no avisa con nombres demasiado cortos o solo de relleno", () => {
    expect(empresaParecida("Ro", conocidas)).toBeNull();
    expect(empresaParecida("Grupo S.L.", conocidas)).toBeNull();
  });
});
