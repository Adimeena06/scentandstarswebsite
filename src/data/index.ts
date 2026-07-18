export interface Remedy { title: string; desc: string; perfume: string; icon: string; }
export const remedies: Remedy[] = [
  { title: "Love Remedy", desc: "Attract magnetic, soulful love and heal the heart chakra.", perfume: "Venus  — Rose Attar", icon: "❤" },
  { title: "Marriage Remedy", desc: "Dissolve Manglik / delay doshas and invite harmonious union.", perfume: "Venus  — Rose Attar", icon: "∞" },
  { title: "Career Remedy", desc: "Awaken solar authority for promotions, recognition and success.", perfume: "Sun  — Amber Oud", icon: "☉" },
  { title: "Business Growth", desc: "Jupiter's blessings for expansion, wisdom and prosperity.", perfume: "Jupiter — Amber Wood", icon: "♃" },
  { title: "Money Attraction", desc: "Kubera activation — magnetise abundance and steady inflow.", perfume: "Jupiter— Amber Wood", icon: "$" },
  { title: "Confidence", desc: "Ignite solar plexus radiance and warrior's courage.", perfume: "Mars — Warrior's Musk", icon: "⚔" },
  { title: "Health", desc: "Balance vata, pitta, kapha and restore vitality.", perfume: "Sacred Sage — Green Attar", icon: "☤" },
  { title: "Spiritual Growth", desc: "Awaken third eye and crown for higher wisdom.", perfume: "Neptune  — Lotus Attar", icon: "☾" },
  { title: "Protection", desc: "Shield against nazar, negative energies and psychic drain.", perfume: "Saturn  — Vetiver planet", icon: "☬" },
  { title: "Peace", desc: "Calm the mind, cool Mars-Rahu unrest, deepen sleep.", perfume: "Moon — Jasmine Moon", icon: "☽" },
  { title: "Success", desc: "Align all nine planets to walk the winner's path.", perfume: "Sun — Amber Oud", icon: "★" },
  { title: "Manifestation", desc: "Anchor intention through breath, mantra and sacred scent.", perfume: "Neptune — Lotus Attar", icon: "✧" },
];

