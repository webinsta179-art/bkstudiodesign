export interface ExpertiseCard {
  id: string;
  startingPrice: string;
  disciplineLabel: string;
  title: string;
  summary: string;
  materialsLine: string;
  image: string;
  calculatorCategory: CalculatorService;
}

export type ProjectCategory =
  | 'All'
  | 'Living & Dining'
  | 'Kitchens'
  | 'Suites & Baths'
  | 'Architecture';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  plotArea: string;
  year: string;
  clientLabel: string;
  image: string;
  summary: string;
  highlights: string[];
  challenge: string;
  solution: string;
  materials: string[];
}

export interface BeforeAfterCase {
  id: string;
  label: string;
  shortTitle: string;
  subtitle: string;
  scope: string;
  timeline: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  beforeTitle: string;
  afterTitle: string;
}

export interface InteriorMoodboard {
  id: string;
  name: string;
  roomFocus: string;
  lightingTemp: string;
  narrative: string;
  primaryPhoto: string;
  primaryCaption: string;
  boardPhoto: string;
  swatches: {
    name: string;
    material: string;
    hex: string;
  }[];
  finishes: string[];
}

export interface ClientReview {
  id: string;
  clientName: string;
  locationLabel: string;
  quote: string;
}

export type CalculatorService = 'Kitchens' | 'Wardrobes' | 'Ceilings' | 'Architecture' | 'Turnkey';
export type CalculatorScale = '5 Marla' | '10 Marla' | '14 Marla' | '1 Kanal' | 'Commercial';
export type CalculatorTier = 'Standard' | 'Luxury' | 'Ultra Premium';

export interface TierComparisonItem {
  tier: CalculatorTier;
  subtitle: string;
  baseCost: number;
  minCost: number;
  maxCost: number;
}

export interface DetailedBoqResult {
  service: CalculatorService;
  scale: CalculatorScale;
  tier: CalculatorTier;
  baseCost: number;
  minCost: number;
  maxCost: number;
  materialsCost: number;
  hardwareCost: number;
  laborAndInstallCost: number;
  timelineText: string;
  warrantyText: string;
  includedItems: string[];
  allTiers: TierComparisonItem[];
}

export const STUDIO_INFO = {
  name: 'BK Design Studio',
  logoUrl: '/assets/aistudio/Premium_Gold_BK_Design_Studio_Logo_368bccb9.png',
  tagline: 'Bespoke Residential Interiors, Kitchens & Architecture',
  addressLine1: '117 Ijaz Ahmed Avenue, Block A',
  addressLine2: 'Multi Gardens B-17, Islamabad',
  phoneDisplay: '+92 344 9164698',
  phoneHref: 'tel:+923449164698',
  whatsappHref: 'https://wa.me/923449164698',
  googleMapsHref: 'https://maps.app.goo.gl/ckKVricouELttsk86',
  hours: 'Open Mon–Sat · 10:00 AM – 7:00 PM',
  heroImage: '/src/assets/images/interior_hero_salon_1797523337701.jpg',
  heroMaterialBoard: '/src/assets/images/interior_material_palette_1797523338515.jpg',
  studioWorkspaceImage: '/src/assets/images/interior_material_palette_1797523338515.jpg',
};

export const HERO_METRICS = [
  {value: 'B-17', label: 'Islamabad Atelier'},
  {value: '5M – 2K', label: 'Custom Home Scale'},
  {value: '24 Hrs', label: 'Free Site Measurement'},
  {value: '5 Years', label: 'Joinery & Hardware Cover'},
];

