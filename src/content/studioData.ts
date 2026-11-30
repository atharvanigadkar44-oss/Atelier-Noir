export type ProjectCategory = 'All' | 'Residential' | 'Penthouse' | 'Hospitality' | 'Cultural';

export interface ProjectEntry {
  slug: string;
  id: string;
  title: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  area: string;
  span: number;
  width: number;
  height: number;
  image: string;
  alt: string;
  summary: string;
  concept: string;
  moodboardNote: string;
  materials: string[];
  architecturalDetails: { label: string; value: string }[];
  gallery: { image: string; text: string; alt: string }[];
  isFeaturedMoment?: boolean;
}

export interface ServiceEntry {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  alt: string;
  href: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  location: string;
  scope: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
}

export interface ProcessStage {
  id: string;
  meta: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
}

export interface TestimonialEntry {
  id: string;
  clientName: string;
  role: string;
  projectTitle: string;
  location: string;
  quote: string;
  image: string;
  alt: string;
  isDemo: true;
}

export interface JournalEntry {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  featured?: boolean;
  image: string;
  alt: string;
  width: number;
  height: number;
  span: number;
  excerpt: string;
  body: string[];
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  character: string;
  usedIn: string;
  image: string;
  alt: string;
}

export const STUDIO_METRICS = [
  { label: 'Completed Commissions (Demo)', value: 42, suffix: '+' },
  { label: 'Years of Practice (Demo)', value: 14, suffix: '' },
  { label: 'Cities & Estates (Demo)', value: 11, suffix: '' }
];

