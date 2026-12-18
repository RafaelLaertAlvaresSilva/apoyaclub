import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CLAVE_INDEXNOW, cuerpoIndexNow, direccionesCambiadas } from "@/lib/indexnow";

const AHORA = new Date("2026-12-19T06:30:00Z");

describe("IndexNow", () => {
  it("la clave está publicada en public/<clave>.txt con la misma clave dentro", () => {
    const fichero = join(process.cwd(), "public", `${CLAVE_INDEXNOW}.txt`);
    expect(existsSync(fichero)).toBe(true);
    expect(readFileSync(fichero, "utf8").trim()).toBe(CLAVE_INDEXNOW);
  });

  it("avisa solo de lo que cambió en el último día, no de lo fechado «ahora» ni de lo antiguo", () => {
    const urls = direccionesCambiadas(
      [
        { url: "https://apoyaclub.com/es/club/nuevo", lastModified: new Date("2026-12-18T20:00:00Z") },
        { url: "https://apoyaclub.com/es/para-clubes", lastModified: AHORA },
        { url: "https://apoyaclub.com/es/club/viejo", lastModified: new Date("2026-12-10T10:00:00Z") },
        { url: "https://apoyaclub.com/es/sin-fecha" },
        { url: "https://apoyaclub.com/es/club/nuevo", lastModified: new Date("2026-12-18T20:00:00Z") },
      ],
      AHORA,
    );
    expect(urls).toEqual(["https://apoyaclub.com/es/club/nuevo"]);
  });

  it("el envío lleva el dominio, la clave, dónde está y solo direcciones de la web", () => {
    const cuerpo = cuerpoIndexNow("https://apoyaclub.com", ["https://apoyaclub.com/es", "https://otra.com/x"]);
    expect(cuerpo).toEqual({
      host: "apoyaclub.com",
      key: CLAVE_INDEXNOW,
      keyLocation: `https://apoyaclub.com/${CLAVE_INDEXNOW}.txt`,
      urlList: ["https://apoyaclub.com/es"],
    });
  });
});
