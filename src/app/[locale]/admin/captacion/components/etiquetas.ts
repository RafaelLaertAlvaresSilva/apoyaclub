import type { EstadoProspecto } from "@/lib/prospectos";

/** Los estados, dichos para un club al que ApoyaClub quiere sumar. */
export const ETIQUETA_CAPTACION: Record<EstadoProspecto, string> = {
  pendiente: "Por contactar",
  contactado: "Contactado",
  interesado: "Interesado",
  acuerdo: "Se ha apuntado",
  descartado: "Dijo que no",
};

/** Los mismos, en plural, para los contadores. */
export const CONTADOR_CAPTACION: Record<EstadoProspecto, string> = {
  pendiente: "Por contactar",
  contactado: "Contactados",
  interesado: "Interesados",
  acuerdo: "Se han apuntado",
  descartado: "Dijeron que no",
};
