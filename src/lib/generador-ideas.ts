import { CATEGORIAS_DE_DEPORTE, CATEGORIAS_IDEA, ideasDeCategoria, type CategoriaIdea } from "@/lib/catalogo-ideas";
import { DEPORTES, DEPORTES_SIN_PARTIDOS } from "@/lib/deportes";

/**
 * El generador de ideas de patrocinio público (Rafael, 30/12/2026):
 * herramienta gratuita y sin cuenta, como la calculadora, para atraer
 * clubes desde Google. El club elige su deporte y, si quiere, un tipo de
 * idea, y le salen ideas del mismo catálogo que usa el panel
 * (`catalogo-ideas.ts`), con los textos de `messages/<idioma>/ideas.json`.
 *
 * Todo va en la dirección (?deporte=futbol&tipo=redes&mezcla=2): la
 * página se genera en el servidor, sin mandar el catálogo entero al
 * navegador, y cada búsqueda tiene su enlace para compartir.
 */

/** Lo que solo tiene sentido con partidos, descanso y camiseta de juego. */
const SOLO_CON_PARTIDOS: CategoriaIdea[] = ["intervalo", "equipaciones"];

/** Ideas sueltas de partido, fuera de esas categorías (las mismas que
 * quita el generador del panel, `generador-oportunidades.ts`). */
const IDEAS_DE_PARTIDO = new Set(["instalaciones-lona", "equipo-patrocinador-de-partido"]);

/** «Lo que necesitas» va al revés (el club pide): aquí no. */
const FUERA_DEL_GENERADOR: CategoriaIdea[] = ["servicios"];

/**
 * Cuántas ideas enseña cada vez: cinco, mezcladas (Rafael, 30/12/2026:
 * «que no todo sea gratis», el negocio tiene que ser escalable). Las
 * más de 100 del catálogo, adaptadas a la ficha del club y convertidas
 * en oportunidades con precio, son de dentro de ApoyaClub.
 */
export const IDEAS_POR_VEZ = 5;

/**
 * De cada tipo, solo las primeras: el generador público saca de una
 * parte del catálogo (unas 45), no de todo.
 */
export const IDEAS_PUBLICAS_POR_CATEGORIA = 3;

export function esDeporteDelGenerador(deporte: string | undefined | null): deporte is string {
  return !!deporte && DEPORTES.some((d) => d.clave === deporte);
}

/**
 * Los tipos de idea para un deporte: primero los propios de ese deporte
 * (running, raqueta, individuales, speedsoft) y luego los de todos, sin
 * los de partido si ese deporte no tiene partidos. Sin deporte, los de
 * todos.
 */
export function categoriasParaDeporte(deporte?: string | null): CategoriaIdea[] {
  const propias = deporte
    ? CATEGORIAS_DE_DEPORTE.filter((categoria) => categoria.deportes.includes(deporte)).map((categoria) => categoria.id)
    : [];
  const sinPartidos = !!deporte && DEPORTES_SIN_PARTIDOS.includes(deporte);
  const generales = CATEGORIAS_IDEA.map((categoria) => categoria.id).filter(
    (id) => !FUERA_DEL_GENERADOR.includes(id) && !(sinPartidos && SOLO_CON_PARTIDOS.includes(id)),
  );
  return [...propias, ...generales];
}

/** Un número pseudoaleatorio estable a partir de una semilla (mulberry32). */
function aleatorio(semilla: number): () => number {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function barajar<T>(lista: T[], azar: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export type IdeaGenerada = { id: string; categoria: CategoriaIdea };

/**
 * Las ideas para un deporte y un tipo («todas» = un poco de cada tipo).
 *
 * Con «todas» se van alternando los tipos (una de cada uno, luego la
 * segunda de cada uno…), así las primeras doce ya son variadas. Con
 * `mezcla` = 0 sale siempre el mismo orden; cada número da otra mezcla
 * («Otras ideas»), siempre la misma para el mismo número.
 */
export function ideasDelGenerador(deporte: string | null, tipo: CategoriaIdea | "todas", mezcla = 0): IdeaGenerada[] {
  const validas = categoriasParaDeporte(deporte);
  const sinPartidos = !!deporte && DEPORTES_SIN_PARTIDOS.includes(deporte);
  const categorias = tipo === "todas" ? validas : validas.includes(tipo) ? [tipo] : validas;
  const azar = aleatorio(mezcla * 7919 + 1);
  const porCategoria = categorias.map((categoria) => {
    const ideas = ideasDeCategoria(categoria)
      .filter((idea) => !idea.esNecesidad && !(sinPartidos && IDEAS_DE_PARTIDO.has(idea.id)))
      .slice(0, IDEAS_PUBLICAS_POR_CATEGORIA)
      .map((idea) => ({ id: idea.id, categoria }));
    return mezcla === 0 ? ideas : barajar(ideas, azar);
  });
  // Las del propio deporte, siempre delante; las demás, en otro orden
  // en cada mezcla.
  const propias = porCategoria.filter((_, i) => CATEGORIAS_DE_DEPORTE.some((c) => c.id === categorias[i]));
  const resto = porCategoria.filter((_, i) => !CATEGORIAS_DE_DEPORTE.some((c) => c.id === categorias[i]));
  const listas = [...propias, ...(mezcla === 0 ? resto : barajar(resto, azar))];

  if (categorias.length === 1) return listas[0] ?? [];

  const resultado: IdeaGenerada[] = [];
  const largo = Math.max(0, ...listas.map((ideas) => ideas.length));
  for (let vuelta = 0; vuelta < largo; vuelta++) {
    for (const ideas of listas) if (ideas[vuelta]) resultado.push(ideas[vuelta]);
  }
  return resultado;
}

/**
 * Las cinco de esta vez. Siempre mezcladas: con `mezcla` = 0 se usa la
 * 1. Las del propio deporte siguen saliendo primero.
 */
export function cincoIdeas(deporte: string | null, tipo: CategoriaIdea | "todas", mezcla: number): IdeaGenerada[] {
  return ideasDelGenerador(deporte, tipo, Math.max(1, mezcla)).slice(0, IDEAS_POR_VEZ);
}

/** La mezcla de esta visita: la pedida en la dirección o una al azar. */
export function mezclaDeLaVisita(pedida: string | undefined): number {
  const numero = Number.parseInt(pedida ?? "", 10);
  return numero >= 1 && numero <= 999 ? numero : 1 + Math.floor(Math.random() * 999);
}
