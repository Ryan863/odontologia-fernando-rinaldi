import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProceduresSection from "@/components/ProceduresSection";
import PortfolioSection from "@/components/PortfolioSection";
import SpecialistSection from "@/components/SpecialistSection";
import ReviewsAndStructure from "@/components/ReviewsAndStructure";
import UnitsAndContact from "@/components/UnitsAndContact";
import Footer from "@/components/Footer";
import FloatingWhatsAppCTA from "@/components/FloatingWhatsAppCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <HeroSection />
        <ProceduresSection />
        <PortfolioSection />
        <SpecialistSection />
        <ReviewsAndStructure />
        <UnitsAndContact />
      </main>
      <Footer />
      <FloatingWhatsAppCTA />
    </>
  );
}
