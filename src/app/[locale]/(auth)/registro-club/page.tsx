import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { normalizarCodigoFederacion } from "@/lib/federaciones";
import { hayFederacionesActivas } from "@/lib/federaciones-servidor";
import { origenDeCampana } from "@/lib/piloto";
import { botonPrincipalSegunPlazas } from "../../components/AvisoSeisMeses";
import { RegistroClubForm } from "./RegistroClubForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.titulos");
  return {
    title: t("registroClub"),
    description: (await getTranslations("common.descripcionPagina"))("registroClub"),
  };
}

/* El formulario vive aparte porque necesita ejecutarse en el navegador,
 * y una página que lo hace no puede declarar el título de la pestaña.
 * Es el mismo reparto que ya tenía /login. */
export default async function RegistroClubPage({
  searchParams,
}: {
  searchParams: Promise<{ piloto?: string; a?: string; f?: string }>;
}) {
  // Desde apoyaclub.com/6mesesgratis: el formulario lo dice arriba y manda la
  // marca. Si ya no quedan plazas lo decide el servidor al registrar.
  // `a` = de qué anuncio de la campaña llega (ver `origenDeCampana`).
  // Mientras queden plazas, el formulario anuncia los 6 meses aunque se
  // llegue desde la cabecera o el pie (sin `?piloto=1`): el registro los
  // da igual (ver `actions.ts`), y decía «el primer mes es gratis».
  // `f` = el código de su federación, si llega desde el enlace que le ha
  // pasado ella (apoyaclub.com/es/registro-club?f=CODIGO). La casilla
  // solo sale si hay alguna federación activa (migración 0069): hasta
  // que firme la primera, el formulario es el de siempre.
  const { piloto, a, f } = await searchParams;
  const [quedanPlazas, conFederaciones] = await Promise.all([
    botonPrincipalSegunPlazas().then((boton) => boton.piloto),
    hayFederacionesActivas(),
  ]);
  return (
    <RegistroClubForm
      piloto={piloto === "1" || quedanPlazas}
      origen={origenDeCampana(a)}
      pedirFederacion={conFederaciones}
      codigoFederacion={conFederaciones ? normalizarCodigoFederacion(f) : null}
    />
  );
}
