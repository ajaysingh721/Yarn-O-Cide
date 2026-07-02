import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-obsidian text-white selection:bg-neon-pink selection:text-white flex flex-col">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tight mb-6 uppercase">
              The <span className="gradient-text">Rebellion</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              Yarn-o-Cide isn't just a brand. It's a statement. A fusion of ancient Indian artisanal craft and raw, unapologetic street energy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-border group">
              <div className="absolute inset-0 bg-neon-pink/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
              <Image 
                src="/images/brand/hero-banner.png" 
                alt="Artisan crafting" 
                fill 
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl font-heading font-bold">Our Roots</h2>
              <p className="text-text-secondary leading-relaxed">
                Born in the heart of India, we recognized a gap between traditional craftsmanship and modern aesthetic expression. For generations, the art of crochet has been passed down quietly. We decided to turn up the volume.
              </p>
              <p className="text-text-secondary leading-relaxed">
                By collaborating directly with master artisans, we take centuries-old techniques—mandalas, lacework, and intricate knotting—and inject them with neon dyes, metallic threads, and punk silhouettes. 
              </p>
              <div className="pt-4 border-t border-border">
                <span className="text-gold font-heading font-bold uppercase tracking-widest text-sm">Every Stitch Tells A Story.</span>
              </div>
            </div>
          </div>

          <div className="bg-obsidian-light border border-border rounded-2xl p-8 md:p-12 mb-24 text-center">
            <h2 className="text-2xl font-heading font-bold mb-8">The Yarn-o-Cide Ethos</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-4xl mb-4">🧵</div>
                <h3 className="font-bold text-neon-pink">Unapologetic Craft</h3>
                <p className="text-sm text-text-secondary">We don't do subtle. We do bold, loud, and proud handcrafted artistry.</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-bold text-neon-pink">Artisan Empowerment</h3>
                <p className="text-sm text-text-secondary">Fair wages, safe spaces, and creative freedom for our network of creators.</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="font-bold text-neon-pink">Slow Fashion</h3>
                <p className="text-sm text-text-secondary">No mass production. Limited drops. Quality that outlasts the apocalypse.</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
