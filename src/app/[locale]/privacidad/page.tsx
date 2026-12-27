import { PrivacidadPt } from "@/components/legal/TextosLegalesPt";
import { PrivacidadBr } from "@/components/legal/TextosLegalesBr";
import { getTranslations } from "next-intl/server";
import { DatosDelTitular } from "@/components/DatosDelTitular";
import { TITULAR } from "@/lib/titular";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { LEGAL_VERSIONS, formatearFechaLegal } from "@/lib/legal";

export async function generateMetadata(): Promise<Metadata> {
  // La pestaña, en el idioma de la página (antes, siempre en español).
  return {
    title: (await getTranslations("common.tituloPestana"))("privacidad"),
    // Una descripción propia: antes heredaba la genérica de toda la web.
    description: (await getTranslations("common.descripcionPagina"))("privacidad"),
  };
}

/**
 * Política de privacidad (Fase 11). PLANTILLA pendiente de revisión
 * jurídica, escrita a partir de lo que la aplicación realmente hace
 * hoy (qué se guarda, dónde, y las herramientas de autoservicio de
 * exportar/eliminar cuenta ya implementadas) para que el abogado
 * ajuste la redacción, no la invente desde cero.
 */
export default async function PrivacidadPage({ params }: { params: Promise<{ locale: string }> }) {
  // Portugal y Brasil tienen su propio texto, escrito para su ley
  // (27/12/2026); el inglés sigue mostrando el de España con el aviso.
  const { locale } = await params;
  if (locale === "pt") return <PrivacidadPt />;
  if (locale === "br") return <PrivacidadBr />;

  return (
    <LegalPageShell
      titulo="Política de privacidad"
      actualizado={formatearFechaLegal(LEGAL_VERSIONS.privacy)}
    >
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <DatosDelTitular introduccion="El responsable del tratamiento de los datos personales recogidos a través de ApoyaClub es:" />
      </section>

      <section>
        <h2>2. Qué datos se recogen</h2>
        <p>Según el tipo de cuenta:</p>
        <ul>
          <li>Cuenta (club y empresa): correo electrónico y contraseña (cifrada).</li>
          <li>
            Perfil del club: nombre, localidad, provincia, código postal, instalaciones,
            web, redes sociales, descripción, logo y fotos, nombre y teléfono de contacto
            (que solo se muestran públicamente si el club lo autoriza), nivel deportivo, historia,
            cifras de audiencia y, sobre la cantera, únicamente totales agregados (número
            de equipos, jugadores y familias — nunca nombres ni fotos individuales de
            menores a través de ese formulario).
          </li>
          <li>
            Perfil de la empresa: nombre, sector, localidad, web, rango de presupuesto
            orientativo y objetivos de patrocinio.
          </li>
          <li>
            Oportunidades de patrocinio publicadas por el club y solicitudes de contacto
            que envía una empresa a un club (incluyen el mensaje escrito por la empresa).
          </li>
          <li>
            Datos de pago: al suscribirse, el club paga a través de Stripe. ApoyaClub no
            almacena el número de tarjeta; Stripe actúa como encargado del tratamiento para
            el cobro.
          </li>
          <li>Registro de consentimientos: qué aceptó cada usuario y cuándo (con fecha).</li>
        </ul>
      </section>

      <section>
        <h2>3. Con qué finalidad y legitimación</h2>
        <p>
          Los datos se usan para crear y gestionar la cuenta, mostrar la página pública del
          club y su catálogo de oportunidades a las empresas, permitir la búsqueda y el
          contacto entre club y empresa, gestionar la suscripción de pago del club, generar
          el dossier comercial en PDF que el propio club solicita y cumplir obligaciones
          legales (facturación, atención de derechos). La base legal es la ejecución del
          contrato de uso de la Plataforma (Condiciones de Uso) y, para las comunicaciones
          entre club y empresa, el interés legítimo de facilitar el contacto que ambas
          partes han buscado activamente.
        </p>
        <p>
          ApoyaClub también usa el correo de la cuenta y el nombre y teléfono de contacto que
          el club indica en su perfil para comunicarse con el club sobre su cuenta, su
          suscripción y el uso de la Plataforma (avisos, ayuda y seguimiento), por correo,
          por teléfono o por WhatsApp. La base legal es la ejecución del contrato de uso y el
          interés legítimo de atender al club. Estos datos no se usan para publicidad de
          terceros, y el club puede pedir en cualquier momento que no se le contacte por
          teléfono o WhatsApp escribiendo a la dirección indicada en el apartado 1.
        </p>
        <p>
          Quien pide desde el buscador que le avisemos cuando haya clubes en una zona, sin
          crear cuenta, nos da su correo y lo que estaba buscando (país, provincia y
          deporte). Se usa solo para enviarle esos avisos y
          para que el equipo de ApoyaClub sepa en qué zonas hay empresas interesadas. La
          base legal es su consentimiento, que retira en cualquier momento con el enlace de
          baja de cada correo.
        </p>
      </section>

      <section>
        <h2>4. Con quién se comparten los datos</h2>
        <p>
          ApoyaClub usa terceros como encargados del tratamiento, que solo tratan los datos
          según sus instrucciones y para prestar el servicio: Supabase (base de datos,
          autenticación y almacenamiento de imágenes), Stripe (pagos y suscripciones),
          Resend (envío de emails transaccionales) y Vercel (alojamiento). Los datos del
          catálogo público de un club (identidad, oportunidades) son visibles para
          cualquier empresa registrada, porque esa visibilidad es el propósito del
          servicio. ApoyaClub no vende datos a terceros.
        </p>
        <p>
          En algunos países ApoyaClub trabaja con un representante, que atiende a los
          clubes de ese país. Solo puede ver los datos de los clubes de su país (los mismos
          que ve el equipo de ApoyaClub, incluidos el correo y el teléfono de contacto) y
          solo para atenderlos en nombre de ApoyaClub.
        </p>
      </section>

      <section>
        <h2>5. Transferencias internacionales</h2>
        <p>
          La base de datos, las cuentas de usuario y las imágenes están alojadas en
          servidores situados en Irlanda (Supabase, región de la Unión Europea), y el envío
          de correos se hace también desde la región europea del proveedor (Resend).
        </p>
        <p>
          Algunos de los proveedores empleados son compañías con matriz fuera del Espacio
          Económico Europeo, o pueden tratar datos fuera de él —en particular el alojamiento
          de la aplicación (Vercel), el cobro de la suscripción (Stripe) y el registro de
          errores técnicos (Sentry)—. Esos tratamientos se amparan en las garantías que
          ofrecen dichos proveedores para las transferencias internacionales, como las
          cláusulas contractuales tipo aprobadas por la Comisión Europea o los marcos de
          adecuación vigentes.
        </p>
        <p>
          Si quieres el detalle de qué proveedor trata qué dato y dónde, escríbenos a{" "}
          <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a> y te lo contamos.
        </p>
      </section>

      <section>
        <h2>6. Menores de edad y datos de cantera</h2>
        <p>
          ApoyaClub está pensada para el uso de personas adultas responsables del club o de
          la empresa, no para que la usen directamente menores de edad. Los datos sobre la
          cantera de un club se recogen siempre de forma agregada (totales de equipos,
          jugadores y familias), nunca como nombres, fotos ni fichas individuales de
          menores concretos. Antes de subir cualquier foto a la página del club, la
          Plataforma pide al club confirmar que no incluye a menores identificables sin el
          consentimiento de sus padres o tutores legales; si el club dispone de ese
          consentimiento (por ejemplo, para una foto de equipo autorizada por las familias),
          es responsable de conservar la prueba de dicho consentimiento.
        </p>
      </section>

      <section>
        <h2>7. Plazo de conservación</h2>
        <p>
          Los datos se conservan mientras la cuenta esté activa. Si se elimina la cuenta
          (ver sección 9), se borran de forma permanente, salvo los que la ley obligue a
          conservar por más tiempo.
        </p>
        <p>
          Hay dos excepciones, y conviene explicarlas porque son las únicas cosas que
          sobreviven a la eliminación de una cuenta. La primera son los datos de
          facturación de las suscripciones cobradas: la normativa fiscal y mercantil obliga
          a conservarlos, y se guardan durante el plazo que esa normativa marque. La
          segunda es el registro de consentimientos —qué versión de estas condiciones
          aceptó cada usuario y cuándo—, que se conserva porque es la única forma de poder
          demostrar que el consentimiento existió.
        </p>
        <p>
          Las solicitudes de contacto que una empresa envía a un club forman parte de los
          datos del club y se borran con su cuenta.
        </p>
      </section>

      <section>
        <h2>8. Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición,
          limitación del tratamiento y portabilidad. Para el acceso y la portabilidad,
          puedes descargar todos tus datos en cualquier momento desde tu panel
          (&quot;Privacidad y datos&quot; → &quot;Descargar mis datos&quot;); para la
          supresión, puedes eliminar tu cuenta y todos sus datos desde el mismo apartado.
          Para el resto de derechos, o si tienes cualquier duda, escribe a{" "}
          <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a>. También tienes derecho a reclamar ante la Agencia Española de
          Protección de Datos (www.aepd.es) si consideras que no se han atendido tus
          derechos correctamente.
        </p>
      </section>

      <section>
        <h2>9. Exportar y eliminar tu cuenta</h2>
        <p>
          Desde tu panel puedes, en cualquier momento y sin necesidad de contactar con
          nadie: descargar una copia de todos tus datos en un archivo, y eliminar tu cuenta
          de forma permanente (lo que también cancela cualquier suscripción activa y borra
          tus imágenes).
        </p>
      </section>

      <section>
        <h2>10. Seguridad</h2>
        <p>
          Las contraseñas se guardan cifradas y nunca en texto plano. El acceso a los datos
          de cada cuenta está restringido por permisos a nivel de base de datos (solo el
          propio club o empresa puede leer y escribir sus datos privados), y las
          comunicaciones con la Plataforma viajan cifradas (HTTPS).
        </p>
      </section>

      <section>
        <h2>11. Cookies</h2>
        <p>
          ApoyaClub usa cookies técnicas necesarias y, si las aceptas, cookies adicionales.
          Puedes ver el detalle y cambiar tu elección en la{" "}
          <Link href="/cookies" className="font-medium text-teal-700 hover:underline">
            Política de Cookies
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>12. Cambios en esta política</h2>
        <p>
          Si esta política cambia de forma relevante, se avisará en la Plataforma y se
          actualizará la fecha de &quot;última actualización&quot; de esta página.
        </p>
      </section>
    </LegalPageShell>
  );
}
