import {
  STORE_INSTAGRAM_HANDLE,
  STORE_INSTAGRAM_URL,
  STORE_PHONE_DISPLAY,
} from '../lib/whatsapp';

export type CategorySlug =
  | 'aquarium-fish'
  | 'aquarium-tanks'
  | 'aquarium-accessories'
  | 'birds'
  | 'pets'
  | 'aquarium-plants'
  | 'filters-pumps'
  | 'custom-setup';

export type ArtworkVariant =
  | 'accessories'
  | 'pets'
  | 'plants'
  | 'filters'
  | 'delivery'
  | 'lighting'
  | 'care';

export interface StoreInfo {
  name: string;
  tagline: string;
  locationShort: string;
  address: string;
  phone: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface CategoryItem {
  id: CategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  image?: string;
  imageAlt: string;
  artwork?: ArtworkVariant;
  actionType: 'filter' | 'custom';
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: Exclude<CategorySlug, 'custom-setup'>;
  categoryLabel: string;
  description: string;
  details: string[];
  /** Leave null until updated via admin dashboard with verified pricing */
  price: string | null;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  artwork?: ArtworkVariant;
  availabilityNote: string;
  isFeatured?: boolean;
}

export interface CustomSetupService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'all'
  | 'projects'
  | 'fish-collection'
  | 'deliveries'
  | 'behind-the-scenes';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  image?: string;
  imageAlt: string;
  artwork?: ArtworkVariant;
  isVideoHighlight?: boolean;
  aspectClass?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'fish' | 'layers' | 'package' | 'headphones' | 'truck';
}

export interface ReviewItem {
  id: string;
  customerName: string;
  location: string;
  comment: string;
  photoUrl?: string;
  dateLabel?: string;
}

// Local high-resolution generated assets
export const ASSETS = {
  heroAquarium: '/src/assets/images/hero_aquarium_showcase_1797660649554.jpg',
  aquariumFish: '/src/assets/images/category_aquarium_fish_1797660649496.jpg',
  plantedTanks: '/src/assets/images/category_planted_tanks_1797660649126.jpg',
  storeShowroom: '/src/assets/images/about_store_showroom_1797660650316.jpg',
  birdsPets: '/src/assets/images/category_birds_pets_1797660650103.jpg',
  customOffice: '/src/assets/images/custom_office_aquarium_1797660650490.jpg',
} as const;

