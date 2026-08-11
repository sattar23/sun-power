export interface Product {
  id: string;
  name: string;
  category: 'pods' | 'liquid' | 'delicate' | 'stain' | 'dish' | 'softener';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  loads: number;
  description: string;
  highlights: string[];
  ingredients: string[];
  usageGuide: string;
  image: string;
  badge?: string;
  inStock: boolean;
  ecoSavings: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'sunpower-bio-pods-ultra',
    name: 'Sun Power Bio-Pods™ Ultra Clean',
    category: 'pods',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.9,
    reviewsCount: 1420,
    loads: 60,
    description: '100% dissolvable plant & solar-powered bio-enzyme laundry pods. Engineered to eliminate stubborn stains even in 30°C cold water cycles while keeping colors radiant.',
    highlights: [
      '6-Enzyme Stain Targeted Action',
      '100% Zero-Plastic Compostable Packaging',
      'Effective in Cold Water (saves 70% energy)',
      'Free from Phosphates, Chlorine & Dyes'
    ],
    ingredients: [
      'Plant-Derived Surfactants (Coconut oil based)',
      'Bio-Enzymes (Protease, Amylase, Lipase, Cellulase)',
      'Natural Essential Oils (Lavender & Bergamot)',
      'Water-Soluble Polyvinyl Alcohol Film'
    ],
    usageGuide: 'Place 1 pod directly into the wash drum before adding clothes. Use 2 pods for heavily soiled or extra-large loads (>8kg).',
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    badge: 'Bestseller',
    inStock: true,
    ecoSavings: 'Saves 2.4 Plastic Bottles & 75% Water Weight'
  },
  {
    id: 'sunpower-ocean-fresh-liquid',
    name: 'Sun Power™ Ocean Breeze Liquid Concentrate',
    category: 'liquid',
    price: 19.99,
    originalPrice: 22.99,
    rating: 4.8,
    reviewsCount: 980,
    loads: 80,
    description: 'Ultra-concentrated liquid detergent with active ocean minerals. 3x more concentrated than standard liquids, reducing carbon shipping footprint by 65%.',
    highlights: [
      '80 Full Loads per Compact Aluminium Bottle',
      'Infused with Natural Botanical Sea Minerals',
      'Prevents Fabric Pilling & Color Bleeding',
      'Infinitely Recyclable Aluminum Container'
    ],
    ingredients: [
      'Sodium Lauryl Sulfate (derived from Sustainable Palm Kernel)',
      'Purified Water with Ocean Mineral Extract',
      'Citric Acid (natural pH balancer)',
      'Organic Eucalyptus Oil'
    ],
    usageGuide: 'Use cap measure line 1 (15ml) for standard load. Line 2 (25ml) for heavy duty loads. Suitable for high-efficiency (HE) machines.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    badge: 'Eco Champion',
    inStock: true,
    ecoSavings: '100% Recyclable Aluminum Container'
  },
  {
    id: 'sunpower-sensitive-care',
    name: 'Sun Power Sensitive Pure™ Unscented Pods',
    category: 'pods',
    price: 26.99,
    rating: 4.95,
    reviewsCount: 760,
    loads: 60,
    description: 'Dermatologist tested and approved hypoallergenic detergent. Specially formulated for newborns, sensitive skin, eczema, and allergy sufferers.',
    highlights: [
      'National Eczema Association Seal',
      '0% Fragrance, 0% Dyes, 0% Optical Brighteners',
      'Enriched with Soothing Organic Aloe Vera Extract',
      'Rinses 100% Clean Without Residue'
    ],
    ingredients: [
      'Non-ionic Coconut Surfactants',
      'Organic Aloe Barbadensis Leaf Extract',
      'Sodium Carbonate (Washing Soda)',
      'Natural Water Conditioners'
    ],
    usageGuide: 'Toss 1 pod in drum for normal loads. Safe for baby clothes, cloth diapers, and intimates.',
    image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=800&q=80',
    badge: 'Dermatologist Approved',
    inStock: true,
    ecoSavings: 'Zero Fragrance Toxins'
  },
  {
    id: 'bio-enzyme-stain-eraser',
    name: 'StainBlast Pro™ Bio-Enzyme Spray',
    category: 'stain',
    price: 14.99,
    originalPrice: 17.99,
    rating: 4.9,
    reviewsCount: 2150,
    loads: 120,
    description: 'Targeted spot treatment spray that breaks down wine, coffee, blood, grease, and grass stains at a molecular level in 5 minutes.',
    highlights: [
      'Instant Action on Set-In Stains',
      'Color-Safe on All Washable Fabrics',
      'Precision Dual-Mist Trigger Spray',
      'Biodegradable Multi-Enzyme Matrix'
    ],
    ingredients: [
      'Enzyme Blend (Protease, Lipase, Amylase, Pectate Lyase)',
      'Plant-based Solubilizers',
      'Filtered Water',
      'Preservative (Biodegradable Benzisothiazolinone <0.01%)'
    ],
    usageGuide: 'Spray directly onto stain, rub fabric together gently, wait 5 minutes, then wash normally.',
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80',
    badge: 'Must Have',
    inStock: true,
    ecoSavings: 'Saves Stained Clothes From Landfills'
  },
  {
    id: 'sunpower-delicate-silk-wash',
    name: 'Sun Power Silk Care & Wool Elixir',
    category: 'delicate',
    price: 21.99,
    rating: 4.85,
    reviewsCount: 430,
    loads: 50,
    description: 'pH-neutral luxurious liquid wash crafted for cashmere, fine wool, silk, activewear, and lace. Protects natural keratin fibers.',
    highlights: [
      'pH Balanced (6.5 - 7.5) Soft Guard',
      'No Enzymes that Degrade Natural Wool Proteins',
      'Infused with White Tea & French Lavender Extract',
      'Prevents Shrinking & Maintains Shape'
    ],
    ingredients: [
      'Gentle Plant Glucosides',
      'Natural Silk Amino Acids',
      'Organic Chamomile Extract',
      'Pure Essential Lavender Distillate'
    ],
    usageGuide: 'For hand washing: 1 tablespoon in 5L cool water. Soak for 10 min. For machine: use Delicate cycle.',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80',
    badge: 'Luxury Care',
    inStock: true,
    ecoSavings: 'Protects High-Value Garments'
  },
  {
    id: 'eco-sparkle-dish-concentrate',
    name: 'Sun Power EcoSparkle™ Dish Gel',
    category: 'dish',
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.75,
    reviewsCount: 890,
    loads: 150,
    description: 'Cut through baked-on grease effortlessly while keeping hands silky soft. Formulated with organic citrus power and soothing botanical extracts.',
    highlights: [
      'Cuts Baked-On Grease 2x Faster',
      'Gentle on Hands with Vitamin E',
      'Sparkling Streak-Free Glass Rinse',
      'Refillable Glass Bottle Option Available'
    ],
    ingredients: [
      'Citrus Limon (Lemon) Peel Oil',
      'Lauryl Glucoside (Corn derived)',
      'Vegetable Glycerin & Tocopherol (Vitamin E)',
      'Sea Salt'
    ],
    usageGuide: 'Squirt a small drop directly onto sponge or sink full of warm water. A little goes a long way!',
    image: 'https://images.unsplash.com/photo-1585842378054-ee2e52f94ba2?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Rated',
    inStock: true,
    ecoSavings: 'Zero Synthetic Dyes'
  },
  {
    id: 'sunpower-fabric-conditioner',
    name: 'Sun Power Softening Elixir & Scent Booster',
    category: 'softener',
    price: 18.99,
    rating: 4.8,
    reviewsCount: 620,
    loads: 64,
    description: 'Plant-derived fabric conditioner that reduces static, eases ironing, and releases long-lasting natural blossom scent with every motion.',
    highlights: [
      'Plant-Derived Softening Agents (Cationic Sugar Derivatives)',
      'Reduces Static Cling & Wrinkles',
      'Breathable Moisture Wicking Maintenance',
      'Essential Oil Micro-encapsulation Tech'
    ],
    ingredients: [
      'Canola Oil Derived Softening Ester',
      'Organic Jasmine & Sandalwood Essential Oils',
      'Purified Spring Water',
      'Lactic Acid'
    ],
    usageGuide: 'Add 1 cap (25ml) into the fabric softener dispenser drawer of your washing machine.',
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    badge: 'Softness Booster',
    inStock: true,
    ecoSavings: 'Biodegradable Conditioning Compounds'
  },
  {
    id: 'sunpower-pro-wash',
    name: 'Sun Power Pro-Clean™ Athletic & Heavy Duty',
    category: 'liquid',
    price: 27.99,
    originalPrice: 32.99,
    rating: 4.92,
    reviewsCount: 510,
    loads: 75,
    description: 'Maximum-strength formula designed to eliminate deep sweat odors, athletic gear bacteria, mud, motor oil, and pet smells.',
    highlights: [
      'Odour-Neutralizing Zinc Complex',
      'Deep Fiber Penetration for Synthetic Gymwear',
      'Removes Stubborn Underarm Yellowing',
      'Effective on Workwear, Towels & Bedding'
    ],
    ingredients: [
      'Pro-Strength Bio-Enzyme Quad Blend',
      'Zinc Ricinoleate Odor Neutralizer',
      'Tea Tree & Peppermint Extract',
      'Plant Alcohol Solvents'
    ],
    usageGuide: 'Use 30ml for heavy workout gear or muddy clothes. Pre-soak option for severe odor elimination.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    badge: 'Pro Grade',
    inStock: true,
    ecoSavings: 'Restores Odor-Trapped Gymwear'
  }
];