export const PROCESS_METRICS = [
  { label: 'Average Atelier Timeline (Weeks · Demo)', value: 28, suffix: 'w' },
  { label: 'Bespoke Millwork Details (Per Project · Demo)', value: 64, suffix: '+' },
  { label: 'On-Site Supervision Visits (Demo)', value: 36, suffix: '' }
];

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Timeless by Design',
    description:
      'We reject seasonal ornamentation in favor of quiet spatial proportion, calibrated daylight, and material honesty that deepens in character over decades.'
  },
  {
    number: '02',
    title: 'Crafted with Intention',
    description:
      'Every stone seam, concealed bronze reveal, and hand-troweled plaster curve is drawn at full architectural scale and executed with master European artisans.'
  },
  {
    number: '03',
    title: 'Inspired by Architecture',
    description:
      'Interior architecture begins with structure and light—sculpting shadow, circulation, and acoustic serenity before a single piece of furniture enters the room.'
  }
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'the-aurelia-residence',
    id: 'aurelia',
    title: 'The Aurelia Residence',
    location: 'London',
    category: 'Penthouse',
    year: '2025',
    area: '540 sq m',
    span: 1,
    width: 960,
    height: 1084,
    image: '/images/project-aurelia.webp',
    alt: 'The Aurelia Residence curved ivory bouclé seating beside a Roman travertine fireplace monolith',
    isFeaturedMoment: true,
    summary:
      'A double-aspect sky residence anchored by a monolithic Roman travertine hearth and bathed in diagonal Thames golden-hour light.',
    concept:
      'Designed around the shifting arc of western light across steel-framed glazing, The Aurelia Residence pairs monumental carved stone with tactile Belgian bouclé and wide-plank European oak. Sightlines remain uninterrupted from entry vestibule to terrace.',
    moodboardNote: 'Demonstration case study — unsealed Roman travertine, smoked bronze, and raw ivory wool.',
    materials: ['Honed Roman Travertine', 'European White Oak', 'Patinated Cast Bronze', 'Ivory Belgian Bouclé'],
    architecturalDetails: [
      { label: 'Location', value: 'London, United Kingdom' },
      { label: 'Typology', value: 'Private Penthouse' },
      { label: 'Floor Area', value: '540 sq m (Demo)' },
      { label: 'Completion', value: '2025 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-01.webp', text: 'West Glazing & Horizon', alt: 'Floor-to-ceiling steel windows framing golden hour light' },
      { image: '/images/dome-02.webp', text: 'Bouclé Lounge Curve', alt: 'Curved ivory bouclé sofa facing travertine hearth' },
      { image: '/images/dome-03.webp', text: 'Travertine Hearth Monolith', alt: 'Honed Roman travertine chimney mass' },
      { image: '/images/dome-04.webp', text: 'Reading Alcove', alt: 'Cognac leather lounge chair in sunlit corner' }
    ]
  },
  {
    slug: 'villa-solenne',
    id: 'solenne',
    title: 'Villa Solenne',
    location: 'Lake Como',
    category: 'Residential',
    year: '2025',
    area: '780 sq m',
    span: 1,
    width: 1200,
    height: 900,
    image: '/images/project-solenne.webp',
    alt: 'Villa Solenne arched limestone threshold opening onto an olive-tree Mediterranean courtyard',
    summary:
      'A restorative limestone villa where an ancient masonry arch dissolves the threshold between culinary hearth and sunlit olive courtyard.',
    concept:
      'Respecting the regional Lombardy stonework, we inserted a fluted travertine kitchen island and pale quarter-sawn oak cabinetry beneath lime-washed vaults, allowing morning sun to track across the floor uninterrupted.',
    moodboardNote: 'Demonstration case study — fluted stone massing, hand-slaked limewash, and brushed brass.',
    materials: ['Fluted Pietra Serena & Travertine', 'Quarter-Sawn European Oak', 'Slaked Lime Plaster', 'Brushed Brass'],
    architecturalDetails: [
      { label: 'Location', value: 'Lake Como, Italy' },
      { label: 'Typology', value: 'Private Villa' },
      { label: 'Floor Area', value: '780 sq m (Demo)' },
      { label: 'Completion', value: '2025 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-05.webp', text: 'Courtyard Archway', alt: 'Stone arch framing olive courtyard' },
      { image: '/images/dome-06.webp', text: 'Fluted Stone Island', alt: 'Fluted travertine kitchen monolith' },
      { image: '/images/dome-07.webp', text: 'Oak Millwork Elevation', alt: 'Minimalist European oak kitchen cabinetry' },
      { image: '/images/dome-08.webp', text: 'Olive Grove Terrace', alt: 'Limestone outdoor dining terrace' }
    ]
  },
  {
    slug: 'the-obsidian-penthouse',
    id: 'obsidian',
    title: 'The Obsidian Penthouse',
    location: 'New York',
    category: 'Penthouse',
    year: '2024',
    area: '460 sq m',
    span: 1,
    width: 1200,
    height: 900,
    image: '/images/project-obsidian.webp',
    alt: 'The Obsidian Penthouse dark walnut library with Nero Marquina marble hearth and warm cove lighting',
    summary:
      'An atmospheric nocturnal library and penthouse sanctuary sculpted in blackened walnut, veined Nero Marquina marble, and warm cove light.',
    concept:
      'Conceived as an intimate counterpoint to the illuminated skyline outside, recessed amber perimeter coves wash dark vertical timber paneling while an angled marble hearth anchors quiet evening conversation.',
    moodboardNote: 'Demonstration case study — shadow-first lighting choreography and deep mineral veins.',
    materials: ['Nero Marquina Marble', 'Fumed American Walnut', 'Unlacquered Bronze', 'Natural Flax Linen'],
    architecturalDetails: [
      { label: 'Location', value: 'New York, United States' },
      { label: 'Typology', value: 'Penthouse Library' },
      { label: 'Floor Area', value: '460 sq m (Demo)' },
      { label: 'Completion', value: '2024 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-09.webp', text: 'Nero Marquina Hearth', alt: 'Veined black marble fireplace surround' },
      { image: '/images/dome-10.webp', text: 'Bronze & Linen Study', alt: 'Cast bronze side table between linen armchairs' },
      { image: '/images/dome-11.webp', text: 'Twilight Skyline Glazing', alt: 'Evening city view through dark steel frames' },
      { image: '/images/dome-12.webp', text: 'Cove Illumination', alt: 'Warm concealed architectural ceiling cove lighting' }
    ]
  },
  {
    slug: 'casa-verde',
    id: 'verde',
    title: 'Casa Verde',
    location: 'Mallorca',
    category: 'Hospitality',
    year: '2024',
    area: '620 sq m',
    span: 1,
    width: 960,
    height: 1189,
    image: '/images/project-verde.webp',
    alt: 'Casa Verde limestone courtyard framing mature olive trees and terracotta vessels',
    summary:
      'A private retreat and hospitality salon structured around shaded Mediterranean loggias, hand-carved limestone, and botanical stillness.',
    concept:
      'Every interior axis terminates in living greenery. Woven rattan, raw terracotta, and unpolished stone invite barefoot continuity between shaded salon and open courtyard.',
    moodboardNote: 'Demonstration case study — porous Marès stone and Mediterranean botanical framing.',
    materials: ['Marès Limestone', 'Terracotta Clay', 'Natural Woven Cane', 'Raw Belgian Linen'],
    architecturalDetails: [
      { label: 'Location', value: 'Mallorca, Spain' },
      { label: 'Typology', value: 'Boutique Retreat' },
      { label: 'Floor Area', value: '620 sq m (Demo)' },
      { label: 'Completion', value: '2024 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-05.webp', text: 'Olive Threshold', alt: 'Mature olive tree seen through stone portal' },
      { image: '/images/dome-08.webp', text: 'Morning Loggia', alt: 'Sunlit limestone patio seating' },
      { image: '/images/dome-21.webp', text: 'Material Study', alt: 'Travertine and oak material palette' },
      { image: '/images/dome-22.webp', text: 'Timber Detail', alt: 'Brushed timber and linen study' }
    ]
  },
  {
    slug: 'the-ivory-residence',
    id: 'ivory',
    title: 'The Ivory Residence',
    location: 'Paris',
    category: 'Cultural',
    year: '2025',
    area: '690 sq m',
    span: 1,
    width: 960,
    height: 1286,
    image: '/images/project-ivory.webp',
    alt: 'The Ivory Residence monumental curved Venetian plaster spiral staircase with pale oak treads',
    summary:
      'A collector’s townhouse gallery unified by a free-spanning Venetian plaster spiral stair descending beneath an oculus skylight.',
    concept:
      'Conceived as an inhabitable sculpture, the sweeping plaster balustrade channels diffused zenithal daylight down three gallery levels while honed concrete and pale oak treads maintain hushed acoustics.',
    moodboardNote: 'Demonstration case study — seamless marmorino plaster curves and sculptural timber.',
    materials: ['Ivory Marmorino Plaster', 'Bleached French Oak', 'Troweled Microcement', 'Basalt Stone Relief'],
    architecturalDetails: [
      { label: 'Location', value: 'Paris, France' },
      { label: 'Typology', value: 'Private Collector Residence' },
      { label: 'Floor Area', value: '690 sq m (Demo)' },
      { label: 'Completion', value: '2025 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-17.webp', text: 'Skylight Atrium', alt: 'Top-lit spiral stair curve' },
      { image: '/images/dome-18.webp', text: 'Plaster Ribbons', alt: 'Sculptural curved lime plaster balustrade' },
      { image: '/images/dome-19.webp', text: 'Oak Ascent', alt: 'Pale French oak staircase treads' },
      { image: '/images/dome-20.webp', text: 'Gallery Relief', alt: 'Carved basalt relief leaning against plaster wall' }
    ]
  },
  {
    slug: 'the-monolith-estate',
    id: 'monolith',
    title: 'The Monolith Estate',
    location: 'Zurich',
    category: 'Residential',
    year: '2024',
    area: '830 sq m',
    span: 1,
    width: 960,
    height: 1286,
    image: '/images/project-monolith.webp',
    alt: 'The Monolith Estate monolithic Roman travertine soaking tub bathed in clerestory daylight',
    summary:
      'A tranquil stone bathhouse and private wing carved entirely from open-pore Roman travertine beneath a continuous clerestory lightwell.',
    concept:
      'Stripped to elemental water, stone, and zenithal sun, the primary bathing chamber turns daily ritual into quiet architectural meditation—paired with unlacquered bronze spouts that patina gracefully over time.',
    moodboardNote: 'Demonstration case study — unfilled travertine blocks and architectural water acoustics.',
    materials: ['Unfilled Roman Travertine', 'Unlacquered Brushed Bronze', 'Raw Linen Toweling', 'Hand-Thrown Stoneware'],
    architecturalDetails: [
      { label: 'Location', value: 'Zurich, Switzerland' },
      { label: 'Typology', value: 'Private Estate Wing' },
      { label: 'Floor Area', value: '830 sq m (Demo)' },
      { label: 'Completion', value: '2024 (Demo)' }
    ],
    gallery: [
      { image: '/images/dome-13.webp', text: 'Clerestory Lightwell', alt: 'High clerestory window washing travertine wall' },
      { image: '/images/dome-14.webp', text: 'Monolithic Basin', alt: 'Carved stone soaking bath and bronze spout' },
      { image: '/images/dome-15.webp', text: 'Porous Stone Grain', alt: 'Close architectural framing of travertine wall' },
      { image: '/images/dome-16.webp', text: 'Recessed Niche', alt: 'Built-in travertine shelf with ceramic vessel' }
    ]
  }
];

