import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { RegistroEmpresaForm } from "./RegistroEmpresaForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.titulos");
  return {
    title: t("registroEmpresa"),
    description: (await getTranslations("common.descripcionPagina"))("registroEmpresa"),
  };
}

/* El formulario vive aparte porque necesita ejecutarse en el navegador,
 * y una página que lo hace no puede declarar el título de la pestaña.
 * Mismo reparto que /registro-club y /login. */
export default async function RegistroEmpresaPage({
  searchParams,
}: {
  searchParams: Promise<{ [clave: string]: string | string[] | undefined }>;
}) {
  // Viene de la red de empresas (/red-de-empresas?…, migración 0063):
  // al confirmar el correo entra directo en su ficha, en la red.
  const { desde } = await searchParams;
  return <RegistroEmpresaForm desdeRed={desde === "red"} />;
}