export const INTERIOR_MOODBOARDS: InteriorMoodboard[] = [
  {
    id: 'slate-oak',
    name: 'Dusty Slate & White Oak',
    roomFocus: 'Formal Drawing & Family Salons',
    lightingTemp: '2700K Warm Ambient',
    narrative:
      'Calming limewash walls soften Islamabad afternoon glare, anchoring oat bouclé seating against slate-blue armchairs, raw travertine stone, and unlacquered brass lamps.',
    primaryPhoto: '/src/assets/images/interior_hero_salon_1797523337701.jpg',
    primaryCaption: 'Drawing Lounge · Limewash, Bouclé & Travertine',
    boardPhoto: '/src/assets/images/interior_material_palette_1797523338515.jpg',
    swatches: [
      {name: 'Glacial Lime', material: 'Mineral Plaster', hex: '#E4ECF4'},
      {name: 'Slate Linen', material: 'Belgian Upholstery', hex: '#7C96B3'},
      {name: 'European Oak', material: 'Quarter-Sawn Grain', hex: '#C7AE8B'},
      {name: 'Brushed Brass', material: 'Satin Hardware', hex: '#A48244'},
    ],
    finishes: ['Limewash matte plaster', 'Oat bouclé weaves', 'Honed beige travertine'],
  },
  {
    id: 'powder-calacatta',
    name: 'Powder Blue & Calacatta',
    roomFocus: 'Modular Kitchens & Sculptural Dining',
    lightingTemp: '3000K CRI-95 Task Glow',
    narrative:
      'Muted powder-blue shaker cabinetry paired with continuous Calacatta waterfall stone turns the kitchen into the calm social heart of the house without visual clutter.',
    primaryPhoto: '/src/assets/images/interior_kitchen_bespoke_1797523338372.jpg',
    primaryCaption: 'Chef Island · Powder-Blue PU & Honed Marble',
    boardPhoto: '/src/assets/images/interior_dining_sculptural_1797523338473.jpg',
    swatches: [
      {name: 'Powder Shaker', material: 'Silk Matte PU', hex: '#B8CBE0'},
      {name: 'Calacatta Vein', material: 'Honed Quartzite', hex: '#EEF2F7'},
      {name: 'Warm Ash', material: 'Turned Timber', hex: '#BA9B72'},
      {name: 'Harbour Navy', material: 'Island Plinth', hex: '#1A3459'},
    ],
    finishes: ['Anti-fingerprint silk PU', 'Blum Legrabox concealed runners', 'Hand-formed plaster pendants'],
  },
  {
    id: 'glacial-timber',
    name: 'Glacial Mist & Fluted Timber',
    roomFocus: 'Primary Bedroom Suites & Spa Baths',
    lightingTemp: '2700K Indirect Cove',
    narrative:
      'Acoustic timber fluting, upholstered oat headboards, and luminous ice-blue zellige tiles create quiet, restorative private quarters built for peaceful evenings.',
    primaryPhoto: '/src/assets/images/interior_bedroom_sanctuary_1797523338619.jpg',
    primaryCaption: 'Master Sanctuary · Fluted Oak & Soft Linen',
    boardPhoto: '/src/assets/images/interior_bath_spa_1797523339042.jpg',
    swatches: [
      {name: 'Ice Zellige', material: 'Glazed Ceramic', hex: '#CFE0F0'},
      {name: 'Oatmeal Linen', material: 'Tailored Headboard', hex: '#E5E8EB'},
      {name: 'Fluted Oak', material: 'CNC Reeded Veneer', hex: '#A98862'},
      {name: 'Slate Blue', material: 'Wool Accent Throw', hex: '#6884A6'},
    ],
    finishes: ['CNC fluted oak joinery', 'Hand-glazed zellige tilework', 'Backlit recessed arches'],
  },
];