export const SERVICES: ServiceEntry[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Interiors',
    subtitle: 'Private Penthouses & Villas',
    description:
      'End-to-end interior architecture from structural spatial reconfiguration to custom stone joinery, lighting choreography, and turnkey curation.',
    deliverables: ['Spatial Architecture', 'Bespoke Stone & Millwork', 'Lighting Integration', 'Site Supervision'],
    image: '/images/service-residential.webp',
    alt: 'Residential penthouse travertine hearth and curated salon seating',
    href: '/inquire?type=Private%20Residence'
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial Spaces',
    subtitle: 'Galleries, Flagships & Hospitality',
    description:
      'Tactile spatial storytelling for flagship boutiques, private members’ sanctuaries, and architectural hospitality environments.',
    deliverables: ['Brand Spatial Identity', 'Custom Fixture Design', 'Acoustic & Material Systems', 'Artistic Direction'],
    image: '/images/service-commercial.webp',
    alt: 'Architectural gallery foyer with sweeping plaster spiral stair',
    href: '/inquire?type=Hospitality%20%26%20Cultural'
  },
  {
    id: 'visualization',
    number: '03',
    title: 'Architectural Visualization',
    subtitle: 'Photorealistic Light & Material Studies',
    description:
      'Physically accurate daylight simulations and editorial pre-visualization crafted to validate every material intersection prior to construction.',
    deliverables: ['Daylight Calibration', 'Material Shader Twins', 'Editorial Film Stills', 'Elevation Studies'],
    image: '/images/service-visualization.webp',
    alt: 'Moody architectural twilight library visualization with warm cove lighting',
    href: '/inquire?type=Architectural%20Visualization'
  },
  {
    id: 'furniture',
    number: '04',
    title: 'Furniture & Styling',
    subtitle: 'Collectible Objects & Bespoke Commissions',
    description:
      'Commissioned sculptural seating, patinated bronze hardware, gallery textiles, and rare collectible pieces sourced across Europe.',
    deliverables: ['Custom Upholstery & Joinery', 'Collectible Sourcing', 'Textile & Finish Boards', 'Final Installation'],
    image: '/images/service-furniture.webp',
    alt: 'Luxury interior material palette with travertine, marble, oak, bouclé, and bronze',
    href: '/inquire?type=Private%20Residence'
  }
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'penthouse-salon',
    title: 'Mayfair Sky Salon',
    location: 'London · Penthouse',
    scope: 'Raw Structural Shell → Travertine & Oak Living Sanctuary',
    beforeImage: '/images/ba-penthouse-before.webp',
    afterImage: '/images/ba-penthouse-after.webp',
    beforeAlt: 'Monochrome structural study of the penthouse shell before travertine and oak installation',
    afterAlt: 'Completed sunlit penthouse salon with Roman travertine monolith hearth and curved bouclé sofa',
    beforeLabel: 'Structural Shell Study',
    afterLabel: 'Completed Interior'
  },
  {
    id: 'como-courtyard',
    title: 'Villa Solenne Kitchen',
    location: 'Lake Como · Villa',
    scope: 'Unfinished Masonry Vault → Fluted Stone & Oak Culinary Pavilion',
    beforeImage: '/images/ba-villa-before.webp',
    afterImage: '/images/ba-villa-after.webp',
    beforeAlt: 'Raw monochrome architectural framing of the vaulted villa opening',
    afterAlt: 'Finished warm minimalist villa kitchen with fluted travertine island and olive courtyard',
    beforeLabel: 'Masonry Shell Study',
    afterLabel: 'Completed Interior'
  },
  {
    id: 'obsidian-library',
    title: 'Tribeca Evening Library',
    location: 'New York · Penthouse',
    scope: 'Bare Concrete Core → Fumed Walnut & Nero Marquina Study',
    beforeImage: '/images/ba-library-before.webp',
    afterImage: '/images/ba-library-after.webp',
    beforeAlt: 'Monochrome structural envelope of the penthouse library prior to millwork',
    afterAlt: 'Completed evening library with Nero Marquina hearth, walnut paneling, and cove lighting',
    beforeLabel: 'Core Framing Study',
    afterLabel: 'Completed Interior'
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'discovery',
    meta: '01',
    title: 'Discovery',
    duration: 'Weeks 1 – 3',
    summary:
      'On-site architectural survey, natural light analysis across seasons, lifestyle choreography, and brief alignment with our founding directors.',
    deliverable: 'Spatial Audit & Strategic Design Brief'
  },
  {
    id: 'concept',
    meta: '02',
    title: 'Concept & Direction',
    duration: 'Weeks 4 – 8',
    summary:
      'Establishing the architectural thesis: spatial circulation drawings, physical stone and timber trays, and atmospheric lighting direction.',
    deliverable: 'Architectural Concept Book & Physical Material Box'
  },
  {
    id: 'development',
    meta: '03',
    title: 'Design Development',
    duration: 'Weeks 9 – 16',
    summary:
      'Full-scale joinery elevations, stone slab selection at quarry, custom bronze hardware drawings, and MEP lighting coordination.',
    deliverable: 'Tender-Ready Construction & Millwork Dossier'
  },
  {
    id: 'execution',
    meta: '04',
    title: 'Execution',
    duration: 'Weeks 17 – 26',
    summary:
      'Dedicated studio site supervision, artisan workshop inspections, tolerance checks, and bespoke furniture fabrication oversight.',
    deliverable: 'Artisan Quality Control & Site Direction'
  },
  {
    id: 'reveal',
    meta: '05',
    title: 'The Reveal',
    duration: 'Weeks 27 – 28',
    summary:
      'White-glove installation, art and sculptural object placement, circadian lighting scene calibration, and final handover.',
    deliverable: 'Turnkey Architectural Handover'
  }
];

