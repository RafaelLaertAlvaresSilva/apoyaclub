import type { Traducir } from "@/lib/textos-documento";

/**
 * El modelo de contrato de patrocinio que el club puede descargar desde
 * su panel (Patrocinadores → «Preparar contrato»), en Word o en PDF.
 *
 * Rafael, 2/12/2026: dos modelos, uno para patrocinio en dinero y otro
 * para servicios o material, y que quede siempre muy claro que es un
 * MODELO ORIENTATIVO: quien lo revisa es el club, con su abogado o su
 * gestor, antes de mandárselo a la empresa. ApoyaClub no lo revisa ni
 * es parte del contrato. Por eso el aviso va arriba del todo del
 * documento y al pie de cada página, y el formulario no deja
 * descargarlo sin marcar que se ha leído.
 *
 * Aquí solo se arma el texto; la maqueta está en `contrato-docx.ts` y
 * `contrato-pdf.tsx`, que pintan esto mismo.
 */

export type TipoContrato = "dinero" | "servicio";

export type Parte = {
  nombre: string;
  nif: string;
  domicilio: string;
  representante: string;
  cargo: string;
};

export type DatosContrato = {
  tipo: TipoContrato;
  club: Parte;
  empresa: Parte;
  /** Dinero: cuánto. Texto tal cual lo escribe el club («1.200»). */
  importe: string;
  /** Dinero: si el importe lleva ya los impuestos. */
  impuestos: "incluidos" | "aparte";
  /** Dinero: un pago o varios. */
  pago: "unico" | "plazos";
  /** Dinero, pago único: hasta cuándo. Fecha AAAA-MM-DD o vacío. */
  fechaPago: string;
  /** Dinero, a plazos: el calendario, escrito por el club. */
  plazos: string;
  /** Servicio o material: qué aporta la empresa. */
  servicio: string;
  /** Servicio o material: valor aproximado, solo informativo. */
  valorEstimado: string;
  /** Servicio o material: cuándo lo entrega. */
  entrega: string;
  /** Lo que da el club a cambio, una cosa por línea. */
  contraprestaciones: string[];
  /** Fechas AAAA-MM-DD o vacío. */
  inicio: string;
  fin: string;
  /** Exclusividad de sector; vacío = no hay. */
  exclusividad: string;
  /** Dónde se firma y a qué juzgados se someten. */
  ciudad: string;
};

const LARGO_CORTO = 160;
const LARGO_LARGO = 1200;

function texto(formData: FormData, clave: string, maximo = LARGO_CORTO): string {
  return String(formData.get(clave) ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maximo);
}

function textoConLineas(formData: FormData, clave: string): string {
  return String(formData.get(clave) ?? "")
    .replace(/\r/g, "")
    .trim()
    .slice(0, LARGO_LARGO);
}

function fecha(formData: FormData, clave: string): string {
  const valor = texto(formData, clave, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) ? valor : "";
}

function parte(formData: FormData, prefijo: "club" | "empresa"): Parte {
  return {
    nombre: texto(formData, `${prefijo}Nombre`),
    nif: texto(formData, `${prefijo}Nif`, 40),
    domicilio: texto(formData, `${prefijo}Domicilio`, 240),
    representante: texto(formData, `${prefijo}Representante`),
    cargo: texto(formData, `${prefijo}Cargo`, 80),
  };
}

/**
 * Lee el formulario del panel. Solo son obligatorios el tipo y los dos
 * nombres: lo demás que falte sale en el documento como «[a
 * completar]», para que el club lo rellene en el Word.
 */
