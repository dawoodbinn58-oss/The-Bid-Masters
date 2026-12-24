import { InvestmentOpportunity, Property, ServiceItem } from '../types/property';

export const SERVICES: ServiceItem[] = [
  {
    id: 'buying-selling',
    title: 'Property Buying & Selling',
    shortDescription:
      'End-to-end brokerage, verified title due diligence, transparent valuation, and seamless transfer execution across Pakistan’s premier localities.',
    image: '/images/villa-exterior.jpg',
    iconName: 'Home',
    link: '/buy',
    details:
      'Whether acquiring a signature residence or liquidating a high-value asset, our senior advisors manage market pricing, buyer vetting, DHA/LDA documentation, and closing.',
  },
  {
    id: 'residential-commercial',
    title: 'Residential & Commercial Properties',
    shortDescription:
      'Curated portfolios spanning 1 & 2 Kanal luxury residences, designer penthouses, corporate towers, and high-footfall retail plazas.',
    image: '/images/commercial-plaza.jpg',
    iconName: 'Building2',
    link: '/buy',
    details:
      'Direct access to off-market architectural homes in DHA & Gulberg alongside Grade-A commercial floors along Main Boulevard and CBD corridors.',
  },
  {
    id: 'rental-services',
    title: 'Property Rental Services',
    shortDescription:
      'Executive leasing for diplomats, multinational executives, and families—backed by vetted tenancy agreements and asset care.',
    image: '/images/penthouse-interior.jpg',
    iconName: 'KeyRound',
    link: '/rent',
    details:
      'Turnkey furnished penthouses, corporate offices, and bespoke family homes with reliable rental yield optimization and legal lease protection.',
  },
  {
    id: 'investment-consultancy',
    title: 'Real Estate Investment Consultancy',
    shortDescription:
      'Data-driven capital allocation strategies focused on high-appreciation corridors, commercial yields, and risk-mitigated real estate portfolios.',
    image: '/images/aerial-development.jpg',
    iconName: 'TrendingUp',
    link: '/investment',
    details:
      'Institutional-grade feasibility analysis, entry-exit timing, developer credibility audits, and structured installment plans in Lahore and Islamabad.',
  },
  {
    id: 'overseas-services',
    title: 'Overseas Pakistani Property Services',
    shortDescription:
      'Dedicated remote desk for diaspora clients in the UK, UAE, USA, Saudi Arabia & Europe with live virtual inspections and RDA compliance.',
    image: '/images/courtyard-residence.jpg',
    iconName: 'Globe2',
    link: '/overseas-pakistanis',
    details:
      'Buy, verify, lease, or exit from abroad with zero travel stress—supported by Power of Attorney coordination, Roshan Digital Account guidance, and secure reporting.',
  },
  {
    id: 'management-guidance',
    title: 'Property Management & Guidance',
    shortDescription:
      'Comprehensive post-purchase stewardship covering tenant management, tax & FBR filings, maintenance supervision, and asset appreciation tracking.',
    image: '/images/hero-estate.jpg',
    iconName: 'ShieldCheck',
    link: '/contact',
    details:
      'Single-point accountability for absentee landlords and family offices seeking peace of mind and sustained property value.',
  },
];