export const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    id: 'modular-kitchens',
    startingPrice: 'From PKR 4.5L',
    disciplineLabel: 'Joinery & Stone',
    title: 'Bespoke Modular Kitchens',
    summary:
      'Powder-matte PU, acrylic & veneered cabinetry with Blum soft-close runners and waterfall quartz islands.',
    materialsLine: 'Blum fittings · Waterfall quartz · Concealed prep zoning',
    image: '/src/assets/images/interior_kitchen_bespoke_1797523338372.jpg',
    calculatorCategory: 'Kitchens',
  },
  {
    id: 'living-dining-interiors',
    startingPrice: 'From PKR 5.8L',
    disciplineLabel: 'Living & Dining',
    title: 'Salon & Dining Styling',
    summary:
      'Cohesive seating proportions, custom dining tables, limewash feature walls, and sculptural ambient fixtures.',
    materialsLine: 'Limewash plaster · European oak · Layered drapery',
    image: '/src/assets/images/interior_dining_sculptural_1797523338473.jpg',
    calculatorCategory: 'Turnkey',
  },
  {
    id: 'wardrobes-suites',
    startingPrice: 'From PKR 3.2L',
    disciplineLabel: 'Private Suites',
    title: 'Suites & Dressing Rooms',
    summary:
      'Floor-to-ceiling wardrobes, upholstered headboards, fluted glass shutters, and warm motion-sensor shelf LEDs.',
    materialsLine: 'Fluted glass · Sensor shelf LEDs · Custom inserts',
    image: '/src/assets/images/wardrobe_dressing_room_1797441543342.jpg',
    calculatorCategory: 'Wardrobes',
  },
  {
    id: 'spa-baths-ceilings',
    startingPrice: 'From PKR 2.8L',
    disciplineLabel: 'Baths & Lighting',
    title: 'Spa Baths & Gypsum Ceilings',
    summary:
      'Floating fluted vanities, handcrafted zellige tiles, moisture-resistant ceilings, and 2700K indirect coves.',
    materialsLine: '9mm gypsum · Zellige tilework · Anti-glare optics',
    image: '/src/assets/images/interior_bath_spa_1797523339042.jpg',
    calculatorCategory: 'Ceilings',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'f10-kitchen-revamp',
    label: 'Bespoke Island Kitchen',
    shortTitle: 'Powder-Blue Island Kitchen',
    subtitle: 'Raw brick & concrete slab → silk-matte cabinetry & Calacatta island',
    scope: 'Electrical chasing, island plumbing, silk PU millwork, Calacatta stone & brass taps',
    timeline: '24 working days · 10 Marla villa',
    location: 'DHA Phase II, Islamabad',
    beforeImage: '/src/assets/images/before_grey_structure_kitchen_1797441544893.jpg',
    afterImage: '/src/assets/images/interior_kitchen_bespoke_1797523338372.jpg',
    beforeTitle: 'BEFORE · GREY STRUCTURE',
    afterTitle: 'AFTER · COMPLETED',
  },
  {
    id: 'f11-lounge-living',
    label: 'Sunlit Living Salon',
    shortTitle: 'Slate & Bouclé Drawing Room',
    subtitle: 'Unfinished concrete shell → limewash salon with travertine & brass glow',
    scope: 'Acoustic wall skim, floor leveling, custom joinery, upholstery & layered lighting',
    timeline: '28 working days · 1 Kanal residence',
    location: 'Sector F-11, Islamabad',
    beforeImage: '/src/assets/images/before_grey_structure_lounge_1797441549149.jpg',
    afterImage: '/src/assets/images/interior_hero_salon_1797523337701.jpg',
    beforeTitle: 'BEFORE · GREY STRUCTURE',
    afterTitle: 'AFTER · COMPLETED',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'f11-sunlit-living-salon',
    title: 'Sunlit Slate & Bouclé Salon',
    category: 'Living & Dining',
    location: 'Sector F-11, Islamabad',
    plotArea: '1 Kanal Residence',
    year: '2026',
    clientLabel: 'Usman Malik Home',
    image: '/src/assets/images/interior_hero_salon_1797523337701.jpg',
    summary:
      'Airy drawing salon layered with warm mineral limewash, oatmeal bouclé seating, dusty slate-blue armchairs, and a honed travertine plinth.',
    highlights: ['Limewash plaster', 'Bespoke slate seating'],
    challenge:
      'A tall formal lounge felt cold and echoed loudly under stark white paint and oversized downlights.',
    solution:
      'Introduced matte mineral walls, textured wool rugs, sheer linen curtains, and warm perimeter lamping for calm acoustics.',
    materials: ['Mineral Limewash', 'Oatmeal Bouclé', 'Dusty Slate Linen', 'Honed Travertine'],
  },
  {
    id: 'dha-powder-blue-kitchen',
    title: 'Powder-Blue Shaker & Calacatta Kitchen',
    category: 'Kitchens',
    location: 'DHA Phase II, Islamabad',
    plotArea: '10 Marla Villa',
    year: '2026',
    clientLabel: 'Qureshi Family Home',
    image: '/src/assets/images/interior_kitchen_bespoke_1797523338372.jpg',
    summary:
      'Custom shaker kitchen finished in silk-matte powder blue with an oversized Calacatta waterfall island, unlacquered brass hardware, and oak stools.',
    highlights: ['Silk-matte shaker PU', 'Calacatta waterfall island'],
    challenge:
      'Client wanted color warmth and open family prep space without losing heavy-duty daily cooking practicality.',
    solution:
      'Paired moisture-sealed PU cabinetry and concealed spice pull-outs with a wipe-clean waterfall island beside a secondary greasy kitchen.',
    materials: ['Powder-Blue PU', 'Honed Calacatta', 'White Oak Seating', 'Blum Soft-Close'],
  },
  {
    id: 'b17-master-sanctuary',
    title: 'Serene Oat & Fluted Oak Master Suite',
    category: 'Suites & Baths',
    location: 'Block B, Multi Gardens B-17',
    plotArea: '14 Marla House',
    year: '2026',
    clientLabel: 'Hassan Family Residence',
    image: '/src/assets/images/interior_bedroom_sanctuary_1797523338619.jpg',
    summary:
      'Restorative primary suite anchored by an upholstered linen bed, vertical fluted oak tables, ceramic bedside lamps, and slate-blue wool accents.',
    highlights: ['Fluted oak joinery', '2700K indirect lighting'],
    challenge:
      'Street-facing upper bedroom needed sound buffering and soft dusk ambiance without heavy blackout drapery.',
    solution:
      'Combined dual-layer sheer linen curtains, acoustic timber wall paneling, and warm dimmable ceramic bedside lighting.',
    materials: ['Fluted White Oak', 'Upholstered Linen', 'Ceramic Lamps', 'Slate Wool Textiles'],
  },
  {
    id: 'e11-sculptural-dining',
    title: 'Sculptural Plaster & Oak Dining Room',
    category: 'Living & Dining',
    location: 'Sector E-11, Islamabad',
    plotArea: '1 Kanal Residence',
    year: '2026',
    clientLabel: 'Saeed Family Home',
    image: '/src/assets/images/interior_dining_sculptural_1797523338473.jpg',
    summary:
      'Quietly expressive dining room centering a custom eight-seat white oak table beneath a hand-formed organic plaster chandelier.',
    highlights: ['Custom oak dining table', 'Hand-formed plaster pendant'],
    challenge:
      'Connect formal dining smoothly with the terrace doors while keeping the table as an understated sculptural centerpiece.',
    solution:
      'Set soft blue-grey plaster walls as a calm backdrop for curved linen dining chairs and a low-glare sculptural pendant.',
    materials: ['Solid White Oak', 'Organic Plaster Chandelier', 'Curved Linen Seating', 'Blue-Grey Limewash'],
  },
  {
    id: 'bahria-ice-zellige-spa',
    title: 'Ice-Blue Zellige & Floating Oak Bath',
    category: 'Suites & Baths',
    location: 'Bahria Town Phase 7, Rawalpindi',
    plotArea: '10 Marla House',
    year: '2026',
    clientLabel: 'Ayesha Khan Residence',
    image: '/src/assets/images/interior_bath_spa_1797523339042.jpg',
    summary:
      'Boutique master bathroom clad in handmade ice-blue zellige tiles with a floating fluted oak vanity, backlit arched mirror, and brass mixers.',
    highlights: ['Handmade ice-blue zellige', 'Backlit arched mirror'],
    challenge:
      'Compact ensuite lacked natural daylight and countertop breathing room.',
    solution:
      'Glazed zellige tiles reflect indirect arched mirror light across a wall-hung fluted oak vanity, opening up floor area.',
    materials: ['Ice-Blue Zellige', 'Floating Fluted Oak', 'Quartz Basin Counter', 'Brushed Brass'],
  },
  {
    id: 'b17-10marla-architecture',
    title: 'Multi Gardens B-17 10 Marla Residence',
    category: 'Architecture',
    location: 'Block A, Multi Gardens B-17',
    plotArea: '10 Marla House',
    year: '2026',
    clientLabel: 'Tariq Mahmood Residence',
    image: '/src/assets/images/modern_10marla_elevation_1797441546552.jpg',
    summary:
      'Complete architectural & interior commission with CDA/B-17 submission drawings, stone facade composition, cedar soffits, and full indoor millwork.',
    highlights: ['B-17 bylaw drawings', 'Stone & cedar facade'],
    challenge:
      'Achieve serene indoor-outdoor daylight flow and covered parking on a standard 35×70 B-17 plot.',
    solution:
      'Shaded recessed balconies with seasoned cedar soffits and framed full-height glazing toward a private side court.',
    materials: ['Honed Travertine', 'Seasoned Cedar Soffit', 'Low-E Glazing', 'Architectural Lighting'],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    clientName: 'Tariq Mahmood',
    locationLabel: 'Multi Gardens B-17 · 10 Marla Turnkey',
    quote:
      'They laid out actual wood, linen, and marble samples on the table in B-17 with our whole family. What we approved on the moodboard is exactly what they built in our home.',
  },
  {
    id: 'rev-2',
    clientName: 'Qureshi Family',
    locationLabel: 'DHA Phase II · Powder-Blue Kitchen',
    quote:
      'Our powder-blue kitchen island is the calmest room in the house. Every drawer, hinge, and marble joint was measured down to the millimeter.',
  },
  {
    id: 'rev-3',
    clientName: 'Ayesha Khan',
    locationLabel: 'Bahria Town · Master Suite & Bath',
    quote:
      'Zero chaos, honest pricing, and refined taste. The fluted oak vanity and ice-blue tiles feel like a boutique hotel we get to wake up in every day.',
  },
];

