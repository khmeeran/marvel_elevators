import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="Contact Us" subtitle="Start a Project" />
      <ContactSection />
      
      <section className="bg-graphite py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white uppercase tracking-tighter mb-8">Visit Our Showroom</h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Experience our luxury elevator cabins and advanced control systems firsthand at our flagship showroom.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-gold">
                    <span className="font-bold">HQ</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs">Global Headquarters</h4>
                    <p className="text-white/40 text-sm">123 Industrial Hub, Suite 500, City, State 12345</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[400px] bg-matte-black border border-white/10 relative overflow-hidden">
              {/* Map Placeholder */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-4 bg-matte-black border border-gold text-gold font-bold uppercase tracking-widest text-xs">
                  Interactive Map Loading...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
