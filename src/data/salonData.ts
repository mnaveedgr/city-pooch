export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/services/grooming'
  | '/services/teeth-cleaning'
  | '/services/additional'
  | '/contact';

export const BUSINESS_INFO = {
  name: 'City Pooch',
  phoneDisplay: '(305) 859-7829',
  phoneRaw: '3058597829',
  email: 'info@city-pooch.com',
  addressLine1: '1686 Coral Way',
  addressLine2: 'Miami, FL 33145',
  neighborhoods: ['Coral Way', 'Coral Gables', 'Brickell', 'Coconut Grove'],
  website: 'https://www.city-pooch.com/',
  hours: [
    { day: 'Monday', time: 'Closed', open: false },
    { day: 'Tuesday', time: '8:00 AM – 6:00 PM', open: true },
    { day: 'Wednesday', time: '8:00 AM – 4:00 PM', open: true },
    { day: 'Thursday', time: '8:00 AM – 6:00 PM', open: true },
    { day: 'Friday', time: '8:00 AM – 4:00 PM', open: true },
    { day: 'Saturday', time: '8:00 AM – 4:00 PM', open: true },
    { day: 'Sunday', time: 'Closed', open: false },
  ],
};

export const SALON_IMAGES = {
  heroGrooming: './src/assets/images/hero_grooming_salon_1797612448502.jpg',
  heroDental: './src/assets/images/hero_dental_care_1797612450093.jpg',
  heroSpa: './src/assets/images/hero_coat_spa_1797612449881.jpg',
  serviceStyling: './src/assets/images/service_breed_styling_1797612448383.jpg',
  serviceCat: './src/assets/images/service_cat_grooming_1797612449515.jpg',
  aboutStudio: './src/assets/images/about_coral_way_studio_1797612451528.jpg',
};

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaRoute: PageRoute;
  secondaryLabel: string;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'grooming-studio',
    kicker: '1686 Coral Way · Miami, FL',
    headline: 'Calm, individualized pet grooming tailored to your companion.',
    subheadline:
      'From classic breed cuts and hand scissoring to creative mixed-breed styling, our Coral Way salon treats dogs and cats of every size with unhurried precision.',
    ctaLabel: 'Explore Grooming Services',
    ctaRoute: '/services/grooming',
    secondaryLabel: 'Call (305) 859-7829',
    image: SALON_IMAGES.heroGrooming,
    imageAlt: 'Freshly groomed golden doodle on a clean grooming table inside City Pooch Miami salon',
  },
  {
    id: 'non-anesthetic-dental',
    kicker: 'Gentle Hygiene · Zero Sedation',
    headline: 'Non-anesthetic teeth cleaning in a soothing studio setting.',
    subheadline:
      'Safe, gentle tartar scaling and tooth polishing while your dog rests comfortably awake—ideal for maintaining fresh breath and healthy gums between veterinary checkups.',
    ctaLabel: 'Learn About Teeth Cleaning',
    ctaRoute: '/services/teeth-cleaning',
    secondaryLabel: 'Call (305) 859-7829',
    image: SALON_IMAGES.heroDental,
    imageAlt: 'Gentle non-anesthetic dog teeth cleaning care wrapped in soft white towels at City Pooch',
  },
  {
    id: 'botanical-coat-spa',
    kicker: 'Coat & Skin Wellness · Dogs & Cats',
    headline: 'Botanical baths, quiet drying, and detailed grooming logs.',
    subheadline:
      'We select natural, coat-specific shampoos and conditioners and keep personalized grooming histories so every visit feels familiar, safe, and consistent.',
    ctaLabel: 'View Additional Services',
    ctaRoute: '/services/additional',
    secondaryLabel: 'Call (305) 859-7829',
    image: SALON_IMAGES.heroSpa,
    imageAlt: 'Fluffy Bichon Frise and Maltese resting on crisp white spa towels after a botanical bath',
  },
];

