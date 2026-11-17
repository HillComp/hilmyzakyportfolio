import ContactComp from '../components/Contact';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

function Contact() {
  return (
    <div style={{ minHeight: '80vh', paddingTop: '80px' }}>
      <ContactComp />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default Contact;