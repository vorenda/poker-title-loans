import fs from 'fs';
import path from 'path';

// Base paths for data files
const DATA_BASE_PATH = '/Users/valerazatler/Developer/nextjs8';

// Types
export interface Service {
  slug: string;
  name: string;
  icon: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  eligibility: string[];
  howItWorks: { step: number; title: string; description: string }[];
  faq: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
}

export interface Location {
  city: string;
  slug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  county: string;
  areaCode: string;
  population: number;
}

export interface StateCompliance {
  state: string;
  stateCode: string;
  legalStatus: {
    isLegal: boolean;
    loanTypeAllowed: string;
    restrictions: string;
    notes: string;
  };
  regulations: {
    maxAPR: string;
    maxLoanAmount: string;
    maxLoanTerm: string;
    allowsRollover: boolean;
  };
  cityPageContent: {
    headline: string;
    intro: string;
    keyPoints: string[];
    disclaimer: string;
  };
  licensing: {
    regulatoryBody: string;
    regulatoryUrl: string;
  };
}

export interface CityPage {
  id: string;
  city: string;
  slug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  county: string;
  areaCode: string;
  population: number;
  seo: {
    title: string;
    metaDescription: string;
    canonicalUrl: string;
    keywords: string[];
  };
  hero: {
    h1: string;
    subheadline: string;
    ctaText: string;
    ctaUrl: string;
    ctaPhone: string;
  };
  localProof: {
    headline: string;
    directions: string;
    landmarks: string[];
    highways: string[];
    exits: string[];
    neighboringTowns: string[];
    neighborhoodName: string;
    hours: Record<string, string>;
  };
  nap: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    formattedPhone: string;
    formattedAddress: string;
    coordinates: { latitude: number; longitude: number };
  };
  productLinks: {
    headline: string;
    intro: string;
    services: { name: string; slug: string; url: string; description: string; anchorText: string }[];
  };
  stateCompliance: {
    headline: string;
    intro: string;
    keyPoints: string[];
    regulatoryBody: string;
    regulatoryUrl: string;
    regulatoryPhone: string;
    disclaimer: string;
  };
  localReviews: {
    headline: string;
    locationId: string;
    reviewSource: string;
    placeholder: { name: string; rating: number; text: string; date: string }[];
  };
  nearbyLocations: {
    headline: string;
    intro: string;
    cities: { name: string; slug: string; url: string; distanceMiles: number }[];
  };
  faq: { question: string; answer: string }[];
  ctaSection: {
    headline: string;
    subheadline: string;
    primaryCta: { text: string; url: string };
    secondaryCta: { text: string; url: string };
    address: string;
  };
  schema: object;
  breadcrumbs: { label: string; url: string }[];
}

// Helper to normalize service data from JSON to expected interface
function normalizeService(raw: Record<string, unknown>): Service {
  // Map process -> howItWorks, faqs -> faq, and provide defaults
  return {
    slug: (raw.slug as string) || (raw.id as string) || '',
    name: (raw.name as string) || '',
    icon: (raw.icon as string) || 'default',
    shortDescription: (raw.shortDescription as string) || '',
    longDescription: (raw.longDescription as string) || '',
    benefits: (raw.benefits as string[]) || [],
    eligibility: (raw.eligibility as string[]) || (raw.requirements as string[]) || [
      'Clear vehicle title in your name',
      'Valid government-issued ID',
      'Proof of income',
      'Proof of residence',
    ],
    howItWorks: ((raw.howItWorks || raw.process) as { step: number; title: string; description: string }[]) || [],
    faq: ((raw.faq || raw.faqs) as { question: string; answer: string }[]) || [],
    metaTitle: (raw.metaTitle as string) || `${raw.name} - Poker Title Loans`,
    metaDescription: (raw.metaDescription as string) || (raw.shortDescription as string) || '',
  };
}

