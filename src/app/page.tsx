import HeroSection from "@/features/home/HeroSection";
import FeaturedGrid from "@/features/home/FeaturedGrid";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      <FeaturedGrid />

      {/* Authenticity Section */}
      <section className="py-24 bg-white text-luxe-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-5xl mb-6">Authenticity Guaranteed</h2>
          <p className="max-w-2xl mx-auto text-lg text-luxe-black/70 mb-12">
            Every item sourced by Limitless is verified by our expert team and comes with original packaging, receipts, and certificates of authenticity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <div className="p-6 border border-luxe-black/10">
              <h3 className="font-serif text-xl mb-4">Global Network</h3>
              <p className="text-sm">Direct access to boutiques in Paris, Milan, London, and Dubai.</p>
            </div>
            <div className="p-6 border border-luxe-black/10">
              <h3 className="font-serif text-xl mb-4">Inspection</h3>
              <p className="text-sm">Rigorous 12-point inspection process for every single item.</p>
            </div>
            <div className="p-6 border border-luxe-black/10">
              <h3 className="font-serif text-xl mb-4">Secure Delivery</h3>
              <p className="text-sm">Insured, tracked, and white-glove delivery worldwide.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
