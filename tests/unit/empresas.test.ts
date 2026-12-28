import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  ETIQUETA_TIPO_OFERTA,
  TIPOS_DE_OFERTA,
  filaAOferta,
  filaAOfertaPublica,
  buscarOfertasDeEmpresas,
  provinciasConOfertas,
  leerEstadoOferta,
  leerTipoDeOferta,
  resumenDeOferta,
  sePuedeContactar,
} from "@/lib/empresas";
import { CATEGORIAS_NECESIDAD } from "@/lib/opportunities";
import { AREAS_PRIVADAS, areaPrivadaDe } from "@/lib/areas-privadas";
import { RUTA_POR_ROL } from "@/lib/types";

const RAIZ = join(__dirname, "..", "..");

describe("tipos de oferta", () => {
  it("solo admite los tres del catálogo", () => {
    expect(leerTipoDeOferta("service")).toBe("service");
    expect(leerTipoDeOferta("money")).toBe("money");
    expect(leerTipoDeOferta("in_kind")).toBe("in_kind");
    expect(leerTipoDeOferta("regalo")).toBeNull();
    expect(leerTipoDeOferta("")).toBeNull();
  });

  it("todos los del catálogo tienen etiqueta", () => {
    for (const tipo of TIPOS_DE_OFERTA) {
      expect(ETIQUETA_TIPO_OFERTA[tipo.id]).toBeTruthy();
    }
  });

  it("el estado solo puede ser uno de los tres", () => {
    expect(leerEstadoOferta("available")).toBe("available");
    expect(leerEstadoOferta("borrada")).toBeNull();
  });
});

describe("leer una oferta de la base de datos", () => {
  const fila = {
    id: "of-1",
    company_id: "emp-1",
    title: "4 sesiones de fisioterapia al mes",
    description: "Con cita previa",
    offer_type: "service",
    category: "fisioterapia",
    // Postgres devuelve los `numeric` como texto.
    value: "500.00",
    wants: "Logo en la camiseta",
    province: "Alicante",
    status: "available",
    archived_at: null,
    created_at: "2026-09-01T00:00:00Z",
  };

  it("convierte el importe de texto a número", () => {
    expect(filaAOferta(fila).valor).toBe(500);
  });

  it("sin importe se queda en nulo, no en cero", () => {
    // Cero diría "es gratis"; nulo dice "no lleva precio". No es lo
    // mismo, y en un servicio lo segundo es lo correcto.
    expect(filaAOferta({ ...fila, value: null }).valor).toBeNull();
  });

  /**
   * Un tipo desconocido no puede dejar la oferta sin pintar: llegaría
   * de una fila vieja o de una categoría retirada, y perder la oferta
   * entera es peor que enseñarla como aportación en especie.
   */
  it("un tipo que no conoce cae en 'producto' en vez de romperse", () => {
    expect(filaAOferta({ ...fila, offer_type: "loquesea" }).tipo).toBe("in_kind");
  });

  it("una categoría que no está en el catálogo se queda sin categoría", () => {
    expect(filaAOferta({ ...fila, category: "brujeria" }).categoria).toBeNull();
  });

  it("la versión pública trae los datos de la empresa pegados", () => {
    const publica = filaAOfertaPublica({
      ...fila,
      company_slug: "fisio-benidorm",
      company_name: "Fisio Benidorm",
      company_sector: "Salud",
      company_city: "Benidorm",
      company_logo_url: null,
    });

    expect(publica.empresaNombre).toBe("Fisio Benidorm");
    expect(publica.empresaSlug).toBe("fisio-benidorm");
    expect(publica.titulo).toBe(fila.title);
  });
});

/**
 * Cada país ve solo sus empresas en «Empresas que ayudan» (migración
 * 0070). Un falso cliente de Supabase que apunta los filtros y puede
 * fallar como si la vista aún no tuviera la columna del país.
 */
