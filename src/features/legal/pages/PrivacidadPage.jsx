import { Link } from 'react-router-dom';
import SEO from '../../../shared/components/SEO';

const EMAIL = 'ferreteriasanfranciscospc@gmail.com';
const ACTUALIZADO = '8 de diciembre de 2026';

function Seccion({ titulo, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--app-text)' }}>
        {titulo}
      </h2>
      <div className="space-y-3 leading-relaxed" style={{ color: 'var(--app-text-muted)' }}>
        {children}
      </div>
    </section>
  );
}

export default function PrivacidadPage() {
  return (
    <>
      <SEO
        title="Política de privacidad"
        description="Cómo usa Ferretería San Francisco los datos que nos dejás en el sitio web."
        url="/privacidad"
      />

      <article className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-4" style={{ color: 'var(--app-text)' }}>
          Política de privacidad
        </h1>
        <div className="w-12 h-1 bg-primary mb-4 rounded-full mx-auto" />
        <p className="text-center text-sm mb-12" style={{ color: 'var(--app-text-muted)' }}>
          Última actualización: {ACTUALIZADO}
        </p>

        <Seccion titulo="Quiénes somos">
          <p>
            Este sitio pertenece a Ferretería San Francisco, Las Heras 5ta cuadra, San Pedro de
            Colalao, Tucumán. Somos responsables de los datos que nos dejes a través de la página.
            Para cualquier consulta sobre tus datos escribinos a{' '}
            <a href={`mailto:${EMAIL}`} className="text-primary underline">
              {EMAIL}
            </a>
            .
          </p>
        </Seccion>

        <Seccion titulo="Qué datos recibimos y para qué">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Formulario de contacto:</strong> tu nombre, email, teléfono (si lo dejás) y
              tu mensaje. Los usamos sólo para responder tu consulta.
            </li>
            <li>
              <strong>WhatsApp:</strong> si nos escribís desde los botones del sitio, la
              conversación sigue en WhatsApp y vemos tu número y lo que nos mandes (por ejemplo,
              la foto de un envase de gas). Lo usamos sólo para atenderte.
            </li>
            <li>
              <strong>Estadísticas de visitas:</strong> usamos Google Analytics para saber cuántas
              personas entran y qué secciones miran. Son datos de navegación (páginas vistas,
              tipo de dispositivo, ciudad aproximada) que no nos dicen quién sos.
            </li>
            <li>
              <strong>Preferencia de tema:</strong> si elegís el modo claro u oscuro, lo guardamos
              en tu propio navegador para recordarlo. No nos llega a nosotros.
            </li>
          </ul>
          <p>No vendemos ni alquilamos tus datos, ni los usamos para enviarte publicidad.</p>
        </Seccion>

        <Seccion titulo="Con quién se comparten">
          <p>Para que el sitio funcione usamos estos servicios externos, que procesan los datos por nosotros:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Formspree</strong>, que recibe los mensajes del formulario y nos los
              reenvía por email.
            </li>
            <li>
              <strong>Google</strong> (Analytics y el mapa de la sección Contacto).
            </li>
            <li>
              <strong>WhatsApp (Meta)</strong>, cuando elegís escribirnos por ahí.
            </li>
          </ul>
          <p>
            Estos servicios pueden guardar los datos en servidores fuera de Argentina y tienen sus
            propias políticas de privacidad.
          </p>
        </Seccion>

        <Seccion titulo="Cookies">
          <p>
            Google Analytics usa cookies para contar visitas. Podés bloquearlas o borrarlas desde
            la configuración de tu navegador; el sitio va a seguir funcionando igual.
          </p>
        </Seccion>

        <Seccion titulo="Cuánto tiempo los guardamos">
          <p>
            Guardamos los mensajes mientras haga falta para responderte y hacer el seguimiento de
            tu consulta. Si querés que los borremos antes, pedínoslo.
          </p>
        </Seccion>

        <Seccion titulo="Tus derechos">
          <p>
            Según la Ley 25.326 de Protección de Datos Personales podés pedirnos, en forma
            gratuita, ver qué datos tuyos tenemos, corregirlos o borrarlos. Escribinos a{' '}
            <a href={`mailto:${EMAIL}`} className="text-primary underline">
              {EMAIL}
            </a>{' '}
            y te respondemos dentro de los plazos que fija la ley.
          </p>
          <p className="text-sm">
            El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a
            los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se
            acredite un interés legítimo al efecto conforme lo establecido en el artículo 14,
            inciso 3 de la Ley N° 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su
            carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las
            denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por
            incumplimiento de las normas vigentes en materia de protección de datos personales.
          </p>
        </Seccion>

        <Seccion titulo="Sobre la información de productos">
          <p>
            Las fotos y descripciones de productos son orientativas. El precio, el stock y las
            características se confirman al momento de la consulta o de la compra en el local. Las
            promociones valen por el plazo indicado o hasta agotar stock.
          </p>
        </Seccion>

        <Seccion titulo="Cambios en esta política">
          <p>
            Si cambiamos algo de esta política lo publicamos en esta misma página, con la fecha de
            actualización arriba.
          </p>
        </Seccion>

        <p className="text-center">
          <Link to="/contacto" className="text-primary font-semibold hover:underline">
            ¿Tenés dudas? Escribinos
          </Link>
        </p>
      </article>
    </>
  );
}
