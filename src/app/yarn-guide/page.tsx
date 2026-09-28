import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

export const metadata = {
  title: 'Yarn Guide | Yarn-o-Cide — Choose the Right Yarn',
  description:
    'Your complete guide to yarn types, weights, hook sizes, and how much yarn you need for every crochet project. Curated by Yarn-o-Cide artisans.',
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const yarnWeights = [
  { weight: '0 — Lace', thickness: 'Cobweb-thin', hook: '1.5–2.25 mm', bestFor: 'Doilies, shawls, fine lacework', icon: '🕸️' },
  { weight: '1 — Fingering / Sock', thickness: 'Very fine', hook: '2.25–3.5 mm', bestFor: 'Socks, baby items, fine accessories', icon: '🧦' },
  { weight: '2 — Sport', thickness: 'Fine', hook: '3.5–4.5 mm', bestFor: 'Baby clothes, lightweight garments', icon: '👶' },
  { weight: '3 — DK (Double Knit)', thickness: 'Light', hook: '4.5–5.5 mm', bestFor: 'Tops, hats, lightweight bags', icon: '👗' },
  { weight: '4 — Worsted ⭐', thickness: 'Medium', hook: '5–6.5 mm', bestFor: 'Most popular! Scarves, bags, toys, blankets', icon: '🧶' },
  { weight: '5 — Bulky', thickness: 'Thick', hook: '6.5–9 mm', bestFor: 'Chunky blankets, winter wear', icon: '🧣' },
  { weight: '6 — Super Bulky', thickness: 'Very thick', hook: '9–15 mm', bestFor: 'Quick blankets, rugs, statement pieces', icon: '🛋️' },
  { weight: '7 — Jumbo', thickness: 'Roving', hook: '15 mm+', bestFor: 'Arm crochet, extreme chunky décor', icon: '💪' },
];

const fibers = [
  {
    name: 'Cotton',
    icon: '🌿',
    feel: 'Crisp, breathable',
    pros: ['Holds structure well', 'Great for warm weather', 'Easy to wash', 'Ideal for bags, dishcloths, tops'],
    cons: ['Less stretch than acrylic', 'Can be stiff if tightly crocheted'],
    hookSize: '3.5–5 mm',
    color: 'neon-pink',
  },
  {
    name: 'Acrylic',
    icon: '✨',
    feel: 'Soft, bouncy',
    pros: ['Affordable & widely available', 'Machine washable', 'Huge colour range', 'Great for beginners'],
    cons: ['Synthetic — less breathable', 'Can pill over time'],
    hookSize: '3.5–5.5 mm',
    color: 'gold',
  },
  {
    name: 'Wool',
    icon: '🐑',
    feel: 'Warm, elastic',
    pros: ['Naturally warm & insulating', 'Great stitch definition', 'Felts beautifully', 'Premium feel'],
    cons: ['Hand wash only', 'Some people are allergic', 'More expensive'],
    hookSize: '4–6 mm',
    color: 'neon-pink',
  },
  {
    name: 'Bamboo / Silk',
    icon: '🎋',
    feel: 'Silky, drapey',
    pros: ['Luxurious drape', 'Naturally antibacterial', 'Eco-friendly', 'Beautiful sheen'],
    cons: ['Slippery — harder to control for beginners', 'Expensive'],
    hookSize: '3.5–4.5 mm',
    color: 'gold',
  },
  {
    name: 'Velvet / Chenille',
    icon: '🪞',
    feel: 'Ultra-soft, plush',
    pros: ['Velvety texture', 'Beautiful for blankets & toys', 'Hides imperfect stitches'],
    cons: ['Hard to see stitches while working', 'Sheds slightly'],
    hookSize: '5–8 mm',
    color: 'neon-pink',
  },
  {
    name: 'Jute / Raffia',
    icon: '🌾',
    feel: 'Rustic, stiff',
    pros: ['Natural & eco-friendly', 'Perfect for bags & baskets', 'Holds shape rigidly'],
    cons: ['Rough on hands', 'Not suitable for wearables'],
    hookSize: '4–6 mm',
    color: 'gold',
  },
];

const topsData = [
  { type: 'Acrylics 3.5–4.5mm', xs: '200g', s: '250–300g', m: '300–350g', l: '350–400g', xl: '400–470g' },
  { type: 'Acrylic Premium 3.5–4mm', xs: '250g', s: '350g', m: '400g', l: '450g', xl: '500g' },
  { type: 'Cotton 4ply 3.5–4.5mm', xs: '250–300g', s: '300–400g', m: '450g', l: '500g', xl: '550–600g' },
  { type: 'Thin Velvet 2.5mm', xs: '300–400g', s: '450g', m: '550g', l: '600g', xl: '650g' },
  { type: 'Bamboo 3.5–4.5mm', xs: '300g', s: '400g', m: '450g', l: '500g', xl: '550–600g' },
  { type: 'Pure Cotton 2.5mm', xs: '250g', s: '300g', m: '300–400g', l: '450–500g', xl: '500–550g' },
  { type: 'Cotton 3ply 2.5–3.5mm', xs: '300g', s: '350–400g', m: '400–450g', l: '450–500g', xl: '500–600g' },
];

const beaniesData = [
  { type: 'Acrylics 3.5–4.5mm', baby: '40–50g', toddler: '50–60g', teen: '60–70g', s: '70–80g', m: '80–90g', l: '100g' },
  { type: 'Acrylic Premium 3.5–4mm', baby: '60g', toddler: '75g', teen: '100g', s: '125g', m: '150g', l: '150–160g' },
  { type: 'Cotton 4ply 3.5–4.5mm', baby: '60g', toddler: '75g', teen: '100g', s: '125g', m: '150g', l: '150–160g' },
  { type: 'Thin Velvet 2.5mm', baby: '100g', toddler: '125g', teen: '160g', s: '200g', m: '250g', l: '250–280g' },
  { type: 'Bamboo 3.5–4.5mm', baby: '70g', toddler: '80g', teen: '100g', s: '120g', m: '150g', l: '180g' },
  { type: 'Pure Cotton 2.5mm', baby: '100g', toddler: '125g', teen: '150g', s: '175g', m: '200g', l: '200–225g' },
  { type: 'Cotton 3ply 2.5–3.5mm', baby: '120g', toddler: '135g', teen: '145g', s: '160g', m: '175g', l: '200g' },
];

const scarfData = [
  { type: 'Acrylics 3.5–4.5mm', baby: '80g', toddler: '180g', teen: '250g', adult: '250–350g' },
  { type: 'Acrylic Premium 3.5–4mm', baby: '100g', toddler: '150–200g', teen: '280g', adult: '300–400g' },
  { type: 'Cotton 4ply 3.5–4.5mm', baby: '200g', toddler: '300g', teen: '450g', adult: '450–550g' },
  { type: 'Thin Velvet 2.5mm', baby: '800g', toddler: '1 kg', teen: '2 kg', adult: '3 kg' },
  { type: 'Bamboo 3.5–4.5mm', baby: '200g', toddler: '300g', teen: '450g', adult: '450–550g' },
  { type: 'Cotton 3ply 2.5–3.5mm', baby: '300g', toddler: '400g', teen: '500g', adult: '500–600g' },
];

const blanketData = [
  { size: 'Baby', yarn: '400–500g' },
  { size: 'Toddler', yarn: '600–800g' },
  { size: 'Kid', yarn: '1 kg' },
  { size: 'Teenager', yarn: '1.5 kg' },
  { size: 'Adult', yarn: '3 kg' },
];

const projectYarnGuide = [
  { project: 'Amigurumi (small)', yarn: '50–100g', hook: '2.5–3.5mm', notes: 'Use tight tension so stuffing doesn\'t show' },
  { project: 'Keychain / Charm', yarn: '10–20g', hook: '2–3mm', notes: 'Small amounts — great for yarn scraps!' },
  { project: 'Mini Purse / Bag', yarn: '100–200g', hook: '3.5–5mm', notes: 'Cotton or jute for structure' },
  { project: 'Tote Bag', yarn: '200–400g', hook: '4–6mm', notes: 'Cotton holds shape best' },
  { project: 'Crochet Flowers', yarn: '20–50g', hook: '2.5–4mm', notes: 'Perfect for yarn leftovers' },
  { project: 'Hair Accessories', yarn: '10–30g', hook: '2–3mm', notes: 'Cotton or silk for comfort against skin' },
  { project: 'Dishcloth / Coaster', yarn: '50–80g', hook: '3.5–4.5mm', notes: '100% cotton recommended' },
];

const hookChart = [
  { mm: '1.5–2 mm', us: 'B/1', bestFor: 'Thread crochet, lace, doilies' },
  { mm: '2.5–3 mm', us: 'C/2–D/3', bestFor: 'Fingering yarn, fine amigurumi' },
  { mm: '3.5–4 mm', us: 'E/4–F/5', bestFor: 'Sport/DK yarn, small accessories' },
  { mm: '4.5–5 mm', us: 'G/6–H/8', bestFor: '⭐ Best for beginners! Worsted weight' },
  { mm: '5.5–6.5 mm', us: 'I/9–K/10.5', bestFor: 'Bulky yarn, chunky bags & hats' },
  { mm: '8–10 mm', us: 'L/11–N/15', bestFor: 'Super bulky, quick blankets' },
  { mm: '10 mm+', us: 'P/15+', bestFor: 'Extreme bulky, arm/finger crochet' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionTitle({ tag, title, subtitle }: { tag: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <span className="inline-block text-xs font-heading font-bold tracking-[0.2em] uppercase text-neon-pink mb-2 px-3 py-1 bg-neon-pink/10 rounded-full border border-neon-pink/30">
        {tag}
      </span>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-2">{title}</h2>
      {subtitle && <p className="text-text-secondary mt-2 max-w-xl mx-auto text-sm sm:text-base">{subtitle}</p>}
    </div>
  );
}

function TableWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="bg-surface px-4 py-3 text-left font-heading font-semibold text-text-secondary text-xs uppercase tracking-wide whitespace-nowrap border-b border-border">
      {children}
    </th>
  );
}

function Td({ children, highlight }: { children: React.ReactNode; highlight?: boolean }) {
  return (
    <td className={`px-4 py-2.5 text-sm border-b border-border/50 whitespace-nowrap ${highlight ? 'text-gold font-semibold' : 'text-text-secondary'}`}>
      {children}
    </td>
  );
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 bg-gold/5 border border-gold/30 rounded-xl p-4 text-sm text-text-secondary">
      <span className="text-gold text-base shrink-0 mt-0.5">💡</span>
      <p>{children}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function YarnGuidePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-obsidian text-white">

        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 px-4">
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-neon-pink/8 blur-[100px]" />
          <div className="pointer-events-none absolute top-10 right-0 w-64 h-64 rounded-full bg-gold/5 blur-[80px]" />

          <div className="mx-auto max-w-3xl text-center relative">
            <span className="inline-block text-xs font-heading font-bold tracking-[0.2em] uppercase text-neon-pink mb-4 px-3 py-1 bg-neon-pink/10 rounded-full border border-neon-pink/30">
              Crafter&apos;s Reference
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl leading-tight">
              The{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-pink-light to-gold">
                Yarn Guide
              </span>
            </h1>
            <p className="mt-4 text-text-secondary text-base sm:text-lg max-w-2xl mx-auto">
              Everything you need to know to choose the right yarn — weights, fiber types, hook sizes,
              and exactly how much yarn your next project needs.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8 text-sm">
              {['Yarn Weights', 'Fiber Guide', 'How Much Yarn?', 'Hook Sizes'].map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Yarn Weights ────────────────────────────────────────────────── */}
        <section className="py-16 px-4 bg-obsidian-light/40">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              tag="Weights"
              title="Yarn Weight System"
              subtitle="Yarn is classified by thickness. Choosing the right weight is the single most important decision for any project."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {yarnWeights.map((w) => (
                <div
                  key={w.weight}
                  className={`rounded-xl bg-surface border border-border p-4 flex flex-col gap-2 hover:border-neon-pink/40 transition-colors ${
                    w.weight.includes('⭐') ? 'ring-1 ring-neon-pink/30 border-neon-pink/30' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{w.icon}</span>
                    <span className="text-xs font-heading font-bold text-neon-pink tracking-wide">{w.weight}</span>
                  </div>
                  <p className="text-white text-sm font-semibold">{w.thickness}</p>
                  <p className="text-text-muted text-xs">
                    Hook: <span className="text-gold">{w.hook}</span>
                  </p>
                  <p className="text-text-secondary text-xs leading-relaxed">{w.bestFor}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <TipBox>
                The yarn label always shows the recommended hook size and weight symbol. When in doubt, start there and adjust based on your tension swatch.
              </TipBox>
            </div>
          </div>
        </section>

        {/* ── Hook Size Chart ─────────────────────────────────────────────── */}
        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionTitle
              tag="Hooks"
              title="Crochet Hook Size Chart"
              subtitle="Hook size determines how loose or tight your fabric is. Always check the yarn label recommendation."
            />
            <TableWrapper>
              <thead>
                <tr>
                  <Th>Metric (mm)</Th>
                  <Th>US Size</Th>
                  <Th>Best For</Th>
                </tr>
              </thead>
              <tbody>
                {hookChart.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-surface/40' : ''}>
                    <Td highlight>{row.mm}</Td>
                    <Td>{row.us}</Td>
                    <Td>{row.bestFor}</Td>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <TipBox>Smaller hook = tighter, firmer fabric. Larger hook = looser, drapier fabric. For amigurumi, go smaller to hide stuffing.</TipBox>
              <TipBox>Ergonomic hooks with soft rubber grips are a game-changer for long crochet sessions — worth the investment!</TipBox>
            </div>
          </div>
        </section>

        {/* ── How Much Yarn ────────────────────────────────────────────────── */}
        <section className="py-16 px-4 bg-obsidian-light/40">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              tag="Quantities"
              title="How Much Yarn Do I Need?"
              subtitle="Reference quantities by project type and yarn weight. These are approximations — your tension may vary. Always add a 10–15% buffer."
            />

            {/* Ladies Tops */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-lg text-white mb-1 flex items-center gap-2">
                <span>👗</span> Ladies Tops
              </h3>
              <p className="text-text-muted text-xs mb-3">Add 50–100g extra for oversized tops with long sleeves. Add 150–200g for sweaters.</p>
              <TableWrapper>
                <thead>
                  <tr>
                    <Th>Yarn Type / Hook</Th>
                    <Th>XS</Th>
                    <Th>S</Th>
                    <Th>M</Th>
                    <Th>L</Th>
                    <Th>XL</Th>
                  </tr>
                </thead>
                <tbody>
                  {topsData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-surface/40' : ''}>
                      <Td highlight>{row.type}</Td>
                      <Td>{row.xs}</Td>
                      <Td>{row.s}</Td>
                      <Td>{row.m}</Td>
                      <Td>{row.l}</Td>
                      <Td>{row.xl}</Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrapper>
            </div>

            {/* Beanies */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-lg text-white mb-1 flex items-center gap-2">
                <span>🎩</span> Beanies & Hats
              </h3>
              <TableWrapper>
                <thead>
                  <tr>
                    <Th>Yarn Type / Hook</Th>
                    <Th>Baby</Th>
                    <Th>Toddler</Th>
                    <Th>Teenager</Th>
                    <Th>S</Th>
                    <Th>M</Th>
                    <Th>L</Th>
                  </tr>
                </thead>
                <tbody>
                  {beaniesData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-surface/40' : ''}>
                      <Td highlight>{row.type}</Td>
                      <Td>{row.baby}</Td>
                      <Td>{row.toddler}</Td>
                      <Td>{row.teen}</Td>
                      <Td>{row.s}</Td>
                      <Td>{row.m}</Td>
                      <Td>{row.l}</Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrapper>
            </div>

            {/* Blankets */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-lg text-white mb-1 flex items-center gap-2">
                <span>🛋️</span> Velvet Blankets
                <span className="text-text-muted text-xs font-normal ml-1">(Hook: 7–8mm)</span>
              </h3>
              <p className="text-text-muted text-xs mb-3">Use a contrast colour for the border for a clean, finished look.</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {blanketData.map((row) => (
                  <div key={row.size} className="bg-surface border border-border rounded-xl p-3 text-center">
                    <p className="text-text-muted text-xs mb-1">{row.size}</p>
                    <p className="text-gold font-heading font-bold text-base">{row.yarn}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Scarves */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-lg text-white mb-1 flex items-center gap-2">
                <span>🧣</span> Scarves
              </h3>
              <TableWrapper>
                <thead>
                  <tr>
                    <Th>Yarn Type / Hook</Th>
                    <Th>Baby</Th>
                    <Th>Toddler</Th>
                    <Th>Teenager</Th>
                    <Th>Adult</Th>
                  </tr>
                </thead>
                <tbody>
                  {scarfData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-surface/40' : ''}>
                      <Td highlight>{row.type}</Td>
                      <Td>{row.baby}</Td>
                      <Td>{row.toddler}</Td>
                      <Td>{row.teen}</Td>
                      <Td>{row.adult}</Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrapper>
            </div>

            {/* Small projects */}
            <div className="mb-6">
              <h3 className="font-heading font-bold text-lg text-white mb-3 flex items-center gap-2">
                <span>🎁</span> Small Projects & Accessories
              </h3>
              <TableWrapper>
                <thead>
                  <tr>
                    <Th>Project</Th>
                    <Th>Yarn Needed</Th>
                    <Th>Hook</Th>
                    <Th>Notes</Th>
                  </tr>
                </thead>
                <tbody>
                  {projectYarnGuide.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-surface/40' : ''}>
                      <Td highlight>{row.project}</Td>
                      <Td>{row.yarn}</Td>
                      <Td>{row.hook}</Td>
                      <Td>{row.notes}</Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrapper>
            </div>

            <TipBox>
              These quantities are approximations — your crochet tension, stitch pattern, and hook size all affect yardage consumption. Always buy 10–15% more than estimated. Leftover yarn = future amigurumi!
            </TipBox>
          </div>
        </section>

        {/* ── Fiber Guide ──────────────────────────────────────────────────── */}
        <section className="py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              tag="Fibers"
              title="Yarn Fiber Guide"
              subtitle="Different fibers behave very differently. The right fiber makes your finished piece look and feel professional."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {fibers.map((f) => (
                <div
                  key={f.name}
                  className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3 hover:border-neon-pink/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{f.icon}</span>
                    <div>
                      <h3 className="font-heading font-bold text-white">{f.name}</h3>
                      <p className="text-text-muted text-xs">{f.feel} · Hook {f.hookSize}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-success mb-1">✓ Pros</p>
                    <ul className="space-y-0.5">
                      {f.pros.map((p) => (
                        <li key={p} className="text-xs text-text-secondary flex gap-1.5">
                          <span className="text-success shrink-0">·</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-error mb-1">✗ Cons</p>
                    <ul className="space-y-0.5">
                      {f.cons.map((c) => (
                        <li key={c} className="text-xs text-text-secondary flex gap-1.5">
                          <span className="text-error shrink-0">·</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Care Tips ────────────────────────────────────────────────────── */}
        <section className="py-16 px-4 bg-obsidian-light/40">
          <div className="mx-auto max-w-4xl">
            <SectionTitle
              tag="Care"
              title="Care & Washing by Fiber"
              subtitle="The wrong washing method can ruin a beautiful piece. Always check the yarn label before washing."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { fiber: 'Cotton & Cotton Blends', wash: 'Machine wash cold (gentle cycle) or hand wash', dry: 'Lay flat to dry · Tumble dry low', iron: 'Medium heat iron safe', icon: '🌿' },
                { fiber: 'Acrylic', wash: 'Machine wash cold or warm', dry: 'Tumble dry low · Avoid high heat', iron: 'Do NOT iron — melts under high heat', icon: '✨' },
                { fiber: 'Wool / Merino', wash: 'Hand wash only in cold water with wool wash', dry: 'Lay flat to dry — never hang', iron: 'Steam only (don\'t press)', icon: '🐑' },
                { fiber: 'Bamboo / Silk Blend', wash: 'Hand wash cold with gentle detergent', dry: 'Lay flat to dry in shade', iron: 'Low heat with pressing cloth', icon: '🎋' },
                { fiber: 'Velvet / Chenille', wash: 'Machine wash cold (gentle) or hand wash', dry: 'Lay flat · Brush gently when damp', iron: 'Steam from a distance — do not press flat', icon: '🪞' },
                { fiber: 'Jute / Raffia', wash: 'Spot clean with damp cloth only', dry: 'Air dry naturally', iron: 'Not recommended', icon: '🌾' },
              ].map((item) => (
                <div key={item.fiber} className="bg-surface border border-border rounded-xl p-4 flex gap-3">
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div className="space-y-1.5">
                    <p className="font-heading font-semibold text-white text-sm">{item.fiber}</p>
                    <p className="text-xs text-text-secondary">🫧 {item.wash}</p>
                    <p className="text-xs text-text-secondary">🌀 {item.dry}</p>
                    <p className="text-xs text-text-secondary">♨️ {item.iron}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reading Labels ────────────────────────────────────────────────── */}
        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionTitle
              tag="Labels"
              title="How to Read a Yarn Label"
              subtitle="Every piece of information you need is right on the ball band — once you know how to decode it."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Weight / Ply', icon: '⚖️', desc: 'Indicates thickness. Higher ply = thicker yarn in Indian terms. In global standard, look for the skein symbol (0–7).' },
                { label: 'Grams & Metres', icon: '📏', desc: 'Always check metres, not just grams! A 100g acrylic ball may have 300m while a 100g cotton has only 200m.' },
                { label: 'Hook Size', icon: '🪝', desc: 'Recommended hook size for average tension. Go up/down a size to adjust your gauge.' },
                { label: 'Gauge Swatch', icon: '📐', desc: 'Shows stitches × rows per 10cm. Make a swatch before any sized garment — even 1 stitch off changes sizing.' },
                { label: 'Fiber Content', icon: '🔬', desc: '100% Cotton vs 50/50 blends behave differently. Blends often combine benefits of both fibers.' },
                { label: 'Care Symbols', icon: '🏷️', desc: 'International wash symbols — a tub = wash, a circle = dry clean, an iron = iron. Lines/crosses mean restrictions.' },
                { label: 'Dye Lot', icon: '🎨', desc: 'Always buy enough yarn from the same dye lot for one project. Different lots can have subtle colour differences visible in finished work.' },
                { label: 'Colour Code', icon: '🌈', desc: 'The colour number stays consistent across batches — useful for reordering. The colour name is just for marketing!' },
                { label: 'Country of Origin', icon: '🌍', desc: 'Indian cotton yarns, Turkish acrylic, and Japanese specialty yarns each have distinct quality characteristics.' },
              ].map((item) => (
                <div key={item.label} className="bg-surface border border-border rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{item.icon}</span>
                    <p className="font-heading font-semibold text-white text-sm">{item.label}</p>
                  </div>
                  <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pro Tips ─────────────────────────────────────────────────────── */}
        <section className="py-16 px-4 bg-obsidian-light/40">
          <div className="mx-auto max-w-3xl">
            <SectionTitle tag="Tips" title="Pro Crafter Tips" />
            <div className="space-y-4">
              {[
                { tip: 'Always wind skeins into a centre-pull ball before starting. Crocheting straight from a skein creates tangles and uneven tension.', icon: '🧶' },
                { tip: 'Buy all yarn for a project from the same dye lot. Subtle colour differences between lots are nearly invisible on the shelf but obvious in finished fabric.', icon: '🎨' },
                { tip: 'Swatch before every garment. A 1-stitch difference over 10cm can change a finished garment by a full size.', icon: '📐' },
                { tip: 'Damp-block your finished pieces. Wet the item, pin to foam mats in shape, and let dry. Even cheap acrylic transforms completely after blocking.', icon: '📌' },
                { tip: 'Store yarn in zip-lock bags to protect from humidity, dust, and moths (especially important in Indian climates). Add a cedar ball for natural moth deterrence.', icon: '🫙' },
                { tip: 'When buying online, always check both grams AND metres. Yardage per gram varies hugely between yarn types and directly affects your quantity calculation.', icon: '📏' },
                { tip: 'Leftover yarn scraps are perfect for amigurumi, flowers, keychains, and granny squares. Never throw away yarn ends longer than 30cm!', icon: '♻️' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 bg-surface border border-border rounded-xl p-4">
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="py-20 px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full bg-neon-pink/8 blur-[80px]" />
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
              Ready to put your yarn knowledge to work?
            </h2>
            <p className="text-text-secondary mb-8">
              Browse our handcrafted crochet collection — every piece is made with
              the best yarns, by artisans who live this guide every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-neon-pink hover:bg-neon-pink-dark font-heading font-semibold text-white transition-colors"
              >
                Shop the Collection
              </Link>
              <Link
                href="/customs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-surface hover:bg-surface-hover border border-border font-heading font-semibold text-white transition-colors"
              >
                Design a Custom Piece
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
