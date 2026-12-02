import { describe, expect, it } from "vitest";
import { contenidoDelContrato, leerDatosContrato, nombreDeArchivo, type DatosContrato } from "@/lib/contrato-patrocinio";
import es from "../../messages/es/panel.json";

const textos = (es as { documentos: { contrato: Record<string, unknown> } }).documentos.contrato;

/** Un traductor mínimo: busca la clave y cambia {variables}. */
function t(clave: string, valores: Record<string, string | number> = {}): string {
  const valor = clave.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], textos);
  if (typeof valor !== "string") throw new Error(`Falta el texto ${clave}`);
  return valor.replace(/\{(\w+)\}/g, (_, k: string) => String(valores[k] ?? `{${k}}`));
}

function formulario(campos: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(campos)) fd.set(k, v);
  return fd;
}

describe("modelo de contrato de patrocinio", () => {
  it("pide el tipo y los dos nombres", () => {
    expect(leerDatosContrato(formulario({ clubNombre: "CB Benidorm", empresaNombre: "Óptica Sol" }))).toEqual({
      error: "tipo",
    });
    expect(leerDatosContrato(formulario({ tipo: "dinero", clubNombre: "CB Benidorm" }))).toEqual({ error: "nombres" });
  });

  it("contrato en dinero: lleva el importe, el pago y el aviso de revisarlo", () => {
    const datos = leerDatosContrato(
      formulario({
        tipo: "dinero",
        clubNombre: "CB Benidorm",
        empresaNombre: "Óptica Sol",
        importe: "1.200 €",
        pago: "unico",
        fechaPago: "2026-12-20",
        contraprestaciones: "- Logo en la camiseta\n\n• Tres publicaciones",
      }),
    ) as DatosContrato;
    const c = contenidoDelContrato(datos, t, (iso) => `F(${iso})`);
    const todo = JSON.stringify(c);

    expect(c.aviso[0]).toMatch(/ABOGADO O UN GESTOR/);
    expect(c.pie).toMatch(/abogado o un gestor/);
    expect(todo).toContain("1.200 €");
    expect(todo).toContain("F(2026-12-20)");
    expect(todo).not.toContain("Aportación del Patrocinador\",\"parrafos\":[\"El Patrocinador aportará al Club, sin coste");
    const contra = c.clausulas.find((s) => s.lista);
    expect(contra?.lista).toEqual(["Logo en la camiseta", "Tres publicaciones"]);
    // Lo que no se ha rellenado sale para completar.
    expect(todo).toContain("[a completar]");
  });

  it("contrato de servicio: describe lo que aporta la empresa, sin importe", () => {
    const datos = leerDatosContrato(
      formulario({ tipo: "servicio", clubNombre: "CB Benidorm", empresaNombre: "Autocares Pérez", servicio: "El autobús a los partidos de fuera" }),
    ) as DatosContrato;
    const c = contenidoDelContrato(datos, t, (iso) => iso);
    const todo = JSON.stringify(c);
    expect(c.titulo).toMatch(/en especie/);
    expect(todo).toContain("El autobús a los partidos de fuera");
    expect(todo).not.toContain("la cantidad de");
  });

  it("el nombre del archivo no lleva tildes ni símbolos", () => {
    expect(nombreDeArchivo("Óptica Sol, S.L.")).toBe("contrato-patrocinio-optica-sol-s-l");
  });
});