export const TESTIMONIALS: TestimonialEntry[] = [
  {
    id: 't1',
    clientName: 'Claire & Henri Vance (Demonstration Client)',
    role: 'Private Residence Commission',
    projectTitle: 'The Aurelia Residence',
    location: 'London',
    quote:
      'Atelier Noir transformed raw concrete into an atmosphere of remarkable calm. The way morning light strikes the travertine hearth still stops us every day.',
    image: '/images/project-aurelia.webp',
    alt: 'The Aurelia Residence living salon',
    isDemo: true
  },
  {
    id: 't2',
    clientName: 'Lorenzo Conti (Demonstration Client)',
    role: 'Estate Restoration',
    projectTitle: 'Villa Solenne',
    location: 'Lake Como',
    quote:
      'Nothing feels forced or decorative. Every proportion, oak grain, and limestone shadow feels as though it has belonged to the lake for centuries.',
    image: '/images/project-solenne.webp',
    alt: 'Villa Solenne courtyard kitchen',
    isDemo: true
  },
  {
    id: 't3',
    clientName: 'Sora Takahashi (Demonstration Client)',
    role: 'Collector Residence',
    projectTitle: 'The Ivory Residence',
    location: 'Paris',
    quote:
      'Their mastery of plaster geometry and quiet acoustic restraint gave our collection a true sanctuary—disciplined, warm, and deeply livable.',
    image: '/images/project-ivory.webp',
    alt: 'The Ivory Residence spiral staircase',
    isDemo: true
  }
];

