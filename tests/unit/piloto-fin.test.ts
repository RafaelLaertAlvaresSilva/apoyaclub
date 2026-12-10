import { describe, expect, it } from "vitest";
import { pilotoTerminado, plazasPilotoDisponibles } from "@/lib/piloto";

const adminConOcupadas = (ocupadas: number) =>
  ({ rpc: async () => ({ data: ocupadas, error: null }) }) as unknown as Parameters<typeof plazasPilotoDisponibles>[0];

describe("fin de los 6 meses gratis", () => {
  it("en España vale hasta el 31 de enero a medianoche de Madrid", () => {
    expect(pilotoTerminado("ES", new Date("2027-01-31T22:59:59Z"))).toBe(false);
    expect(pilotoTerminado("ES", new Date("2027-01-31T23:00:00Z"))).toBe(true);
  });

  it("Portugal y Brasil no tienen fecha de fin", () => {
    expect(pilotoTerminado("PT", new Date("2027-06-01T00:00:00Z"))).toBe(false);
    expect(pilotoTerminado("BR", new Date("2027-06-01T00:00:00Z"))).toBe(false);
  });

  it("antes de la fecha ofrece las plazas libres", async () => {
    expect(await plazasPilotoDisponibles(adminConOcupadas(5), "ES", new Date("2027-01-15T12:00:00Z"))).toBe(15);
  });

  it("pasada la fecha no ofrece ninguna aunque queden", async () => {
    expect(await plazasPilotoDisponibles(adminConOcupadas(5), "ES", new Date("2027-02-01T12:00:00Z"))).toBe(0);
  });
});
