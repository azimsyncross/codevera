import ContactSection from "../components/contact-section";
import CTASection from "../components/cta-section";
import MapSection from "../components/map-section";

export default function Contact() {

  return (
    <>

      {/* Main Contact Area (Form + Info) */}
      <ContactSection />

      {/* Map Visual */}
      <MapSection />
      <CTASection />
    </>
  );
}
