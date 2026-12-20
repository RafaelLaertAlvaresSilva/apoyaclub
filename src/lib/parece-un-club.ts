/**
 * ¿El nombre que alguien escribe al registrar una empresa parece el de un
 * club deportivo?
 *
 * Pasó el 20/12/2026: un club se registró por el formulario de empresas
 * con el nombre «Clubes deportivos», y luego escribió diciendo que no le
 * llegaba la activación «de su club». El formulario de empresas avisa
 * entonces y pide confirmar que es una empresa antes de crear la cuenta.
 *
 * Es un aviso, no un bloqueo: una tienda de deportes o una clínica de
 * fisioterapia deportiva también pueden coincidir, y basta con marcar
 * la casilla. Por eso se busca poco y en palabras sueltas.
 */
const SENALES_DE_CLUB = [
  // «club», «clubes», «clube» (pt), con o sin artículo delante
  /\bclub(es|e)?\b/i,
  // C.D., CD, C.F., CF, U.D., UD, S.D., SD, A.D., AD, C.B., CB, C.V., CV, B.M., BM
  /(^|\s)(c\.?\s?[dfbv]|[ua]\.?\s?d|s\.?\s?d|b\.?\s?m)\.?(\s|$)/i,
  /\bdeportiv[oa]s?\b/i,
  /\basociaci[oó]n\b/i,
  /\bescuela\b/i,
  /\b(f[uú]tbol|balonmano|baloncesto|voleibol|v[oó]ley|atletismo|rugby|hockey|nataci[oó]n|waterpolo|p[aá]del|tenis|b[aá]dminton|ciclismo|triatl[oó]n|gimnasia|karate|judo|taekwondo|jiu[\s-]?jitsu|lucha|boxeo)\b/i,
];

export function pareceUnClub(nombre: string): boolean {
  const limpio = nombre.trim();
  if (limpio.length < 2) return false;
  return SENALES_DE_CLUB.some((senal) => senal.test(limpio));
}