export function leerDatosContrato(formData: FormData): DatosContrato | { error: "tipo" | "nombres" } {
  const tipo = formData.get("tipo");
  if (tipo !== "dinero" && tipo !== "servicio") return { error: "tipo" };

  const club = parte(formData, "club");
  const empresa = parte(formData, "empresa");
  if (!club.nombre || !empresa.nombre) return { error: "nombres" };

  return {
    tipo,
    club,
    empresa,
    importe: texto(formData, "importe", 40),
    impuestos: formData.get("impuestos") === "aparte" ? "aparte" : "incluidos",
    pago: formData.get("pago") === "plazos" ? "plazos" : "unico",
    fechaPago: fecha(formData, "fechaPago"),
    plazos: textoConLineas(formData, "plazos").slice(0, 600),
    servicio: textoConLineas(formData, "servicio").slice(0, 800),
    valorEstimado: texto(formData, "valorEstimado", 40),
    entrega: texto(formData, "entrega", 200),
    contraprestaciones: textoConLineas(formData, "contraprestaciones")
      .split("\n")
      .map((linea) => linea.replace(/^[-•*·\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 25),
    inicio: fecha(formData, "inicio"),
    fin: fecha(formData, "fin"),
    exclusividad: texto(formData, "exclusividad", 200),
    ciudad: texto(formData, "ciudad", 80),
  };
}

export type Seccion = {
  titulo: string;
  parrafos: string[];
  /** Una lista con viñetas, después de los párrafos. */
  lista?: string[];
};

export type ContenidoContrato = {
  titulo: string;
  /** El aviso de arriba del todo: modelo orientativo, revisar con abogado o gestor. */
  aviso: string[];
  /** La línea del pie de cada página. */
  pie: string;
  reunidos: string[];
  exponen: string[];
  clausulas: Seccion[];
  lugarYFecha: string;
  /** «REUNIDOS», «EXPONEN», «CLÁUSULAS» en el idioma del documento. */
  apartados: { reunidos: string; exponen: string; clausulas: string };
  firmaClub: string;
  firmaEmpresa: string;
};

/**
 * El texto del contrato, cláusula a cláusula, en el idioma de `t`
 * (`panel.documentos.contrato`).
 *
 * `fechaLarga` da la fecha bonita («3 de diciembre de 2026») de una
 * AAAA-MM-DD.
 */
export function contenidoDelContrato(
  datos: DatosContrato,
  t: Traducir,
  fechaLarga: (iso: string) => string,
): ContenidoContrato {
  const hueco = t("aCompletar");
  const o = (valor: string) => valor || hueco;
  const f = (iso: string) => (iso ? fechaLarga(iso) : hueco);

  const descripcionParte = (p: Parte, papel: string) =>
    t("parte", {
      nombre: p.nombre || hueco,
      nif: o(p.nif),
      domicilio: o(p.domicilio),
      representante: o(p.representante),
      cargo: o(p.cargo),
      papel,
    });

  const clausulas: Seccion[] = [];

  clausulas.push({
    titulo: t("objeto.titulo"),
    parrafos: [t(`objeto.${datos.tipo}`)],
  });

  if (datos.tipo === "dinero") {
    const pago =
      datos.pago === "unico"
        ? t("aportacionDinero.pagoUnico", { fecha: f(datos.fechaPago) })
        : t("aportacionDinero.pagoPlazos", { plazos: o(datos.plazos) });
    clausulas.push({
      titulo: t("aportacionDinero.titulo"),
      parrafos: [
        t("aportacionDinero.importe", {
          importe: o(datos.importe),
          impuestos: t(`aportacionDinero.impuestos.${datos.impuestos}`),
        }),
        pago,
        t("aportacionDinero.cuenta"),
      ],
    });
  } else {
    clausulas.push({
      titulo: t("aportacionServicio.titulo"),
      parrafos: [
        t("aportacionServicio.queAporta", { servicio: o(datos.servicio) }),
        t("aportacionServicio.entrega", { entrega: o(datos.entrega) }),
        datos.valorEstimado
          ? t("aportacionServicio.valor", { valor: datos.valorEstimado })
          : t("aportacionServicio.sinValor"),
        t("aportacionServicio.calidad"),
      ],
    });
  }

  clausulas.push({
    titulo: t("contraprestaciones.titulo"),
    parrafos: [t("contraprestaciones.intro")],
    lista: datos.contraprestaciones.length ? datos.contraprestaciones : [hueco],
  });

  clausulas.push({
    titulo: t("duracion.titulo"),
    parrafos: [t("duracion.texto", { inicio: f(datos.inicio), fin: f(datos.fin) }), t("duracion.renovacion")],
  });

  clausulas.push({
    titulo: t("marcas.titulo"),
    parrafos: [t("marcas.licencia"), t("marcas.aprobacion")],
  });

  clausulas.push({
    titulo: t("imagen.titulo"),
    parrafos: [t("imagen.menores"), t("imagen.patrocinador")],
  });

  clausulas.push({
    titulo: t("exclusividad.titulo"),
    parrafos: [
      datos.exclusividad ? t("exclusividad.si", { sector: datos.exclusividad }) : t("exclusividad.no"),
    ],
  });

  clausulas.push({
    titulo: t("incumplimiento.titulo"),
    parrafos: [t("incumplimiento.aviso"), t("incumplimiento.resolucion")],
  });

  clausulas.push({
    titulo: t("datos.titulo"),
    parrafos: [t("datos.texto")],
  });

  clausulas.push({
    titulo: t("ley.titulo"),
    parrafos: [t("ley.texto", { ciudad: o(datos.ciudad) })],
  });

  // Numeradas: «Primera. Objeto», «Segunda. …».
  const numeradas = clausulas.map((seccion, i) => ({
    ...seccion,
    titulo: t("numeroClausula", { n: i + 1, titulo: seccion.titulo }),
  }));

  return {
    titulo: t(`titulo.${datos.tipo}`),
    aviso: [t("aviso.titulo"), t("aviso.texto"), t("aviso.apoyaclub")],
    pie: t("aviso.pie"),
    reunidos: [
      descripcionParte(datos.club, t("papelClub")),
      descripcionParte(datos.empresa, t("papelEmpresa")),
      t("reunidosCierre"),
    ],
    exponen: [t("exponen.club"), t(`exponen.empresa.${datos.tipo}`), t("exponen.acuerdan")],
    clausulas: numeradas,
    lugarYFecha: t("lugarYFecha", { ciudad: o(datos.ciudad) }),
    apartados: { reunidos: t("apartados.reunidos"), exponen: t("apartados.exponen"), clausulas: t("apartados.clausulas") },
    firmaClub: t("firma", {
      etiqueta: t("firmaEtiquetaClub"),
      nombre: datos.club.nombre,
      representante: o(datos.club.representante),
    }),
    firmaEmpresa: t("firma", {
      etiqueta: t("firmaEtiquetaEmpresa"),
      nombre: datos.empresa.nombre,
      representante: o(datos.empresa.representante),
    }),
  };
}

/** El nombre del archivo: «contrato-patrocinio-panaderia-lopez». */
export function nombreDeArchivo(empresa: string): string {
  const limpio =
    empresa
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase()
      .slice(0, 60) || "empresa";
  return `contrato-patrocinio-${limpio}`;
}
