import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { SafetyTechSection } from "@/components/sections/SafetyTechSection";

export default function TechnologyPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="Innovation" subtitle="Future of Engineering" />
      <SafetyTechSection />
      
      <section className="bg-graphite py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 aspect-video bg-matte-black border border-white/10" />
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter mb-4">Smart Monitoring</h3>
                <p className="text-white/60 leading-relaxed">
                  Our cloud-connected elevators transmit thousands of data points every second, allowing us to detect anomalies before they become problems.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="w-full md:w-1/2 aspect-video bg-matte-black border border-white/10" />
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter mb-4">Energy Efficiency</h3>
                <p className="text-white/60 leading-relaxed">
                  Regenerative drives capture energy during descent and feed it back into the building's power grid, reducing consumption by up to 35%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
