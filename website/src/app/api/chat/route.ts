import { NextRequest, NextResponse } from 'next/server';

// ─── Types ────────────────────────────────────────────────────────────────────

interface KnowledgeEntry {
  patterns: RegExp[];
  response: string;
  followUps?: string[];
}

// ─── Knowledge Base ───────────────────────────────────────────────────────────

const knowledge: KnowledgeEntry[] = [
  // ── Greetings ──────────────────────────────────────────────────────────────
  {
    patterns: [
      /^(hi|hello|hey|namaste|hiya|howdy|good\s*(morning|afternoon|evening|day))\b/i,
      /^(what'?s up|sup|yo)\b/i,
    ],
    response:
      "Namaste! 🧶 Welcome to Yarn-o-Cide! I'm Yara, your crochet companion. I can help you with our products, custom orders, shipping, or answer any crochet questions you have. What can I help you with today?",
    followUps: ['Show me your products', 'I have a crochet question', 'Custom order info', 'Shipping & delivery'],
  },

  // ── About ──────────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(who (are|is)|about|what is|tell me about) yarn.?o.?cide\b/i,
      /\b(brand|company|store|shop) (story|background|info|information|details)\b/i,
      /\bwhat do you (sell|make|offer|do)\b/i,
    ],
    response:
      "Yarn-o-Cide is an Indian artisanal crochet brand where traditional craft meets rebellious indie energy ✊🧶 We handcraft everything — from statement fashion pieces and home décor to collectible amigurumi toys. Every stitch is made with love, quality yarn, and a whole lot of attitude. We're based in India and ship pan-India and internationally.",
    followUps: ['What products do you have?', 'Custom orders', 'Shipping info'],
  },

  // ── Products ───────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(what|which|show|list|see).*(product|item|collection|thing|stuff|sell|offer|available)\b/i,
      /\b(product|item|collection)s?\b/i,
      /\bwhat can i (buy|get|order|purchase)\b/i,
      /\bcatalog(ue)?\b/i,
    ],
    response:
      "We craft a wide range of handmade crochet goodies! 🌸\n\n**Our collections:**\n• 💐 Crochet Bouquets & Flowers — everlasting gifts\n• 🔑 Keychains & Accessories — funky everyday carry\n• 👜 Mini Purses — boho-chic fashion\n• 🧸 Amigurumi Toys — handcrafted collectibles\n• 💍 Premium Jewelry — statement pieces\n\nHead to our **Shop** to browse everything, or visit **Customs** to design something uniquely yours!",
    followUps: ['Custom orders', 'How long does shipping take?', 'Yarn Guide'],
  },

  // ── Amigurumi ──────────────────────────────────────────────────────────────
  {
    patterns: [
      /\bamigurumi\b/i,
      /\bcrochet (toy|doll|animal|figure|character|stuffed)\b/i,
      /\bstuffed (toy|animal|figure)\b/i,
    ],
    response:
      "Amigurumi (あみぐるみ) is the Japanese art of crocheting small stuffed dolls and creatures 🧸 The word comes from *ami* (knitted/crocheted) + *nuigurumi* (stuffed doll).\n\n**At Yarn-o-Cide,** our amigurumi are crafted with premium yarn, safety eyes, and hypoallergenic stuffing — completely child-safe and collector-worthy. Each one is unique!\n\n**Crochet technique tip:** Amigurumi is worked in a continuous spiral using mostly single crochets. The magic ring (or adjustable ring) is the best way to start!",
    followUps: ['Are amigurumi child-safe?', 'Can I order a custom amigurumi?', 'How do I care for amigurumi?'],
  },

  // ── Custom Orders ──────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(custom|customis|customize|bespoke|personal|commission|made.to.order|personaliz)\b/i,
      /\bcan (i|you) (order|make|create|design|get) (a|something|an item)\b/i,
      /\bmy own design\b/i,
    ],
    response:
      "Absolutely! Custom orders are our specialty 🎨\n\n**How it works:**\n1. Visit the **Customs** page\n2. Choose your item type\n3. Pick yarn colors, size, and finish\n4. Upload a reference image if you have one\n5. We'll confirm timeline & price\n\n**Lead time:** 7–21 days depending on complexity\n**Minimum order:** No minimum for individual pieces!\n\nCustom pieces can't be returned unless there's a defect, so we'll share a preview before we begin.",
    followUps: ['How long does a custom order take?', 'What info do you need?', 'Shipping & delivery'],
  },

  // ── Shipping ───────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(ship|deliver|dispatch|postage|courier|logistics|track|tracking)\b/i,
      /\bhow (long|soon|fast|quickly).*arrive\b/i,
      /\bwhen (will|does|do) (it|my order|my package) (arrive|come|reach|ship)\b/i,
    ],
    response:
      "Here's our shipping rundown 📦\n\n**Pan-India Delivery:**\n• Metro cities — 3–5 business days\n• Tier 2/3 cities — 5–8 business days\n• Remote areas — 7–12 business days\n\n**International Shipping:**\n• 10–20 business days (varies by country)\n\n**Free shipping** on orders over ₹999 within India!\n\n**Tracking:** You'll receive a tracking link via email/WhatsApp once your order ships. All orders are carefully packed with bubble wrap and craft paper to keep your goodies safe.",
    followUps: ['Do you ship internationally?', 'What are your return policies?', 'How can I track my order?'],
  },

  // ── Returns / Refunds ─────────────────────────────────────────────────────
  {
    patterns: [
      /\b(return|refund|exchange|cancel|cancell|wrong item|damaged|defect|broken)\b/i,
      /\bmoney back\b/i,
      /\bnot satisfied\b/i,
    ],
    response:
      "We want you to love every purchase! Here's our policy 💖\n\n**Returns accepted if:**\n• Item arrives damaged or defective\n• Wrong item was sent\n• Report within **48 hours** of delivery with photos\n\n**Not eligible for returns:**\n• Custom/personalised orders (unless defective)\n• Items showing signs of use\n• Sale items\n\n**Process:** Contact us with your order number and photos. We'll arrange a replacement or full refund within 5–7 business days.\n\n*Custom orders are non-refundable unless there's a manufacturing defect.*",
    followUps: ['How do I contact support?', 'How long do refunds take?', 'What if my item is damaged?'],
  },

  // ── Payment ────────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(pay|payment|upi|cod|cash on delivery|card|net banking|emi|razorpay|phonepe|gpay|google pay)\b/i,
      /\bhow (can|do) i pay\b/i,
      /\bpayment method\b/i,
    ],
    response:
      "We make paying easy! 💳\n\n**Payment methods accepted:**\n• UPI (PhonePe, GPay, Paytm, any UPI app)\n• Debit & Credit Cards (Visa, Mastercard, RuPay)\n• Net Banking\n• EMI (on select cards)\n• Cash on Delivery (available in select pincodes)\n\nAll payments are processed securely. We never store your card details.",
    followUps: ['Is my payment secure?', 'Can I get an invoice?', 'Do you offer EMI?'],
  },

  // ── Care Instructions ─────────────────────────────────────────────────────
  {
    patterns: [
      /\b(care|wash|clean|maintain|maintenance|launder|dry|store|preserve)\b.*(crochet|yarn|item|product|piece|bag|bouquet|toy|jewelry)\b/i,
      /\bhow (do i|to|should i) (wash|clean|care|store|dry)\b/i,
      /\bcare instruction\b/i,
    ],
    response:
      "Keep your crochet pieces looking gorgeous! 🌟\n\n**General care:**\n• **Hand wash only** in cold water with mild detergent\n• Gently squeeze — never wring or twist\n• Lay flat to dry in shade (avoid direct sunlight to prevent fading)\n• Store in a cool, dry place away from moisture\n\n**Specific items:**\n• 🌸 **Flowers/Bouquets** — Dust with a soft brush; spot clean only\n• 👜 **Bags/Purses** — Hand wash, stuff with paper to retain shape while drying\n• 🧸 **Amigurumi** — Surface wash or hand wash gently; air dry completely before use\n• 💍 **Jewelry** — Wipe with damp cloth; avoid submerging in water\n\n**Pro tip:** Never machine wash crochet items — it stretches the stitches and damages the yarn!",
    followUps: ['What yarn do you use?', 'How long do your products last?', 'Can I iron crochet?'],
  },

  // ── Sizing ─────────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(size|sizing|fit|measure|dimension|small|medium|large|xl|xxl)\b/i,
      /\bwhat size (should|do) i (get|order|pick|choose)\b/i,
    ],
    response:
      "Sizing for crochet items! 📏\n\n**Clothing & Accessories:**\nOur wearables come in S / M / L / XL. Since crochet has natural stretch, we recommend sizing up if you're between sizes.\n\n**Bags/Purses:**\nMeasurements are listed on each product page (width × height × depth).\n\n**Custom sizing:**\nFor custom orders, we take your exact measurements — chest, waist, hip, length — so the fit is perfect.\n\n**Amigurumi & Décor:**\nDimensions are listed per product. If you need a specific size for custom pieces, just mention it in your order notes!\n\nNot sure? We're happy to guide you — just ask!",
    followUps: ['I want a custom size', 'How do I measure myself?', 'Do you have a size chart?'],
  },

  // ── Pricing ────────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(price|cost|how much|expensive|cheap|affordable|value|rate|budget)\b/i,
      /\bhow much (does|do|is|are)\b/i,
    ],
    response:
      "Our prices reflect the handmade quality and time that goes into each piece 💰\n\n**General range:**\n• Keychains — ₹150–₹400\n• Small flowers/bouquets — ₹300–₹800\n• Mini purses — ₹600–₹1,800\n• Amigurumi toys — ₹500–₹2,500\n• Premium jewelry — ₹400–₹1,200\n• Custom orders — priced based on complexity\n\nEvery piece is handmade, so it takes hours of skilled work. For exact prices, browse our **Shop** page. Custom order quotes are provided after design confirmation.",
    followUps: ['How do I place an order?', 'Custom order pricing', 'Do you have sales or discounts?'],
  },

  // ── Discounts / Coupons ────────────────────────────────────────────────────
  {
    patterns: [
      /\b(discount|coupon|promo|offer|sale|deal|code|voucher|referral)\b/i,
    ],
    response:
      "Love a good deal? 🎉\n\n**Ways to save:**\n• **Referral program** — Share your referral link and earn store credit when a friend orders!\n• **Newsletter** — Subscribe for exclusive first-look offers and discount codes\n• **Seasonal sales** — We run special offers during festivals (Diwali, Holi, etc.)\n\nCheck the homepage for any active promotions, or subscribe to our newsletter to stay in the loop!",
    followUps: ['How does the referral program work?', 'Subscribe to newsletter', 'Shop the collection'],
  },

  // ── Referral Program ───────────────────────────────────────────────────────
  {
    patterns: [
      /\breferral\b/i,
      /\brefer (a friend|someone|friends)\b/i,
    ],
    response:
      "Our referral program is super rewarding! 🎁\n\n**How it works:**\n1. Share your unique referral link (find it on the homepage)\n2. Your friend places their first order\n3. **You both get store credit!**\n\nThere's no limit to how many friends you can refer — the more you share, the more you save. Referral credits can be used on your next order!",
    followUps: ['Where do I find my referral link?', 'How much credit do I earn?', 'When does credit expire?'],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // CROCHET KNOWLEDGE
  // ══════════════════════════════════════════════════════════════════════════

  // ── What is Crochet ────────────────────────────────────────────────────────
  {
    patterns: [
      /\bwhat is crochet\b/i,
      /\bcrochet vs knit\b/i,
      /\bdifference between (crochet|knitting)\b/i,
    ],
    response:
      "Great question! 🧶\n\n**Crochet** is a fabric-making craft using a single hooked needle (*crochet hook*) to interlock loops of yarn into fabric. It comes from the French word *crochet* meaning 'small hook'.\n\n**Crochet vs Knitting:**\n| | Crochet | Knitting |\n|---|---|---|\n| Tool | 1 hook | 2 needles |\n| Active stitches | 1 at a time | Many at once |\n| Texture | Thicker, denser | Thinner, drapier |\n| Unravelling | Easier | Harder |\n| 3D shapes | Easier | Harder |\n\nCrochet is generally considered easier to learn for beginners since you only work one stitch at a time!",
    followUps: ['How do I start crocheting?', 'What tools do I need?', 'Basic crochet stitches'],
  },

  // ── Getting Started ────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(how (do i|to|can i)) (start|learn|begin|get into) croch\w+\b/i,
      /\bcrochet (for beginners?|beginner)\b/i,
      /\bstart (crocheting|to crochet)\b/i,
      /\bi('?m| am) (a )?new (to crochet|at crochet)\b/i,
    ],
    response:
      "Welcome to the wonderful world of crochet! 🌟\n\n**Starter kit:**\n• A **5mm crochet hook** (comfortable for beginners)\n• **DK or Worsted weight yarn** (medium thickness is easiest)\n• Scissors & a yarn needle (tapestry needle) for weaving in ends\n\n**Learn these first (in order):**\n1. Slip knot\n2. Chain stitch (ch)\n3. Single crochet (sc)\n4. Half double crochet (hdc)\n5. Double crochet (dc)\n6. Slip stitch (sl st)\n\n**Best free resources:**\n• YouTube channels: Bella Coco, Yarn Vibes, Sunflower Cottage Crochet\n• Apps: Ravelry, Stitch & Story\n\n**First project ideas:**\nScarf → Dishcloth → Simple bag → Beanie — in that order of difficulty!",
    followUps: ['What hook size should I start with?', 'How do I do a slip knot?', 'What yarn should beginners use?'],
  },

  // ── Basic Stitches ─────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(basic|common|fundamental|simple|easy) (crochet )?(stitch|stitches)\b/i,
      /\b(chain|slip|single|double|half double|treble|triple) (stitch|crochet)\b/i,
      /\bsc\b|\bdc\b|\bhdc\b|\bsl st\b|\bch\b.*\bcrochet\b/i,
      /\bhow (to|do i|do you) (do|make|work) a? ?(chain|single crochet|double crochet|slip stitch)\b/i,
    ],
    response:
      "Here are the core crochet stitches! 🪡\n\n**Foundation:**\n• **Slip Knot** — How you start every project\n• **Chain (ch)** — The foundation row; creates a series of loops\n\n**Basic stitches (shortest to tallest):**\n| Stitch | Abbrev | Height |\n|---|---|---|\n| Slip Stitch | sl st | Shortest |\n| Single Crochet | sc | 1 chain |\n| Half Double Crochet | hdc | 2 chains |\n| Double Crochet | dc | 3 chains |\n| Treble Crochet | tr | 4 chains |\n\n**Special techniques:**\n• **Magic Ring** — Perfect start for working in rounds (amigurumi, hats)\n• **Increase (inc)** — 2 stitches in 1 to widen fabric\n• **Decrease (dec/sc2tog)** — Join 2 stitches into 1 to narrow fabric\n\nMaster sc + dc and you can make almost anything!",
    followUps: ['How do I do a magic ring?', 'What is working in rounds?', 'How do I read a crochet pattern?'],
  },

  // ── Yarn Types ─────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(yarn|thread|fiber|fibre) (type|weight|kind|brand|material|choice|selection)\b/i,
      /\bwhat (yarn|thread|type of yarn) (should|do) i (use|buy|get)\b/i,
      /\b(cotton|acrylic|wool|bamboo|silk|linen|jute|chenille|velvet) yarn\b/i,
      /\byarn weight\b/i,
    ],
    response:
      "Choosing yarn is half the fun! 🎨\n\n**Yarn Weights (thin → thick):**\n1. **Lace (0)** — Very fine; shawls, doilies\n2. **Fingering/Sock (1)** — Fine; delicate items\n3. **Sport (2)** — Baby items, fine garments\n4. **DK (3)** — Versatile; garments, toys\n5. **Worsted (4)** ⭐ — Most popular; great for beginners\n6. **Bulky (5-6)** — Thick; blankets, rugs\n7. **Super Bulky (7)** — Very thick; quick projects\n\n**Fiber types:**\n• **Cotton** — Breathable, stiff structure; ideal for bags, kitchen items\n• **Acrylic** — Affordable, durable, machine washable; great for beginners\n• **Wool** — Warm, elastic, premium feel; for wearables\n• **Bamboo/Silk** — Silky drape; luxe accessories\n• **Chenille** — Velvet-like texture; plush toys, décor\n• **Jute/Raffia** — Rustic; bags, home décor\n\n**At Yarn-o-Cide,** we use premium cotton, acrylic, and specialty yarns selected for each product type.",
    followUps: ['What yarn is best for beginners?', 'Do you use Indian yarn brands?', 'What yarn is best for amigurumi?'],
  },

  // ── Hook Sizes ─────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(hook|needle) (size|chart|guide|which|what)\b/i,
      /\bwhat (hook|needle) (size|should)\b/i,
      /\b[0-9]+(\.[0-9]+)?\s*mm\s*(hook|needle)\b/i,
    ],
    response:
      "Hook size matters a lot! 🪝\n\n**Common hook sizes & uses:**\n| Size | Best for |\n|---|---|\n| 2–3mm | Lace, fine thread, jewelry |\n| 3.5–4mm | Fingering/sport yarn, fine amigurumi |\n| **4.5–5mm** | **DK yarn — great for beginners!** |\n| 5–6mm | Worsted yarn — scarves, hats, bags |\n| 6–8mm | Bulky yarn — blankets, quick projects |\n| 10mm+ | Super bulky, arm/finger crochet |\n\n**Golden rule:** The yarn label always recommends a hook size. Start there, then adjust — smaller hook = tighter fabric, larger hook = looser fabric.\n\n**Hook materials:**\n• **Aluminium** — Smooth, affordable, great for beginners\n• **Bamboo/Wood** — Warm grip, less slippery\n• **Ergonomic rubber grip** — Best for long sessions (reduces hand fatigue)\n\n**Indian brands:** Boye, Tulip (Japanese but widely available in India), Susan Bates",
    followUps: ['What yarn should I use?', 'How do I fix tight stitches?', 'Crochet tension tips'],
  },

  // ── Reading Patterns ──────────────────────────────────────────────────────
  {
    patterns: [
      /\b(read|understand|follow|decode|interpret) (a )?crochet pattern\b/i,
      /\bcrochet (abbreviation|notation|symbol|chart|pattern)\b/i,
      /\bwhat does .* mean in crochet\b/i,
      /\bcrochet pattern (help|guide|explain)\b/i,
    ],
    response:
      "Reading patterns is a superpower! 📖\n\n**Common abbreviations:**\n| Abbrev | Meaning |\n|---|---|\n| ch | chain |\n| sc | single crochet |\n| hdc | half double crochet |\n| dc | double crochet |\n| sl st | slip stitch |\n| inc | increase (2 sc in same st) |\n| dec | decrease (sc2tog) |\n| st(s) | stitch(es) |\n| rnd | round |\n| rep | repeat |\n| yo | yarn over |\n| sp | space |\n\n**Pattern notation:**\n• **(sc, inc) × 6** — repeat sc then inc, 6 times\n• **[sc in next 2 sts, inc] × 4** — repeat the bracket 4 times\n• **18 sc** — at the end of a round, total stitch count = 18\n\n**Tip:** Always read the whole pattern once before starting. Mark your round count with a stitch marker — it saves so much frustration!",
    followUps: ['What is a stitch marker?', 'How do I count stitches?', 'Beginner pattern recommendations'],
  },

  // ── Tension / Gauge ───────────────────────────────────────────────────────
  {
    patterns: [
      /\b(tension|gauge|swatch|too tight|too loose|stitches too (tight|loose))\b/i,
      /\bmy (stitches|crochet) (are|is|looks|feel) (too )?(tight|loose|uneven)\b/i,
    ],
    response:
      "Tension (gauge) is the secret ingredient! 🎯\n\n**What is gauge?**\nGauge = how many stitches and rows fit in a 10cm × 10cm square. It determines the final size of your project.\n\n**Common problems:**\n• **Too tight?** → Your hook is too small, or you're gripping too hard. Try the next hook size up and relax your hands.\n• **Too loose?** → Use a smaller hook, or hold the yarn with a little more tension.\n• **Uneven?** → Practice! Tension naturally evens out after a few hours of work.\n\n**Tips for consistent tension:**\n• Keep yarn wrapped around your finger (not just held)\n• Crochet at the same time of day (tired hands = looser tension)\n• Always make a gauge swatch before a sized garment\n\nFor amigurumi, tight tension is actually desirable — it prevents stuffing from showing through!",
    followUps: ['Best hook for beginners', 'Why do my rounds spiral?', 'How to fix mistakes in crochet'],
  },

  // ── Common Mistakes ───────────────────────────────────────────────────────
  {
    patterns: [
      /\b(mistake|error|wrong|fix|frogging|unravel|undo|rip out|tinking)\b.*crochet\b/i,
      /\bcrochet.*(mistake|went wrong|messed up|unravel|fix|undo)\b/i,
      /\bwhy (is|are|does|do) my (crochet|stitches|work|rows|rounds)\b/i,
    ],
    response:
      "Everyone makes mistakes — it's how you learn! 🛠️\n\n**Most common beginner mistakes:**\n1. **Skipping the turning chain** — Remember: dc needs ch-3 at the start of rows\n2. **Crocheting into the turning chain** — Only do this if the pattern says so\n3. **Losing stitches** — Count after every row! Mark with a stitch marker at the start\n4. **Twisted foundation chain** — Check before joining in the round\n5. **Uneven tension** — Normal at first; improves with practice\n\n**How to fix mistakes:**\n• **Frogging** — Pulling yarn to unravel rows back (named 'rip it, rip it' → frog sounds!)\n• **Tinking** — Undoing stitch by stitch (backwards knitting = tinking)\n\n**Pro tip:** Use a lifeline — run a contrast thread through a row you're happy with. If you need to frog, you won't go past it!",
    followUps: ['How do I count stitches?', 'What is a stitch marker?', 'How do I join yarn mid-project?'],
  },

  // ── Joining Yarn / Color Changes ──────────────────────────────────────────
  {
    patterns: [
      /\b(join|change|add|new) (yarn|color|colour|ball)\b/i,
      /\bcolor change\b/i,
      /\bran out of yarn\b/i,
    ],
    response:
      "Color changes and joining new yarn are game-changers! 🎨\n\n**Joining new yarn:**\n1. Leave a 6-inch tail on both old and new yarn\n2. Drop old yarn, pull new yarn through the last loop of your final stitch\n3. Continue crocheting with new yarn\n4. Later, weave in both tails with a tapestry needle\n\n**Clean color change (for stripes):**\n1. On your last stitch before the change: insert hook, pull up loop\n2. Drop current yarn, pick up new color\n3. Yarn over with new color and pull through both loops\n4. Continue with new color — the change happens cleanly!\n\n**Carrying yarn** (for color patterns): You can crochet over the carried yarn to avoid weaving in too many ends.\n\n**Tip:** Always leave at least 6\" tails for weaving in — too short and they slip out!",
    followUps: ['How do I weave in ends?', 'What is tapestry crochet?', 'Colorwork patterns for beginners'],
  },

  // ── Indian Crochet Traditions ─────────────────────────────────────────────
  {
    patterns: [
      /\bindian (crochet|craft|textile|tradition|handmade)\b/i,
      /\bcrochet in india\b/i,
      /\btraditional (indian )?(crochet|craft)\b/i,
    ],
    response:
      "India has a rich textile and craft heritage! 🇮🇳\n\n**Crochet in India:**\nCrochet arrived in India during British colonial times and was quickly adapted into local traditions. Indian crocheters are known for intricate lacework, colorful motifs inspired by rangoli and temple art, and bold color combinations.\n\n**Regional traditions:**\n• **Gujarat & Rajasthan** — Colorful crocheted bags, mirror-work accents, vibrant boho styles\n• **Kerala** — Fine cotton lacework for garments and home décor\n• **West Bengal** — Delicate crochet trims on sarees and blouses\n• **Pan-India** — Crochet flowers as hair accessories, dupattas, and decorative trims\n\n**Modern Indian crochet** (like Yarn-o-Cide!) blends these traditions with contemporary fashion — think amigurumi inspired by Indian mythology, bags with peacock motifs, and jewelry using traditional beading techniques.",
    followUps: ['What makes Yarn-o-Cide unique?', 'Do you use traditional patterns?', 'Tell me about your products'],
  },

  // ── Finishing Techniques ──────────────────────────────────────────────────
  {
    patterns: [
      /\b(finish|finishing|weave in|block|blocking|seam|join pieces|assembly)\b.*crochet\b/i,
      /\bcrochet.*(finish|weave in|block|seam|assembly)\b/i,
    ],
    response:
      "Finishing makes the difference between 'handmade' and 'professional'! ✨\n\n**Key finishing techniques:**\n\n**1. Weaving in ends:**\nThread your tail onto a tapestry needle. Weave through 3–4 stitches in one direction, then back through 2–3 in another direction. Pull snug and trim.\n\n**2. Blocking:**\nWet the piece, pin it to foam mats in the correct shape, let dry. This evens out stitches, opens up lace patterns, and sets the final dimensions.\n• **Wet blocking** — Soak, squeeze (don't wring), pin\n• **Steam blocking** — Hover a steam iron (don't press) above the piece\n\n**3. Seaming pieces together:**\n• **Slip stitch seam** — Visible, creates a ridge (decorative)\n• **Single crochet seam** — Sturdy, slightly raised\n• **Mattress stitch** — Nearly invisible, worked with yarn needle\n\n**Tip:** Block everything! Even acrylic can be 'killed' with steam to relax stitches.",
    followUps: ['What is blocking crochet?', 'How to seam pieces together?', 'Beginner finishing tips'],
  },

  // ── Crochet Math / Sizing ─────────────────────────────────────────────────
  {
    patterns: [
      /\bcrochet (math|formula|calculate|calculation|stitch count)\b/i,
      /\bhow (many|to calculate|to count) (stitches|rows|rounds)\b/i,
    ],
    response:
      "Crochet math is simpler than you think! 🧮\n\n**Magic number for circles (amigurumi / granny squares):**\nStart with 6 sc in magic ring.\nEach round: add 6 stitches (6 → 12 → 18 → 24 → 30...)\n\n**Formula for circumference:**\nIf your gauge = 16 sts per 10cm, and you want a 60cm circumference:\n(60 ÷ 10) × 16 = **96 stitches** to cast on\n\n**Rows for length:**\nIf gauge = 20 rows per 10cm, and you want 30cm:\n(30 ÷ 10) × 20 = **60 rows**\n\n**Granny square math:**\nEach round of a granny square adds 2 stitches per corner = 8 stitches total per round.\n\n**Always make a swatch** and measure before starting a sized garment — even a 1-stitch difference per 10cm can change a garment size by several centimetres!",
    followUps: ['What is gauge?', 'How do I size up a pattern?', 'Beginner project ideas'],
  },

  // ── Crochet vs Machine Made ────────────────────────────────────────────────
  {
    patterns: [
      /\b(handmade|hand made|hand.crafted|artisan)\s*(vs|versus|compared to|over)\s*(machine|factory|mass.?produced)\b/i,
      /\bwhy (buy|choose|get) handmade\b/i,
      /\bvalue of handmade\b/i,
    ],
    response:
      "Handmade is worth it — here's why! 💝\n\n**Handmade crochet vs machine-made:**\n| | Handmade | Machine-made |\n|---|---|---|\n| Uniqueness | One-of-a-kind | Identical copies |\n| Quality | Premium, inspected | Variable |\n| Customization | Fully possible | Not possible |\n| Story | Artisan made with care | Factory produced |\n| Environmental | Low waste, local | High carbon footprint |\n| Durability | Longer lasting | Often disposable |\n\n**The hidden cost of handmade:**\nA crochet bag might take 6–10 hours of skilled work. The price reflects the artisan's time, skill, premium materials, and creative labor — not factory overhead.\n\nWhen you buy from Yarn-o-Cide, you're directly supporting Indian artisans and traditional crafts! 🇮🇳",
    followUps: ['How long does it take to make a piece?', 'What materials do you use?', 'Tell me about the makers'],
  },

  // ── Contact / Support ─────────────────────────────────────────────────────
  {
    patterns: [
      /\b(contact|support|help|reach|email|phone|whatsapp|message|talk to|speak to) (us|you|someone|team|support)\b/i,
      /\bhow (do i|can i|to) (contact|reach|get in touch|message)\b/i,
    ],
    response:
      "We'd love to hear from you! 💬\n\n**Ways to reach us:**\n• 📧 **Email** — Available on our website footer\n• 📱 **WhatsApp** — For quick order queries (link in footer)\n• 📷 **Instagram** — DM us @yarnoCide\n• 📝 **Custom order form** — Visit the Customs page\n\nWe typically respond within **2–4 hours** during business hours (10am–8pm IST, Mon–Sat).\n\nFor urgent delivery issues, WhatsApp is fastest!",
    followUps: ['Where is your Instagram?', 'I have an order issue', 'Custom order inquiry'],
  },

  // ── Goodbye ────────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(bye|goodbye|see you|ciao|take care|later|thanks bye|thank you bye)\b/i,
    ],
    response:
      "Happy crocheting! 🧶✨ If you ever have more questions — about our products or all things crochet — I'm always here. Have a wonderful day!",
  },

  // ── Thank You ──────────────────────────────────────────────────────────────
  {
    patterns: [
      /\b(thank(s| you)|thx|ty|appreciate|helpful|great help)\b/i,
    ],
    response:
      "You're so welcome! 💖 Is there anything else I can help you with? Whether it's about our products, a crochet technique, or anything in between — just ask!",
    followUps: ['Browse products', 'Crochet tips', 'Custom order info'],
  },
];