export const INITIAL_STORE_INFO: StoreInfo = {
  name: 'Sridhar Aquarium',
  tagline: 'Aquarium Fish, Custom Tanks & Complete Aquatic Solutions',
  locationShort: 'Davangere, Karnataka',
  address: 'MCC A Block, Church Road, Davangere, Karnataka – 577004',
  phone: STORE_PHONE_DISPLAY,
  instagramHandle: STORE_INSTAGRAM_HANDLE,
  instagramUrl: STORE_INSTAGRAM_URL,
};

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'aquarium-fish',
    title: 'Aquarium Fish',
    shortTitle: 'Fish',
    description:
      'Vibrant freshwater tropical fish, show-quality bettas, schooling varieties, and ornamental specimens selected for health and colour.',
    image: ASSETS.aquariumFish,
    imageAlt: 'Royal red and blue halfmoon betta fish gliding with neon tetras',
    actionType: 'filter',
  },
  {
    id: 'aquarium-tanks',
    title: 'Aquarium Tanks',
    shortTitle: 'Tanks',
    description:
      'Crystal-clear rimless glass tanks, cabinet aquariums, and desktop setups engineered for clean sightlines and long-term durability.',
    image: ASSETS.plantedTanks,
    imageAlt: 'Frameless planted glass aquarium on a modern walnut cabinet',
    actionType: 'filter',
  },
  {
    id: 'aquarium-accessories',
    title: 'Aquarium Accessories',
    shortTitle: 'Accessories',
    description:
      'LED lighting systems, heaters, air stones, hardscape stones, driftwood, water conditioners, and everyday maintenance tools.',
    imageAlt: 'Curated aquarium lighting, tools, and water care accessories',
    artwork: 'accessories',
    actionType: 'filter',
  },
  {
    id: 'birds',
    title: 'Birds',
    shortTitle: 'Birds',
    description:
      'Colourful companion birds including lovebirds and budgerigars cared for with proper nutrition, alongside spacious enclosures.',
    image: ASSETS.birdsPets,
    imageAlt: 'Two colourful lovebirds and a pastel blue budgerigar perched on driftwood',
    actionType: 'filter',
  },
  {
    id: 'pets',
    title: 'Pets',
    shortTitle: 'Pets',
    description:
      'Small companion pets and essential care supplies, foods, bedding, and everyday accessories tailored for happy homes.',
    imageAlt: 'Companion pet care essentials and curated supplies',
    artwork: 'pets',
    actionType: 'filter',
  },
  {
    id: 'aquarium-plants',
    title: 'Aquarium Plants',
    shortTitle: 'Plants',
    description:
      'Live freshwater stems, foreground carpets, low-tech ferns, and natural aquascaping flora to build thriving underwater gardens.',
    imageAlt: 'Lush live aquatic plants and natural aquascaping composition',
    artwork: 'plants',
    actionType: 'filter',
  },
  {
    id: 'filters-pumps',
    title: 'Filters & Pumps',
    shortTitle: 'Filters & Pumps',
    description:
      'Quiet canister filters, hang-on-back units, internal power filters, air pumps, and biological media for crystal-clear water.',
    imageAlt: 'Precision aquarium filtration and water circulation system illustration',
    artwork: 'filters',
    actionType: 'filter',
  },
  {
    id: 'custom-setup',
    title: 'Custom Aquarium Setup',
    shortTitle: 'Custom Setup',
    description:
      'Bespoke residential, corporate, and statement wall aquariums designed around your space, architecture, and preferred habitat.',
    image: ASSETS.customOffice,
    imageAlt: 'Large built-in custom aquarium inside a contemporary lounge',
    actionType: 'custom',
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-halfmoon-betta',
    name: 'Halfmoon Betta Collection',
    categoryId: 'aquarium-fish',
    categoryLabel: 'Aquarium Fish',
    description:
      'Hand-selected ornamental halfmoon bettas prized for full fin spread and rich royal blue, crimson, and multi-tone hues.',
    details: [
      'Enquire for currently available colours & fin types',
      'Suitable for peaceful nano and desktop planted tanks',
      'Care & acclimation guidance included on WhatsApp',
    ],
    price: null,
    image: ASSETS.aquariumFish,
    imageAlt: 'Halfmoon betta fish in deep midnight aquarium water',
    imagePosition: 'object-center',
    availabilityNote: 'Available on enquiry',
    isFeatured: true,
  },
  {
    id: 'prod-schooling-tropical',
    name: 'Schooling Tropical Fish Packs',
    categoryId: 'aquarium-fish',
    categoryLabel: 'Aquarium Fish',
    description:
      'Lively community fish selections such as neon tetras and peaceful schooling varieties that bring effortless motion to planted tanks.',
    details: [
      'Curated groups matched for tank size and temperament',
      'Ideal for rimless living-room and office setups',
      'Oxygen-packed carefully for safe transit',
    ],
    price: null,
    image: ASSETS.heroAquarium,
    imageAlt: 'Colourful schooling tropical fish swimming in clear aqua water',
    imagePosition: 'object-right',
    availabilityNote: 'Stock varies weekly',
    isFeatured: true,
  },
  {
    id: 'prod-rimless-planted-tank',
    name: 'Rimless Cabinet Aquarium',
    categoryId: 'aquarium-tanks',
    categoryLabel: 'Aquarium Tanks',
    description:
      'Minimalist low-iron glass aquarium paired with a sturdy modern storage cabinet to house filtration and CO2 hardware neatly.',
    details: [
      'Custom sizes available to match your room layout',
      'Smooth silicon seams for unobstructed viewing',
      'Optional matching LED canopy and full aquascape setup',
    ],
    price: null,
    image: ASSETS.plantedTanks,
    imageAlt: 'Luxury frameless planted glass aquarium on walnut cabinet',
    imagePosition: 'object-center',
    availabilityNote: 'Built to order & ready stock',
    isFeatured: true,
  },
  {
    id: 'prod-showroom-display-tank',
    name: 'Modular Wall & Gallery Tank',
    categoryId: 'aquarium-tanks',
    categoryLabel: 'Aquarium Tanks',
    description:
      'Clean architectural aquarium configurations crafted for homes, showrooms, clinics, and commercial interiors.',
    details: [
      'Designed around your wall niche or pedestal dimensions',
      'Integrated plumbing and quiet filtration options',
      'Consultation available directly via WhatsApp',
    ],
    price: null,
    image: ASSETS.storeShowroom,
    imageAlt: 'Row of illuminated crystal-clear architectural display aquariums',
    imagePosition: 'object-center',
    availabilityNote: 'Custom consultation',
    isFeatured: true,
  },
  {
    id: 'prod-companion-birds',
    name: 'Lovebirds & Budgerigar Pairs',
    categoryId: 'birds',
    categoryLabel: 'Birds',
    description:
      'Bright, active companion birds kept in clean store habitats, available alongside perches, cages, and balanced seed mixes.',
    details: [
      'Enquire for current colour mutations and pairs',
      'Guidance on cage sizing, feeding, and daily care',
      'Store viewing available at Church Road, Davangere',
    ],
    price: null,
    image: ASSETS.birdsPets,
    imageAlt: 'Vibrant lovebirds and blue budgerigar perched gracefully',
    imagePosition: 'object-center',
    availabilityNote: 'In-store enquiry',
    isFeatured: true,
  },
  {
    id: 'prod-aquascape-plants',
    name: 'Live Aquascape Plant Bundle',
    categoryId: 'aquarium-plants',
    categoryLabel: 'Aquarium Plants',
    description:
      'Healthy freshwater background stems, midground ferns, and foreground carpet species curated for balanced, lush aquascapes.',
    details: [
      'Options for both low-tech and CO2-injected setups',
      'Helps maintain natural water balance and fish comfort',
      'Ask us to match plants to your existing lighting',
    ],
    price: null,
    artwork: 'plants',
    imageAlt: 'Live freshwater aquatic plants arrangement',
    availabilityNote: 'Fresh batches available',
    isFeatured: true,
  },
  {
    id: 'prod-filtration-systems',
    name: 'Silent Canister & HOB Filters',
    categoryId: 'filters-pumps',
    categoryLabel: 'Filters & Pumps',
    description:
      'Multi-stage mechanical, biological, and chemical filtration equipment designed to keep aquarium water consistently crisp and clear.',
    details: [
      'Sized properly for nano tanks through large custom builds',
      'Low-noise operation suited for bedrooms and offices',
      'Filter media, spare hoses, and air pumps stocked',
    ],
    price: null,
    artwork: 'filters',
    imageAlt: 'Aquarium canister filtration and quiet water pump system',
    availabilityNote: 'Multiple capacities',
    isFeatured: true,
  },
  {
    id: 'prod-accessories-care',
    name: 'Full-Spectrum LED & Care Kit',
    categoryId: 'aquarium-accessories',
    categoryLabel: 'Aquarium Accessories',
    description:
      'Essential lighting fixtures, heaters, aquascaping scissors, water conditioners, and quality fish nutrition for effortless upkeep.',
    details: [
      'Plant-friendly and colour-enhancing LED options',
      'Maintenance nets, siphons, and glass cleaners',
      'Complete starter bundles assembled on request',
    ],
    price: null,
    artwork: 'accessories',
    imageAlt: 'Aquarium LED lighting and essential maintenance kit',
    availabilityNote: 'Available on enquiry',
    isFeatured: true,
  },
  {
    id: 'prod-small-pets',
    name: 'Small Pet Essentials & Habitat',
    categoryId: 'pets',
    categoryLabel: 'Pets',
    description:
      'Thoughtfully chosen habitats, bowls, nutrition, and daily care supplies to help families welcome and care for companion pets.',
    details: [
      'Ask about current pet availability at the store',
      'Practical habitat setup recommendations',
      'Quality feeds and accessories ready in stock',
    ],
    price: null,
    artwork: 'pets',
    imageAlt: 'Small companion pet habitat and everyday care accessories',
    availabilityNote: 'Store enquiry',
    isFeatured: true,
  },
];

