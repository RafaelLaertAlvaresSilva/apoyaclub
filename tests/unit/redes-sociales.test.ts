import { describe, expect, it } from "vitest";
import { enlaceDeRed, enlacesDeRedes } from "@/lib/redes-sociales";

describe("enlaces de las redes del club", () => {
  it("un usuario con o sin @ se convierte en su perfil", () => {
    expect(enlaceDeRed("instagram", "@alfindencb")).toBe("https://www.instagram.com/alfindencb");
    expect(enlaceDeRed("instagram", "alfindencb")).toBe("https://www.instagram.com/alfindencb");
    expect(enlaceDeRed("tiktok", "@club")).toBe("https://www.tiktok.com/@club");
    expect(enlaceDeRed("youtube", "club")).toBe("https://www.youtube.com/@club");
    expect(enlaceDeRed("twitter", "@club")).toBe("https://x.com/club");
  });

  it("una dirección completa se deja igual y sin http se le pone", () => {
    expect(enlaceDeRed("facebook", "https://facebook.com/club")).toBe("https://facebook.com/club");
    expect(enlaceDeRed("instagram", "instagram.com/club")).toBe("https://instagram.com/club");
    expect(enlaceDeRed("instagram", "www.instagram.com/club/")).toBe("https://www.instagram.com/club/");
  });

  it("lo vacío o lo raro no se enlaza", () => {
    expect(enlaceDeRed("instagram", "")).toBeUndefined();
    expect(enlaceDeRed("instagram", "  ")).toBeUndefined();
    expect(enlaceDeRed("instagram", "club de balonmano")).toBeUndefined();
    expect(enlaceDeRed("instagram", undefined)).toBeUndefined();
  });

  it("arregla todas de una vez y quita las vacías", () => {
    expect(enlacesDeRedes({ instagram: "@a", facebook: "", youtube: "https://youtube.com/@b" })).toEqual({
      instagram: "https://www.instagram.com/a",
      youtube: "https://youtube.com/@b",
    });
  });
});
