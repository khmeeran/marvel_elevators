import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SafetyTechSection } from "@/components/sections/SafetyTechSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AMCMaintenanceSection } from "@/components/sections/AMCMaintenanceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ProductsSection />
      <ServicesSection />
      <SafetyTechSection />
      <ProjectsSection />
      <AMCMaintenanceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