// Load service schema
export function getAllServices(): Service[] {
  try {
    const filePath = path.join(DATA_BASE_PATH, 'service-schema-template.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const services = data.services || [];
    return services.map((s: Record<string, unknown>) => normalizeService(s));
  } catch (error) {
    console.error('Error loading services:', error);
    return getDefaultServices();
  }
}

function getDefaultServices(): Service[] {
  return [
    {
      slug: 'auto-title-loans',
      name: 'Auto Title Loans',
      icon: 'car',
      shortDescription: 'Borrow against your car\'s value while keeping full use of your vehicle.',
      longDescription: 'Auto title loans allow you to use your vehicle as collateral to secure a loan. You keep driving your car while we hold the title. Get fast approval and competitive rates.',
      benefits: [
        'Keep driving your car',
        'Fast approval process',
        'No credit check required',
        'Same-day funding available',
        'Flexible repayment terms'
      ],
      eligibility: [
        'Clear car title in your name',
        'Valid government-issued ID',
        'Proof of income',
        'Proof of residence'
      ],
      howItWorks: [
        { step: 1, title: 'Apply Online or Visit Us', description: 'Fill out our simple application' },
        { step: 2, title: 'Get Approved', description: 'We assess your vehicle and approve your loan' },
        { step: 3, title: 'Receive Your Cash', description: 'Get your money the same day' }
      ],
      faq: [
        { question: 'How much can I borrow?', answer: 'Loan amounts depend on your vehicle\'s value, typically $2,500 to $50,000.' },
        { question: 'Do I keep my car?', answer: 'Yes! You keep driving your car. We only hold the title.' }
      ],
      metaTitle: 'Auto Title Loans - Fast Cash Using Your Car | Poker Title Loans',
      metaDescription: 'Get auto title loans with fast approval. Keep driving your car while you repay. Licensed lender in Florida and California.'
    },
    {
      slug: 'truck-title-loans',
      name: 'Truck Title Loans',
      icon: 'truck',
      shortDescription: 'Get more cash with your truck\'s higher value. Perfect for pickups and commercial vehicles.',
      longDescription: 'Truck title loans offer higher loan amounts due to the typically higher value of trucks. Whether you have a pickup, SUV, or commercial truck, we can help you access cash quickly.',
      benefits: [
        'Higher loan amounts for trucks',
        'Keep using your truck',
        'Commercial vehicles accepted',
        'Fast approval process'
      ],
      eligibility: [
        'Clear truck title in your name',
        'Valid government-issued ID',
        'Proof of income',
        'Proof of residence'
      ],
      howItWorks: [
        { step: 1, title: 'Apply', description: 'Submit your application online or in person' },
        { step: 2, title: 'Vehicle Assessment', description: 'We evaluate your truck\'s value' },
        { step: 3, title: 'Get Cash', description: 'Receive your funds same day' }
      ],
      faq: [
        { question: 'What types of trucks qualify?', answer: 'We accept pickup trucks, SUVs, vans, and commercial trucks.' }
      ],
      metaTitle: 'Truck Title Loans - Higher Cash for Your Truck | Poker Title Loans',
      metaDescription: 'Truck title loans with higher loan amounts. Pickup trucks, SUVs, and commercial vehicles accepted. Fast approval.'
    },
    {
      slug: 'motorcycle-title-loans',
      name: 'Motorcycle Title Loans',
      icon: 'motorcycle',
      shortDescription: 'Turn your motorcycle into quick cash. Keep riding while you pay back your loan.',
      longDescription: 'Motorcycle title loans let you use your bike as collateral. Whether you have a Harley-Davidson, sport bike, or cruiser, we can help you get cash quickly.',
      benefits: [
        'Keep riding your motorcycle',
        'All motorcycle types accepted',
        'Fast cash same day',
        'Competitive rates'
      ],
      eligibility: [
        'Clear motorcycle title',
        'Valid ID',
        'Proof of income',
        'Proof of residence'
      ],
      howItWorks: [
        { step: 1, title: 'Apply', description: 'Quick online application' },
        { step: 2, title: 'Approval', description: 'Get approved in 30 minutes' },
        { step: 3, title: 'Cash', description: 'Receive your money' }
      ],
      faq: [
        { question: 'What motorcycles qualify?', answer: 'All types including Harley-Davidson, sport bikes, cruisers, and more.' }
      ],
      metaTitle: 'Motorcycle Title Loans - Cash for Your Bike | Poker Title Loans',
      metaDescription: 'Get motorcycle title loans fast. All bike types accepted. Keep riding while you repay. Same-day funding available.'
    },
    {
      slug: 'title-loan-refinancing',
      name: 'Title Loan Refinancing',
      icon: 'refresh',
      shortDescription: 'Lower your payments or get extra cash by refinancing your existing title loan.',
      longDescription: 'If you have an existing title loan with another lender, we can help you refinance it for better terms. Lower your interest rate, reduce your monthly payments, or access additional cash.',
      benefits: [
        'Lower interest rates',
        'Reduced monthly payments',
        'Access additional cash',
        'Better loan terms'
      ],
      eligibility: [
        'Existing title loan',
        'Clear title (or close to payoff)',
        'Valid ID',
        'Proof of income'
      ],
      howItWorks: [
        { step: 1, title: 'Review', description: 'We review your current loan' },
        { step: 2, title: 'Offer', description: 'Get a better rate offer' },
        { step: 3, title: 'Save', description: 'Start saving money' }
      ],
      faq: [
        { question: 'Can I refinance if I still owe money?', answer: 'Yes, we can pay off your existing loan and provide better terms.' }
      ],
      metaTitle: 'Title Loan Refinancing - Lower Your Payments | Poker Title Loans',
      metaDescription: 'Refinance your title loan for better rates and lower payments. Get extra cash. We pay off your old loan.'
    },
    {
      slug: 'same-day-title-loans',
      name: 'Same Day Title Loans',
      icon: 'clock',
      shortDescription: 'Need cash today? Get approved and funded the same day you apply.',
      longDescription: 'Our same-day title loans are designed for when you need money fast. Apply in the morning and have cash in your hands by afternoon. We streamline the process to get you funded as quickly as possible.',
      benefits: [
        'Same-day funding',
        'Quick 30-minute approval',
        'Minimal paperwork',
        'Cash in hand today'
      ],
      eligibility: [
        'Clear vehicle title',
        'Valid ID',
        'Proof of income',
        'Apply before 2 PM'
      ],
      howItWorks: [
        { step: 1, title: 'Apply Early', description: 'Submit application before 2 PM' },
        { step: 2, title: 'Fast Approval', description: 'Get approved in 30 minutes' },
        { step: 3, title: 'Same-Day Cash', description: 'Receive funds today' }
      ],
      faq: [
        { question: 'What time do I need to apply?', answer: 'Apply before 2 PM for same-day funding.' }
      ],
      metaTitle: 'Same Day Title Loans - Cash Today | Poker Title Loans',
      metaDescription: 'Get same-day title loans. Apply before 2 PM and receive cash today. Fast 30-minute approval process.'
    },
    {
      slug: 'bad-credit-title-loans',
      name: 'Bad Credit Title Loans',
      icon: 'check',
      shortDescription: 'Bad credit? No credit? No problem. Your vehicle is your credit.',
      longDescription: 'We understand that everyone has a different financial history. With bad credit title loans, we focus on your vehicle\'s value, not your credit score. Bad credit, no credit, bankruptcy - we work with everyone.',
      benefits: [
        'No credit check',
        'Bad credit accepted',
        'Bankruptcy OK',
        'Vehicle value is key'
      ],
      eligibility: [
        'Clear vehicle title',
        'Valid ID',
        'Proof of income',
        'Any credit score'
      ],
      howItWorks: [
        { step: 1, title: 'Apply', description: 'No credit check required' },
        { step: 2, title: 'Vehicle Assessment', description: 'We value your car' },
        { step: 3, title: 'Get Approved', description: 'Based on vehicle, not credit' }
      ],
      faq: [
        { question: 'Will you check my credit?', answer: 'No, we don\'t run traditional credit checks. Your vehicle\'s value is what matters.' }
      ],
      metaTitle: 'Bad Credit Title Loans - No Credit Check | Poker Title Loans',
      metaDescription: 'Bad credit title loans with no credit check. Bankruptcy OK. We approve based on your vehicle, not your credit score.'
    },
    {
      slug: 'online-title-loans',
      name: 'Online Title Loans',
      icon: 'laptop',
      shortDescription: 'Apply from anywhere. Get approved online without visiting our office.',
      longDescription: 'Our online title loans let you apply from the comfort of your home. Complete the entire process online - application, approval, and funding. Perfect for busy schedules.',
      benefits: [
        'Apply from home',
        'No office visit required',
        'Online document submission',
        'Electronic funding'
      ],
      eligibility: [
        'Clear vehicle title',
        'Smartphone or computer',
        'Digital photos of vehicle',
        'Bank account for direct deposit'
      ],
      howItWorks: [
        { step: 1, title: 'Online Application', description: 'Fill out our web form' },
        { step: 2, title: 'Upload Documents', description: 'Submit photos and documents' },
        { step: 3, title: 'Direct Deposit', description: 'Funds sent to your bank' }
      ],
      faq: [
        { question: 'Do I need to visit a location?', answer: 'No, the entire process can be completed online.' }
      ],
      metaTitle: 'Online Title Loans - Apply From Home | Poker Title Loans',
      metaDescription: 'Apply for online title loans from home. No office visit required. Get approved and funded electronically.'
    },
    {
      slug: 'emergency-title-loans',
      name: 'Emergency Title Loans',
      icon: 'alert',
      shortDescription: 'Facing an emergency? Get fast cash when you need it most.',
      longDescription: 'When unexpected expenses arise, our emergency title loans provide quick access to cash. Medical bills, car repairs, urgent home repairs - we help you handle emergencies quickly.',
      benefits: [
        'Fastest possible approval',
        'Emergency situations prioritized',
        'Cash within hours',
        '24/7 online applications'
      ],
      eligibility: [
        'Clear vehicle title',
        'Valid ID',
        'Any income proof',
        'Emergency need'
      ],
      howItWorks: [
        { step: 1, title: 'Emergency Application', description: 'Mark your application as urgent' },
        { step: 2, title: 'Priority Processing', description: 'We fast-track your approval' },
        { step: 3, title: 'Quick Cash', description: 'Get funds in hours' }
      ],
      faq: [
        { question: 'How fast can I get money?', answer: 'In emergency situations, we can often fund within a few hours.' }
      ],
      metaTitle: 'Emergency Title Loans - Fast Cash for Emergencies | Poker Title Loans',
      metaDescription: 'Emergency title loans for urgent needs. Get cash within hours. Priority processing for emergency situations.'
    }
  ];
}

export function getService(slug: string): Service | undefined {
  const services = getAllServices();
  return services.find(s => s.slug === slug);
}

// Load Florida locations
export function getFloridaLocations(): Location[] {
  try {
    const filePath = path.join(DATA_BASE_PATH, 'locations-florida.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return data.locations || [];
  } catch (error) {
    console.error('Error loading Florida locations:', error);
    return [];
  }
}

// Load California locations
export function getCaliforniaLocations(): Location[] {
  try {
    const filePath = path.join(DATA_BASE_PATH, 'locations-california.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return data.locations || [];
  } catch (error) {
    console.error('Error loading California locations:', error);
    return [];
  }
}

// Get all locations grouped by state
export function getAllLocations(): { florida: Location[]; california: Location[] } {
  return {
    florida: getFloridaLocations(),
    california: getCaliforniaLocations()
  };
}

// Load state compliance data
export function getStateCompliance(stateCode: string): StateCompliance | null {
  try {
    const filePath = path.join(DATA_BASE_PATH, 'state-compliance', `${stateCode}.json`);
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    console.error(`Error loading state compliance for ${stateCode}:`, error);
    return null;
  }
}

// Helper function to derive stateSlug from stateCode
function deriveStateSlug(stateCode: string): string {
  const stateSlugMap: Record<string, string> = {
    'FL': 'florida',
    'CA': 'california'
  };
  return stateSlugMap[stateCode?.toUpperCase()] || stateCode?.toLowerCase() || '';
}

// Helper function to normalize city page data
function normalizeCityPage(data: Record<string, unknown>): CityPage {
  // Handle inconsistent state field naming
  const stateCode = (data.stateCode as string) || '';
  const state = (data.state as string) || (data.stateName as string) || '';
  const stateSlug = (data.stateSlug as string) || deriveStateSlug(stateCode);

  return {
    ...data,
    state,
    stateCode,
    stateSlug,
  } as CityPage;
}

// Load city page data
export function getCityPage(stateSlug: string, citySlug: string): CityPage | null {
  try {
    const stateCode = stateSlug === 'florida' ? 'fl' : 'ca';
    const filePath = path.join(DATA_BASE_PATH, 'city-pages', `${citySlug}-${stateCode}.json`);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    // Normalize the data to handle inconsistent schema
    return normalizeCityPage(data);
  } catch (error) {
    console.error(`Error loading city page for ${citySlug}:`, error);
    return null;
  }
}

// Get all city pages
export function getAllCityPages(): CityPage[] {
  try {
    const cityPagesDir = path.join(DATA_BASE_PATH, 'city-pages');
    const files = fs.readdirSync(cityPagesDir);
    const cityPages: CityPage[] = [];

    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(cityPagesDir, file);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        // Normalize the data to handle inconsistent schema
        const normalizedData = normalizeCityPage(data);
        cityPages.push(normalizedData);
      }
    }

    return cityPages;
  } catch (error) {
    console.error('Error loading city pages:', error);
    return [];
  }
}

// Get city pages by state
export function getCityPagesByState(stateSlug: string): CityPage[] {
  const allPages = getAllCityPages();
  return allPages.filter(p => p.stateSlug === stateSlug);
}

// Get state data
export function getStateData(stateSlug: string): { name: string; code: string; slug: string; cities: CityPage[] } | null {
  const stateMap: Record<string, { name: string; code: string }> = {
    florida: { name: 'Florida', code: 'FL' },
    california: { name: 'California', code: 'CA' }
  };

  const state = stateMap[stateSlug];
  if (!state) return null;

  const cities = getCityPagesByState(stateSlug);

  return {
    name: state.name,
    code: state.code,
    slug: stateSlug,
    cities
  };
}

// Get all states
export function getAllStates(): { name: string; code: string; slug: string }[] {
  return [
    { name: 'Florida', code: 'FL', slug: 'florida' },
    { name: 'California', code: 'CA', slug: 'california' }
  ];
}

// Business profile
export interface BusinessProfile {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  states: string[];
  services: string[];
  yearEstablished: number;
  description: string;
}

export function getBusinessProfile(): BusinessProfile {
  try {
    const filePath = path.join(DATA_BASE_PATH, 'business-profile.json');
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    console.error('Error loading business profile:', error);
    return {
      name: 'Poker Title Loans',
      tagline: 'Fast Cash Using Your Car Title',
      phone: '(800) 555-1234',
      email: 'info@pokertitleloans.com',
      address: 'Multiple Locations in Florida and California',
      states: ['Florida', 'California'],
      services: ['Auto Title Loans', 'Truck Title Loans', 'Motorcycle Title Loans'],
      yearEstablished: 2010,
      description: 'Licensed title loan provider serving Florida and California.'
    };
  }
}