export const CALCULATOR_SERVICES: {
  id: CalculatorService;
  label: string;
  hint: string;
}[] = [
  {id: 'Kitchens', label: 'Kitchens', hint: 'Modular & Island'},
  {id: 'Wardrobes', label: 'Wardrobes', hint: 'Walk-in & Closets'},
  {id: 'Ceilings', label: 'Ceilings & Baths', hint: 'Gypsum & Lighting'},
  {id: 'Architecture', label: 'Architecture', hint: 'Drawings & 3D'},
  {id: 'Turnkey', label: 'Turnkey Interiors', hint: 'Full Home Styling'},
];

export const CALCULATOR_SCALES: CalculatorScale[] = [
  '5 Marla',
  '10 Marla',
  '14 Marla',
  '1 Kanal',
  'Commercial',
];

export const CALCULATOR_TIERS: {
  id: CalculatorTier;
  subtitle: string;
}[] = [
  {id: 'Standard', subtitle: 'Laminate · Local hardware'},
  {id: 'Luxury', subtitle: 'Silk PU / Acrylic · Blum'},
  {id: 'Ultra Premium', subtitle: 'Veneer · Calacatta · Smart'},
];

const SERVICE_BASE_PKR: Record<CalculatorService, number> = {
  Kitchens: 780000,
  Wardrobes: 560000,
  Ceilings: 420000,
  Architecture: 210000,
  Turnkey: 3200000,
};