function clienteFalso({ sinColumnaPais = false } = {}) {
  const llamadas: { eq: [string, unknown][] }[] = [];
  const cliente = {
    from: () => {
      const llamada = { eq: [] as [string, unknown][] };
      llamadas.push(llamada);
      const consulta = {
        select: () => consulta,
        order: () => consulta,
        limit: () => consulta,
        eq: (col: string, valor: unknown) => {
          llamada.eq.push([col, valor]);
          return consulta;
        },
        returns: async () => {
          const conPais = llamada.eq.some(([col]) => col === "company_country");
          if (conPais && sinColumnaPais) return { data: null, error: { message: "column does not exist" } };
          return { data: [], error: null };
        },
      };
      return consulta;
    },
  };
  return { cliente: cliente as never, llamadas };
}

describe("empresas por país", () => {
  it("filtra las ofertas y las provincias por el país de la empresa", async () => {
    const { cliente, llamadas } = clienteFalso();
    await buscarOfertasDeEmpresas(cliente, { pais: "BR" });
    await provinciasConOfertas(cliente, "BR");
    expect(llamadas).toHaveLength(2);
    for (const llamada of llamadas) expect(llamada.eq).toContainEqual(["company_country", "BR"]);
  });

  it("sin la migración aplicada, enseña todas en vez de ninguna", async () => {
    const { cliente, llamadas } = clienteFalso({ sinColumnaPais: true });
    await buscarOfertasDeEmpresas(cliente, { pais: "PT" });
    expect(llamadas).toHaveLength(2);
    expect(llamadas[1].eq).not.toContainEqual(["company_country", "PT"]);
  });

  it("sin país guardado, la empresa es de España", () => {
    const fila = {
      id: "of-2",
      company_id: "emp-2",
      title: "Material deportivo",
      description: null,
      offer_type: "product",
      category: null,
      value: null,
      wants: null,
      province: null,
      created_at: "2026-12-28T00:00:00Z",
      company_slug: "x",
      company_name: "X",
      company_sector: null,
      company_city: null,
      company_logo_url: null,
    };
    expect(filaAOfertaPublica(fila).empresaPais).toBe("ES");
    expect(filaAOfertaPublica({ ...fila, company_country: "BR" }).empresaPais).toBe("BR");
  });
});

describe("el resumen de una línea", () => {
  it("junta tipo y categoría", () => {
    expect(resumenDeOferta({ tipo: "service", categoria: "fisioterapia" })).toBe(
      "Un servicio · Fisioterapia",
    );
  });

  it("sin categoría, solo el tipo", () => {
    expect(resumenDeOferta({ tipo: "money", categoria: null })).toBe("Dinero");
  });
});

/**
 * El panel de empresa vuelve a existir (migración 0046). Estas dos
 * cosas van juntas o no funciona: si el rol apunta a una ruta que el
 * middleware no protege, el panel queda abierto; si se protege una ruta
 * a la que no apunta nadie, la empresa entra y se queda en la portada.
 */
describe("el panel de empresa está enchufado", () => {
  it("la empresa tiene su propio panel, no la portada", () => {
    expect(RUTA_POR_ROL.empresa).toBe("/empresa");
  });

  it("esa ruta es zona privada de la empresa", () => {
    expect(areaPrivadaDe("/empresa")).toEqual(["empresa", "/empresa"]);
    expect(areaPrivadaDe("/empresa/ficha")).toEqual(["empresa", "/empresa"]);
  });

  it("el destino de cada rol es una zona protegida, salvo que sea la portada", () => {
    for (const [rol, ruta] of Object.entries(RUTA_POR_ROL)) {
      if (ruta === "/") continue;
      // El representante no tiene zona propia: entra en la del admin
      // (el middleware le deja) y empieza por su lista de clubes.
      if (rol === "representante") {
        expect(areaPrivadaDe(ruta)?.[0]).toBe("admin");
        continue;
      }
      expect(AREAS_PRIVADAS.some(([unRol, prefijo]) => unRol === rol && prefijo === ruta)).toBe(true);
    }
  });

  /**
   * El directorio es público a propósito: un club sin sesión tiene que
   * poder mirarlo, y una empresa tiene que poder enseñar su ficha a
   * quien quiera. Si "/empresas" cayera dentro de la zona privada
   * "/empresa", el directorio pediría iniciar sesión.
   */
  it("el directorio público no se cuela en la zona privada", () => {
    expect(areaPrivadaDe("/empresas")).toBeNull();
    expect(areaPrivadaDe("/empresas/fisio-benidorm")).toBeNull();
  });
});

