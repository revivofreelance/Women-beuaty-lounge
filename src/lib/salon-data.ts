import type { SalonImageKey } from "./salon-images";

/* ============================================================
   SALON BUSINESS INFO
   ============================================================ */
export const salonInfo = {
  name: "Lumière Beauty Lounge",
  shortName: "Lumière",
  tagline: "Where modern beauty meets timeless care",
  established: 2014,
  phone: "+91 80 4567 8900",
  phoneRaw: "+918045678900",
  whatsapp: "+91 98765 43210",
  whatsappRaw: "919876543210",
  email: "hello@lumierebeauty.com",
  address: {
    line1: "No. 42, 100 Feet Road, Indiranagar",
    line2: "Bengaluru, Karnataka 560038",
    city: "Bengaluru",
  },
  mapQuery: "Indiranagar 100 Feet Road Bengaluru",
  hours: [
    { day: "Monday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Tuesday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Wednesday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Thursday", open: "10:00 AM", close: "8:30 PM" },
    { day: "Friday", open: "10:00 AM", close: "9:00 PM" },
    { day: "Saturday", open: "9:00 AM", close: "9:00 PM" },
    { day: "Sunday", open: "9:00 AM", close: "6:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    pinterest: "https://pinterest.com",
  },
  stats: {
    years: 11,
    clients: "28,000+",
    stylists: 18,
    rating: 4.9,
    reviews: 2140,
    services: 120,
  },
  landmarks: [
    "2 minutes from Indiranagar Metro Station",
    "Above Café Coffee Day, opposite Sony World Signal",
    "Multi-level car parking available on 12th Main Road",
  ],
};

/* ============================================================
   SERVICE CATEGORIES
   ============================================================ */
export type ServiceCategory =
  | "Hair"
  | "Hair Coloring"
  | "Hair Treatments"
  | "Hair Extensions"
  | "Skin & Facial"
  | "Spa & Massage"
  | "Makeup"
  | "Bridal"
  | "Waxing & Threading"
  | "Nails"
  | "Kids Services"
  | "Special Packages";

export const serviceCategories: { name: ServiceCategory; icon: string; blurb: string }[] = [
  { name: "Hair", icon: "scissors", blurb: "Cuts, styling & blow-dries" },
  { name: "Hair Coloring", icon: "palette", blurb: "Global, highlights & balayage" },
  { name: "Hair Treatments", icon: "sparkles", blurb: "Keratin, spa & repair" },
  { name: "Hair Extensions", icon: "waves", blurb: "Tape-in & clip-in volume" },
  { name: "Skin & Facial", icon: "flower", blurb: "Facials & advanced skincare" },
  { name: "Spa & Massage", icon: "leaf", blurb: "Relaxing body therapies" },
  { name: "Makeup", icon: "brush", blurb: "Party, HD & editorial" },
  { name: "Bridal", icon: "crown", blurb: "Complete bridal looks" },
  { name: "Waxing & Threading", icon: "thread", blurb: "Smooth, precise hair removal" },
  { name: "Nails", icon: "hand", blurb: "Manicure, pedicure & nail art" },
  { name: "Kids Services", icon: "baby", blurb: "Gentle cuts for little ones" },
  { name: "Special Packages", icon: "gift", blurb: "Curated combos & gift cards" },
];

/* ============================================================
   SERVICES (detailed)
   ============================================================ */
export interface ServiceFaq {
  q: string;
  a: string;
}
export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  overview: string;
  benefits: string[];
  suitableFor: string[];
  duration: string;
  startingPrice: number;
  priceNote?: string;
  products: string[];
  preparation: string[];
  aftercare: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  recommendedStylistSlug: string;
  imageKey: SalonImageKey;
  galleryKeys: SalonImageKey[];
  popular?: boolean;
}

