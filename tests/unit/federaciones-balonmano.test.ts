import { describe, expect, it } from "vitest";
import {
  leerFichaDeClub,
  leerListado,
  nombreBonito,
  provinciaDelAmbito,
  urlDelListado,
} from "@/lib/federaciones-balonmano";

// Trozos copiados de la web de resultados de la RFEBM (12/12/2026).
const LISTADO = `
<select id='provincial_club' class=' primera-linea-select menu-select'> <option value='0'><i-t>MOSTRAR TODO</i-t></option><option value='46'>ALICANTE</option><option value='47'>CASTELLON</option><option value='17'>FEDERACIÓN TERRITORIAL VALENCIANA (DE LA COMUNIDAD) DE BALONMANO</option><option value='48'>VALENCIA</option></select>
<a href='club.php?id=372&id_superficie=1'>CLUB BALONMANO  EON ALICANTE</a>
<a href='club.php?id=372&id_superficie=1'><img src='x.png'></a>
<a href="club.php?id=100666&id_superficie=1">CLUB BALONMANO L'ALFAS DEL PI</a>`;

const FICHA = `
<div class="datos-equipo tab-pane fade active in" id='contacto'>
 <!-- <div class='cajadatos telefono'> <div class='etiqueta_gris'>TELÉFONO</div> <div class='etiqueta_negra'>722 73 97 82</div> </div> -->
 <!-- <div class='cajadatos email'> <div class='etiqueta_gris'>E-MAIL</div> <div class='etiqueta_negra'> <a href='mailto:info@club.com'> info@club.com </a> </div> </div> -->
 <div class='cajadatos web'> <div class='etiqueta_gris'><i-t>WEB</i-t></div> <div class='etiqueta_negra'> <a href='//www.eonalicante.com' target='_blank'> www.eonalicante.com </a> </div> </div>
 <div class='cajadatos responsable'> <div class='etiqueta_gris'><i-t>PRESIDENTE</i-t></div> <div class='etiqueta_negra'>JOSE SANCHEZ PEREZ</div> </div>
 <div class='cajadatos pabellon'> <div class='etiqueta_gris'><i-t>PABELLÓN</i-t></div> <div class='etiqueta_negra'> C/ RIO JUCAR, 7 </div> </div>
 <iframe id="mapa-google" src="https://www.google.com/maps?q=C%2F+RIO+JUCAR%2C+7++%2CALICANTE&output=embed"></iframe>
</div>
<div class='tab-pane fade' id='equipos'><table><thead><tr><th>EQUIPO</th></tr></thead><tbody>
<tr><td>HORNEO BM. ALICANTE</td></tr><tr><td>EON MARISTAS ALICANTE</td></tr><tr><td>EON MARISTAS ALICANTE BLANCO</td></tr>
</tbody></table></div>`;

describe("clubes federados de balonmano", () => {
  it("lee el listado: provincias (sin «mostrar todo» ni la propia federación) y clubes sin repetir", () => {
    const listado = leerListado(LISTADO);
    expect(listado.ambitos.map((a) => a.nombre)).toEqual(["ALICANTE", "CASTELLON", "VALENCIA"]);
    expect(listado.clubes).toEqual([
      { id: "372", nombre: "CLUB BALONMANO EON ALICANTE" },
      { id: "100666", nombre: "CLUB BALONMANO L'ALFAS DEL PI" },
    ]);
  });

  it("lee la ficha sin tocar lo que la federación tiene oculto (teléfono y correo)", () => {
    const ficha = leerFichaDeClub(FICHA);
    expect(ficha).toEqual({
      web: "https://www.eonalicante.com",
      presidente: "Jose Sanchez Perez",
      pabellon: "C/ Rio Jucar, 7",
      ciudad: "Alicante",
      equipos: 3,
    });
    expect(JSON.stringify(ficha)).not.toMatch(/722|info@club/);
  });

  it("sin web de verdad, sin web", () => {
    expect(leerFichaDeClub(FICHA.replace("//www.eonalicante.com", "//")).web).toBeNull();
  });

  it("pone bonitos los nombres en mayúsculas", () => {
    expect(nombreBonito("CLUB BALONMANO  EON ALICANTE")).toBe("Club Balonmano Eon Alicante");
    expect(nombreBonito("CLUB BALONMANO L'ALFAS DEL PI")).toBe("Club Balonmano L'Alfas del Pi");
    expect(nombreBonito("C. H. ALCASSER")).toBe("C. H. Alcasser");
  });

  it("saca la provincia de la delegación o de la federación", () => {
    expect(provinciaDelAmbito(33, "CASTELLON")).toBe("Castellón");
    expect(provinciaDelAmbito(18, "GUIPUZCOANA")).toBe("Gipuzkoa");
    expect(provinciaDelAmbito(20, "LA CORUÑA")).toBe("A Coruña");
    expect(provinciaDelAmbito(21, null)).toBe("Madrid");
    expect(provinciaDelAmbito(33, null)).toBeNull();
  });

  it("arma la dirección del listado por provincia", () => {
    expect(urlDelListado(33, "46")).toContain("id_territorial=33&id_superficie=1&id_ambito=46");
    expect(urlDelListado(33)).not.toContain("id_ambito");
  });
});

describe("islas y delegaciones con otro nombre", () => {
  it("pasa islas y delegaciones a su provincia", () => {
    expect(provinciaDelAmbito(37, "GRAN CANARIA")).toBe("Las Palmas");
    expect(provinciaDelAmbito(37, "TENERIFE")).toBe("Santa Cruz de Tenerife");
    expect(provinciaDelAmbito(29, "IBIZA Y FORMENTERA")).toBe("Illes Balears");
    expect(provinciaDelAmbito(18, "VIZCAINA")).toBe("Bizkaia");
  });
});
