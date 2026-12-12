import type { AvanceClub } from "@/lib/avance-club";
import type { ResumenEmpresasDelClub } from "@/lib/empresas-del-club";
import type { Pais } from "@/lib/paises";
import type { SubscriptionStatus } from "@/lib/subscription-mappers";

/** Una fila del listado de clubes del admin (Fase 12): ya traducida a camelCase y con el % de perfil ya calculado. */
export type ClubAdminRow = {
  id: string;
  name: string;
  city: string;
  email: string | null;
  /** El contacto que el club puso en su perfil (para llamarle o escribirle por WhatsApp). */
  contactoNombre: string | null;
  telefono: string | null;
  createdAt: string;
  subscriptionStatus: SubscriptionStatus;
  /** Fin de la prueba gratuita, que es también el fin del acceso regalado. */
  trialEndsAt: string | null;
  /** Si tiene suscripción de Stripe, el acceso ya no se regala desde aquí. */
  tieneSuscripcionEnStripe: boolean;
  profileCompletion: number;
  verified: boolean;
  suspended: boolean;
  /** Modo de pruebas (migración 0053): conserva el panel, pero no se ve en público. */
  modoPruebas: boolean;
  /** Llegó por la campaña: 6 meses gratis (migración 0057). */
  piloto: boolean;
  /** De qué anuncio de la campaña llegó (`?a=A`), si llegó de uno. */
  origenCampana: string | null;
  /** País del club (migración: ninguna; va en la cuenta, ver `lib/paises.ts`). */
  pais: Pais;
  /** Si llegó por el enlace propio de un representante, su correo. */
  traidoPor: string | null;
  /** Sus primeros pasos: correo, ficha, oportunidades, dossier y último acceso. */
  avance: AvanceClub;
  /** Sus empresas en «A quién escribir» y las búsquedas del mes (12/12/2026). */
  empresasDelClub: ResumenEmpresasDelClub;
  /** Actividad de los últimos 90 días (migración 0022). */
  visitas: number;
  empresas: number;
  contactos: number;
};