const SCALE_MULTIPLIER: Record<CalculatorScale, number> = {
  '5 Marla': 0.78,
  '10 Marla': 1.0,
  '14 Marla': 1.24,
  '1 Kanal': 1.58,
  Commercial: 1.38,
};

const TIER_MULTIPLIER: Record<CalculatorTier, number> = {
  Standard: 0.78,
  Luxury: 1.08,
  'Ultra Premium': 1.46,
};

const SERVICE_TIMELINES: Record<CalculatorService, string> = {
  Kitchens: '21 – 28 working days',
  Wardrobes: '18 – 25 working days',
  Ceilings: '10 – 16 working days',
  Architecture: '4 – 6 weeks drawings',
  Turnkey: '45 – 75 working days',
};

const SERVICE_WARRANTY: Record<CalculatorService, string> = {
  Kitchens: '5-year hardware & moisture warranty included',
  Wardrobes: '5-year hinge, channel & LED driver warranty',
  Ceilings: '2-year crack-free joint & LED warranty',
  Architecture: 'Full CDA / B-17 submission & site revision support',
  Turnkey: 'Single-contract BOQ lock + 5-year joinery warranty',
};

const SERVICE_INCLUDES: Record<CalculatorService, string[]> = {
  Kitchens: [
    'Moisture-resistant carcass & custom silk-matte shutter finish',
    'Soft-close Blum/Hettich channels & stone waterfall countertop',
    '3D kitchen elevation + on-site plumbing/electrical marking',
  ],
  Wardrobes: [
    'Floor-to-ceiling modular framing with custom drawer organizers',
    'Soft-close hinges, fluted glass or heavy-duty sliding tracks',
    'Motion-sensor warm 2700K LED strips & dresser mirror integration',
  ],
  Ceilings: [
    '9mm moisture-resistant gypsum board & galvanized GI framing',
    'Warm perimeter cove strips + glare-free recessed spotlights',
    'Smooth skim coat & dual-coat matte ceiling paint finish',
  ],
  Architecture: [
    'Concept zoning, sun-path & cross-ventilation spatial planning',
    'Society / CDA submission + structural & MEP drawing sets',
    'Contemporary 3D front elevation & exterior material board',
  ],
  Turnkey: [
    'Curated material moodboard, flooring, ceilings, kitchen & suites',
    'Itemized material BOQ with fixed timeline & milestone schedule',
    'Dedicated site engineer & principal designer walkthroughs',
  ],
};

