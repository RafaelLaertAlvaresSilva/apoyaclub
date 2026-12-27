import { fraseDeIdentificacion, TITULAR } from "@/lib/titular";

/**
 * La identificación del titular en las páginas legales.
 *
 * Cuando faltan datos no se calla ni disimula: lo dice y deja a la
 * vista el correo de contacto. Un hueco entre corchetes publicado es
 * peor que reconocer que falta algo, porque el corchete parece un
 * descuido y el aviso parece una obra en curso.
 */
const PENDIENTE = {
  es: ["Los datos identificativos del titular están pendientes de publicar. Mientras tanto, para cualquier cuestión legal o de privacidad puedes escribir a", "y te los facilitamos."],
  pt: ["Os dados de identificação do titular estão pendentes de publicação. Entretanto, para qualquer questão legal ou de privacidade, pode escrever para", "e enviamos-lhos."],
  br: ["Os dados de identificação do titular estão pendentes de publicação. Enquanto isso, para qualquer questão legal ou de privacidade, você pode escrever para", "e enviaremos esses dados."],
} as const;

export function DatosDelTitular({
  introduccion,
  idioma = "es",
}: {
  introduccion: string;
  /** El idioma del texto legal: España, Portugal o Brasil. */
  idioma?: "es" | "pt" | "br";
}) {
  const frase = fraseDeIdentificacion(idioma);

  if (!frase) {
    const [antes, despues] = PENDIENTE[idioma];
    return (
      <p>
        {introduccion} {antes} <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a> {despues}
      </p>
    );
  }

  return (
    <p>
      {introduccion} {frase}
    </p>
  );
}
