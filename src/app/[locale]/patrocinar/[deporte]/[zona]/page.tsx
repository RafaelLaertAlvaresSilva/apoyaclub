import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { clubesDe } from "@/lib/patrocinar";
import { datosDePatrocinio } from "../../datos";
import { PaginaDePatrocinio } from "../../PaginaDePatrocinio";

export const revalidate = 3600;

type Parametros = { params: Promise<{ locale: string; deporte: string; zona: string }> };

export async function generateMetadata({ params }: Parametros): Promise<Metadata> {
  const { deporte, zona } = await params;
  const { locale, clubes, nombreDe } = await datosDePatrocinio();
  const suyos = clubesDe(clubes, deporte, zona);
  if (!nombreDe[deporte] || suyos.length === 0) return { robots: { index: false } };
  const nombreZona = suyos[0].province ?? zona;
  const t = await getTranslations("buscar.patrocinar");
  return {
    title: t("h1Zona", { deporte: nombreDe[deporte], zona: nombreZona }),
    description: t("metaDescripcionZona", { n: suyos.length, deporte: nombreDe[deporte], zona: nombreZona }),
    alternates: { canonical: `/${locale}/patrocinar/${deporte}/${zona}` },
  };
}

export default async function PaginaPatrocinarDeporteEnZona({ params }: Parametros) {
  const { deporte, zona } = await params;
  const { locale, clubes, todas, nombreDe, nombreEnBuscador } = await datosDePatrocinio();
  const suyos = clubesDe(clubes, deporte, zona);
  if (!nombreDe[deporte]) notFound();
  // Si ya no hay clubes de ese deporte en esa zona (se fue el club, o la web
  // es de otro país), no damos un error: llevamos a la página del deporte,
  // o a la de todos los deportes si tampoco hay. Lo pidió Google (diciembre 2026).
  if (suyos.length === 0) {
    const hayDelDeporte = clubesDe(clubes, deporte).length > 0;
    redirect({ href: hayDelDeporte ? `/patrocinar/${deporte}` : "/patrocinar", locale });
  }

  return (
    <PaginaDePatrocinio
      locale={locale}
      deporte={deporte}
      nombreDeporte={nombreDe[deporte]}
      deporteEnBuscador={nombreEnBuscador[deporte]}
      zona={zona}
      nombreZona={suyos[0].province ?? zona}
      clubes={suyos}
      otrasZonas={todas.filter((una) => una.deporte === deporte && una.zona && una.zona !== zona)}
      otrosDeportes={todas.filter((una) => una.zona === zona && una.deporte !== deporte)}
      nombreDe={nombreDe}
    />
  );
}