export const PROPERTIES: Property[] = [
  {
    id: 'al-hafeez-garden-phase-2',
    title: '5 Marla Residential Plot — Al-Hafeez Garden Phase 2',
    category: 'buy',
    type: 'Residential Plot',
    location: 'Canal Road, Lahore',
    city: 'Lahore',
    area: '5 Marla',
    image: '/images/al-hafeez-garden-phase-2.jpg',
    badge: 'Phase 2',
    featured: true,
    overseasFriendly: true,
    description:
      'Residential plots in Al-Hafeez Garden Phase 2 on Canal Road, Lahore, in a gated community with parks and wide roads.',
    highlights: [
      'Canal Road Location',
      'Gated Community',
      'Beautiful Parks',
      'Wide Roads',
    ],
  },
  {
    id: 'dha-rahbar-furnished-home',
    title: 'Fully Furnished 3-Bedroom Home',
    category: 'buy',
    type: 'Modern House',
    location: 'DHA Rahbar, Lahore',
    city: 'Lahore',
    area: '3 Bedrooms',
    bedrooms: 3,
    bathrooms: 4,
    parking: 1,
    image: '/images/dha-rahbar-furnished-home.jpg',
    badge: 'Fully Furnished',
    featured: true,
    overseasFriendly: true,
    description:
      'A fully furnished three-bedroom home in DHA Rahbar, Lahore, with a spacious living area, equipped kitchen, and parking.',
    highlights: [
      '3 Bedrooms',
      '4 Bathrooms',
      'Well-Equipped Kitchen',
      'Parking Space',
    ],
  },
  {
    id: 'dha-9-prism-plots',
    title: '5 Marla Plots — DHA 9 Prism',
    category: 'buy',
    type: 'Residential Plot',
    location: 'Blocks R and K, DHA 9 Prism, Lahore',
    city: 'Lahore',
    area: '5 Marla',
    image: '/images/dha-9-prism-plots.jpg',
    badge: 'For Sale',
    featured: false,
    overseasFriendly: true,
    description:
      '5 Marla residential plots available in Blocks R and K of DHA 9 Prism, Lahore.',
    highlights: [
      'Blocks R and K',
      'DHA Lahore',
      'Prime Location',
      'Secure Community',
    ],
  },
  {
    id: 'tbm-rent-01',
    title: 'Furnished Executive Residence — DHA Phase 5',
    category: 'rent',
    type: 'Luxury Villa',
    location: 'DHA Phase 5, Lahore',
    city: 'Lahore',
    priceLabel: 'PKR 8.50 Lac / month',
    priceNumericPkr: 0.85,
    area: '1 Kanal',
    bedrooms: 5,
    bathrooms: 5,
    parking: 3,
    image: '/images/villa-exterior.jpg',
    badge: 'Diplomatic Lease',
    featured: true,
    overseasFriendly: true,
    description:
      'Fully furnished turnkey executive home ideal for expatriate leadership and diplomatic missions, featuring backup generator and manicured lawn.',
    highlights: [
      'Designer Imported Furnishings',
      'Full Backup Power & Solar',
      '24/7 DHA Security Patrol',
      'Immediate Occupancy',
    ],
  },
  {
    id: 'tbm-rent-02',
    title: 'Serviced Sky Suite — Gulberg III',
    category: 'rent',
    type: 'Penthouse & Apartment',
    location: 'Gulberg III, Lahore',
    city: 'Lahore',
    priceLabel: 'PKR 5.20 Lac / month',
    priceNumericPkr: 0.52,
    area: '2,600 Sq. Ft.',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    image: '/images/penthouse-interior.jpg',
    badge: 'Turnkey Luxury',
    featured: true,
    overseasFriendly: true,
    description:
      'Modern serviced residence steps away from Liberty & MM Alam Road with rooftop infinity lounge, concierge, and housekeeping options.',
    highlights: [
      'Fully Equipped European Kitchen',
      'Fitness Club & Rooftop Access',
      'Corporate Billing Available',
      'High-Speed Fiber Installed',
    ],
  },
  {
    id: 'tbm-rent-03',
    title: 'Grade-A Corporate Headquarters Floor',
    category: 'rent',
    type: 'Commercial Plaza',
    location: 'MM Alam Road / Gulberg, Lahore',
    city: 'Lahore',
    priceLabel: 'PKR 16.00 Lac / month',
    priceNumericPkr: 1.6,
    area: '4,800 Sq. Ft.',
    parking: 10,
    image: '/images/commercial-plaza.jpg',
    badge: 'Corporate Ready',
    featured: false,
    overseasFriendly: false,
    description:
      'Open-plan executive office floor in Lahore’s premier business district with glass boardrooms, reception lobby, and dedicated basement parking.',
    highlights: [
      'Prime Business Address',
      '24/7 Power & Building Management',
      '10 Dedicated Parking Bays',
      'Flexible Multi-Year Lease',
    ],
  },
];

export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: 'inv-cbd',
    title: 'CBD Punjab & Gulberg Mixed-Use Towers',
    location: 'Central Business District, Lahore',
    sector: 'CBD Corridor',
    minimumTicket: 'PKR 3.50 Crore',
    expectedAnnualYield: '8.5% – 11.0%',
    capitalAppreciation: '18% – 24% p.a. (Projected)',
    horizon: '3 – 5 Years',
    image: '/images/commercial-plaza.jpg',
    ldaApproved: true,
    summary:
      'High-visibility Grade-A corporate and luxury retail units positioned along Lahore’s flagship financial corridor.',
    features: [
      'Government-backed urban masterplan',
      'Strong multinational tenant pipeline',
      'Quarterly construction-linked milestones',
    ],
  },
  {
    id: 'inv-dha-9',
    title: 'DHA Phase 8 & Phase 9 Prism Commercial Corridors',
    location: 'DHA Lahore',
    sector: 'Commercial',
    minimumTicket: 'PKR 5.00 Crore',
    expectedAnnualYield: '6.5% – 8.0%',
    capitalAppreciation: '15% – 20% p.a. (Historical/Projected)',
    horizon: '2 – 4 Years',
    image: '/images/aerial-development.jpg',
    ldaApproved: true,
    summary:
      'Strategic commercial plots and Broadway retail assets near Ring Road & Allama Iqbal International Airport.',
    features: [
      'Direct DHA biometric transfer security',
      'High liquidity resale market',
      'Ideal for Overseas Pakistanis',
    ],
  },
  {
    id: 'inv-luxury-villas',
    title: 'Bespoke 1-Kanal Build-to-Sell Villa Syndication',
    location: 'DHA Phase 6 & Lake City, Lahore',
    sector: 'Prime Residential',
    minimumTicket: 'PKR 4.25 Crore',
    expectedAnnualYield: 'N/A (Exit Margin)',
    capitalAppreciation: '22% – 28% per 14-month cycle',
    horizon: '14 – 18 Months',
    image: '/images/villa-exterior.jpg',
    ldaApproved: true,
    summary:
      'Partner on architectural 1-Kanal designer residences built to international specifications with transparent cost auditing.',
    features: [
      'Asset-backed land ownership in investor name',
      'Turnkey architectural & contractor oversight',
      'Proven end-user demand in Lahore',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dr. Tariq Mahmood',
    origin: 'London, United Kingdom',
    quote:
      'Acquiring a 1-Kanal home in DHA Phase 6 from London felt effortless. The Bid Masters conducted live video inspections, verified every DHA document, and handled the transfer with complete transparency.',
  },
  {
    name: 'Faisal & Ayesha Qureshi',
    origin: 'Dubai, UAE',
    quote:
      'Their investment advisory team guided us away from speculative hype into a prime commercial floor in Gulberg that already generates steady corporate rental income.',
  },
  {
    name: 'Brig. (R) Salman Haider',
    origin: 'Lahore, Pakistan',
    quote:
      'Professionalism rarely seen in local real estate. Honest market valuation, punctual meetings, and dignified representation throughout the sale of our family estate.',
  },
];
