import HeroSection from "../../components/it-solutions/HeroSection";
import ServicesSection from "../../components/it-solutions/ServicesSection";
import AIScopeSection from "../../components/it-solutions/AIScopeSection";
import GovernmentSection from "../../components/it-solutions/GovernmentSection";
import WorkSection from "../../components/it-solutions/WorkSection";
import ProcessSection from "../../components/it-solutions/ProcessSection";
import ContactSection from "../../components/it-solutions/ContactSection";

export default function ITHomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AIScopeSection home />
      <GovernmentSection />
      <WorkSection />
      <ProcessSection />
      <ContactSection home />
    </>
  );
}
