import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-obsidian text-text-primary flex flex-col">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tight mb-6 uppercase">
              The <span className="gradient-text">hands behind it</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              Yarn-o-Cide brings together crochet, hand embroidery, and hand
              painting—celebrating Indian craft and the beauty of things made by hand.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-border group">
              <div className="absolute inset-0 bg-gold/10 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-500" />
              <Image 
                src="/images/products/crochet-flowers.png"
                alt="Crocheted flowers and yarn on a work table"
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 scale-105 group-hover:scale-100"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl font-heading font-bold">A studio for many crafts</h2>
              <p className="text-text-secondary leading-relaxed">
                Our work draws on the patience and personality of handmade
                traditions. From a line of embroidery to a brushstroke of color
                or a carefully worked crochet stitch, every detail is shaped by
                a maker.
              </p>
              <p className="text-text-secondary leading-relaxed">
                We bring these different techniques together in keepsakes,
                accessories, and everyday pieces, made in thoughtful colors and
                small batches.
              </p>
              <div className="pt-4 border-t border-border">
                <span className="text-gold font-heading font-bold uppercase tracking-widest text-sm">Every handmade detail tells a story.</span>
              </div>
            </div>
          </div>

          <div className="bg-obsidian-light border border-border rounded-2xl p-8 md:p-12 mb-24 text-center">
            <h2 className="text-2xl font-heading font-bold mb-8">The Yarn-o-Cide Ethos</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-4xl mb-4">🧵</div>
                <h3 className="font-bold text-neon-pink">Made with patience</h3>
                <p className="text-sm text-text-secondary">Stitches, brushstrokes, and careful finishing all take time, skill, and care.</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-bold text-neon-pink">People before pace</h3>
                <p className="text-sm text-text-secondary">We value the hands behind every crochet stitch, embroidered detail, and painted finish.</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="font-bold text-neon-pink">Keep it close</h3>
                <p className="text-sm text-text-secondary">Small batches and considered materials make pieces you can enjoy for years.</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