export interface ServiceOverviewItem {
  number: string;
  title: string;
  route: PageRoute;
  category: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const SERVICE_PILLARS: ServiceOverviewItem[] = [
  {
    number: '01',
    title: 'Grooming Services',
    route: '/services/grooming',
    category: 'Dogs & Cats · All Breeds',
    summary:
      'Full-service bathing, breed-standard scissoring, custom lifestyle trims, hand stripping, and quiet feline grooming tailored to each pet’s coat texture and temperament.',
    highlights: [
      'Full-Service Groom & Mini-Groom packages',
      'Breed-specific cuts & mixed-breed styling',
      'Specialty botanical shampoos & conditioners',
      'Dedicated cat grooming in calm sessions',
    ],
    image: SALON_IMAGES.serviceStyling,
    imageAlt: 'Hand-scissored apricot miniature poodle portrait at City Pooch',
  },
  {
    number: '02',
    title: 'Non-Anesthetic Teeth Cleaning',
    route: '/services/teeth-cleaning',
    category: 'Anesthesia-Free · Preventive Hygiene',
    summary:
      'Gentle cosmetic plaque and tartar removal performed without general anesthesia, combining calm swaddle positioning, careful hand scaling, and polishing.',
    highlights: [
      'Zero anesthesia or recovery grogginess',
      'Supra- and sub-gumline plaque scaling',
      'Enzymatic polish & soothing gum rinse',
      'Detailed oral health observation notes',
    ],
    image: SALON_IMAGES.heroDental,
    imageAlt: 'Calm dog receiving gentle non-anesthetic dental scaling',
  },
  {
    number: '03',
    title: 'Additional Services',
    route: '/services/additional',
    category: 'À La Carte · Spa & Maintenance',
    summary:
      'Targeted hygiene maintenance and restorative coat therapies available as standalone walk-in/scheduled visits or added seamlessly onto any full groom.',
    highlights: [
      'Nail trimming, filing & paw pad balm',
      'De-matting & deep undercoat de-shedding',
      'Blueberry facial & tear-stain brightening',
      'Ear cleaning, sanitary trim & hand stripping',
    ],
    image: SALON_IMAGES.serviceCat,
    imageAlt: 'Silky brushed Persian cat enjoying a calm spa treatment',
  },
];

export interface GroomingPackage {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  includes: string[];
  recommendedFor: string;
}

export const GROOMING_PACKAGES: GroomingPackage[] = [
  {
    id: 'full-groom',
    name: 'Full-Service Groom',
    subtitle: 'Complete Bath, Blow-Dry & Custom Haircut',
    description:
      'Our signature head-to-tail appointment designed around your dog or cat’s coat type, lifestyle, and exact styling preferences.',
    includes: [
      'Warm hydro-massage bath with coat-matched specialty shampoo & conditioner',
      'Gentle hand blow-dry and thorough brush-out',
      'Full haircut: breed-standard styling, custom scissor finish, or lifestyle clip',
      'Nail trim and smooth edge buffing',
      'Ear cleaning and gentle hair tidy',
      'Sanitary trim, paw pad neatening, and Coat History Log update',
    ],
    recommendedFor: 'Poodles, Doodles, Shih Tzus, Maltese, Yorkies, Schnauzers & long-coated breeds every 4–6 weeks.',
  },
  {
    id: 'bath-and-brush',
    name: 'Bath & Brush Refresh',
    subtitle: 'Coat Conditioning, Blow-Out & Hygiene Upkeep',
    description:
      'Ideal between full haircuts or for smooth, double-coated breeds that thrive on deep cleansing, conditioning, and undercoat release.',
    includes: [
      'Double cleanse with botanical or hypoallergenic shampoo',
      'Deep moisture conditioner soak for skin & coat elasticity',
      'High-velocity fluff dry and thorough undercoat comb-out',
      'Nail trim, ear cleaning, and paw pad tidy',
      'Light feathering trim if needed around paws and sanitary areas',
    ],
    recommendedFor: 'French Bulldogs, Golden Retrievers, Cavaliers, Labs, Dachshunds & maintenance visits between grooms.',
  },
  {
    id: 'mini-groom',
    name: 'Mini-Groom Tidy',
    subtitle: 'Bath & Brush Plus Face, Feet & Fanny Trim',
    description:
      'Keeps eyes clear, paws crisp, and hygiene areas spotless while preserving overall coat length between full styling appointments.',
    includes: [
      'Complete Bath & Brush Refresh steps',
      'Precision visor, eye-corner, and beard scissoring',
      'Rounded paw outline and pad trim',
      'Sanitary area neatening',
      'Nail trim and ear cleansing',
    ],
    recommendedFor: 'Growing puppy coats, Bichons, Goldendoodles & long-coated companions at the 3-week mark.',
  },
  {
    id: 'cat-grooming',
    name: 'Feline Grooming Session',
    subtitle: 'Quiet, Unhurried Care for Cats',
    description:
      'Scheduled during calm studio windows with feline-experienced groomers to minimize stress and restore a tangle-free, silky coat.',
    includes: [
      'Gentle comb-out and mat release for Persian, Maine Coon & Ragdoll coats',
      'Feline-safe warm bath or waterless conditioning refresh (as tolerated)',
      'Quiet drying protocol tailored to feline sensitivity',
      'Precision nail tip trim and ear wipe',
      'Optional sanitary trim or comfortable lion clip',
    ],
    recommendedFor: 'Long-haired and senior cats needing regular coat maintenance or mat prevention.',
  },
];

export interface DentalStep {
  step: string;
  title: string;
  detail: string;
}

export const DENTAL_PROCESS_STEPS: DentalStep[] = [
  {
    step: '01',
    title: 'Calm Oral & Temperament Assessment',
    detail:
      'Before any instrument touches your pet, our dental specialist checks gum condition, tartar buildup, loose teeth, and your dog’s comfort level to confirm they are a safe candidate for anesthesia-free care.',
  },
  {
    step: '02',
    title: 'Soothing Towel Wrap & Gentle Hold',
    detail:
      'Your pet rests upright or nestled in warm, soft towels with reassuring quiet conversation—no restraints, no sedatives, and no stressful kennel waiting.',
  },
  {
    step: '03',
    title: 'Precision Hand Scaling Above & Along the Gumline',
    detail:
      'Using sterile veterinary-grade hand scalers, we carefully lift away calcified plaque and tartar on both the outer and inner tooth surfaces.',
  },
  {
    step: '04',
    title: 'Enzymatic Polishing & Fresh Breath Rinse',
    detail:
      'Each tooth is polished smooth to slow future plaque adhesion, followed by an alcohol-free antimicrobial rinse and home-care brushing tips.',
  },
];

export interface DentalFaq {
  question: string;
  answer: string;
}

export const DENTAL_FAQS: DentalFaq[] = [
  {
    question: 'Does non-anesthetic teeth cleaning replace veterinary dental cleanings?',
    answer:
      'No. Non-anesthetic teeth cleaning is a preventive hygiene service ideal for mild-to-moderate surface tartar and ongoing maintenance. If a pet shows severe periodontal disease, fractured teeth, painful abscesses, or heavy subgingival infection, we always recommend a full veterinary dental evaluation under anesthesia.',
  },
  {
    question: 'How do you keep dogs calm without sedation?',
    answer:
      'Patience and gentle handling make all the difference. Pets are wrapped comfortably in warm towels, kept in a quiet area away from loud dryers, and given short breaks whenever needed. Most dogs relax within the first few minutes.',
  },
  {
    question: 'How long does an appointment take, and can I combine it with grooming?',
    answer:
      'A typical non-anesthetic dental session takes 45 to 60 minutes depending on tartar buildup and your pet’s comfort. Yes—you can schedule it as a standalone visit or pair it with a Bath & Brush or Full Groom.',
  },
  {
    question: 'How often should my dog receive preventive dental cleanings?',
    answer:
      'Small and toy breeds prone to crowding often benefit every 6 months, while larger breeds with routine brushing at home typically return every 6 to 12 months.',
  },
];

export interface AdditionalServiceItem {
  id: string;
  name: string;
  category: 'Hygiene' | 'Coat Care' | 'Spa Finish';
  duration: string;
  description: string;
}

export const ADDITIONAL_SERVICES: AdditionalServiceItem[] = [
  {
    id: 'nail-mani-pedi',
    name: 'Nail Trim & Smooth Buffing (Mani-Pedi)',
    category: 'Hygiene',
    duration: '15 min',
    description:
      'Careful nail shortening followed by rotary smoothing to eliminate sharp edges and protect hardwood floors and skin.',
  },
  {
    id: 'ear-cleaning',
    name: 'Gentle Ear Cleansing',
    category: 'Hygiene',
    duration: '10 min',
    description:
      'Alcohol-free botanical ear solution to lift wax and debris, leaving ear canals fresh and dry.',
  },
  {
    id: 'sanitary-trim',
    name: 'Sanitary & Paw Pad Tidy',
    category: 'Hygiene',
    duration: '15 min',
    description:
      'Clean trimming around hygiene zones and between paw pads to prevent debris tracking and slipping on tile floors.',
  },
  {
    id: 'dematting',
    name: 'Gentle De-Matting Treatment',
    category: 'Coat Care',
    duration: '20–45 min',
    description:
      'Conditioning mist and patient section-by-section detangling to preserve coat length whenever skin safety permits.',
  },
  {
    id: 'deshedding',
    name: 'Deep Undercoat De-Shedding',
    category: 'Coat Care',
    duration: '30 min',
    description:
      'Omega-rich coat mask and specialized carding tools that release trapped seasonal undercoat and dramatically reduce home shedding.',
  },
  {
    id: 'hand-stripping',
    name: 'Breed-Traditional Hand Stripping',
    category: 'Coat Care',
    duration: '60+ min',
    description:
      'Specialized wire-coat maintenance for Terriers, Schnauzers, and Sporting breeds to retain crisp texture and rich natural pigment.',
  },
  {
    id: 'blueberry-facial',
    name: 'Blueberry Facial & Tear-Stain Brightener',
    category: 'Spa Finish',
    duration: '10 min',
    description:
      'Tearless antioxidant blueberry cleanse that gently lifts facial residue and softens beard and eye-corner discoloration.',
  },
  {
    id: 'oatmeal-soak',
    name: 'Hypoallergenic Oatmeal & Aloe Skin Soak',
    category: 'Spa Finish',
    duration: '15 min',
    description:
      'Colloidal oatmeal and aloe vera infusion ideal for Miami humidity, seasonal allergies, and sensitive or dry skin.',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  petDetails: string;
  neighborhood: string;
  service: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Carolina Mendoza',
    petDetails: 'Mateo · Miniature Goldendoodle',
    neighborhood: 'Coral Gables',
    service: 'Full-Service Grooming',
    quote:
      'Before finding City Pooch on Coral Way, Mateo trembled walking into grooming shops. Because they log his exact blade guard and keep sessions calm, he trots straight to the desk and comes home evenly scissored every single time.',
  },
  {
    id: 't2',
    author: 'Daniel & Sofia Alvarez',
    petDetails: 'Lola · 9-year-old Maltese',
    neighborhood: 'Brickell',
    service: 'Non-Anesthetic Teeth Cleaning',
    quote:
      'At nine years old, we wanted a safe way to stay ahead of Lola’s plaque between vet visits. The non-anesthetic cleaning removed visible tartar gently, her breath cleared up immediately, and she was bright and happy right after pickup.',
  },
  {
    id: 't3',
    author: 'Rachel Goldstein',
    petDetails: 'Miso · Silver Shaded Persian',
    neighborhood: 'Coconut Grove',
    service: 'Feline Grooming',
    quote:
      'Finding a Miami salon that truly understands long-haired cats is rare. City Pooch works patiently around Miso’s ruff and belly tangles with zero harsh rushing—her coat stays silky for weeks.',
  },
];

export const COAT_SIZE_ESTIMATES = [
  {
    id: 'toy-small',
    label: 'Toy & Small (Under 15 lbs)',
    breeds: 'Yorkie, Maltese, Toy Poodle, Chihuahua, Shih Tzu',
    fullGroomTime: '90 – 120 mins',
    bathBrushTime: '45 – 60 mins',
    miniGroomTime: '60 – 75 mins',
    careNote: 'Fine or silky coats benefit from conditioning detangler and regular 4–5 week visits.',
  },
  {
    id: 'medium',
    label: 'Medium (15 – 40 lbs)',
    breeds: 'Mini Goldendoodle, Cocker Spaniel, French Bulldog, Schnauzer',
    fullGroomTime: '120 – 150 mins',
    bathBrushTime: '60 – 75 mins',
    miniGroomTime: '75 – 90 mins',
    careNote: 'Curly and double coats receive thorough section blow-drying for even scissoring.',
  },
  {
    id: 'large',
    label: 'Large (40 – 70 lbs)',
    breeds: 'Standard Poodle, Golden Retriever, Australian Shepherd, Labradoodle',
    fullGroomTime: '150 – 180 mins',
    bathBrushTime: '75 – 95 mins',
    miniGroomTime: '90 – 110 mins',
    careNote: 'Includes deep undercoat flush and generous table breaks for large-breed joint comfort.',
  },
  {
    id: 'xl',
    label: 'Extra Large (70+ lbs)',
    breeds: 'Bernese Mountain Dog, Giant Schnauzer, Great Pyrenees, Newfypoo',
    fullGroomTime: '180 – 210 mins',
    bathBrushTime: '95 – 120 mins',
    miniGroomTime: '110 – 130 mins',
    careNote: 'Morning appointments recommended so your gentle giant enjoys unhurried one-on-one time.',
  },
  {
    id: 'feline',
    label: 'Feline Companion (Cats)',
    breeds: 'Persian, Maine Coon, Ragdoll, Domestic Longhair & Shorthair',
    fullGroomTime: '75 – 110 mins',
    bathBrushTime: '45 – 60 mins',
    miniGroomTime: '45 – 60 mins',
    careNote: 'Scheduled in calm studio hours with feline-experienced stylists.',
  },
];
