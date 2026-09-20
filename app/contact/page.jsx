import ContactHero from "../components/ContactHero";
import ContactForm from "../components/ContactForm";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export const metadata = {
  title: "Contact | Lashed by Tash — Steinbach, MB",
  description:
    "Questions about lash extensions or your appointment? Get in touch with Lashed by Tash, a certified lash studio in Steinbach, MB.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Lashed by Tash — Steinbach, MB",
    description:
      "Questions about lash extensions or your appointment? Get in touch with Lashed by Tash.",
    url: "/contact",
    type: "website",
  },
};

const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <FAQ />
      <Footer />
    </>
  );
};

export default ContactPage;