// ─── Fallback ─────────────────────────────────────────────────────────────────

const fallbackResponses = [
  "Hmm, I'm not sure about that one! 🤔 But I can help you with our products, shipping, custom orders, or any crochet questions. What would you like to know?",
  "That's outside my yarn ball of knowledge! 🧶 Try asking me about our products, crochet techniques, shipping, or custom orders!",
  "I didn't quite catch that — could you rephrase? I'm best at answering questions about Yarn-o-Cide products, crochet tips, shipping, and custom orders.",
];

// ─── Matching Logic ───────────────────────────────────────────────────────────

function findBestMatch(message: string): KnowledgeEntry | null {
  const normalized = message.trim().toLowerCase();

  // Score each entry
  let bestScore = 0;
  let bestEntry: KnowledgeEntry | null = null;

  for (const entry of knowledge) {
    for (const pattern of entry.patterns) {
      if (pattern.test(normalized)) {
        // Count matched pattern specificity by pattern source length
        const score = pattern.source.length;
        if (score > bestScore) {
          bestScore = score;
          bestEntry = entry;
        }
      }
    }
  }

  return bestEntry;
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  let body: { message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const message = body?.message;
  if (typeof message !== 'string' || message.trim().length === 0) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  if (message.length > 1000) {
    return NextResponse.json({ error: 'Message too long' }, { status: 400 });
  }

  // Sanitize: strip any HTML/script tags
  const sanitized = message.replace(/<[^>]*>/g, '').trim();

  const match = findBestMatch(sanitized);

  if (match) {
    return NextResponse.json({
      response: match.response,
      followUps: match.followUps ?? [],
    });
  }

  // Rotate through fallback responses
  const fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  return NextResponse.json({
    response: fallback,
    followUps: ['What products do you sell?', 'Custom order info', 'Shipping & delivery', 'Crochet basics'],
  });
}
