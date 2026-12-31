/**
 * «Tus herramientas» (Rafael, 31/12/2026): todas las herramientas del
 * club en una página del panel, agrupadas por momento. Antes estaban
 * repartidas por el menú y dentro de otras páginas (los correos, dentro
 * de «A quién escribir»; el contrato, dentro de «Patrocinadores»), y un
 * club nuevo no sabía todo lo que tenía.
 *
 * Los textos van en `panel.herramientas.lista.<id>` en los cuatro
 * idiomas. El icono es uno de `TRAZOS_DEL_MENU` o de `TRAZOS_EXTRA`.
 * Después llegará un «Cómo se usa» por herramienta (tutoriales).
 */
export type GrupoDeHerramientas = "prepara" | "consigue" | "cuida";

export type HerramientaDelClub = {
  id: string;
  grupo: GrupoDeHerramientas;
  href: string;
  icono: string;
};

export const GRUPOS_DE_HERRAMIENTAS: GrupoDeHerramientas[] = ["prepara", "consigue", "cuida"];

export const HERRAMIENTAS_DEL_CLUB: HerramientaDelClub[] = [
  { id: "pagina", grupo: "prepara", href: "/panel/perfil", icono: "perfil" },
  { id: "oportunidades", grupo: "prepara", href: "/panel/oportunidades", icono: "oportunidades" },
  { id: "ideas", grupo: "prepara", href: "/panel/oportunidades", icono: "ideas" },
  { id: "calculadora", grupo: "prepara", href: "/calculadora-patrocinio", icono: "calculadora" },
  { id: "publico", grupo: "prepara", href: "/panel/publico", icono: "publico" },
  { id: "alcance", grupo: "prepara", href: "/panel/alcance", icono: "alcance" },
  { id: "accionSocial", grupo: "prepara", href: "/panel/perfil#comunidad", icono: "corazon" },
  { id: "buscarEmpresas", grupo: "consigue", href: "/panel/objetivos/buscar", icono: "buscarEmpresas" },
  { id: "objetivos", grupo: "consigue", href: "/panel/objetivos", icono: "objetivos" },
  { id: "correos", grupo: "consigue", href: "/panel/objetivos", icono: "solicitudes" },
  { id: "dossier", grupo: "consigue", href: "/panel/dossier", icono: "dossier" },
  { id: "solicitudes", grupo: "consigue", href: "/panel/solicitudes", icono: "bandeja" },
  { id: "enlazar", grupo: "consigue", href: "/panel/enlazar", icono: "enlazar" },
  { id: "patrocinadores", grupo: "cuida", href: "/panel/patrocinadores", icono: "patrocinadores" },
  { id: "contrato", grupo: "cuida", href: "/panel/patrocinadores/contrato", icono: "contrato" },
  { id: "tareas", grupo: "cuida", href: "/panel/tareas", icono: "tareas" },
  { id: "informe", grupo: "cuida", href: "/panel/tareas", icono: "informe" },
  { id: "renovaciones", grupo: "cuida", href: "/panel/renovaciones", icono: "renovaciones" },
];

/** Iconos que no están en el menú (Lucide, licencia ISC). */
export const TRAZOS_EXTRA: Record<string, string> = {
  ideas: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z",
  calculadora: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4",
  corazon: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  bandeja: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  contrato: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M8 18l2-2 2 2 4-4",
  informe: "M3 3v18h18M7 16v-3M11 16V9M15 16v-5M19 16V7",
  herramientas: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
};