export const JOURNAL_ARTICLES: JournalEntry[] = [
  {
    slug: 'the-beauty-of-timeless-materials',
    title: 'The Beauty of Timeless Materials',
    category: 'Materiality',
    date: 'Autumn 2026 (Demo)',
    readTime: '5 min read',
    featured: true,
    image: '/images/journal-materials.webp',
    alt: 'Material study flatlay of travertine, marble, oak, bouclé, and unlacquered bronze',
    width: 1200,
    height: 900,
    span: 2,
    excerpt:
      'Why living surfaces—unfilled travertine, raw Belgian linen, and unlacquered bronze—grow richer when allowed to record time.',
    body: [
      'True architectural luxury rarely announces itself with lacquer or mirror sheen. Instead, it resides in materials whose surfaces hold memory: open-pore Roman travertine that catches grazing afternoon light, smoked European oak brushed to reveal earlywood grain, and cast bronze hardware left unsealed to darken naturally beneath the hand.',
      'In our Milan studio, every commission begins around a linen worktable rather than a screen. Before drawing an elevation, we test how stone absorbs shadow beside lime plaster and how raw bouclé softens the acoustic geometry of a tall room.',
      'When synthetic coatings are removed, maintenance becomes stewardship rather than preservation. A room built from honest mineral and timber endures across generations without looking dated.'
    ]
  },
  {
    slug: 'the-language-of-minimalist-architecture',
    title: 'The Language of Minimalist Architecture',
    category: 'Spatial Theory',
    date: 'Summer 2026 (Demo)',
    readTime: '6 min read',
    image: '/images/journal-minimalism.webp',
    alt: 'Clerestory daylight illuminating porous Roman travertine bathhouse walls',
    width: 960,
    height: 1028,
    span: 1,
    excerpt:
      'Subtraction is never emptiness—when proportion and zenithal daylight are calibrated, silence becomes a sculptural volume.',
    body: [
      'Minimalism is frequently misunderstood as austerity. Yet in classical Mediterranean stone architecture and Japanese spatial craft alike, restraint exists to amplify sensation: the warmth of daylight traveling across a lime wall, or the stillness of water framed inside a carved stone basin.',
      'Eliminating baseboards, architraves, and unnecessary hardware demands extraordinary structural rigor. Shadow gaps replace trim; concealed structural steel carries sweeping plaster curves without visual interruption.',
      'The reward is psychological clarity. A space unburdened by visual noise invites the eye—and the nervous system—to rest.'
    ]
  },
  {
    slug: 'designing-spaces-that-feel-like-home',
    title: 'Designing Spaces That Feel Like Home',
    category: 'Atmosphere',
    date: 'Spring 2026 (Demo)',
    readTime: '4 min read',
    image: '/images/journal-home.webp',
    alt: 'Sunlit oak reading corner with warm cognac leather lounge chair',
    width: 1200,
    height: 900,
    span: 1,
    excerpt:
      'Balancing monumental architectural discipline with intimate human scale, warmth, and everyday rituals.',
    body: [
      'A gallery-worthy space fails if it asks its inhabitants to tiptoe. The delicate discipline of residential architecture lies in reconciling sculptural clarity with unmistakable domestic warmth.',
      'We calibrate seating heights, acoustic softness, and evening lighting scenes at 2400K so that monumental rooms contract effortlessly into intimate cocoons after dusk.',
      'Ultimately, architecture succeeds when it recedes slightly behind the life lived inside it—holding quiet evenings, conversation, and morning light with equal grace.'
    ]
  }
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'travertine',
    name: 'Roman Travertine',
    origin: 'Tivoli, Italy',
    character: 'Unfilled porous sedimentary limestone with warm ivory bands and linear mineral strata.',
    usedIn: 'The Aurelia Residence · The Monolith Estate',
    image: '/images/mat-travertine.webp',
    alt: 'Close-up slab of porous Roman travertine'
  },
  {
    id: 'marble',
    name: 'Nero Marquina',
    origin: 'Basque Country, Spain',
    character: 'Fine-grain deep obsidian calcite veined with crisp ivory mineral fissures.',
    usedIn: 'The Obsidian Penthouse Hearth',
    image: '/images/mat-marble.webp',
    alt: 'Honed Nero Marquina black marble sample'
  },
  {
    id: 'oak',
    name: 'Smoked European Oak',
    origin: 'Black Forest & Burgundy',
    character: 'Kiln-fumed wide-plank timber wire-brushed to honor tactile cathedral grain.',
    usedIn: 'Villa Solenne · The Aurelia Residence',
    image: '/images/mat-oak.webp',
    alt: 'Smoked European oak timber block'
  },
  {
    id: 'boucle',
    name: 'Belgian Wool Bouclé',
    origin: 'Flanders, Belgium',
    character: 'Undyed heavy-loop alpaca and virgin wool weave engineered for acoustic warmth.',
    usedIn: 'Curved Salon Seating · Acoustic Panels',
    image: '/images/mat-boucle.webp',
    alt: 'Raw ivory Belgian wool bouclé textile swatch'
  },
  {
    id: 'bronze',
    name: 'Unlacquered Bronze',
    origin: 'Vicenza Foundry, Italy',
    character: 'Sand-cast architectural bronze finished by hand to develop a living patina.',
    usedIn: 'Bespoke Door Levers · Bath Fixtures',
    image: '/images/mat-bronze.webp',
    alt: 'Unlacquered patinated bronze architectural hardware'
  },
  {
    id: 'plaster',
    name: 'Marmorino Lime Plaster',
    origin: 'Veneto, Italy',
    character: 'Slaked lime putty mixed with marble dust, burnished with Japanese steel trowels.',
    usedIn: 'The Ivory Residence Spiral Stair',
    image: '/images/mat-plaster.webp',
    alt: 'Warm ivory hand-troweled lime plaster surface'
  }
];

