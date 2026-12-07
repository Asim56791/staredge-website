export interface ServiceItem {
  number: string;
  id: 'Architecture' | 'Interior Design' | 'Construction';
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  projectFilter: 'Architecture' | 'Interior Design' | 'Construction';
}

export const COMPANY_INFO = {
  legalName: 'STAREDGE INFRASTRUCTURE & CONSTRUCTION (PRIVATE) LIMITED',
  shortName: 'STAREDGE',
  tagline: 'WE SHAPE SPACES. WE BUILD FUTURES.',
  // Verified verbatim from Page 2 of STAREDGE PROFILE.pdf
  aboutText:
    'STAREDGE INFRASTRUCTURE & CONSTRUCTION (PRIVATE) LIMITED is a full-service design and build firm that has been serving the needs of residential & commercial clients for past few years. Our goal is to deliver quality, innovative design solutions tailored to our client’s needs. We are dedicated to creating a positive work environment that fosters collaboration and encourages professional growth.',
  // Verified verbatim from Page 4 of STAREDGE PROFILE.pdf
  workPhilosophy:
    "Explore a collection of spaces defined by thoughtful design and master craftsmanship. This portfolio reflects our commitment to a unified 'Design & Build' philosophy, ensuring that every creative detail is executed to perfection from the first sketch to the final brick.",
  // Verified pillars derived directly from the PDF text (no fabricated stats)
  pillars: [
    {
      index: '01',
      label: 'Design & Build Unity',
      detail: 'Seamless execution from initial architectural sketch to final brick.',
    },
    {
      index: '02',
      label: 'Tailored Solutions',
      detail: 'Innovative residential, commercial, and civic designs shaped around client needs.',
    },
    {
      index: '03',
      label: 'Collaborative Craft',
      detail: 'A positive multidisciplinary studio environment fostering growth and precision.',
    },
  ],
  // Contact placeholders — explicitly editable because no contact info exists in STAREDGE PROFILE.pdf
  contactPlaceholders: {
    studioLabel: 'Head Office & Design Studio',
    address: '[Editable Placeholder: Add Verified Street Address, Islamabad / Lahore, Pakistan]',
    phone: '[Editable Placeholder: +92 (XXX) XXX-XXXX]',
    email: '[Editable Placeholder: info@staredge-domain.com]',
    hours: '[Editable Placeholder: Mon – Sat · 09:00 AM – 06:00 PM]',
    isPlaceholderNotice:
      'Contact details below are editable placeholders awaiting verified company office credentials.',
  },
} as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    id: 'Architecture',
    title: 'Architecture',
    subtitle: 'Spatial Vision & Structural Identity',
    description:
      'From signature private farmhouses and Murree hillside cottages to commercial high-rises, schools, mosques, and urban roundabouts — we craft enduring architecture rooted in context, proportion, and light.',
    deliverables: [
      'Master Planning & Urban Design',
      'Commercial, Residential & Institutional Concepts',
      '3D Architectural Visualization & Isometric Modeling',
      'Technical Working Drawings & Facade Engineering',
    ],
    image: '/assets/portfolio/p24_01.jpg',
    imageAlt: 'Modern architectural office facade with vertical timber fins and stone piers by STAREDGE',
    projectFilter: 'Architecture',
  },
  {
    number: '02',
    id: 'Interior Design',
    title: 'Interior Design',
    subtitle: 'Material Tactility & Atmospheric Precision',
    description:
      'Bespoke residential suites, classical drawing rooms, corporate headquarters, and flagship banking halls crafted with curated stone, warm wood, sculptural lighting, and spatial harmony.',
    deliverables: [
      'Corporate Offices & Banking Halls (UBL, RCCI, WIL)',
      'Modern & Classical Residential Interiors',
      'Showroom & Hospitality Spatial Curation',
      'Custom Joinery, Lighting & Washroom Suites',
    ],
    image: '/assets/portfolio/p41_02.jpg',
    imageAlt: 'Contemporary luxury residential living and dining interior designed by STAREDGE',
    projectFilter: 'Interior Design',
  },
  {
    number: '03',
    id: 'Construction',
    title: 'Construction',
    subtitle: 'Unified Design & Build Execution',
    description:
      "Driven by our unified 'Design & Build' philosophy, our execution teams translate every architectural line and material specification on site — delivering turnkey structures from foundation to final handover.",
    deliverables: [
      'Turnkey Grey Structure & Finishing Execution',
      'Themed Hospitality & Commercial Build-Outs',
      'Structural Quality Assurance & Site Supervision',
      'End-to-End Infrastructure & Fit-Out Delivery',
    ],
    image: '/assets/portfolio/p15_01.jpg',
    imageAlt: 'On-site masonry and facade execution for Themed Cafe project by STAREDGE',
    projectFilter: 'Construction',
  },
];
