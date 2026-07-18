export interface Chakra {
  name: string;
  sanskrit: string;
  color: string;
  location: string;
  meaning: string;
  blockage: string[];
  healing: string[];
  meditation: string;
  oils: string[];
  perfume: string;
  mantra: string;
}
export const chakras: Chakra[] = [
  { name: "Root Chakra", sanskrit: "Muladhara", color: "Red", location: "Base of spine", meaning: "Grounding, safety, survival, belonging.", blockage: ["Anxiety", "Financial fear", "Instability", "Lower back pain"], healing: ["Walk barefoot on earth", "Root vegetables", "Red gemstones", "Grounding yoga"], meditation: "Sit on the earth. Visualise a red lotus at the base of the spine growing roots deep into the ground.", oils: ["Vetiver", "Patchouli", "Cedarwood"], perfume: "Saturn Silence — Vetiver Oud", mantra: "LAM (108×)" },
  { name: "Sacral Chakra", sanskrit: "Svadhisthana", color: "Orange", location: "Below the navel", meaning: "Creativity, sensuality, emotion and flow.", blockage: ["Creative blocks", "Sexual issues", "Emotional numbness"], healing: ["Dance, swim, water rituals", "Orange foods", "Hip opening yoga"], meditation: "Place hands on the lower belly. Breathe warm orange light into the sacral centre.", oils: ["Ylang Ylang", "Sandalwood", "Orange Blossom"], perfume: "Venus Bloom — Rose Attar", mantra: "VAM (108×)" },
  { name: "Solar Plexus", sanskrit: "Manipura", color: "Yellow / Gold", location: "Upper stomach", meaning: "Willpower, confidence, radiance, self-worth.", blockage: ["Low confidence", "Digestion issues", "Anger", "Control issues"], healing: ["Sun-gazing at dawn", "Kapalabhati breath", "Yellow foods"], meditation: "Visualise a golden sun spinning at the navel, filling every cell with light.", oils: ["Ginger", "Bergamot", "Frankincense"], perfume: "Sun King — Amber Oud", mantra: "RAM (108×)" },
  { name: "Heart Chakra", sanskrit: "Anahata", color: "Emerald Green", location: "Centre of chest", meaning: "Love, compassion, forgiveness, connection.", blockage: ["Grief", "Loneliness", "Codependency", "Heart tension"], healing: ["Green foods", "Rose oil anointing", "Loving-kindness meditation"], meditation: "Hands on the heart, breathe in love, exhale forgiveness. Twelve deep breaths.", oils: ["Rose", "Geranium", "Neroli"], perfume: "Venus Bloom — Rose Attar", mantra: "YAM (108×)" },
  { name: "Throat Chakra", sanskrit: "Vishuddha", color: "Sky Blue", location: "Throat", meaning: "Voice, truth, expression, listening.", blockage: ["Fear of speaking", "Sore throat", "Thyroid issues", "Held-back truth"], healing: ["Chant, sing, journal", "Blue foods & waters", "Neck yoga"], meditation: "Chant OM aloud seven times while imagining a sky-blue light in the throat.", oils: ["Peppermint", "Eucalyptus", "Chamomile"], perfume: "Mercury Whisper — Citrus Oud", mantra: "HAM (108×)" },
  { name: "Third Eye", sanskrit: "Ajna", color: "Indigo", location: "Between brows", meaning: "Intuition, inner sight, clarity, wisdom.", blockage: ["Confusion", "Headaches", "Poor intuition", "Cynicism"], healing: ["Trataka candle-gazing", "Ajna breathwork", "Indigo cloth"], meditation: "Gaze softly at a candle flame for 3 minutes, then close eyes and watch the after-image.", oils: ["Lavender", "Frankincense", "Sandalwood"], perfume: "Neptune Dream — Lotus Attar", mantra: "OM / AUM (108×)" },
  { name: "Crown Chakra", sanskrit: "Sahasrara", color: "Violet / White", location: "Top of head", meaning: "Divine union, enlightenment, cosmic consciousness.", blockage: ["Spiritual disconnection", "Depression", "Loss of purpose"], healing: ["Silent meditation", "Fasting", "Prayer, mantra japa"], meditation: "Sit in stillness. Visualise a violet lotus opening at the crown, drinking starlight.", oils: ["Lotus", "Frankincense", "Myrrh"], perfume: "Jupiter Gold — Amber Wood", mantra: "Silence · AUM · Silence" },
];