export const DOME_GALLERY_PLATES: { src: string; alt: string }[] = Array.from({ length: 24 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const titles = [
    'West steel-framed penthouse glazing',
    'Curved ivory bouclé salon',
    'Roman travertine hearth monolith',
    'Sunlit oak reading alcove',
    'Limestone villa courtyard arch',
    'Fluted travertine island study',
    'Quarter-sawn oak kitchen wall',
    'Mediterranean olive loggia',
    'Nero Marquina marble fireplace',
    'Cast bronze and linen study',
    'Twilight skyline corner glazing',
    'Concealed architectural cove light',
    'Clerestory travertine lightwell',
    'Monolithic carved stone bath',
    'Porous travertine wall grain',
    'Recessed stone bath niche',
    'Zenithal skylight atrium curve',
    'Venetian plaster stair ribbon',
    'Bleached French oak stair treads',
    'Carved basalt gallery relief',
    'Tivoli travertine slab sample',
    'Smoked European oak grain study',
    'Nero Marquina mineral veining',
    'Belgian bouclé and cast bronze study'
  ];
  return {
    src: `/images/dome-${num}.webp`,
    alt: titles[idx] ?? `Architectural study ${num}`
  };
});

export const STUDIO_MOMENTS_TRAIL = [
  '/images/dome-02.webp',
  '/images/dome-05.webp',
  '/images/dome-09.webp',
  '/images/dome-13.webp',
  '/images/dome-17.webp',
  '/images/dome-21.webp',
  '/images/dome-22.webp',
  '/images/dome-24.webp'
];