export function formatPkr(amount: number): string {
  return `Rs ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function calculateBoqEstimate(
  service: CalculatorService,
  scale: CalculatorScale,
  tier: CalculatorTier,
  unitCount: number = 1,
): DetailedBoqResult {
  const baseRaw =
    SERVICE_BASE_PKR[service] *
    SCALE_MULTIPLIER[scale] *
    TIER_MULTIPLIER[tier] *
    (service === 'Kitchens' || service === 'Wardrobes' ? 0.85 + unitCount * 0.15 : 1);

  const baseCost = Math.round(baseRaw / 5000) * 5000;
  const minCost = Math.round((baseCost * 0.9) / 5000) * 5000;
  const maxCost = Math.round((baseCost * 1.18) / 5000) * 5000;

  const materialsCost = Math.round(baseCost * 0.56);
  const hardwareCost = Math.round(baseCost * 0.24);
  const laborAndInstallCost = baseCost - materialsCost - hardwareCost;

  const allTiers: TierComparisonItem[] = CALCULATOR_TIERS.map((t) => {
    const tRaw =
      SERVICE_BASE_PKR[service] *
      SCALE_MULTIPLIER[scale] *
      TIER_MULTIPLIER[t.id] *
      (service === 'Kitchens' || service === 'Wardrobes' ? 0.85 + unitCount * 0.15 : 1);
    const tBase = Math.round(tRaw / 5000) * 5000;
    return {
      tier: t.id,
      subtitle: t.subtitle,
      baseCost: tBase,
      minCost: Math.round((tBase * 0.9) / 5000) * 5000,
      maxCost: Math.round((tBase * 1.18) / 5000) * 5000,
    };
  });

  return {
    service,
    scale,
    tier,
    baseCost,
    minCost,
    maxCost,
    materialsCost,
    hardwareCost,
    laborAndInstallCost,
    timelineText: SERVICE_TIMELINES[service],
    warrantyText: SERVICE_WARRANTY[service],
    includedItems: SERVICE_INCLUDES[service],
    allTiers,
  };
}
