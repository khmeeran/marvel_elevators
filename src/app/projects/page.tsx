import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function ProjectsPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="Our Projects" subtitle="Global Footprint" />
      <ProjectsSection />
      
      <section className="bg-graphite py-24">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">50+</h4>
            <p className="text-white/40 text-xs uppercase tracking-[0.2em]">Cities</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">1200+</h4>
            <p className="text-white/40 text-xs uppercase tracking-[0.2em]">Installations</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">150+</h4>
            <p className="text-white/40 text-xs uppercase tracking-[0.2em]">Malls</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">300+</h4>
            <p className="text-white/40 text-xs uppercase tracking-[0.2em]">Hospitals</p>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
