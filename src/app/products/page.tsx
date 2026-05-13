import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductsSection } from "@/components/sections/ProductsSection";

export default function ProductsPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader title="Our Products" subtitle="Engineering Portfolio" />
      <ProductsSection />
      
      <section className="bg-graphite py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white uppercase tracking-tighter mb-8">Custom Solutions</h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed mb-12">
            Don't see what you're looking for? We specialize in bespoke elevator engineering for unique architectural challenges.
          </p>
          <div className="bg-matte-black border border-white/5 p-12 inline-block">
            <h4 className="text-gold font-bold uppercase tracking-widest text-lg mb-2">Speak to a Lead Engineer</h4>
            <p className="text-white/40 mb-8">Available for technical consultation.</p>
            <p className="text-2xl text-white font-bold">+1 (234) 567-890</p>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
