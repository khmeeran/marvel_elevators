import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="About Marvel" subtitle="Engineering Excellence Since 2001" />
      
      <section className="bg-matte-black py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white uppercase tracking-tighter">Our Vision</h2>
              <p className="text-white/60 leading-relaxed">
                At MARVEL ELEVATORS, we believe that vertical mobility is the backbone of modern urban infrastructure. Our mission is to engineer solutions that are not only safe and efficient but also enhance the architectural beauty of the spaces they inhabit.
              </p>
              <p className="text-white/60 leading-relaxed">
                With over two decades of experience, we have grown from a small engineering firm to a premium leader in the elevator industry, serving thousands of clients across the globe.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h4 className="text-gold font-bold text-3xl">20+</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-gold font-bold text-3xl">500+</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Expert Engineers</p>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-graphite border border-white/5 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" 
                alt="Our Office"
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