export interface Gemstone { name: string; benefit: string; planet: string; zodiac: string; chakra: string; perfume: string; }
export const gemstones: Gemstone[] = [
  { name: "Ruby", benefit: "Confidence, leadership, radiant vitality, blood circulation.", planet: "Sun", zodiac: "Leo", chakra: "Solar Plexus", perfume: "Sun  — Amber Oud" },
  { name: "Pearl", benefit: "Emotional peace, intuition, calm mind, feminine grace.", planet: "Moon", zodiac: "Cancer", chakra: "Sacral & Heart", perfume: "Lunar  — Jasmine Moon" },
  { name: "Red Coral", benefit: "Courage, protection, stamina, victory over enemies.", planet: "Mars", zodiac: "Aries · Scorpio", chakra: "Root", perfume: "Mars  — Warrior's Musk" },
  { name: "Emerald", benefit: "Intellect, communication, business acumen, healing.", planet: "Mercury", zodiac: "Gemini · Virgo", chakra: "Heart", perfume: "Mercury  — Citrus Oud" },
  { name: "Yellow Sapphire", benefit: "Wisdom, marriage, prosperity, dharma.", planet: "Jupiter", zodiac: "Sagittarius · Pisces", chakra: "Crown", perfume: "Jupiter — Amber Wood" },
  { name: "Diamond", benefit: "Love, luxury, romance, artistic mastery.", planet: "Venus", zodiac: "Taurus · Libra", chakra: "Heart", perfume: "Venus  — Rose Attar" },
  { name: "Blue Sapphire", benefit: "Discipline, karma release, sudden success.", planet: "Saturn", zodiac: "Capricorn · Aquarius", chakra: "Third Eye", perfume: "Saturn  — Vetiver Oud" },
  { name: "Hessonite (Gomed)", benefit: "Clarity, foreign gain, protection from Rahu.", planet: "Rahu", zodiac: "Aquarius", chakra: "Third Eye", perfume: "Uranus  — Blue Musk" },
  { name: "Cat's Eye", benefit: "Detachment, spiritual insight, guards against Ketu.", planet: "Ketu", zodiac: "Pisces", chakra: "Crown", perfume: "Neptune  — Lotus Attar" },
  { name: "Moonstone", benefit: "Feminine energy, emotional healing, moon-magic.", planet: "Moon", zodiac: "Cancer", chakra: "Sacral", perfume: "Lunar Veil —  Moon" },
  { name: "Amethyst", benefit: "Meditation, third-eye opening, sobriety, calm.", planet: "Saturn / Jupiter", zodiac: "Aquarius · Pisces", chakra: "Crown", perfume: "Neptune  — Lotus Attar" },
  { name: "Rose Quartz", benefit: "Self-love, heart healing, attraction of love.", planet: "Venus", zodiac: "Taurus · Libra", chakra: "Heart", perfume: "Venus  — Rose Attar" },
];

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  price: string;
  category: string;
  image: string;
  benefits: string[];
  notes: string[];
}
export const products: Product[] = [
  {
    slug: "Sun",
    name: "Sun",
    tagline: "Amber Oud · For Leadership & Fame",
    price: "₹999",
    category: "Career",
    image: "/images/sun.jpg",
    benefits: [
      "Awakens solar confidence",
      "Boosts career authority",
      "Radiant charisma",
    ],
    notes: ["Amber", "Oud", "Saffron", "Cinnamon"],
  },

  {
    slug: "Moon",
    name: "Moon",
    tagline: "Jasmine Moon · For Peace & Intuition",
    price: "₹999",
    category: "Health",
    image: "/images/moon.jpg",
    benefits: [
      "Calms the anxious mind",
      "Deepens sleep",
      "Awakens intuition",
    ],
    notes: ["Night Jasmine", "White Lotus", "Sandalwood"],
  },

  {
    slug: "Mars",
    name: "Mars",
    tagline: "Warrior's Musk · For Courage & Victory",
    price: "₹999",
    category: "Career",
    image: "/images/mars.jpg",
    benefits: [
      "Fuels courage",
      "Ignites solar power",
      "Grants victory",
    ],
    notes: ["Black Pepper", "Ginger", "Red Musk", "Leather"],
  },

  {
    slug: "Venus",
    name: "Venus",
    tagline: "Rose Attar · For Love & Marriage",
    price: "₹999",
    category: "Love",
    image: "/images/venus.jpg",
    benefits: [
      "Attracts soulful love",
      "Heals the heart chakra",
      "Blesses marriage",
    ],
    notes: ["Bulgarian Rose", "Neroli", "Musk"],
  },

  {
    slug: "Mercury",
    name: "Mercury",
    tagline: "Citrus Oud · For Wit & Communication",
    price: "₹999",
    category: "Career",
    image: "/images/mercury.jpg",
    benefits: [
      "Sharpens the intellect",
      "Refines speech",
      "Business acumen",
    ],
    notes: ["Bergamot", "Peppermint", "Green Tea", "Oud"],
  },

  {
    slug: "Jupiter",
    name: "Jupiter",
    tagline: "Amber Wood · For Wealth & Wisdom",
    price: "₹999",
    category: "Wealth",
    image: "/images/jupiter.jpg",
    benefits: [
      "Attracts abundance",
      "Grants wisdom",
      "Blesses dharma",
    ],
    notes: ["Amber", "Cedarwood", "Frankincense", "Turmeric"],
  },

  {
    slug: "Saturn",
    name: "Saturn",
    tagline: "Vetiver Oud · For Discipline & Protection",
    price: "₹999",
    category: "Protection",
    image: "/images/saturn.jpg",
    benefits: [
      "Karmic release",
      "Deep protection",
      "Discipline",
    ],
    notes: ["Vetiver", "Oud", "Cypress", "Oakmoss"],
  },

  {
    slug: "Uranus",
    name: "Uranus",
    tagline: "Blue Musk · For Vision & Innovation",
    price: "₹999",
    category: "Luxury Collection",
    image: "/images/uranus.jpg",
    benefits: [
      "Awakens intuition",
      "Fuels innovation",
      "Protection from Rahu",
    ],
    notes: ["Blue Musk", "Iris", "Silver Amber"],
  },

  {
    slug: "Neptune",
    name: "Neptune",
    tagline: "Lotus Attar · For Spirit & Manifestation",
    price: "₹999",
    category: "Luxury Collection",
    image: "/images/neptune.jpg",
    benefits: [
      "Opens third eye",
      "Deepens meditation",
      "Manifests dreams",
    ],
    notes: ["Sacred Lotus", "Sandalwood", "Myrrh", "Jasmine"],
  },

  {
    slug: "Pluto",
    name: "Pluto",
    tagline: "Black Oud · For Transformation",
    price: "₹999",
    category: "Luxury Collection",
    image: "/images/pluto.jpg",
    benefits: [
      "Deep transformation",
      "Magnetism",
      "Shadow work",
    ],
    notes: ["Black Oud", "Patchouli", "Myrrh", "Clove"],
  },

  

  {
    slug: "Constellation-gift-set",
    name: "Constellation Gift Set",
    tagline: "Three Signature Attars · Boxed in Velvet",
    price: "₹4,999",
    category: "Gift Sets",
    image: "/images/gift.jpg",
    benefits: [
      "Curated trio for any zodiac",
      "Velvet gift box",
      "Handwritten card",
    ],
    notes: ["Three Custom Selected Attars"],
  },

 {
  slug: "money-power",
  name: "Money Power",
  tagline: "Royal Oud Attar · For Wealth & Success",
  price: "₹999",
  category: "Luxury Collection",
  category: "Wealth",
  image: "/images/moneypower.jpg",
  benefits: [
    "Attracts abundance",
    "Boosts confidence",
    "Enhances prosperity",
  ],
  notes: [
    "Royal Oud",
    "Saffron",
    "Amber",
    "Musk",
  ],
},

{
  slug: "quiet-focus",
  name: "Quiet Focus",
  tagline: "Blue Lotus Attar · For Clarity & Concentration",
  price: "₹999",
  category: "Spritual series",
  image: "/images/QUIET-FOCUS.jpg",
  benefits: [
    "Enhances concentration",
    "Calms the mind",
    "Improves mental clarity",
  ],
  notes: [
    "Blue Lotus",
    "Sandalwood",
    "Vetiver",
    "White Musk",
  ],
},

{
  slug: "Fana",
  name: "Fana",
  tagline: "Mystic Rose Oud Attar · For Divine Love & Spiritual Union",
  price: "₹999",
  category: "Spritual series",
  image: "/images/FANA.jpg",
  benefits: [
    "Deepens spiritual connection",
    "Opens the heart",
    "Promotes inner peace",
  ],
  notes: [
    "Rose",
    "Royal Oud",
    "Amber",
    "White Musk",
  ],
},

{
  slug: "ishq-e-haqiqi",
  name: "Ishq-e-Haqiqi",
  tagline: "Sacred Rose Oud Attar · For Divine Love & Union with the Beloved",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/ishq-e-haqiq.jpg",
  benefits: [
    "Deepens divine love",
    "Elevates spiritual consciousness",
    "Opens the heart to unconditional love",
  ],
  notes: [
    "Damask Rose",
    "Royal Oud",
    "Sandalwood",
    "White Musk",
  ],
},

{
  slug: "poetic",
  name: "Poetic",
  tagline: "Blue Lotus Attar · For Creativity & Inspiration",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/poetic.jpg",
  benefits: [
    "Inspires creativity",
    "Enhances imagination",
    "Encourages self-expression",
  ],
  notes: [
    "Blue Lotus",
    "Iris",
    "Sandalwood",
    "White Musk",
  ],
},

{
  slug: "tariqa",
  name: "Tariqa",
  tagline: "Sacred Sandal Attar · For Spiritual Discipline & Divine Guidance",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/TARIQUA.jpg",
  benefits: [
    "Strengthens spiritual discipline",
    "Brings inner clarity",
    "Supports remembrance of the Divine",
  ],
  notes: [
    "Indian Sandalwood",
    "Frankincense",
    "Myrrh",
    "White Musk",
  ],
},

{
  slug: "zikr",
  name: "Zikr",
  tagline: "Sacred Frankincense Attar · For Remembrance & Inner Peace",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/zikr.jpg",
  benefits: [
    "Deepens remembrance of the Divine",
    "Brings inner peace",
    "Enhances meditation and prayer",
  ],
  notes: [
    "Frankincense",
    "Myrrh",
    "Sandalwood",
    "White Musk",
  ],
},

{
  slug: "clarity-focus",
  name: "Clarity & Focus",
  tagline: "Vetiver Attar · For Mental Clarity & Concentration",
  price: "₹999",
  category: "Career",
  image: "/images/clarity and focus.jpg",
  benefits: [
    "Sharpens focus",
    "Improves concentration",
    "Enhances productivity",
  ],
  notes: [
    "Vetiver",
    "Sandalwood",
    "Bergamot",
    "White Musk",
  ],
},

{
  slug: "confidence",
  name: "Confidence",
  tagline: "Royal Oud Attar · For Confidence & Leadership",
  price: "₹999",
  category: "Career",
  image: "/images/confidence.jpg",
  benefits: [
    "Boosts confidence",
    "Enhances charisma",
    "Supports leadership",
  ],
  notes: [
    "Royal Oud",
    "Amber",
    "Saffron",
    "Musk",
  ],
},

{
  slug: "emotions-joy",
  name: "Emotions & Joy",
  tagline: "Citrus Blossom Attar · For Happiness & Emotional Balance",
  price: "₹999",
  category: "Love",
  image: "/images/emotionsl joy.jpg",
  benefits: [
    "Lifts mood",
    "Promotes joy",
    "Balances emotions",
  ],
  notes: [
    "Orange Blossom",
    "Jasmine",
    "Vanilla",
    "White Musk",
  ],
},

{
  slug: "festivals",
  name: "Festivals",
  tagline: "Celebration Attar · For Auspicious Occasions",
  price: "₹999",
  category: "Luxury Collection",
  image: "/images/festivals.jpg",
  benefits: [
    "Creates a festive aura",
    "Long-lasting fragrance",
    "Perfect for celebrations",
  ],
  notes: [
    "Rose",
    "Saffron",
    "Oud",
    "Amber",
  ],
},


{
  slug: "gym-yoga",
  name: "Gym & Yoga",
  tagline: "Fresh Herbal Attar · For Energy & Wellness",
  price: "₹999",
  category: "Health",
  image: "/images/GYM-YOGA.jpg",
  benefits: [
    "Boosts energy",
    "Refreshes the mind",
    "Supports wellness",
  ],
  notes: [
    "Mint",
    "Eucalyptus",
    "Vetiver",
    "White Musk",
  ],
},


{
  slug: "intellectual",
  name: "Intellectual",
  tagline: "Blue Lotus Attar · For Wisdom & Learning",
  price: "₹999",
  category: "Career",
  image: "/images/intellectual.jpg",
  benefits: [
    "Enhances learning",
    "Improves memory",
    "Supports deep thinking",
  ],
  notes: [
    "Blue Lotus",
    "Iris",
    "Sandalwood",
    "White Musk",
  ],
},

{
  slug: "professional-setting",
  name: "Professional Setting",
  tagline: "Elegant Oud Attar · For Workplace Success",
  price: "₹999",
  category: "Career",
  image: "/images/PROFESSIONAL-SETTING.jpg",
  benefits: [
    "Creates a professional presence",
    "Boosts confidence",
    "Leaves a refined impression",
  ],
  notes: [
    "Oud",
    "Cedarwood",
    "Amber",
    "Musk",
  ],
},


{
  slug: "pure-awareness",
  name: "Pure Awareness",
  tagline: "Sacred Sandal Attar · For Mindfulness & Presence",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/PURE-AWARENESS.jpg",
  benefits: [
    "Enhances mindfulness",
    "Brings inner peace",
    "Promotes self-awareness",
  ],
  notes: [
    "Sandalwood",
    "Frankincense",
    "Myrrh",
    "White Musk",
  ],
},


{
  slug: "stress-relief",
  name: "Stress Relief",
  tagline: "Lavender Attar · For Relaxation & Peace",
  price: "₹999",
  category: "Health",
  image: "/images/stress.jpg",
  benefits: [
    "Reduces stress",
    "Promotes relaxation",
    "Supports restful sleep",
  ],
  notes: [
    "Lavender",
    "Chamomile",
    "Sandalwood",
    "White Musk",
  ],
},

{
  slug: "universal-connection",
  name: "Universal Connection",
  tagline: "Cosmic Lotus Attar · For Spiritual Harmony",
  price: "₹999",
  category: "Spiritual series",
  image: "/images/universe-cosmos.jpg",
  benefits: [
    "Strengthens spiritual connection",
    "Promotes inner harmony",
    "Supports meditation",
  ],
  notes: [
    "Lotus",
    "Frankincense",
    "Sandalwood",
    "White Musk",
  ],
},


];

