export interface StainRecipe {
  stainId: string;
  stainName: string;
  fabricId: string;
  fabricName: string;
  recommendedProduct: string;
  productId: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  waterTemp: string;
  steps: string[];
  proTip: string;
}

export const STAINS = [
  { id: 'coffee', name: 'Coffee & Tea', icon: '☕' },
  { id: 'wine', name: 'Red Wine', icon: '🍷' },
  { id: 'grease', name: 'Oil & Grease', icon: '🍕' },
  { id: 'grass', name: 'Grass & Mud', icon: '🌿' },
  { id: 'blood', name: 'Blood & Protein', icon: '🩸' },
  { id: 'ink', name: 'Ink & Makeup', icon: '💄' }
];

export const FABRICS = [
  { id: 'cotton', name: 'Cotton & Linen', icon: '👕' },
  { id: 'synthetic', name: 'Synthetic / Polyester', icon: '🏃' },
  { id: 'wool', name: 'Wool & Cashmere', icon: '🧶' },
  { id: 'silk', name: 'Silk & Delicates', icon: '👗' }
];

export function getStainSolution(stainId: string, fabricId: string): StainRecipe {
  const stainObj = STAINS.find(s => s.id === stainId) || STAINS[0];
  const fabricObj = FABRICS.find(f => f.id === fabricId) || FABRICS[0];

  if (stainId === 'wine') {
    if (fabricId === 'silk' || fabricId === 'wool') {
      return {
        stainId,
        stainName: stainObj.name,
        fabricId,
        fabricName: fabricObj.name,
        recommendedProduct: 'Sun Power Silk Care & Wool Elixir',
        productId: 'sunpower-delicate-silk-wash',
        difficulty: 'Challenging',
        waterTemp: 'Cool (20°C / 68°F)',
        steps: [
          'Blot excess liquid immediately with a clean dry microfiber towel. NEVER rub.',
          'Dampen stained area with cold water mixed with 1 tsp Sun Power Silk Care Elixir.',
          'Allow solution to sit for 10 minutes to break down tannins.',
          'Gently hand rinse in cool water until clear and flat dry.'
        ],
        proTip: 'Never use hot water on wine or tannin stains as high heat permanently sets the pigment into protein fibers.'
      };
    }
    return {
      stainId,
      stainName: stainObj.name,
      fabricId,
      fabricName: fabricObj.name,
      recommendedProduct: 'StainBlast Pro™ Bio-Enzyme Spray',
      productId: 'bio-enzyme-stain-eraser',
      difficulty: 'Moderate',
      waterTemp: 'Warm (30°C / 86°F)',
      steps: [
        'Blot excess red wine immediately using paper towels.',
        'Spray StainBlast Pro directly onto the stain until fully saturated.',
        'Wait 5 minutes for protease enzymes to encapsulate dye particles.',
        'Wash in machine with 1 Sun Power Bio-Pod on regular cycle.'
      ],
      proTip: 'Dousing red wine with table salt before spraying can draw liquid outward from cotton fibers.'
    };
  }

  if (stainId === 'grease') {
    return {
      stainId,
      stainName: stainObj.name,
      fabricId,
      fabricName: fabricObj.name,
      recommendedProduct: 'StainBlast Pro™ Bio-Enzyme Spray',
      productId: 'bio-enzyme-stain-eraser',
      difficulty: 'Moderate',
      waterTemp: 'Warm to Hot (40°C / 104°F)',
      steps: [
        'Sprinkle cornstarch or baking soda on the oil spot to absorb surface lipids for 5 minutes.',
        'Brush off starch, then apply StainBlast Pro directly.',
        'Gently rub fabric against itself to work enzymes deep into weave.',
        'Wash at highest garment-approved temperature with Sun Power Ocean Breeze Liquid.'
      ],
      proTip: 'Lipase enzymes in StainBlast Pro dissolve hydrophobic lipid chains without damaging synthetic dyes.'
    };
  }

  if (stainId === 'blood') {
    return {
      stainId,
      stainName: stainObj.name,
      fabricId,
      fabricName: fabricObj.name,
      recommendedProduct: 'Sun Power Bio-Pods™ Ultra Clean',
      productId: 'sunpower-bio-pods-ultra',
      difficulty: 'Challenging',
      waterTemp: 'STRICTLY Cold Water (15°C - 20°C)',
      steps: [
        'Rinse immediately under COLD running tap water from the BACK of the fabric.',
        'Apply concentrated Sun Power Bio-Pod liquid or spray to the spot.',
        'Let protease enzymes digest protein structures for 15 minutes.',
        'Wash in cold cycle. Inspect before drying.'
      ],
      proTip: 'Hot water coagulates blood proteins, cementing them into the thread matrix. Always use icy cold water!'
    };
  }

  return {
    stainId,
    stainName: stainObj.name,
    fabricId,
    fabricName: fabricObj.name,
    recommendedProduct: fabricId === 'silk' || fabricId === 'wool' 
      ? 'Sun Power Silk Care & Wool Elixir'
      : 'Sun Power Bio-Pods™ Ultra Clean',
    productId: fabricId === 'silk' || fabricId === 'wool'
      ? 'sunpower-delicate-silk-wash'
      : 'sunpower-bio-pods-ultra',
    difficulty: fabricId === 'wool' ? 'Moderate' : 'Easy',
    waterTemp: 'Eco Cold (30°C / 86°F)',
    steps: [
      'Flush stained area with cool water from reverse side.',
      `Pre-treat with recommended formula for 5-10 minutes.`,
      'Gently agitate the fabric weave with fingertips.',
      'Run standard wash cycle with Sun Power Eco-Wash for 100% stain removal.'
    ],
    proTip: 'Pre-treating within 30 minutes of stain occurrence increases removal efficacy by 98%.'
  };
}
