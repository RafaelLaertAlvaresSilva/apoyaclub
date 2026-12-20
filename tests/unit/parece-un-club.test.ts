import { describe, expect, it } from "vitest";
import { pareceUnClub } from "@/lib/parece-un-club";

describe("pareceUnClub", () => {
  it("avisa con nombres de club", () => {
    for (const nombre of [
      "Clubes deportivos",
      "Club Balonmano Benidorm",
      "CD Maciot Sport",
      "C.F. Arlanzón",
      "U.D. Las Palmas",
      "Escuela de Fútbol Altea",
      "Asociación Deportiva Alfinden",
      "Clube Desportivo",
      "Pádel Indoor Benidorm",
    ]) {
      expect(pareceUnClub(nombre), nombre).toBe(true);
    }
  });

  it("no avisa con nombres de empresa normales", () => {
    for (const nombre of [
      "Panadería La Espiga",
      "Taller Martínez",
      "Clínica Dental Sonrisas",
      "Inmobiliaria Costa Blanca",
      "Cdiscount",
      "Udemy",
      "",
    ]) {
      expect(pareceUnClub(nombre), nombre).toBe(false);
    }
  });
});
