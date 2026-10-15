import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const crafts = [
  {
    name: 'Hand crochet',
    image: '/images/crafts/crochet.svg',
    alt: 'Illustration of a handmade crochet flower and hook',
    description:
      'Soft, tactile pieces shaped stitch by stitch, from keepsakes to everyday companions.',
    detail: 'Yarn, hook & patience',
  },
  {
    name: 'Hand embroidery',
    image: '/images/crafts/embroidery.svg',
    alt: 'Illustration of a floral hand-embroidery hoop',
    description:
      'Thoughtful threadwork that brings little details, patterns, and stories to fabric.',
    detail: 'Needle, thread & detail',
  },
  {
    name: 'Hand painting',
    image: '/images/crafts/hand-painting.svg',
    alt: 'Illustration of a hand-painted floral keepsake and paintbrush',
    description:
      'One-of-a-kind color and brushwork, applied by hand to objects made to be lived with.',
    detail: 'Brush, color & character',
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-3">
            Three crafts, one love for making
          </p>
          <h2 className="section-heading mb-4">
            Made by hand, <span className="gradient-text">in many ways</span>
          </h2>
          <p className="section-subheading mx-auto">
            Crochet, embroidery, and painting—each with its own rhythm, texture,
            and story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {crafts.map((craft) => (
            <article key={craft.name} className="card flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EEE7DA]">
                <Image
                  src={craft.image}
                  alt={craft.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">
                  {craft.detail}
                </p>
                <h3 className="font-heading font-bold text-white text-2xl mb-3">
                  {craft.name}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {craft.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
            Browse the collection <ArrowRight size={16} />
          </Link>
          <Link href="/customs" className="btn-secondary">
            Ask about a handmade piece
          </Link>
        </div>
      </div>
    </section>
  );
}