export const services: Service[] = [
  {
    slug: "womens-haircut-styling",
    name: "Women's Haircut & Styling",
    category: "Hair",
    shortDescription: "Precision cut tailored to your face shape, finished with a blow-dry.",
    overview:
      "A signature Lumière haircut begins with a complimentary hair and scalp analysis, followed by an in-depth consultation to understand your lifestyle, face shape and maintenance preference. Our senior stylists use dry-cutting and texturising techniques to create a shape that grows out beautifully. Every cut is finished with a wash, conditioning rinse and a blow-dry styled to suit the occasion.",
    benefits: [
      "Customised to your face shape & hair texture",
      "Wash, conditioning rinse & blow-dry included",
      "Styling guidance for at-home maintenance",
      "Shape that grows out cleanly for 8–10 weeks",
    ],
    suitableFor: [
      "All hair lengths and textures",
      "Clients wanting a fresh new look",
      "Maintaining an existing style",
    ],
    duration: "60–75 min",
    startingPrice: 850,
    priceNote: "Senior stylist pricing from ₹1,200",
    products: ["L'Oréal Professionnel", "Kérastase", "Wella Professionals"],
    preparation: [
      "Wash hair 24 hours prior if heavily oiled",
      "Come with dry, unstyled hair for accurate consultation",
      "Bring reference photos if you have a specific look in mind",
    ],
    aftercare: [
      "Use a sulphate-free shampoo to preserve the shape",
      "Schedule a trim every 8–10 weeks",
      "Apply heat protectant before any heat styling",
    ],
    faqs: [
      {
        q: "Will the cut suit my face shape?",
        a: "Absolutely. Our consultation covers face shape, hair density and growth patterns so the cut flatters your features and fits your lifestyle.",
      },
      {
        q: "Is the blow-dry included?",
        a: "Yes, every haircut includes a wash, conditioning rinse and a finished blow-dry styled by your stylist.",
      },
      {
        q: "Can I bring a reference photo?",
        a: "We encourage it. Reference photos help us understand the vibe you're after and fine-tune the cut accordingly.",
      },
    ],
    relatedSlugs: ["hair-spa-treatment", "global-hair-color", "keratin-smoothing"],
    recommendedStylistSlug: "ananya-rao",
    imageKey: "haircut",
    galleryKeys: ["galleryHaircut", "galleryBob"],
    popular: true,
  },
  {
    slug: "global-hair-color",
    name: "Global Hair Color",
    category: "Hair Coloring",
    shortDescription: "Full-head colour using ammonia-free, salon-grade formulas.",
    overview:
      "Our global hair colour service covers the entire head in a single, flattering shade using ammonia-free L'Oréal and Wella formulas that are gentle on the scalp and kind to hair fibre. Your colourist will assess your natural tone, skin undertone and grey coverage needs before mixing a custom shade. Includes a colour-safe wash and conditioning treatment.",
    benefits: [
      "100% grey coverage with even tone",
      "Ammonia-free, low-odour formulas",
      "Custom shade matched to your skin tone",
      "Adds shine and depth to flat hair",
    ],
    suitableFor: [
      "First-time colour clients",
      "Grey coverage",
      "Refreshing a faded global colour",
    ],
    duration: "90–120 min",
    startingPrice: 2200,
    priceNote: "Length-based pricing; long hair from ₹2,800",
    products: ["L'Oréal Majirel", "Wella Koleston", "Kérastase Chroma"],
    preparation: [
      "Do not wash hair for 48 hours before colour",
      "Avoid oiling for 3 days prior",
      "Patch test recommended for first-time clients",
    ],
    aftercare: [
      "Wait 72 hours before the first wash",
      "Use colour-protect shampoo and cool water",
      "Reapply colour every 4–6 weeks to cover regrowth",
    ],
    faqs: [
      {
        q: "Will the colour damage my hair?",
        a: "Our ammonia-free formulas are formulated to minimise damage, and every colour service includes a conditioning treatment to protect the hair fibre.",
      },
      {
        q: "How long will the colour last?",
        a: "A global colour typically lasts 4–6 weeks before regrowth becomes visible. Using colour-safe products extends vibrancy.",
      },
      {
        q: "Can you cover 100% greys?",
        a: "Yes. Our colourists are trained in full grey coverage and will select the right depth and tone for a natural finish.",
      },
    ],
    relatedSlugs: ["balayage-highlights", "hair-spa-treatment", "womens-haircut-styling"],
    recommendedStylistSlug: "meera-nair",
    imageKey: "hairColor",
    galleryKeys: ["galleryColor", "hairColor"],
    popular: true,
  },
  {
    slug: "balayage-highlights",
    name: "Balayage & Highlights",
    category: "Hair Coloring",
    shortDescription: "Hand-painted, sun-kissed dimension that grows out seamlessly.",
    overview:
      "Balayage is a freehand painting technique that creates soft, sun-kissed dimension with no harsh regrowth line. Our colourists hand-paint each strand to flatter your face and movement. Ideal for clients wanting a low-maintenance, lived-in colour. Includes toning, gloss and a finishing blow-dry.",
    benefits: [
      "Soft, natural-looking dimension",
      "Low-maintenance — grows out without a line",
      "Customised placement for your face",
      "Adds brightness and movement",
    ],
    suitableFor: [
      "Low-maintenance colour lovers",
      "Adding dimension to flat colour",
      "First-time highlight clients",
    ],
    duration: "150–180 min",
    startingPrice: 4500,
    priceNote: "Full balayage; partial from ₹3,200",
    products: ["L'Oréal Blondifier", "Wella Blondor", "Olaplex No.1 & No.2"],
    preparation: [
      "Come with unwashed hair (natural oils protect scalp)",
      "Avoid heat styling for 24 hours prior",
      "Share inspiration photos during consultation",
    ],
    aftercare: [
      "Use a purple shampoo weekly to neutralise brass",
      "Deep condition every 2 weeks",
      "Book a gloss refresh every 6–8 weeks",
    ],
    faqs: [
      {
        q: "What's the difference between balayage and highlights?",
        a: "Highlights use foils for uniform brightness from the root, while balayage is freehand-painted for a softer, sun-kissed grow-out with no harsh line.",
      },
      {
        q: "Will it suit Indian hair?",
        a: "Yes — we tailor the tones to complement warm Indian skin undertones, favouring caramel, toffee and soft copper over ashy shades.",
      },
    ],
    relatedSlugs: ["global-hair-color", "hair-spa-treatment", "hair-extensions"],
    recommendedStylistSlug: "meera-nair",
    imageKey: "galleryColor",
    galleryKeys: ["galleryColor", "hairColor"],
    popular: true,
  },
  {
    slug: "keratin-smoothing",
    name: "Keratin Smoothing Treatment",
    category: "Hair Treatments",
    shortDescription: "Frizz-control smoothing that lasts up to 5 months.",
    overview:
      "Our formaldehyde-free keratin treatment infuses the hair with keratin protein, sealing the cuticle for smooth, frizz-free, manageable hair. Reduces styling time by up to 60% and lasts 4–5 months with proper care. Includes a wash, blow-dry and iron finish.",
    benefits: [
      "Reduces frizz by up to 90%",
      "Cuts blow-dry time in half",
      "Lasts 4–5 months",
      "Formaldehyde-free and safe",
    ],
    suitableFor: [
      "Frizzy, unruly hair",
      "Humidity-prone climates",
      "Clients wanting low-maintenance styling",
    ],
    duration: "150–180 min",
    startingPrice: 5500,
    priceNote: "Length & density based; long hair from ₹7,000",
    products: ["Brazilian Blowout", "GK Hair", "Schwarzkopf BC"],
    preparation: [
      "Wash hair with a clarifying shampoo before arrival",
      "Avoid colour 7 days before or after treatment",
    ],
    aftercare: [
      "Wait 72 hours before washing or tying hair",
      "Use sulphate-free shampoo only",
      "Avoid chlorine and salt water for 2 weeks",
    ],
    faqs: [
      {
        q: "Is keratin safe for coloured hair?",
        a: "Yes. We use formaldehyde-free keratin compatible with colour. We recommend colouring 7 days before or after the treatment.",
      },
      {
        q: "Will it make my hair pin-straight?",
        a: "No — keratin smooths frizz and reduces curl by 50–70% while keeping natural body. For pin-straight hair, ask about our straightening service.",
      },
    ],
    relatedSlugs: ["hair-spa-treatment", "global-hair-color", "womens-haircut-styling"],
    recommendedStylistSlug: "rohan-kapoor",
    imageKey: "hairTreatment",
    galleryKeys: ["galleryHaircut", "hairTreatment"],
    popular: true,
  },
  {
    slug: "hair-spa-treatment",
    name: "Hair Spa & Deep Conditioning",
    category: "Hair Treatments",
    shortDescription: "Scalp diagnosis, massage & nutrient-rich mask for healthy hair.",
    overview:
      "A relaxing 60-minute hair spa that begins with a scalp analysis, followed by a 20-minute pressure-point massage to boost circulation. A customised nutrient mask is applied and processed under steam, then rinsed and styled. Recommended every 3–4 weeks to maintain scalp health and hair strength.",
    benefits: [
      "Reduces hair fall and breakage",
      "Nourishes dry, damaged scalp",
      "Relieves stress with a scalp massage",
      "Restores shine and softness",
    ],
    suitableFor: [
      "Dry or damaged hair",
      "Stress-related hair fall",
      "Post-colour repair",
    ],
    duration: "60 min",
    startingPrice: 1200,
    priceNote: "Premium spa with Kérastase from ₹2,000",
    products: ["Kérastase Specifique", "L'Oréal Powermix", "Wella Sp"],
    preparation: ["Come with dry, product-free hair", "Avoid oiling for 2 days prior"],
    aftercare: [
      "Don't wash for 24 hours",
      "Use a wide-tooth comb on wet hair",
      "Repeat every 3–4 weeks for best results",
    ],
    faqs: [
      {
        q: "How often should I do a hair spa?",
        a: "Every 3–4 weeks is ideal for maintenance. For damaged or coloured hair, fortnightly sessions give faster recovery.",
      },
      {
        q: "Will it reduce my hair fall?",
        a: "Regular hair spas improve scalp health and circulation, which reduces stress-related fall. For clinical fall, we recommend a tricho consultation.",
      },
    ],
    relatedSlugs: ["keratin-smoothing", "global-hair-color", "womens-haircut-styling"],
    recommendedStylistSlug: "ananya-rao",
    imageKey: "hairTreatment",
    galleryKeys: ["galleryHaircut", "hairTreatment"],
    popular: true,
  },
  {
    slug: "hair-extensions",
    name: "Hair Extensions",
    category: "Hair Extensions",
    shortDescription: "Premium tape-in extensions for instant length and volume.",
    overview:
      "Add instant length, volume or both with our 100% Remy human-hair tape-in extensions. We colour-match to your natural shade, apply the wefts gently and blend with a complimentary cut. Reusable for up to 9 months with proper care, and removable without damage.",
    benefits: [
      "Instant length & volume",
      "100% Remy human hair — heat-styleable",
      "Reusable up to 9 months",
      "Damage-free application & removal",
    ],
    suitableFor: [
      "Fine or thinning hair",
      "Special-occasion length",
      "Growing out a short cut",
    ],
    duration: "120–150 min",
    startingPrice: 8500,
    priceNote: "Per pack; full head from ₹16,000",
    products: ["Donna Bella", "Hotheads", "Babe Hair"],
    preparation: [
      "Wash with clarifying shampoo, no conditioner",
      "Hair must be dry and product-free",
    ],
    aftercare: [
      "Don't wash for 48 hours",
      "Brush gently 2× daily with a loop brush",
      "Sleep with hair in a loose plait",
    ],
    faqs: [
      {
        q: "Will extensions damage my hair?",
        a: "When applied and removed by trained professionals, tape-in extensions do not damage natural hair. We also advise maintenance every 6–8 weeks.",
      },
      {
        q: "Can I style them like normal hair?",
        a: "Yes. Our Remy extensions can be curled, straightened and coloured. Always use heat protectant.",
      },
    ],
    relatedSlugs: ["balayage-highlights", "womens-haircut-styling", "hair-spa-treatment"],
    recommendedStylistSlug: "meera-nair",
    imageKey: "galleryHaircut",
    galleryKeys: ["galleryHaircut", "galleryColor"],
  },
  {
    slug: "signature-facial",
    name: "Lumière Signature Facial",
    category: "Skin & Facial",
    shortDescription: "Customised facial with cleanse, exfoliation, massage & mask.",
    overview:
      "Our most-loved facial begins with a skin analysis to identify your concerns — dehydration, pigmentation, sensitivity or ageing. Your therapist then customises a 75-minute journey of double-cleanse, exfoliation, steam, extractions, facial massage, a treatment mask and SPF. Skin looks instantly brighter and feels deeply nourished.",
    benefits: [
      "Deeply cleansed, glowing skin",
      "Improves circulation & lymphatic drainage",
      "Customised to your skin type",
      "Visible glow after one session",
    ],
    suitableFor: [
      "All skin types, including sensitive",
      "Pre-event glow",
      "Monthly skin maintenance",
    ],
    duration: "75 min",
    startingPrice: 1800,
    priceNote: "Advanced facials from ₹2,500",
    products: ["Dermalogica", "Kaya Skin Clinic", "O3+"],
    preparation: [
      "Avoid retinol 3 days prior",
      "Come without makeup if possible",
    ],
    aftercare: [
      "Avoid sun exposure for 24 hours",
      "Don't use active ingredients for 48 hours",
      "Hydrate well and use SPF daily",
    ],
    faqs: [
      {
        q: "How often should I get a facial?",
        a: "Every 4–6 weeks aligns with the skin's natural renewal cycle for sustained glow and clarity.",
      },
      {
        q: "Will it suit sensitive skin?",
        a: "Yes. We use gentle, fragrance-free products and adapt pressure and exfoliation for reactive skin.",
      },
    ],
    relatedSlugs: ["hydra-glow-facial", "de-tan-facial", "spa-relaxation"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "facial",
    galleryKeys: ["facial", "blogSkin"],
    popular: true,
  },
  {
    slug: "hydra-glow-facial",
    name: "Hydra-Glow Facial",
    category: "Skin & Facial",
    shortDescription: "Hydrating infusion with hyaluronic acid for plump, dewy skin.",
    overview:
      "A deeply hydrating facial that layers hyaluronic acid, vitamin B5 and antioxidants to plump fine lines and restore dewy radiance. Includes a hydrating massage, sheet mask and LED light therapy. Perfect before weddings, parties or whenever skin looks dull and depleted.",
    benefits: [
      "Intense, lasting hydration",
      "Plumps fine lines",
      "Dewy, lit-from-within glow",
      "LED therapy boosts collagen",
    ],
    suitableFor: ["Dehydrated skin", "Dull, tired complexion", "Pre-event prep"],
    duration: "75 min",
    startingPrice: 2500,
    products: ["Dermalogica", "O3+", "The Face Shop"],
    preparation: ["Avoid exfoliation 3 days prior", "Hydrate well before arrival"],
    aftercare: ["Use hydrating serum daily", "Apply SPF every morning"],
    faqs: [
      {
        q: "Is there downtime?",
        a: "None at all — you'll leave with an immediate glow and can head straight to an event.",
      },
    ],
    relatedSlugs: ["signature-facial", "de-tan-facial", "bridal-makeup"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "facial",
    galleryKeys: ["facial", "blogSkin"],
  },
  {
    slug: "de-tan-facial",
    name: "De-Tan & Brightening Facial",
    category: "Skin & Facial",
    shortDescription: "Removes tan and evens tone for brighter skin.",
    overview:
      "Formulated for sun-exposed and pigmented skin, this facial uses natural de-tan actives, fruit enzymes and a brightening mask to lift tan, fade dark spots and even skin tone. Includes a cooling massage and SPF finish. Ideal post-summer or before a fresh makeup look.",
    benefits: [
      "Visibly reduces tan",
      "Fades dark spots over time",
      "Evens skin tone",
      "Cooling, soothing finish",
    ],
    suitableFor: ["Tanned skin", "Pigmentation", "Outdoor enthusiasts"],
    duration: "60 min",
    startingPrice: 1500,
    products: ["O3+", "Lotus Herbals", "Kaya"],
    preparation: ["Avoid sun exposure 24 hours prior"],
    aftercare: ["Apply SPF 50 daily", "Repeat every 2 weeks for tan-prone skin"],
    faqs: [
      {
        q: "How many sessions to remove tan?",
        a: "Most clients see visible lightening after one session. For deep tan, 3–4 sessions fortnightly give best results.",
      },
    ],
    relatedSlugs: ["signature-facial", "hydra-glow-facial"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "facial",
    galleryKeys: ["facial", "blogSkin"],
  },
  {
    slug: "spa-relaxation",
    name: "Aromatherapy Relaxation Spa",
    category: "Spa & Massage",
    shortDescription: "Full-body aromatherapy massage with essential oils.",
    overview:
      "Unwind with a 60-minute full-body aromatherapy massage using a custom blend of essential oils chosen for your mood — calming lavender, uplifting citrus or grounding sandalwood. Long, flowing strokes release tension, improve circulation and leave you deeply relaxed. Includes a warm foot soak to begin.",
    benefits: [
      "Relieves stress & muscle tension",
      "Improves sleep quality",
      "Boosts circulation",
      "Deeply relaxing, mood-lifting",
    ],
    suitableFor: ["Stress relief", "Tired muscles", "Self-care days"],
    duration: "60 min",
    startingPrice: 2200,
    priceNote: "90 min from ₹3,000",
    products: ["Forest Essentials", "Kama Ayurveda", "Tattva Spa"],
    preparation: ["Avoid heavy meals 1 hour prior", "Hydrate well"],
    aftercare: ["Rest for 30 minutes", "Drink plenty of water", "Avoid caffeine for 2 hours"],
    faqs: [
      {
        q: "Is the pressure customisable?",
        a: "Yes — choose light, medium or firm pressure. Communicate any discomfort and your therapist will adjust.",
      },
    ],
    relatedSlugs: ["signature-facial", "spa-foot-reflexology"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "spa",
    galleryKeys: ["spa", "ambiance"],
    popular: true,
  },
  {
    slug: "spa-foot-reflexology",
    name: "Foot Reflexology",
    category: "Spa & Massage",
    shortDescription: "Pressure-point foot massage for total-body relaxation.",
    overview:
      "A 45-minute reflexology session focusing on pressure points in the feet that correspond to organs and systems across the body. Begins with a warm herbal foot soak and scrub, followed by targeted pressure work. Eases fatigue, improves circulation and leaves you feeling grounded.",
    benefits: ["Relieves foot & leg fatigue", "Improves circulation", "Promotes deep sleep"],
    suitableFor: ["Standing professionals", "Travel fatigue", "Relaxation"],
    duration: "45 min",
    startingPrice: 1200,
    products: ["Forest Essentials", "Kama Ayurveda"],
    preparation: ["Remove nail polish if pedicure not booked"],
    aftercare: ["Hydrate well", "Avoid strenuous activity for 2 hours"],
    faqs: [
      { q: "Will it tickle?", a: "Our therapists use firm, controlled pressure — most clients find it deeply relaxing, not ticklish." },
    ],
    relatedSlugs: ["spa-relaxation", "manicure-pedicure"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "spa",
    galleryKeys: ["spa", "ambiance"],
  },
  {
    slug: "party-makeup-hd",
    name: "HD Party Makeup",
    category: "Makeup",
    shortDescription: "Camera-ready makeup for parties, receptions & events.",
    overview:
      "Flawless, long-wearing HD makeup that looks natural in person and on camera. Includes skin prep, primer, full-coverage foundation, contour, eye makeup, false lashes and lip colour. We use HD and airbrush formulas that photograph beautifully and last up to 12 hours.",
    benefits: [
      "Camera-ready, flawless finish",
      "Lasts up to 12 hours",
      "Customised to your outfit & occasion",
      "Includes false lashes",
    ],
    suitableFor: ["Parties & receptions", "Engagement functions", "Photo shoots"],
    duration: "60 min",
    startingPrice: 3500,
    priceNote: "Airbrush from ₹5,000",
    products: ["MAC", "Bobbi Brown", "Huda Beauty", "NARS"],
    preparation: ["Come with clean, moisturised skin", "Wear a button-down top"],
    aftercare: ["Remove with a cleansing oil", "Moisturise well post-removal"],
    faqs: [
      {
        q: "Will it look cakey in photos?",
        a: "No. HD and airbrush formulas are designed to diffuse light, giving a smooth, natural finish in flash photography.",
      },
    ],
    relatedSlugs: ["bridal-makeup", "engagement-makeup", "signature-facial"],
    recommendedStylistSlug: "kavya-reddy",
    imageKey: "makeup",
    galleryKeys: ["galleryMakeup", "makeup"],
    popular: true,
  },
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup & Trial",
    category: "Bridal",
    shortDescription: "Complete bridal look with trial, HD makeup & draping.",
    overview:
      "Your wedding-day look, crafted to last tears, hugs and 14 hours of celebration. Includes a pre-wedding trial where we finalise your look, skin prep on the day, HD or airbrush makeup, false lashes, hair styling or draping and on-call touch-ups. We come to your venue across Bengaluru.",
    benefits: [
      "Pre-wedding trial to lock your look",
      "14+ hour wear with no touch-ups",
      "On-location across Bengaluru",
      "Hairstyling & draping included",
    ],
    suitableFor: ["Brides-to-be", "Reception looks", "Milestone celebrations"],
    duration: "Trial 90 min · Wedding day 2–3 hrs",
    startingPrice: 18000,
    priceNote: "Premium artist from ₹25,000",
    products: ["MAC", "Bobbi Brown", "Charlotte Tilbury", "Huda Beauty"],
    preparation: [
      "Book trial 4–6 weeks before wedding",
      "Bring reference looks & outfit swatches",
      "Schedule facials weekly for a month prior",
    ],
    aftercare: ["Blot, don't wipe, to refresh", "Use a setting spray for longevity"],
    faqs: [
      {
        q: "Do you travel to my venue?",
        a: "Yes. We cover all of Bengaluru and surrounding areas. Outstation travel is available on request.",
      },
      {
        q: "How early should I book?",
        a: "Peak season (Nov–Feb) books 4–6 months ahead. We recommend securing your date as soon as it's fixed.",
      },
    ],
    relatedSlugs: ["engagement-makeup", "party-makeup-hd", "hydra-glow-facial"],
    recommendedStylistSlug: "kavya-reddy",
    imageKey: "bridal",
    galleryKeys: ["bridal", "galleryBridal", "bridal2"],
    popular: true,
  },
  {
    slug: "engagement-makeup",
    name: "Engagement & Reception Makeup",
    category: "Bridal",
    shortDescription: "Soft, romantic makeup perfect for engagement ceremonies.",
    overview:
      "A softer, romantic look designed for engagement, mehendi and reception functions. Features dewy skin, soft smokey eyes and a fresh lip — beautiful in person and in photographs. Includes skin prep, HD makeup, lashes and light hairstyling.",
    benefits: ["Romantic, photo-ready finish", "Long-wearing HD formulas", "Light hairstyling included"],
    suitableFor: ["Engagement", "Reception", "Mehendi & sangeet"],
    duration: "75 min",
    startingPrice: 8000,
    products: ["MAC", "NARS", "Bobbi Brown"],
    preparation: ["Schedule 2 days after facial", "Bring outfit reference"],
    aftercare: ["Blot to refresh", "Remove gently with cleansing oil"],
    faqs: [
      { q: "Can I change the look between functions?", a: "Yes — we tailor each function's look so your photos have variety while staying cohesive." },
    ],
    relatedSlugs: ["bridal-makeup", "party-makeup-hd"],
    recommendedStylistSlug: "kavya-reddy",
    imageKey: "bridal2",
    galleryKeys: ["bridal2", "galleryBridal"],
  },
  {
    slug: "full-arm-leg-waxing",
    name: "Full Arms & Legs Waxing",
    category: "Waxing & Threading",
    shortDescription: "Smooth, hygienic waxing with roll-on and Rica options.",
    overview:
      "Hygienic, low-temperature waxing using single-use applicators. Choose from our rich-chocolate roll-on wax for normal hair or Rica sensitive wax for delicate skin. Every service includes a pre-wax cleanse, post-wax soothing gel and a light dusting of talc. Skin stays smooth for 3–4 weeks.",
    benefits: [
      "Single-use, hygienic applicators",
      "Low-temperature, less painful wax",
      "Smooth skin for 3–4 weeks",
      "Soothing aftercare included",
    ],
    suitableFor: ["All skin types", "Sensitive skin (Rica option)"],
    duration: "45 min",
    startingPrice: 900,
    priceNote: "Rica wax from ₹1,300",
    products: ["Rica", "GiGi", "Berenice"],
    preparation: ["Hair should be 1/4 inch long", "Avoid waxing during menstruation"],
    aftercare: ["No sun or heat for 24 hours", "Moisturise daily to prevent ingrowns"],
    faqs: [
      { q: "Is it painful?", a: "Our low-temp wax and quick technique minimise discomfort. Rica wax is gentler for sensitive skin." },
    ],
    relatedSlugs: ["eyebrow-threading", "signature-facial"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "threading",
    galleryKeys: ["threading"],
  },
  {
    slug: "eyebrow-threading",
    name: "Eyebrow Threading & Shaping",
    category: "Waxing & Threading",
    shortDescription: "Precise eyebrow shaping with the threading technique.",
    overview:
      "Define your brows with our signature threading service. Our therapists map your brow to your face shape, then thread for clean, precise arches. Includes a complimentary brow brush and tint consultation. Quick, hygienic and ideal for sensitive skin.",
    benefits: ["Precise, defined arches", "Hygienic single-use thread", "Suitable for sensitive skin"],
    suitableFor: ["All skin types", "Quick touch-ups"],
    duration: "15 min",
    startingPrice: 150,
    products: ["Berenice", "O3+"],
    preparation: ["Avoid retinol 24 hours prior"],
    aftercare: ["Apply aloe gel if skin feels warm", "Avoid sun for 4 hours"],
    faqs: [
      { q: "Will it hurt?", a: "Threading is quick and precise. First-timers may feel mild discomfort that eases with regular sessions." },
    ],
    relatedSlugs: ["full-arm-leg-waxing", "signature-facial"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "threading",
    galleryKeys: ["threading"],
  },
  {
    slug: "manicure-pedicure",
    name: "Manicure & Pedicure",
    category: "Nails",
    shortDescription: "Soak, scrub, massage & polish for hands and feet.",
    overview:
      "A pampering 60-minute manicure and pedicure that begins with a warm soak, followed by cuticle care, exfoliation, a relaxing hand-and-foot massage and a long-lasting gel or regular polish. Choose from 80+ shades. Hygiene-grade sterilised tools used for every client.",
    benefits: [
      "Neat, healthy nails & cuticles",
      "Soft, smooth hands & feet",
      "Relaxing massage included",
      "80+ polish shades to choose from",
    ],
    suitableFor: ["Monthly nail care", "Special occasions", "Gifting"],
    duration: "60 min",
    startingPrice: 1200,
    priceNote: "Gel polish from ₹1,800",
    products: ["OPI", "Essie", "Sally Hansen"],
    preparation: ["Remove old polish before arrival if possible"],
    aftercare: ["Moisturise daily", "Reapply top coat every 3 days", "Gel lasts 2–3 weeks"],
    faqs: [
      { q: "How long does gel polish last?", a: "Gel polish lasts 2–3 weeks chip-free. Removal is included in your next service." },
    ],
    relatedSlugs: ["nail-art-design", "spa-foot-reflexology"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "manicure",
    galleryKeys: ["galleryNails", "manicure"],
    popular: true,
  },
  {
    slug: "nail-art-design",
    name: "Nail Art & Extensions",
    category: "Nails",
    shortDescription: "Custom nail art, gel extensions & chrome finishes.",
    overview:
      "Express yourself with bespoke nail art — from minimalist line work to elaborate festive designs. We offer gel extensions, chrome, mirror and encapsulated glitter finishes. All art is sealed with a UV top coat for 3-week wear.",
    benefits: ["Custom, one-of-a-kind designs", "3-week chip-free wear", "Gel & extension options"],
    suitableFor: ["Festive looks", "Special occasions", "Nail-art enthusiasts"],
    duration: "75–120 min",
    startingPrice: 800,
    priceNote: "Per nail; full set from ₹2,500",
    products: ["OPI", "Gelish", "Kiara Sky"],
    preparation: ["Remove old gel before arrival"],
    aftercare: ["Wear gloves while cleaning", "Reapply cuticle oil daily"],
    faqs: [
      { q: "Will extensions damage my nails?", a: "When applied and removed professionally, extensions are safe. We never force-remove — gel is soaked off gently." },
    ],
    relatedSlugs: ["manicure-pedicure"],
    recommendedStylistSlug: "priya-shetty",
    imageKey: "galleryNails",
    galleryKeys: ["galleryNails", "manicure"],
  },
  {
    slug: "kids-haircut",
    name: "Kids Haircut (under 10)",
    category: "Kids Services",
    shortDescription: "Patient, gentle cuts for little ones — toys included.",
    overview:
      "A calm, kid-friendly haircut experience with stylists trained to keep children at ease. We have a dedicated chair with cartoon screens, gentle products and a small gift at the end. Suitable for children aged 2–10.",
    benefits: ["Kid-friendly environment", "Gentle, tear-free products", "Keepsake first-cut certificate"],
    suitableFor: ["Children aged 2–10"],
    duration: "30 min",
    startingPrice: 450,
    products: ["Mamaearth", "Sebamed Kids"],
    preparation: ["Bring a favourite toy or snack"],
    aftercare: ["Use a gentle kids shampoo", "Comb daily to avoid tangles"],
    faqs: [
      { q: "What if my child is fussy?", a: "Our stylists are patient and trained in distraction techniques. We never force a cut — we take breaks as needed." },
    ],
    relatedSlugs: ["womens-haircut-styling"],
    recommendedStylistSlug: "ananya-rao",
    imageKey: "haircut",
    galleryKeys: ["galleryHaircut"],
  },
];

/* ============================================================
   STYLISTS
   ============================================================ */
export interface Stylist {
  slug: string;
  name: string;
  position: string;
  experience: string;
  imageKey: SalonImageKey;
  imageIndex: number;
  certifications: string[];
  expertise: string[];
  favoriteStyles: string[];
  languages: string[];
  rating: number;
  reviews: number;
  bio: string;
  availability: string;
  social: { instagram?: string };
}

export const stylists: Stylist[] = [
  {
    slug: "ananya-rao",
    name: "Ananya Rao",
    position: "Creative Director & Master Stylist",
    experience: "14 years",
    imageKey: "stylist1",
    imageIndex: 0,
    certifications: ["L'Oréal Professionnel ID Artist", "Vidal Sassoon Certified", "Wella Master Colour Expert"],
    expertise: ["Precision Cutting", "Curly Hair", "Hair Spa Design", "Bridal Styling"],
    favoriteStyles: ["Soft curtain bangs", "Layered shag", "Lived-in waves"],
    languages: ["English", "Hindi", "Kannada", "Telugu"],
    rating: 4.9,
    reviews: 612,
    bio: "Ananya founded Lumière in 2014 after a decade training with Vidal Sassoon in London. She leads our creative team and is known for cuts that grow out beautifully. Her philosophy: a great cut should flatter your face and fit your life.",
    availability: "Tue–Sun · 10 AM – 7 PM",
    social: { instagram: "https://instagram.com" },
  },
  {
    slug: "meera-nair",
    name: "Meera Nair",
    position: "Senior Colourist",
    experience: "11 years",
    imageKey: "stylist3",
    imageIndex: 0,
    certifications: ["Wella Master Colour Expert", "L'Oréal Colour Trophy finalist 2022", "Olaplex Certified"],
    expertise: ["Balayage", "Global Colour", "Colour Correction", "Grey Coverage"],
    favoriteStyles: ["Caramel balayage", "Toffee money piece", "Soft copper global"],
    languages: ["English", "Malayalam", "Hindi"],
    rating: 4.9,
    reviews: 488,
    bio: "Meera's hand-painted balayage has earned her a loyal following across Bengaluru. She specialises in tones that complement Indian skin and low-maintenance colour that grows out gracefully.",
    availability: "Wed–Sun · 11 AM – 8 PM",
    social: { instagram: "https://instagram.com" },
  },
  {
    slug: "rohan-kapoor",
    name: "Rohan Kapoor",
    position: "Hair Treatment Specialist",
    experience: "9 years",
    imageKey: "stylist2",
    imageIndex: 0,
    certifications: ["Schwarzkopf BC Certified", "Brazilian Blowout Pro", "GK Hair Specialist"],
    expertise: ["Keratin Smoothing", "Hair Botox", "Scalp Treatments", "Hair Repair"],
    favoriteStyles: ["Glass-hair blowout", "Frizz-free waves", "Sleek straight finish"],
    languages: ["English", "Hindi", "Punjabi"],
    rating: 4.8,
    reviews: 354,
    bio: "Rohan is our go-to expert for frizz control and hair health. His treatment plans combine keratin, scalp therapy and at-home rituals to transform damaged hair into smooth, healthy strands.",
    availability: "Mon–Sat · 10 AM – 7 PM",
    social: { instagram: "https://instagram.com" },
  },
  {
    slug: "kavya-reddy",
    name: "Kavya Reddy",
    position: "Lead Makeup Artist",
    experience: "10 years",
    imageKey: "stylist4",
    imageIndex: 0,
    certifications: ["MAC Certified Pro", "Charlotte Tilbury Bridal Course", "Airbrush Certified"],
    expertise: ["Bridal Makeup", "HD & Airbrush", "Party Looks", "Editorial"],
    favoriteStyles: ["Soft romantic bridal", "Dewy party glow", "Smokey reception"],
    languages: ["English", "Telugu", "Kannada", "Hindi"],
    rating: 5.0,
    reviews: 421,
    bio: "Kavya has styled over 600 brides and counting. Her signature is dewy, romantic makeup that looks flawless in person and in photos. She leads our bridal team and trains every new makeup artist at Lumière.",
    availability: "By appointment",
    social: { instagram: "https://instagram.com" },
  },
  {
    slug: "priya-shetty",
    name: "Priya Shetty",
    position: "Skin & Spa Therapist",
    experience: "8 years",
    imageKey: "stylist5",
    imageIndex: 0,
    certifications: ["Dermalogica Expert", "CIDESCO certified", "Kaya Skin Clinic trained"],
    expertise: ["Facials", "Skin Analysis", "Aromatherapy", "Reflexology"],
    favoriteStyles: ["Hydra-glow facial", "De-tan brightening", "Aromatherapy massage"],
    languages: ["English", "Kannada", "Hindi"],
    rating: 4.9,
    reviews: 296,
    bio: "Priya believes great skin starts with understanding it. She begins every facial with a detailed skin analysis and personalises every step. Her regulars book her months in advance for that pre-event glow.",
    availability: "Tue–Sun · 10 AM – 6 PM",
    social: { instagram: "https://instagram.com" },
  },
];

/* ============================================================
   GALLERY
   ============================================================ */
export type GalleryCategory =
  | "Haircuts"
  | "Hair Coloring"
  | "Bridal Looks"
  | "Makeup"
  | "Nail Art"
  | "Facials"
  | "Hair Treatments"
  | "Spa"
  | "Special Events";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageKey: SalonImageKey;
  imageIndex: number;
  beforeKey?: SalonImageKey;
  beforeIndex?: number;
  afterKey?: SalonImageKey;
  afterIndex?: number;
  stylistSlug?: string;
}

export const galleryCategories: GalleryCategory[] = [
  "Haircuts",
  "Hair Coloring",
  "Bridal Looks",
  "Makeup",
  "Nail Art",
  "Facials",
  "Hair Treatments",
  "Spa",
  "Special Events",
];

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Soft Layered Cut", category: "Haircuts", imageKey: "galleryHaircut", imageIndex: 0, stylistSlug: "ananya-rao" },
  { id: "g2", title: "Modern Bob", category: "Haircuts", imageKey: "galleryBob", imageIndex: 0, stylistSlug: "ananya-rao" },
  { id: "g3", title: "Curtain Bangs & Waves", category: "Haircuts", imageKey: "galleryHaircut", imageIndex: 1, stylistSlug: "ananya-rao" },
  { id: "g4", title: "Long Layered Blowout", category: "Haircuts", imageKey: "galleryHaircut", imageIndex: 2, stylistSlug: "ananya-rao" },
  { id: "g5", title: "Caramel Balayage", category: "Hair Coloring", imageKey: "galleryColor", imageIndex: 0, stylistSlug: "meera-nair" },
  { id: "g6", title: "Toffee Money Piece", category: "Hair Coloring", imageKey: "galleryColor", imageIndex: 1, stylistSlug: "meera-nair" },
  { id: "g7", title: "Soft Copper Global", category: "Hair Coloring", imageKey: "galleryColor", imageIndex: 2, stylistSlug: "meera-nair" },
  { id: "g8", title: "Sun-kissed Highlights", category: "Hair Coloring", imageKey: "hairColor", imageIndex: 0, stylistSlug: "meera-nair" },
  { id: "g9", title: "South Indian Bride", category: "Bridal Looks", imageKey: "galleryBridal", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g10", title: "Romantic Bridal Updo", category: "Bridal Looks", imageKey: "galleryUpdo", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g11", title: "Modern Bride", category: "Bridal Looks", imageKey: "bridal", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g12", title: "Western Bridal Glow", category: "Bridal Looks", imageKey: "bridal2", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g13", title: "Evening Smokey Eye", category: "Makeup", imageKey: "galleryMakeup", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g14", title: "Dewy Party Look", category: "Makeup", imageKey: "galleryMakeup", imageIndex: 1, stylistSlug: "kavya-reddy" },
  { id: "g15", title: "Glam Reception Makeup", category: "Makeup", imageKey: "makeup", imageIndex: 0, stylistSlug: "kavya-reddy" },
  { id: "g16", title: "Floral Nail Art", category: "Nail Art", imageKey: "galleryNails", imageIndex: 0, stylistSlug: "priya-shetty" },
  { id: "g17", title: "Chrome Finish Set", category: "Nail Art", imageKey: "galleryNails", imageIndex: 1, stylistSlug: "priya-shetty" },
  { id: "g18", title: "Gel Extension Set", category: "Nail Art", imageKey: "manicure", imageIndex: 0, stylistSlug: "priya-shetty" },
  { id: "g19", title: "Signature Glow Facial", category: "Facials", imageKey: "facial", imageIndex: 0, stylistSlug: "priya-shetty" },
  { id: "g20", title: "Hydra-Glow Result", category: "Facials", imageKey: "facial", imageIndex: 1, stylistSlug: "priya-shetty" },
  { id: "g21", title: "Keratin Smooth Finish", category: "Hair Treatments", imageKey: "hairTreatment", imageIndex: 0, stylistSlug: "rohan-kapoor" },
  { id: "g22", title: "Glass-Hair Blowout", category: "Hair Treatments", imageKey: "hairTreatment", imageIndex: 1, stylistSlug: "rohan-kapoor" },
  { id: "g23", title: "Hair Spa Shine", category: "Hair Treatments", imageKey: "hairTreatment", imageIndex: 2, stylistSlug: "rohan-kapoor" },
  { id: "g24", title: "Aromatherapy Spa", category: "Spa", imageKey: "spa", imageIndex: 0, stylistSlug: "priya-shetty" },
  { id: "g25", title: "Relaxation Therapy", category: "Spa", imageKey: "spa", imageIndex: 1, stylistSlug: "priya-shetty" },
  { id: "g26", title: "Festive Special Look", category: "Special Events", imageKey: "bridal", imageIndex: 1, stylistSlug: "kavya-reddy" },
  { id: "g27", title: "Seasonal Glam", category: "Special Events", imageKey: "galleryMakeup", imageIndex: 2, stylistSlug: "kavya-reddy" },
];

/* Before & After transformations */
export interface BeforeAfter {
  id: string;
  title: string;
  service: string;
  beforeKey: SalonImageKey;
  beforeIndex: number;
  afterKey: SalonImageKey;
  afterIndex: number;
}
export const beforeAfter: BeforeAfter[] = [
  {
    id: "ba1",
    title: "Balayage Transformation",
    service: "Balayage & Highlights",
    beforeKey: "beforeAfter",
    beforeIndex: 0,
    afterKey: "galleryColor",
    afterIndex: 0,
  },
  {
    id: "ba2",
    title: "Hair Cut Makeover",
    service: "Women's Haircut & Styling",
    beforeKey: "beforeAfter",
    beforeIndex: 1,
    afterKey: "galleryBob",
    afterIndex: 0,
  },
  {
    id: "ba3",
    title: "Colour Refresh",
    service: "Global Hair Color",
    beforeKey: "beforeAfter",
    beforeIndex: 2,
    afterKey: "galleryHaircut",
    afterIndex: 0,
  },
];

/* ============================================================
   PACKAGES
   ============================================================ */
export interface SalonPackage {
  slug: string;
  name: string;
  description: string;
  services: string[];
  price: number;
  originalPrice: number;
  duration: string;
  save: number;
  popular?: boolean;
  imageKey: SalonImageKey;
  imageIndex: number;
}

export const packages: SalonPackage[] = [
  {
    slug: "bridal-essentials",
    name: "Bridal Essentials",
    description: "Everything a bride needs for the big day — prep, trial and wedding-day look.",
    services: ["Pre-bridal facial (4 sessions)", "Hair spa (2 sessions)", "Bridal makeup trial", "Wedding-day makeup & hairstyling", "Manicure & pedicure"],
    price: 32000,
    originalPrice: 41000,
    duration: "Over 4 weeks",
    save: 22,
    popular: true,
    imageKey: "bridal",
    imageIndex: 1,
  },
  {
    slug: "pre-bridal-glow",
    name: "Pre-Bridal Glow",
    description: "A month of skin and hair prep for a radiant wedding-day canvas.",
    services: ["Signature facial (4 sessions)", "Hair spa (3 sessions)", "De-tan facial", "Manicure & pedicure", "Full arms & legs waxing"],
    price: 14500,
    originalPrice: 19000,
    duration: "Over 4 weeks",
    save: 24,
    imageKey: "facial",
    imageIndex: 0,
  },
  {
    slug: "party-ready",
    name: "Party Ready",
    description: "Get glowing and camera-ready for any special evening.",
    services: ["Hydra-glow facial", "HD party makeup", "Hairstyling", "Manicure"],
    price: 6500,
    originalPrice: 8300,
    duration: "Half day",
    save: 22,
    popular: true,
    imageKey: "makeup",
    imageIndex: 1,
  },
  {
    slug: "weekly-reset",
    name: "Weekly Reset Spa",
    description: "Total-body unwind for stressed skin and tired muscles.",
    services: ["Aromatherapy massage (60 min)", "Foot reflexology", "Signature facial", "Hair spa"],
    price: 5500,
    originalPrice: 7200,
    duration: "3 hours",
    save: 24,
    imageKey: "spa",
    imageIndex: 0,
  },
  {
    slug: "colour-protection",
    name: "Colour Protection",
    description: "Keep your colour fresh and your hair healthy between salon visits.",
    services: ["Global hair colour", "Hair spa", "Kérastase colour-care take-home kit", "Gloss refresh (after 4 weeks)"],
    price: 5200,
    originalPrice: 6800,
    duration: "2 visits",
    save: 24,
    imageKey: "hairColor",
    imageIndex: 1,
  },
  {
    slug: "monthly-glow",
    name: "Monthly Glow Membership Bundle",
    description: "Your monthly essentials bundled at member pricing.",
    services: ["Signature facial", "Hair spa", "Eyebrow & upper-lip threading", "Manicure"],
    price: 3200,
    originalPrice: 4350,
    duration: "Monthly",
    save: 26,
    imageKey: "facial",
    imageIndex: 1,
  },
];

/* ============================================================
   OFFERS
   ============================================================ */
export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  discount: string;
  validUntil: string;
  badge: string;
  imageKey: SalonImageKey;
  imageIndex: number;
}

export const offers: Offer[] = [
  {
    id: "o1",
    title: "First Visit 20% Off",
    description: "New to Lumière? Enjoy 20% off your first service — any category, any stylist.",
    code: "FIRSTGLOW20",
    discount: "20% OFF",
    validUntil: "Ongoing for new clients",
    badge: "New Clients",
    imageKey: "hero",
    imageIndex: 2,
  },
  {
    id: "o2",
    title: "Midweek Spa Tuesdays",
    description: "Book any spa or facial on a Tuesday and save 25%. Perfect midweek unwind.",
    code: "TUESDAY25",
    discount: "25% OFF",
    validUntil: "Every Tuesday",
    badge: "Weekly",
    imageKey: "spa",
    imageIndex: 2,
  },
  {
    id: "o3",
    title: "Student Salon Days",
    description: "Show a valid student ID and get 15% off haircuts, hair spa and nails — Mon to Thu.",
    code: "STUDENT15",
    discount: "15% OFF",
    validUntil: "Mon–Thu",
    badge: "Students",
    imageKey: "haircut",
    imageIndex: 1,
  },
  {
    id: "o4",
    title: "Refer a Friend, Both Get ₹500",
    description: "Refer a friend and you'll both receive ₹500 off your next service.",
    code: "REFER500",
    discount: "₹500 OFF",
    validUntil: "Ongoing",
    badge: "Referral",
    imageKey: "testimonial1",
    imageIndex: 0,
  },
  {
    id: "o5",
    title: "Festive Bridal Early Bird",
    description: "Book your bridal package 4 months in advance and save 15% on the total.",
    code: "EARLYBRIDE15",
    discount: "15% OFF",
    validUntil: "Limited dates",
    badge: "Bridal",
    imageKey: "bridal",
    imageIndex: 2,
  },
  {
    id: "o6",
    title: "Birthday Month Treat",
    description: "It's your birthday month! Enjoy a complimentary hair spa with any colour service.",
    code: "HBDSPAFREE",
    discount: "Free Hair Spa",
    validUntil: "Your birthday month",
    badge: "Birthday",
    imageKey: "hairTreatment",
    imageIndex: 1,
  },
];

/* ============================================================
   MEMBERSHIP
   ============================================================ */
export interface MembershipTier {
  name: string;
  price: number;
  period: string;
  tagline: string;
  benefits: string[];
  popular?: boolean;
}

export const membershipTiers: MembershipTier[] = [
  {
    name: "Glow",
    price: 1499,
    period: "month",
    tagline: "For your monthly self-care ritual",
    benefits: [
      "15% off all services",
      "1 complimentary facial per month",
      "Priority booking",
      "Birthday free hair spa",
    ],
  },
  {
    name: "Luxe",
    price: 2999,
    period: "month",
    tagline: "Our most-loved plan for regulars",
    benefits: [
      "25% off all services",
      "1 facial + 1 hair spa per month",
      "10% off products & packages",
      "Free birthday makeover",
      "Bring-a-friend 20% off",
      "Complimentary brow shaping monthly",
    ],
    popular: true,
  },
  {
    name: "Élite",
    price: 5999,
    period: "month",
    tagline: "The full Lumière experience, unlimited perks",
    benefits: [
      "35% off all services",
      "2 facials + 2 hair spas per month",
      "15% off products & packages",
      "Dedicated stylist on call",
      "Free bridal trial annually",
      "Quarterly spa day for two",
      "Early access to new services",
    ],
  },
];

/* ============================================================
   TESTIMONIALS
   ============================================================ */
export interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  date: string;
  text: string;
  imageKey: SalonImageKey;
  imageIndex: number;
  source: "Google" | "Instagram" | "In-salon";
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sneha Iyer",
    service: "Balayage & Highlights",
    rating: 5,
    date: "2 weeks ago",
    text: "Meera understood exactly what I wanted — soft, sun-kissed and low-maintenance. The balayage grew out beautifully and I've had so many compliments. Best colour experience in Bangalore, hands down.",
    imageKey: "testimonial1",
    imageIndex: 0,
    source: "Google",
  },
  {
    id: "t2",
    name: "Divya Menon",
    service: "Bridal Makeup",
    rating: 5,
    date: "1 month ago",
    text: "Kavya did my wedding and reception looks and I felt like the best version of myself. The makeup lasted 14 hours through tears, hugs and dancing. The trial a month before put me completely at ease.",
    imageKey: "testimonial2",
    imageIndex: 0,
    source: "Google",
  },
  {
    id: "t3",
    name: "Aishwarya K",
    service: "Keratin Treatment",
    rating: 5,
    date: "3 weeks ago",
    text: "My frizz is finally gone. Rohan explained the whole process and the aftercare routine. Three weeks in and my hair still looks like a salon blowout every morning. Worth every rupee.",
    imageKey: "testimonial1",
    imageIndex: 1,
    source: "In-salon",
  },
  {
    id: "t4",
    name: "Ritu Sharma",
    service: "Signature Facial",
    rating: 5,
    date: "1 week ago",
    text: "Priya's facial analysis was so thorough — she picked up on dehydration no one else had. My skin glowed for days after. I've now booked monthly sessions with her.",
    imageKey: "testimonial2",
    imageIndex: 1,
    source: "Google",
  },
  {
    id: "t5",
    name: "Lakshmi N",
    service: "Women's Haircut & Styling",
    rating: 5,
    date: "2 months ago",
    text: "Ananya gave me the curtain bangs I'd been scared to try for years. She explained exactly how they'd suit my face shape and how to style them. The cut has grown out beautifully — going back for sure.",
    imageKey: "testimonial1",
    imageIndex: 2,
    source: "Instagram",
  },
  {
    id: "t6",
    name: "Pooja Hegde",
    service: "Party Ready Package",
    rating: 5,
    date: "3 weeks ago",
    text: "Booked the Party Ready package for a friend's reception. Facial, makeup, hair and nails all in one afternoon. I walked in tired and walked out glowing. Such a smooth experience.",
    imageKey: "testimonial2",
    imageIndex: 2,
    source: "Google",
  },
];

/* ============================================================
   BLOG / BEAUTY TIPS
   ============================================================ */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Hair Care" | "Skin Care" | "Bridal" | "Trends" | "Seasonal";
  author: string;
  date: string;
  readTime: string;
  imageKey: SalonImageKey;
  imageIndex: number;
  tags: string[];
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "balayage-for-indian-hair",
    title: "Balayage for Indian Hair: A Complete Guide",
    excerpt: "Everything you need to know about balayage — tones that flatter Indian skin, maintenance, and what to expect at your appointment.",
    category: "Hair Care",
    author: "Meera Nair",
    date: "Oct 12, 2025",
    readTime: "6 min read",
    imageKey: "galleryColor",
    imageIndex: 1,
    tags: ["Balayage", "Hair Color", "Trends"],
    content: [
      "Balayage has become one of the most-requested colour services at Lumière, and for good reason. Unlike traditional foils that create uniform brightness from the root, balayage is a freehand painting technique that produces soft, sun-kissed dimension with no harsh regrowth line. It is the lowest-maintenance way to add brightness and movement to your hair.",
      "For Indian hair specifically, we recommend warm tones — caramel, toffee, soft copper and honey — over ashy or platinum shades. Warm tones complement the yellow and olive undertones in Indian skin and grow out softly. Ash tones, by contrast, can clash and require more upkeep to avoid brassiness.",
      "A typical balayage appointment takes 2.5 to 3 hours. We start with a consultation to understand the look you want and your maintenance preference. Your colourist then hand-paints each strand, focusing lightness around your face and ends. The colour is processed, toned to neutralise brass, and finished with a gloss and blow-dry.",
      "To keep your balayage looking fresh, use a purple shampoo once a week, deep condition every two weeks, and book a gloss refresh every 6–8 weeks. With proper care, a balayage can last 4–6 months before needing a full repaint.",
      "Considering balayage? Book a free consultation with our colour team — we'll assess your hair, discuss your options, and create a look that's uniquely yours.",
    ],
  },
  {
    slug: "winter-skincare-routine",
    title: "Your Winter Skincare Routine, Simplified",
    excerpt: "Cold weather strips moisture from skin. Here's a simple, effective routine to keep skin hydrated and glowing all winter.",
    category: "Seasonal",
    author: "Priya Shetty",
    date: "Nov 3, 2025",
    readTime: "5 min read",
    imageKey: "blogSkin",
    imageIndex: 0,
    tags: ["Skin Care", "Winter", "Hydration"],
    content: [
      "Winter air — both cold outdoors and dry from indoor heating — pulls moisture from your skin, leaving it tight, dull and sometimes flaky. The fix isn't a dozen new products; it's a few smart swaps.",
      "Swap your gel cleanser for a cream or oil-based one. Gel cleansers are great in humidity but strip winter skin. A cream cleanser removes makeup and grime while leaving your lipid barrier intact.",
      "Layer a hydrating serum with hyaluronic acid under your moisturiser. Apply it to slightly damp skin — hyaluronic acid needs water to bind to. Follow with a richer moisturiser than you'd use in summer.",
      "Don't skip SPF. UV rays are present year-round and winter sun can still cause pigmentation. Choose a broad-spectrum SPF 50 and reapply if you're outdoors.",
      "Once a week, exfoliate gently with lactic acid or a mild enzyme mask to remove dead cell buildup. Avoid harsh scrubs that can worsen winter sensitivity. And book a hydrating facial monthly — professional hydration makes a visible difference you can't get at home.",
    ],
  },
  {
    slug: "pre-bridal-timeline",
    title: "The 3-Month Pre-Bridal Beauty Timeline",
    excerpt: "A month-by-month guide to skin, hair and self-care for the bride-to-be. Start early, glow naturally.",
    category: "Bridal",
    author: "Kavya Reddy",
    date: "Sep 20, 2025",
    readTime: "7 min read",
    imageKey: "bridal",
    imageIndex: 0,
    tags: ["Bridal", "Skincare", "Planning"],
    content: [
      "The secret to that effortless bridal glow isn't a last-minute facial — it's a steady, months-long routine. Here's the timeline we recommend to every bride who books with us.",
      "Three months out: Start monthly facials with your therapist. This is also the time to begin any hair treatments like keratin or colour, so they settle before the wedding. Begin a consistent home skincare routine with your therapist's guidance.",
      "Two months out: Schedule your bridal makeup trial. Bring your outfit swatches, jewellery and reference photos. Finalise the look so the wedding-day appointment is stress-free. Book hair spa every two weeks.",
      "One month out: Avoid any new treatments or products — this is not the time to experiment. Stick to what your skin knows. Get your final facial 5–7 days before the wedding. Avoid waxing or threading in the last 3 days.",
      "The week of: Hydrate well, sleep 8 hours, and avoid salt and alcohol to reduce puffiness. On the day, arrive with clean, moisturised skin. Your artist will handle the rest — relax and enjoy the most beautiful day.",
    ],
  },
  {
    slug: "curly-hair-routine",
    title: "Caring for Curly Hair: A Stylist's Routine",
    excerpt: "Curls need moisture, gentle handling and the right cut. Here's how to keep your curls defined and frizz-free.",
    category: "Hair Care",
    author: "Ananya Rao",
    date: "Aug 28, 2025",
    readTime: "6 min read",
    imageKey: "galleryHaircut",
    imageIndex: 1,
    tags: ["Curly Hair", "Hair Care", "Routine"],
    content: [
      "Curly hair is drier than straight hair because natural oils from the scalp take longer to travel down the curl pattern. The foundation of curl care is moisture — lots of it, and often.",
      "Wash with a sulphate-free shampoo no more than twice a week. Sulphates strip natural oils that curls desperately need. Co-wash (conditioner-only wash) in between if your scalp feels fine.",
      "Apply a leave-in conditioner and a curl cream to soaking-wet hair, scrunching upward. Never towel-rub — use a cotton t-shirt or microfibre towel to gently squeeze out water. Diffuse on low or air-dry.",
      "Refresh curls on day two and three with a spray bottle of water and a little leave-in. Avoid touching dry curls — that causes frizz. Sleep on a silk pillowcase to reduce friction.",
      "Most importantly, get a cut specifically for curls. A dry cut, curled-by-curled, lets your stylist see each curl's natural pattern and shape your hair accordingly. Book with a curl-trained stylist every 10–12 weeks.",
    ],
  },
  {
    slug: "festival-beauty-tips",
    title: "Festival-Proof Beauty: Looks That Last All Night",
    excerpt: "From sweat-proof makeup to quick touch-ups, here's how to stay radiant through every festival celebration.",
    category: "Trends",
    author: "Kavya Reddy",
    date: "Oct 20, 2025",
    readTime: "5 min read",
    imageKey: "galleryMakeup",
    imageIndex: 0,
    tags: ["Makeup", "Festival", "Long-wear"],
    content: [
      "Festival season means long hours, dancing and cameras — your beauty look needs to keep up. Here are our pro tips for festival-proof makeup.",
      "Start with a mattifying primer on the T-zone and a hydrating one on the cheeks. This balances oil control with a natural glow. Use a long-wear foundation and set with a thin layer of translucent powder only where you shine.",
      "For eyes, use a cream shadow as a base, then layer powder shadow on top — this doubles the wear. Waterproof mascara and liner are non-negotiable. Finish with a setting spray.",
      "Carry a small touch-up kit: blotting papers, a mini powder, your lipstick. Blot first, then powder — never powder over sweat, or you'll get a cakey finish.",
      "For hair, prep with a texturising spray so styles hold longer. An updo or half-up style survives dancing better than loose hair. Finish with a flexible-hold hairspray.",
      "Most importantly, hydrate from within. Drink water through the day — dehydrated skin looks dull no matter how good the makeup. Book a hydrating facial a few days before for that lit-from-within glow.",
    ],
  },
  {
    slug: "hair-fall-solutions",
    title: "Hair Fall: What Actually Works",
    excerpt: "Stress, diet, hormones and scalp health all play a role. Here's an honest, expert guide to reducing hair fall.",
    category: "Hair Care",
    author: "Rohan Kapoor",
    date: "Jul 15, 2025",
    readTime: "8 min read",
    imageKey: "blogHair",
    imageIndex: 0,
    tags: ["Hair Fall", "Scalp Care", "Wellness"],
    content: [
      "Hair fall is one of the most common concerns we hear — and one of the most misunderstood. First, some context: losing 50–100 hairs a day is normal. Noticeable thinning or clumps in the drain is not, and deserves attention.",
      "The causes are varied. Stress, post-COVID shedding, thyroid imbalance, iron or vitamin D deficiency, post-pregnancy hormones and harsh styling can all trigger fall. Identify the trigger and you're halfway to a solution.",
      "Start with the basics: a balanced diet with enough protein, iron and biotin. Stay hydrated. Manage stress with sleep and movement. These alone can reduce fall within 3–4 months.",
      "Scalp health matters enormously. A monthly hair spa improves circulation and removes buildup. Use a gentle, sulphate-free shampoo. Avoid tight hairstyles that pull on the roots.",
      "If fall persists beyond three months despite good habits, see a dermatologist. Clinical causes like androgenetic alopecia need medical treatment, not salon care alone. We're happy to refer trusted specialists.",
    ],
  },
];

/* ============================================================
   FAQ (general)
   ============================================================ */
export interface Faq {
  q: string;
  a: string;
  category: string;
}

export const faqs: Faq[] = [
  {
    category: "Booking",
    q: "How do I book an appointment?",
    a: "You can book online through our website, call us at +91 80 4567 8900, or WhatsApp +91 98765 43210. We recommend online booking for the fastest confirmation and to see real-time stylist availability.",
  },
  {
    category: "Booking",
    q: "Can I choose my stylist?",
    a: "Absolutely. You can pick any stylist based on their expertise, or let us recommend one for your service. Senior stylists and our Creative Director are in higher demand, so we recommend booking 1–2 weeks ahead.",
  },
  {
    category: "Booking",
    q: "Do you accept walk-ins?",
    a: "We do, subject to stylist availability. To avoid a wait, we always recommend booking ahead, especially on weekends and evenings.",
  },
  {
    category: "Pricing",
    q: "Are the prices on the website final?",
    a: "Prices shown are starting prices and vary by hair length, density and stylist seniority. Your stylist will confirm the exact price after a free consultation before beginning any service.",
  },
  {
    category: "Pricing",
    q: "Do you offer student discounts?",
    a: "Yes — show a valid student ID Monday to Thursday and get 15% off haircuts, hair spa and nail services. See our Offers page for current promotions.",
  },
  {
    category: "Pricing",
    q: "What payment methods do you accept?",
    a: "We accept cash, all major cards, UPI (Google Pay, PhonePe, Paytm) and bank transfers. Gift cards are available in any denomination.",
  },
  {
    category: "Cancellation",
    q: "What is your cancellation policy?",
    a: "We kindly ask for 4 hours' notice to cancel or reschedule. Repeated no-shows may require a deposit for future bookings. Bridal bookings have a separate policy shared at the time of booking.",
  },
  {
    category: "Cancellation",
    q: "Can I reschedule my appointment?",
    a: "Yes, free of charge with 4 hours' notice. Just call, WhatsApp or use the link in your confirmation message.",
  },
  {
    category: "Services",
    q: "Are your products safe for sensitive skin?",
    a: "We use premium, salon-grade products and offer sensitive-skin alternatives for every service. Please inform your stylist of any allergies during consultation.",
  },
  {
    category: "Services",
    q: "Do you offer services for kids?",
    a: "Yes! We have a dedicated kids' haircut service for children aged 2–10, with patient stylists and a kid-friendly chair. We also offer gentle threading for teens.",
  },
  {
    category: "Services",
    q: "Do you provide bridal services at home or venue?",
    a: "Yes. Our bridal team travels across Bengaluru for weddings and related functions. Outstation travel is available on request — please mention this when booking.",
  },
  {
    category: "Hygiene",
    q: "What hygiene measures do you follow?",
    a: "All tools are sanitised in a UV steriliser between clients. Towels are single-use and laundered at 90°C. Wax is single-use, and nail tools are either disposable or autoclaved. Your safety is non-negotiable.",
  },
];

/* ============================================================
   ABOUT — values, certifications, awards, brands
   ============================================================ */
export const salonValues = [
  { title: "Care First", description: "Every service starts with a consultation. We listen, then we style." },
  { title: "Honest Pricing", description: "Transparent pricing with no surprises. You approve before we begin." },
  { title: "Hygiene, Always", description: "Single-use tools, UV-sterilised equipment and 90°C-laundered towels." },
  { title: "Continuous Learning", description: "Our stylists train every quarter with global brands." },
];

export const certifications = [
  "L'Oréal Professionnel Partner Salon",
  "Wella Master Studio",
  "Kérastase Preferred Salon",
  "CIDESCO Accredited Skin Clinic",
  "Dermalogica Skin Bar Partner",
];

export const awards = [
  { year: "2024", title: "Best Salon in Indiranagar — Bengaluru Beauty Awards" },
  { year: "2023", title: "Bridal Artist of the Year (Kavya Reddy) — Vogue India" },
  { year: "2022", title: "Top 10 Salons in Bangalore — Wellness Mirror" },
  { year: "2021", title: "Colour Salon of the Year — L'Oréal Trophy" },
];

export const brandsUsed = [
  "L'Oréal Professionnel",
  "Kérastase",
  "Wella Professionals",
  "Schwarzkopf BC",
  "Olaplex",
  "MAC Cosmetics",
  "Bobbi Brown",
  "Charlotte Tilbury",
  "Dermalogica",
  "OPI",
  "Forest Essentials",
  "Kama Ayurveda",
];

export const careers = [
  {
    title: "Senior Hair Stylist",
    location: "Indiranagar, Bengaluru",
    type: "Full-time",
    experience: "5+ years",
    description: "Lead a chair at Bangalore's most-loved salon. L'Oréal or Wella certification preferred. We offer the city's best commission structure and ongoing international training.",
  },
  {
    title: "Bridal Makeup Artist",
    location: "Indiranagar, Bengaluru",
    type: "Full-time / Freelance",
    experience: "3+ years",
    description: "Join Kavya's bridal team. Must have a strong portfolio of bridal and HD makeup. Wedding-season workload with premium compensation.",
  },
  {
    title: "Skin Therapist",
    location: "Indiranagar, Bengaluru",
    type: "Full-time",
    experience: "2+ years",
    description: "CIDESCO or Dermalogica certification preferred. Deliver facials, skin analysis and spa therapies to our discerning clientele.",
  },
  {
    title: "Salon Receptionist",
    location: "Indiranagar, Bengaluru",
    type: "Full-time",
    experience: "1+ years",
    description: "Be the warm first impression of Lumière. Manage bookings, greet clients and keep the front-of-house running smoothly.",
  },
];
