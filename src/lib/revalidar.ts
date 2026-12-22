import { revalidatePath } from "next/cache";

/**
 * Pide a Next que vuelva a pintar una página tras guardar algo.
 *
 * Todas las páginas viven bajo `/[locale]` y la dirección real lleva
 * el idioma delante (`/es/panel/tareas`). Con `revalidatePath("/panel/tareas")`
 * no coincidía con ninguna página, así que la pantalla no se refrescaba
 * hasta recargar a mano (por ejemplo, una tarea marcada como hecha
 * seguía en «Pendientes»). Con el patrón `/[locale]/...` se refrescan
 * esa página en todos los idiomas.
 */
export function revalidarRuta(ruta: string): void {
  const limpia = ruta === "/" ? "" : ruta;
  revalidatePath(`/[locale]${limpia}`, "page");
}
