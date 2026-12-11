import { sendContact } from '../services/productService';
import ContactForm from '../components/ContactForm';

export default function ContactPage() {
  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6">
        <div className="pixel-contact-panel">
          <h1 className="h3 mb-4 pixel-section-title">Contacto</h1>
          <ContactForm onSubmit={sendContact} />
        </div>
      </div>
    </div>
  );
}