export const testimonials = [
  { name: "Aditi S.", location: "Mumbai", text: "Venus Bloom quite literally changed my marriage. I feel radiant, seen and adored again — my husband asks what perfume I'm wearing every day." },
  { name: "Rohan K.", location: "Bengaluru", text: "The reading said my Sun was weak. Six months into wearing Sun King, I've been promoted twice and my confidence has never been higher." },
  { name: "Meher J.", location: "Delhi", text: "I've never owned a perfume this luxurious. It smells like starlight. And my anxiety has genuinely reduced with the Lunar Veil ritual." },
  { name: "Priya R.", location: "Pune", text: "The consultation was pure clarity. Every remedy she gave me — the perfume, the mantra, the gemstone — has been working like magic." },
];

export const blogPosts = [
  { slug: "why-oil-perfumes-are-sacred", title: "Why Oil-Based Perfumes Are Sacred", category: "Perfume", excerpt: "Attars have anchored royalty, saints and lovers for centuries. Here is why oil carries scent — and intention — differently.", date: "Nov 12, 2025" },
  { slug: "rahu-ketu-transit-2026", title: "Rahu-Ketu Transit 2026 — What You Must Know", category: "Astrology", excerpt: "The shadow planets shift signs and stir your karmic axis. Rituals, perfumes and protections for each rashi.", date: "Nov 3, 2025" },
  { slug: "mulank-and-your-love-life", title: "Your Mulank and Your Love Life", category: "Numerology", excerpt: "Numbers speak the language of the soul. Discover how your birth-date root number shapes attraction, marriage and heartbreak.", date: "Oct 22, 2025" },
  { slug: "chakra-scent-map", title: "The Chakra Scent Map", category: "Chakra", excerpt: "Every chakra sings on a distinct frequency of fragrance. Learn which oil unlocks which centre.", date: "Oct 14, 2025" },
  { slug: "neelam-blue-sapphire-truth", title: "Blue Sapphire — Blessing or Burden?", category: "Gemstones", excerpt: "The most powerful and dangerous gem in Vedic astrology. Who should wear it, and who should not.", date: "Oct 1, 2025" },
  { slug: "vastu-fragrance-home", title: "Vastu Fragrance — Perfuming Your Home", category: "Vastu", excerpt: "Direction-wise scent placements to invite Lakshmi, cleanse Rahu and calm Saturn.", date: "Sep 19, 2025" },
];