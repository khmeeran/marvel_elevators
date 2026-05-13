import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="Our Services" subtitle="World-Class Support" />
      <ServicesSection />
      
      <section className="bg-matte-black py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 border border-gold/20 bg-gold/5">
              <h3 className="text-xl font-bold text-gold uppercase tracking-widest mb-4">Emergency Support</h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Our rapid response teams are available 24/7 for any emergency repairs or technical failures. We guarantee a response time of under 60 minutes.
              </p>
              <span className="text-white font-bold">EMERGENCY LINE: 1-800-MARVEL-HELP</span>
            </div>
            <div className="p-10 border border-white/10 bg-white/5">
              <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">Modernization</h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Transform your aging elevator into a modern masterpiece. We upgrade mechanical systems, control units, and interior aesthetics to meet current standards.
              </p>
              <span className="text-gold font-bold">REQUEST SURVEY</span>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