export const CUSTOM_AQUARIUM_SERVICES: CustomSetupService[] = [
  {
    id: 'home-setup',
    index: '01',
    title: 'Home Aquarium Setup',
    subtitle: 'Living rooms, foyers & serene personal corners',
    description:
      'Tailored glass or cabinet aquariums styled with live plants, natural driftwood, or vibrant community fish — planned to suit your interior lighting and floor space.',
    highlights: [
      'Space measurement & layout consultation',
      'Matched filtration, lighting & cabinet finish',
      'Fish selection and beginner-friendly care guidance',
    ],
    image: ASSETS.plantedTanks,
    imageAlt: 'Custom frameless planted aquarium in a calm modern living room',
  },
  {
    id: 'office-setup',
    index: '02',
    title: 'Office Aquarium Setup',
    subtitle: 'Reception lounges, cabins & hospitality spaces',
    description:
      'Clean, quiet architectural aquariums designed to bring calm visual focus to offices, clinics, and waiting areas while keeping routine maintenance practical.',
    highlights: [
      'Whisper-quiet pump and canister routing',
      'Clean concealed wiring & modern cabinetry',
      'Balanced stocking suited for workspace environments',
    ],
    image: ASSETS.customOffice,
    imageAlt: 'Built-in custom office lounge aquarium framed in stone and soft lighting',
  },
  {
    id: 'large-custom',
    index: '03',
    title: 'Large Custom Aquarium',
    subtitle: 'Statement wall tanks & built-in partitions',
    description:
      'End-to-end planning for oversized freshwater, planted, or marine-style display aquariums with reinforced stands, sump filtration, and crystal-clear viewing panels.',
    highlights: [
      'Custom tank dimensions & glass thickness planning',
      'Sump, circulation & overflow engineering support',
      'Coordinated installation planning via WhatsApp',
    ],
    image: ASSETS.heroAquarium,
    imageAlt: 'Large panoramic custom reef-style display aquarium illuminated from above',
  },
  {
    id: 'decorative-setup',
    index: '04',
    title: 'Premium Decorative Aquarium',
    subtitle: 'Artistic hardscapes & curated showroom finishes',
    description:
      'Expressive underwater compositions pairing sculptural rockwork, fine sand paths, dramatic accent lighting, and striking specimen fish for lasting visual impact.',
    highlights: [
      'Bespoke aquascaping & colour-coordinated lighting',
      'Hand-picked feature fish and botanicals',
      'Tailored finishing touches for modern decor',
    ],
    image: ASSETS.storeShowroom,
    imageAlt: 'Illuminated boutique aquarium gallery showcasing decorative tanks',
  },
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-office-wall',
    title: 'Executive Lounge Wall Aquarium',
    category: 'projects',
    categoryLabel: 'Completed Project',
    caption: 'Architectural built-in display concept with soft cove lighting and coral-inspired rockwork.',
    image: ASSETS.customOffice,
    imageAlt: 'Executive lounge built-in custom aquarium project',
    aspectClass: 'md:col-span-2 md:row-span-1 aspect-[16/10] md:aspect-[16/9]',
  },
  {
    id: 'gal-betta-showcase',
    title: 'Halfmoon Betta Spotlight',
    category: 'fish-collection',
    categoryLabel: 'Fish Collection',
    caption: 'Deep sapphire and crimson fin contrast under balanced overhead aquarium lighting.',
    image: ASSETS.aquariumFish,
    imageAlt: 'Halfmoon betta fish in deep ocean lighting',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-living-planted',
    title: 'Modern Living Room Planted Tank',
    category: 'projects',
    categoryLabel: 'Tank Setup Highlight',
    caption: 'Rimless low-iron glass aquascape pairing natural driftwood with lush emerald stem plants.',
    image: ASSETS.plantedTanks,
    imageAlt: 'Rimless planted aquarium in a bright living room',
    isVideoHighlight: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-showroom',
    title: 'Inside Sridhar Aquarium Gallery',
    category: 'behind-the-scenes',
    categoryLabel: 'Behind the Scenes',
    caption: 'Clean illuminated displays keeping fish, aquatic plants, and hardware easy to inspect.',
    image: ASSETS.storeShowroom,
    imageAlt: 'Modern aquarium showroom aisle with glowing blue tanks',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-tropical-school',
    title: 'Vibrant Schooling Collection',
    category: 'fish-collection',
    categoryLabel: 'Fish Collection',
    caption: 'Dynamic colour and calm movement from peaceful schooling species under aqua illumination.',
    image: ASSETS.heroAquarium,
    imageAlt: 'Vibrant schooling tropical fish illuminated under rays of aqua light',
    isVideoHighlight: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-delivery-care',
    title: 'Safe Transit Packaging',
    category: 'deliveries',
    categoryLabel: 'Customer Deliveries',
    caption: 'Multi-layer insulated boxes and oxygen-sealed bags prepared carefully for outstation dispatch.',
    artwork: 'delivery',
    imageAlt: 'Safe insulated aquarium packaging and delivery preparation',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-birds',
    title: 'Companion Birds Care',
    category: 'behind-the-scenes',
    categoryLabel: 'Store Collection',
    caption: 'Healthy, bright lovebirds and budgerigars cared for daily at our Church Road store.',
    image: ASSETS.birdsPets,
    imageAlt: 'Lovebirds and pastel blue budgerigar on natural branch',
    aspectClass: 'aspect-[4/3]',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-quality',
    title: 'Quality Products',
    description:
      'Carefully chosen glass tanks, reliable filtration, lighting, and pet supplies suited for lasting everyday performance.',
    iconName: 'shield',
  },
  {
    id: 'why-collection',
    title: 'Beautiful Aquarium Collection',
    description:
      'A vibrant selection of tropical fish, showpiece bettas, live aquatic plants, companion birds, and curated accessories.',
    iconName: 'fish',
  },
  {
    id: 'why-custom',
    title: 'Custom Tank Setup',
    description:
      'Thoughtful home, office, and statement aquarium setups designed around your room layout and maintenance preference.',
    iconName: 'layers',
  },
  {
    id: 'why-packaging',
    title: 'Safe Packaging',
    description:
      'Protective insulated boxing and oxygen-sealed handling designed to keep live stock and glass items secure in transit.',
    iconName: 'package',
  },
  {
    id: 'why-support',
    title: 'Customer Support',
    description:
      'Direct guidance on WhatsApp and phone for fish compatibility, water care, feeding, and setup advice before and after purchase.',
    iconName: 'headphones',
  },
  {
    id: 'why-delivery',
    title: 'Delivery Available',
    description:
      'Aquarium delivery coordinated across India with location confirmation and practical dispatch guidance prior to shipping.',
    iconName: 'truck',
  },
];

/**
 * Intentionally empty — real customer reviews and photos will be added
 * directly via the admin panel once Firebase is connected.
 */
export const INITIAL_REVIEWS: ReviewItem[] = [];