/**
 * Las ofertas de empresa y las necesidades de los clubes comparten
 * catálogo de categorías. Es lo único que hace que un club que busca
 * fisioterapia encuentre a la clínica que la ofrece: si se separan, las
 * dos listas siguen funcionando por su cuenta y no se cruzan nunca.
 */
describe("empresas y clubes hablan el mismo idioma", () => {
  it("la oferta usa el mismo catálogo de categorías que la necesidad", () => {
    const formulario = readFileSync(
      join(RAIZ, "src/app/[locale]/empresa/components/OfertaForm.tsx"),
      "utf8",
    );
    expect(formulario).toContain("CATEGORIAS_NECESIDAD");
    expect(CATEGORIAS_NECESIDAD.length).toBeGreaterThan(10);
  });
});

/**
 * El agujero que encontró el primer uso real: una empresa publicaba su
 * oferta, el club entraba en su ficha, le encajaba… y no había teléfono
 * ni correo por ninguna parte. La oferta era un cartel con el teléfono
 * arrancado.
 */
describe("se puede contactar con la empresa", () => {
  it("con el correo basta", () => {
    expect(sePuedeContactar({ email: "hola@empresa.es", telefono: null })).toBe(true);
  });

  it("con el teléfono basta", () => {
    expect(sePuedeContactar({ email: null, telefono: "600000000" })).toBe(true);
  });

  it("sin ninguno de los dos, no", () => {
    expect(sePuedeContactar({ email: null, telefono: null })).toBe(false);
  });

  it("los espacios en blanco no cuentan como contacto", () => {
    expect(sePuedeContactar({ email: "   ", telefono: "  " })).toBe(false);
  });

  it("no se puede publicar sin forma de contacto", () => {
    const acciones = readFileSync(join(RAIZ, "src/app/[locale]/empresa/actions.ts"), "utf8");
    // El aviso al publicar y el mismo al guardar la ficha: si alguna de
    // las dos puertas se quedara abierta, volvería el callejón sin
    // salida por ahí.
    expect(acciones).toContain("sePuedeContactar");
    expect(acciones.match(/leerContacto\(formData\)/g)?.length).toBe(3);
  });

  /**
   * El correo y el teléfono se sirven detrás de un clic, nunca escritos
   * en la página: de ahí es de donde los recogen los robots de spam.
   * La vista pública no puede llegar a tenerlos.
   */
  it("el contacto no entra en la vista pública", () => {
    const migracion = readFileSync(
      join(RAIZ, "supabase/migrations/0046_lo_que_ofrece_la_empresa.sql"),
      "utf8",
    );
    const vista = migracion.slice(
      migracion.indexOf("create view public.company_offers_public"),
      migracion.indexOf("grant select on public.company_offers_public"),
    );

    expect(vista).not.toContain("contact_email");
    expect(vista).not.toContain("contact_phone");
    expect(vista).not.toContain("contact_name");
  });

  it("y la migración que lo añade tampoco lo mete en el directorio", () => {
    const migracion = readFileSync(
      join(RAIZ, "supabase/migrations/0047_como_contactar_con_la_empresa.sql"),
      "utf8",
    );
    expect(migracion).not.toContain("create or replace view");
    expect(migracion).not.toContain("create view");
  });
});
