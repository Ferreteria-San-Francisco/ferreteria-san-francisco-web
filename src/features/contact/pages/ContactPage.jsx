
import GoogleMap from "../components/GoogleMap.jsx";
import ContactInfo from "../components/ContactInfo.jsx";
import ContactForm from "../components/ContactForm.jsx";
import SEO from '../../../shared/components/SEO';
import HorariosFiestas from '../../../shared/components/seasonal/HorariosFiestas.jsx';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contacto"
        description="Contactanos. Encontrá nuestra ubicación, teléfono, email y horarios de atención."
        url="/contacto"
      />

      <div className="max-w-3xl mx-auto px-4 py-16" style={{ color: 'var(--app-text)' }}>
        <h1 className="text-3xl font-bold text-center mb-4">Contacto</h1>
        <div className="w-12 h-1 bg-primary mb-4 rounded-full mx-auto" />

        <div className="space-y-12">
          <HorariosFiestas />
          <ContactForm />
        </div>

        <GoogleMap />

        <div className="mt-12">
          <ContactInfo />
        </div>
      </div>
    </>
  );
}