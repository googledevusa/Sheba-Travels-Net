'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'sheba_travels_site_config_v1';

export const DEFAULT_HEADER_CONFIG = {
  brandBn: 'সেবা ট্রাভেলস ইন্টারন্যাশনাল',
  brandEn: 'Sheba Travels International',
  ctaBn: 'প্যাকেজ সাজান',
  ctaEn: 'Build Package',
  menuItems: [
    { id: 'nav-flight', labelBn: 'ফ্লাইট', labelEn: 'Flight', href: '#flight-ticketing' },
    { id: 'nav-builder', labelBn: 'ওমরাহ বিল্ডার', labelEn: 'Umrah Builder', href: '#builder' },
    { id: 'nav-packages', labelBn: 'ওমরাহ প্যাকেজ', labelEn: 'Umrah Packages', href: '#packages' },
    { id: 'nav-contact', labelBn: 'যোগাযোগ', labelEn: 'Contact', href: '#footer' },
  ],
};

export const DEFAULT_FOOTER_CONFIG = {
  address: 'TA-118/3, Gulshan Badda Link Road, Behind PRAN Center, Dhaka, Bangladesh.',
  hotline: '+৮৮০ ১৭১১-০০০০০০',
  email: 'info@shebatravels.net',
  whatsappNumber: '8801711000000',
  copyright: '© ২০২৬ Sheba Travels International. All rights reserved.',
  socials: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
  },
  companyLinks: [
    { id: 'comp-1', labelBn: 'আমাদের সম্পর্কে', labelEn: 'About Us', href: '#' },
    { id: 'comp-2', labelBn: 'কোম্পানি প্রফাইল', labelEn: 'Company Profile', href: '#' },
    { id: 'comp-3', labelBn: 'পরিচালক পর্ষদ', labelEn: 'Board of Directors', href: '#' },
    { id: 'comp-4', labelBn: 'নোটিশ', labelEn: 'Notice', href: '#' },
    { id: 'comp-5', labelBn: 'ক্যারিয়ার', labelEn: 'Career', href: '#' },
  ],
  usefulLinks: [
    { id: 'use-1', labelBn: 'সার্কল বাংলাদেশ', labelEn: 'Cirkle Bangladesh', href: '#' },
    { id: 'use-2', labelBn: 'বিডি টিকেটস', labelEn: 'BD Tickets', href: '#' },
    { id: 'use-3', labelBn: 'সেবা শপ', labelEn: 'Sheba Shop', href: '#' },
    { id: 'use-4', labelBn: 'বিঞ্জ কাফেলা', labelEn: 'Binge Kafela', href: '#' },
  ],
  helpLinks: [
    { id: 'help-1', labelBn: 'সাপোর্ট চ্যানেল', labelEn: 'Speak Up Channel', href: '#' },
    { id: 'help-2', labelBn: 'ফেক ওয়েবসাইট রিপোর্ট', labelEn: 'Report A Fake Website', href: '#' },
    { id: 'help-3', labelBn: 'এবিএসি পলিসি', labelEn: 'ABAC Policy', href: '#' },
    { id: 'help-4', labelBn: 'গ্রাহক সহায়তা', labelEn: 'Support', href: '#builder' },
  ],
};

export const DEFAULT_UMRAH_PACKAGES = [
  {
    id: 'pkg-economy-7d',
    bannerTheme: 'emerald',
    isFeatured: false,
    badgeBn: 'জনপ্রিয়',
    badgeEn: 'Popular',
    bannerNoteBn: 'মক্কা ও মদিনা পূর্ণাঙ্গ সফর',
    bannerNoteEn: 'Complete Makkah & Madinah Journey',
    categoryLabelBn: 'ওমরাহ প্যাকেজ',
    categoryLabelEn: 'Umrah Package',
    durationBn: '৭ রাত / ৮ দিন',
    durationEn: '7 Nights / 8 Days',
    titleBn: '৭ দিনের সাশ্রয়ী ওমরাহ প্যাকেজ',
    titleEn: '7 Days Economy Umrah Package',
    subtitleBn: 'মক্কা ৩★ হোটেল (হারাম থেকে ৬০০মি)',
    subtitleEn: 'Makkah 3★ Hotel (600m from Haram)',
    makkahHotelBn: 'মক্কা ৩★ হোটেল (হারাম থেকে ৬০০মি)',
    makkahHotelEn: 'Makkah 3★ Hotel (600m from Haram)',
    madinahHotelBn: 'মদিনা ৩★ হোটেল (নববী থেকে ৩৫০মি)',
    madinahHotelEn: 'Madinah 3★ Hotel (350m from Nabawi)',
    price: 139000,
    priceLabelBn: 'প্যাকেজ মূল্য (জনপ্রতি)',
    priceLabelEn: 'Starting per person',
    ctaBn: 'বুকিং করুন →',
    ctaEn: 'Book Now →',
    ctaHref: '#builder',
    highlightsBn: 'ওমরাহ ভিসা ও ইন্স্যুরেন্স, এয়ার টিকেট, এসি ট্রান্সফার ও জিয়ারাহ',
    highlightsEn: 'Umrah visa & insurance, airfare, AC transfers & Ziyarah',
  },
  {
    id: 'pkg-comfort-10d',
    bannerTheme: 'royal',
    isFeatured: true,
    badgeBn: 'বেস্ট ভ্যালু',
    badgeEn: 'Best Value',
    bannerNoteBn: 'মক্কা ও মদিনা পূর্ণাঙ্গ সফর',
    bannerNoteEn: 'Complete Makkah & Madinah Journey',
    categoryLabelBn: 'ওমরাহ প্যাকেজ',
    categoryLabelEn: 'Umrah Package',
    durationBn: '১০ রাত / ১১ দিন',
    durationEn: '10 Nights / 11 Days',
    titleBn: '১০ দিনের কমফোর্ট ওমরাহ প্যাকেজ',
    titleEn: '10 Days Comfort Umrah Package',
    subtitleBn: 'মক্কা ৪★ হোটেল (হারাম থেকে ২৫০মি)',
    subtitleEn: 'Makkah 4★ Hotel (250m from Haram)',
    makkahHotelBn: 'মক্কা ৪★ হোটেল (হারাম থেকে ২৫০মি)',
    makkahHotelEn: 'Makkah 4★ Hotel (250m from Haram)',
    madinahHotelBn: 'মদিনা ৪★ হোটেল (নববী থেকে ১৫০মি)',
    madinahHotelEn: 'Madinah 4★ Hotel (150m from Nabawi)',
    price: 178000,
    priceLabelBn: 'প্যাকেজ মূল্য (জনপ্রতি)',
    priceLabelEn: 'Starting per person',
    ctaBn: 'বুকিং করুন →',
    ctaEn: 'Book Now →',
    ctaHref: '#builder',
    highlightsBn: 'ওমরাহ ভিসা, এয়ার টিকেট, ব্রেকফাস্ট, ট্রান্সফার ও গাইডেড জিয়ারাহ',
    highlightsEn: 'Umrah visa, airfare, breakfast, transfers & guided Ziyarah',
  },
  {
    id: 'pkg-premium-14d',
    bannerTheme: 'gold',
    isFeatured: false,
    badgeBn: 'ভিআইপি',
    badgeEn: 'VIP',
    bannerNoteBn: 'মক্কা ও মদিনা পূর্ণাঙ্গ সফর',
    bannerNoteEn: 'Complete Makkah & Madinah Journey',
    categoryLabelBn: 'ওমরাহ প্যাকেজ',
    categoryLabelEn: 'Umrah Package',
    durationBn: '১৪ রাত / ১৫ দিন',
    durationEn: '14 Nights / 15 Days',
    titleBn: '১৪ দিনের প্রিমিয়াম ওমরাহ প্যাকেজ',
    titleEn: '14 Days Premium Umrah Package',
    subtitleBn: 'মক্কা ৫★ ক্লক টাওয়ার / নিকটবর্তী',
    subtitleEn: 'Makkah 5★ Clock Tower / Nearby',
    makkahHotelBn: 'মক্কা ৫★ ক্লক টাওয়ার / নিকটবর্তী',
    makkahHotelEn: 'Makkah 5★ Clock Tower / Nearby',
    madinahHotelBn: 'মদিনা ৫★ মার্কাজিয়া হোটেল',
    madinahHotelEn: 'Madinah 5★ Markazia Hotel',
    price: 245000,
    priceLabelBn: 'প্যাকেজ মূল্য (জনপ্রতি)',
    priceLabelEn: 'Starting per person',
    ctaBn: 'বুকিং করুন →',
    ctaEn: 'Book Now →',
    ctaHref: '#builder',
    highlightsBn: 'ডাইরেক্ট ফ্লাইট অপশন, ৫★ হোটেল, প্রাইভেট ট্রান্সফার ও বিশেষ মুয়াল্লিম',
    highlightsEn: 'Direct flight option, 5★ hotels, private transfer & dedicated Muallim',
  },
];

export const DEFAULT_BUILDER_STEPS = [
  {
    id: 'step-duration',
    key: 'duration',
    titleBn: '১. সফরের সময়কাল নির্বাচন করুন',
    titleEn: '1. Choose Trip Duration',
    options: [
      { id: '7d', days: 7, labelBn: '৭ দিনের পরিকল্পনা', labelEn: '7 Days Plan', descBn: 'সংক্ষিপ্ত ওমরাহ সফর', descEn: 'Short Umrah trip', price: 36000 },
      { id: '10d', days: 10, labelBn: '১০ দিনের পরিকল্পনা', labelEn: '10 Days Plan', descBn: 'স্ট্যান্ডার্ড ওমরাহ সফর', descEn: 'Standard Umrah trip', price: 45000 },
      { id: '14d', days: 14, labelBn: '১৪ দিনের পরিকল্পনা', labelEn: '14 Days Plan', descBn: 'পূর্ণাঙ্গ মক্কা ও মদিনা সফর', descEn: 'Complete Makkah & Madinah stay', price: 56000 },
    ],
  },
  {
    id: 'step-flight',
    key: 'flight',
    titleBn: '২. ফ্লাইটের ধরন নির্বাচন করুন',
    titleEn: '2. Select Flight Type',
    options: [
      { id: 'transit', labelBn: 'ট্রানজিট ফ্লাইট', labelEn: 'Transit Flight', descBn: 'সাশ্রয়ী এয়ারলাইন অপশন', descEn: 'Budget-friendly airline option', price: 85000 },
      { id: 'direct', labelBn: 'ডাইরেক্ট ফ্লাইট', labelEn: 'Direct Flight', descBn: 'সরাসরি ঢাকা – জেদ্দা/মদিনা', descEn: 'Direct Dhaka – Jeddah/Madinah', price: 105000 },
    ],
  },
  {
    id: 'step-visa',
    key: 'visa',
    titleBn: '৩. ভিসা ও ইন্স্যুরেন্স নির্বাচন করুন',
    titleEn: '3. Select Visa & Insurance',
    options: [
      { id: 'umrah_ins', labelBn: 'ইন্স্যুরেন্সসহ ওমরাহ ভিসা', labelEn: 'Umrah Visa with Insurance', descBn: 'সৌদি ওমরাহ ভিসা ও হেলথ ইন্স্যুরেন্স', descEn: 'Saudi Umrah visa & health insurance', price: 18000 },
      { id: 'tourist_ins', labelBn: 'ট্যুরিস্ট / মাল্টিপল ভিসা', labelEn: 'Tourist / Multiple Visa', descBn: '১ বছর মেয়াদী ভিসা ও ইন্স্যুরেন্স', descEn: '1-year validity visa & insurance', price: 24000 },
    ],
  },
  {
    id: 'step-hotel',
    key: 'hotel',
    isOneTime: true,
    multiplyByDuration: true,
    titleBn: '৪. মক্কা ও মদিনার হোটেল নির্বাচন করুন',
    titleEn: '4. Choose Makkah & Madinah Hotel',
    options: [
      {
        id: 'hotel_3star',
        labelBn: 'মক্কা ও মদিনা ৩★ স্ট্যান্ডার্ড হোটেল',
        labelEn: 'Makkah & Madinah 3★ Standard Hotel',
        descBn: 'মক্কা হারাম থেকে ৬০০-৮০০মি এবং মদিনা নববী থেকে ৩০০-৫০০মি (প্রতি দিনের হারে হিসাব হবে)',
        descEn: 'Makkah 600-800m from Haram & Madinah 300-500m from Nabawi (multiplied by trip days)',
        price: 3500,
      },
      {
        id: 'hotel_4star',
        labelBn: 'মক্কা ও মদিনা ৪★ প্রিমিয়াম হোটেল',
        labelEn: 'Makkah & Madinah 4★ Premium Hotel',
        descBn: 'মক্কা হারাম থেকে ২৫০-৪০০মি এবং মদিনা নববী থেকে ১৫০-২৫০মি (প্রতি দিনের হারে হিসাব হবে)',
        descEn: 'Makkah 250-400m from Haram & Madinah 150-250m from Nabawi (multiplied by trip days)',
        price: 6500,
      },
      {
        id: 'hotel_5star',
        labelBn: 'মক্কা ও মদিনা ৫★ ক্লক টাওয়ার / মার্কাজিয়া হোটেল',
        labelEn: 'Makkah & Madinah 5★ Clock Tower / Markazia Hotel',
        descBn: 'হারাম চত্বর ও মসজিদে নববীর একদম নিকটে (প্রতি দিনের হারে হিসাব হবে)',
        descEn: 'Steps from Masjid al-Haram & Masjid an-Nabawi (multiplied by trip days)',
        price: 12000,
      },
    ],
  },
  {
    id: 'step-room',
    key: 'room',
    isOneTime: true,
    titleBn: '৫. রুম শেয়ারিং ধরন নির্বাচন করুন',
    titleEn: '5. Select Room Sharing',
    options: [
      { id: 'quad', labelBn: '৪ বেড শেয়ারিং (Quad)', labelEn: 'Quad Sharing (4 Beds)', descBn: 'প্রতি রুমে ৪ জন', descEn: '4 pilgrims per room', price: 0 },
      { id: 'triple', labelBn: '৩ বেড শেয়ারিং (Triple)', labelEn: 'Triple Sharing (3 Beds)', descBn: 'প্রতি রুমে ৩ জন', descEn: '3 pilgrims per room', price: 7000 },
      { id: 'double', labelBn: '২ বেড প্রাইভেট (Double)', labelEn: 'Double Private (2 Beds)', descBn: 'দম্পতি বা পরিবারের জন্য', descEn: 'Ideal for couples or families', price: 16000 },
    ],
  },
  {
    id: 'step-transport',
    key: 'transport',
    titleBn: '৬. সৌদি আরবে যাতায়াত ব্যবস্থা',
    titleEn: '6. Saudi Local Transport',
    options: [
      { id: 'bus', labelBn: 'গ্রুপ এসি বাস ট্রান্সফার', labelEn: 'Group AC Bus Transfer', descBn: 'জেদ্দা – মক্কা – মদিনা এসি বাস', descEn: 'Jeddah – Makkah – Madinah AC bus', price: 0 },
      { id: 'private_car', labelBn: 'প্রাইভেট জিএমসি / কার', labelEn: 'Private GMC / Car', descBn: 'পরিবারের জন্য আলাদা গাড়ি', descEn: 'Dedicated private vehicle', price: 12000 },
      { id: 'haramain_train', labelBn: 'হারামাইন হাই-স্পিড ট্রেন', labelEn: 'Haramain High-Speed Train', descBn: 'মক্কা ↔ মদিনা বুলেট ট্রেন', descEn: 'Makkah ↔ Madinah bullet train', price: 9500 },
    ],
  },
  {
    id: 'step-meal',
    key: 'meal',
    titleBn: '৭. খাবার প্যাকেজ নির্বাচন করুন',
    titleEn: '7. Select Meal Plan',
    options: [
      { id: 'no_meal', labelBn: 'খাবার ব্যতীত (Room Only)', labelEn: 'Room Only (No Meals)', descBn: 'নিজস্ব ব্যবস্থাপনায় খাবার', descEn: 'Meals on your own', price: 0 },
      { id: 'breakfast', labelBn: 'সকালের নাশতা (Breakfast)', labelEn: 'Daily Breakfast', descBn: 'হোটেল বুফে ব্রেকফাস্ট', descEn: 'Hotel buffet breakfast', price: 6500 },
      { id: 'full_board', labelBn: 'বাংলাদেশি ৩ বেলা খাবার', labelEn: '3 Bangladeshi Meals Daily', descBn: 'সকাল, দুপুর ও রাতের খাবার', descEn: 'Breakfast, lunch & dinner', price: 14500 },
    ],
  },
  {
    id: 'step-ziyarah',
    key: 'ziyarah',
    isOneTime: true,
    titleBn: '৮. জিয়ারাহ প্যাকেজ নির্বাচন করুন',
    titleEn: '8. Choose Ziyarah Package',
    options: [
      { id: 'standard_ziyarah', labelBn: 'মক্কা ও মদিনা ঐতিহাসিক জিয়ারাহ', labelEn: 'Makkah & Madinah Historical Ziyarah', descBn: 'গাইডসহ প্রধান জিয়ারাহ স্থানসমূহ', descEn: 'Guided visit to key historical sites', price: 0 },
      { id: 'extended_taif', labelBn: 'তায়েফ ও বদরসহ বিশেষ জিয়ারাহ', labelEn: 'Extended Ziyarah (Taif & Badr)', descBn: 'তায়েফ ও বদর প্রান্তর ভ্রমণ', descEn: 'Includes Taif & Badr excursion', price: 6500 },
    ],
  },
  {
    id: 'step-guide',
    key: 'guide',
    isOneTime: true,
    titleBn: '৯. মুয়াল্লিম ও যাত্রী সংখ্যা নির্ধারণ করুন',
    titleEn: '9. Muallim Guide & Travelers',
    isTravelerStep: true,
    options: [
      { id: 'group_muallim', labelBn: 'অভিজ্ঞ মুয়াল্লিম ও গ্রুপ গাইড', labelEn: 'Experienced Muallim & Group Guide', descBn: 'ওমরাহ পালনে সার্বক্ষণিক দিকনির্দেশনা', descEn: 'Step-by-step Umrah guidance', price: 0 },
      { id: 'dedicated_muallim', labelBn: 'পার্সোনাল ডেডিকেটেড মুয়াল্লিম', labelEn: 'Personal Dedicated Muallim', descBn: 'আপনার পরিবারের জন্য আলাদা আলেম গাইড', descEn: 'Private scholar guide for your family', price: 15000 },
    ],
  },
];

const INITIAL_STATE = {
  header: DEFAULT_HEADER_CONFIG,
  footer: DEFAULT_FOOTER_CONFIG,
  umrahPackages: DEFAULT_UMRAH_PACKAGES,
  builderSteps: DEFAULT_BUILDER_STEPS,
};

const FALLBACK_CONTEXT = {
  config: INITIAL_STATE,
  hydrated: false,
  updateHeaderContent: () => {},
  addHeaderMenuItem: () => {},
  updateHeaderMenuItem: () => {},
  deleteHeaderMenuItem: () => {},
  moveHeaderMenuItem: () => {},
  updateFooterContent: () => {},
  addFooterColumnLink: () => {},
  updateFooterColumnLink: () => {},
  deleteFooterColumnLink: () => {},
  addUmrahPackage: () => {},
  updateUmrahPackage: () => {},
  deleteUmrahPackage: () => {},
  moveUmrahPackage: () => {},
  addBuilderStep: () => {},
  updateBuilderStep: () => {},
  deleteBuilderStep: () => {},
  moveBuilderStep: () => {},
  addStepOption: () => {},
  updateStepOption: () => {},
  deleteStepOption: () => {},
};

const SiteConfigContext = createContext(null);

function migrateBuilderSteps(steps) {
  if (!Array.isArray(steps) || !steps.length) return DEFAULT_BUILDER_STEPS;

  const hasLegacySplitHotels = steps.some(
    (s) => s.key === 'makkahHotel' || s.key === 'madinahHotel'
  );

  if (hasLegacySplitHotels) {
    return DEFAULT_BUILDER_STEPS;
  }

  return steps;
}

function normalizeParsedConfig(parsed, fallback) {
  return {
    header: {
      ...DEFAULT_HEADER_CONFIG,
      ...(parsed?.header || {}),
      menuItems: Array.isArray(parsed?.header?.menuItems)
        ? parsed.header.menuItems
        : DEFAULT_HEADER_CONFIG.menuItems,
    },
    footer: {
      ...DEFAULT_FOOTER_CONFIG,
      ...(parsed?.footer || {}),
      socials: {
        ...DEFAULT_FOOTER_CONFIG.socials,
        ...(parsed?.footer?.socials || {}),
      },
      companyLinks: Array.isArray(parsed?.footer?.companyLinks)
        ? parsed.footer.companyLinks
        : DEFAULT_FOOTER_CONFIG.companyLinks,
      usefulLinks: Array.isArray(parsed?.footer?.usefulLinks)
        ? parsed.footer.usefulLinks
        : DEFAULT_FOOTER_CONFIG.usefulLinks,
      helpLinks: Array.isArray(parsed?.footer?.helpLinks)
        ? parsed.footer.helpLinks
        : DEFAULT_FOOTER_CONFIG.helpLinks,
    },
    umrahPackages: Array.isArray(parsed?.umrahPackages)
      ? parsed.umrahPackages
      : fallback.umrahPackages,
    builderSteps: migrateBuilderSteps(parsed?.builderSteps),
  };
}

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setConfig((prev) => normalizeParsedConfig(parsed, prev));
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        const parsed = JSON.parse(event.newValue);
        setConfig((prev) => normalizeParsedConfig(parsed, prev));
      } catch {
        // Ignore malformed storage updates
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const persistConfig = useCallback((nextConfig) => {
    setConfig(nextConfig);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  // Header actions
  const updateHeaderContent = useCallback(
    (updates) => {
      persistConfig({
        ...config,
        header: { ...config.header, ...updates },
      });
    },
    [config, persistConfig]
  );

  const addHeaderMenuItem = useCallback(
    (item) => {
      const created = {
        id: `hnav-${Date.now()}`,
        labelBn: item.labelBn,
        labelEn: item.labelEn,
        href: item.href || '#',
      };
      persistConfig({
        ...config,
        header: {
          ...config.header,
          menuItems: [...config.header.menuItems, created],
        },
      });
    },
    [config, persistConfig]
  );

  const updateHeaderMenuItem = useCallback(
    (itemId, updates) => {
      persistConfig({
        ...config,
        header: {
          ...config.header,
          menuItems: config.header.menuItems.map((m) =>
            m.id === itemId ? { ...m, ...updates } : m
          ),
        },
      });
    },
    [config, persistConfig]
  );

  const deleteHeaderMenuItem = useCallback(
    (itemId) => {
      persistConfig({
        ...config,
        header: {
          ...config.header,
          menuItems: config.header.menuItems.filter((m) => m.id !== itemId),
        },
      });
    },
    [config, persistConfig]
  );

  const moveHeaderMenuItem = useCallback(
    (itemId, direction) => {
      const list = [...config.header.menuItems];
      const idx = list.findIndex((m) => m.id === itemId);
      if (idx === -1) return;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= list.length) return;
      const [picked] = list.splice(idx, 1);
      list.splice(target, 0, picked);
      persistConfig({
        ...config,
        header: { ...config.header, menuItems: list },
      });
    },
    [config, persistConfig]
  );

  // Footer actions
  const updateFooterContent = useCallback(
    (updates) => {
      persistConfig({
        ...config,
        footer: {
          ...config.footer,
          ...updates,
          socials: updates.socials
            ? { ...config.footer.socials, ...updates.socials }
            : config.footer.socials,
        },
      });
    },
    [config, persistConfig]
  );

  const addFooterColumnLink = useCallback(
    (columnKey, item) => {
      const created = {
        id: `flink-${Date.now()}`,
        labelBn: item.labelBn,
        labelEn: item.labelEn,
        href: item.href || '#',
      };
      const currentList = Array.isArray(config.footer[columnKey]) ? config.footer[columnKey] : [];
      persistConfig({
        ...config,
        footer: {
          ...config.footer,
          [columnKey]: [...currentList, created],
        },
      });
    },
    [config, persistConfig]
  );

  const updateFooterColumnLink = useCallback(
    (columnKey, itemId, updates) => {
      const currentList = Array.isArray(config.footer[columnKey]) ? config.footer[columnKey] : [];
      persistConfig({
        ...config,
        footer: {
          ...config.footer,
          [columnKey]: currentList.map((m) => (m.id === itemId ? { ...m, ...updates } : m)),
        },
      });
    },
    [config, persistConfig]
  );

  const deleteFooterColumnLink = useCallback(
    (columnKey, itemId) => {
      const currentList = Array.isArray(config.footer[columnKey]) ? config.footer[columnKey] : [];
      persistConfig({
        ...config,
        footer: {
          ...config.footer,
          [columnKey]: currentList.filter((m) => m.id !== itemId),
        },
      });
    },
    [config, persistConfig]
  );

  // Full Umrah Packages CRUD
  const addUmrahPackage = useCallback(
    (pkg) => {
      const created = {
        id: `pkg-${Date.now()}`,
        bannerTheme: pkg.bannerTheme || 'emerald',
        isFeatured: Boolean(pkg.isFeatured),
        badgeBn: pkg.badgeBn ?? 'নতুন',
        badgeEn: pkg.badgeEn ?? 'New',
        bannerNoteBn: pkg.bannerNoteBn ?? 'মক্কা ও মদিনা পূর্ণাঙ্গ সফর',
        bannerNoteEn: pkg.bannerNoteEn ?? 'Complete Makkah & Madinah Journey',
        categoryLabelBn: pkg.categoryLabelBn ?? 'ওমরাহ প্যাকেজ',
        categoryLabelEn: pkg.categoryLabelEn ?? 'Umrah Package',
        durationBn: pkg.durationBn ?? '৭ রাত / ৮ দিন',
        durationEn: pkg.durationEn ?? '7 Nights / 8 Days',
        titleBn: pkg.titleBn || pkg.titleEn || '',
        titleEn: pkg.titleEn || pkg.titleBn || '',
        subtitleBn: pkg.subtitleBn ?? pkg.makkahHotelBn ?? '',
        subtitleEn: pkg.subtitleEn ?? pkg.makkahHotelEn ?? '',
        makkahHotelBn: pkg.makkahHotelBn ?? '',
        makkahHotelEn: pkg.makkahHotelEn ?? '',
        madinahHotelBn: pkg.madinahHotelBn ?? '',
        madinahHotelEn: pkg.madinahHotelEn ?? '',
        price: Number(pkg.price) || 0,
        priceLabelBn: pkg.priceLabelBn ?? 'প্যাকেজ মূল্য (জনপ্রতি)',
        priceLabelEn: pkg.priceLabelEn ?? 'Starting per person',
        ctaBn: pkg.ctaBn ?? 'বুকিং করুন →',
        ctaEn: pkg.ctaEn ?? 'Book Now →',
        ctaHref: pkg.ctaHref ?? '#builder',
        highlightsBn: pkg.highlightsBn ?? '',
        highlightsEn: pkg.highlightsEn ?? '',
      };
      persistConfig({
        ...config,
        umrahPackages: [...(config.umrahPackages || []), created],
      });
    },
    [config, persistConfig]
  );

  const updateUmrahPackage = useCallback(
    (pkgId, updates) => {
      const nextPkgs = (config.umrahPackages || []).map((p) =>
        p.id === pkgId
          ? {
              ...p,
              ...updates,
              isFeatured:
                updates.isFeatured !== undefined ? Boolean(updates.isFeatured) : Boolean(p.isFeatured),
              price: updates.price !== undefined ? Number(updates.price) || 0 : p.price,
            }
          : p
      );
      persistConfig({
        ...config,
        umrahPackages: nextPkgs,
      });
    },
    [config, persistConfig]
  );

  const deleteUmrahPackage = useCallback(
    (pkgId) => {
      const nextPkgs = (config.umrahPackages || []).filter((p) => p.id !== pkgId);
      persistConfig({
        ...config,
        umrahPackages: nextPkgs,
      });
    },
    [config, persistConfig]
  );

  const moveUmrahPackage = useCallback(
    (pkgId, direction) => {
      const list = [...(config.umrahPackages || [])];
      const idx = list.findIndex((p) => p.id === pkgId);
      if (idx === -1) return;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= list.length) return;
      const [picked] = list.splice(idx, 1);
      list.splice(target, 0, picked);
      persistConfig({
        ...config,
        umrahPackages: list,
      });
    },
    [config, persistConfig]
  );

  // Builder Step & Option CRUD
  const addBuilderStep = useCallback(
    (newStep) => {
      const id = `step-${Date.now()}`;
      const created = {
        id,
        key: newStep.key || id,
        titleBn: newStep.titleBn,
        titleEn: newStep.titleEn,
        isOneTime: Boolean(newStep.isOneTime),
        multiplyByDuration: Boolean(newStep.multiplyByDuration),
        isTravelerStep: Boolean(newStep.isTravelerStep),
        options: newStep.options?.length
          ? newStep.options
          : [
              {
                id: `opt-${Date.now()}`,
                labelBn: 'স্ট্যান্ডার্ড অপশন',
                labelEn: 'Standard Option',
                descBn: 'প্যাকেজে অন্তর্ভুক্ত',
                descEn: 'Included in package',
                price: 0,
              },
            ],
      };
      persistConfig({ ...config, builderSteps: [...config.builderSteps, created] });
    },
    [config, persistConfig]
  );

  const updateBuilderStep = useCallback(
    (stepId, updates) => {
      const nextSteps = config.builderSteps.map((s) =>
        s.id === stepId ? { ...s, ...updates } : s
      );
      persistConfig({ ...config, builderSteps: nextSteps });
    },
    [config, persistConfig]
  );

  const deleteBuilderStep = useCallback(
    (stepId) => {
      const nextSteps = config.builderSteps.filter((s) => s.id !== stepId);
      persistConfig({ ...config, builderSteps: nextSteps });
    },
    [config, persistConfig]
  );

  const moveBuilderStep = useCallback(
    (stepId, direction) => {
      const idx = config.builderSteps.findIndex((s) => s.id === stepId);
      if (idx === -1) return;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= config.builderSteps.length) return;
      const copy = [...config.builderSteps];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      persistConfig({ ...config, builderSteps: copy });
    },
    [config, persistConfig]
  );

  const addStepOption = useCallback(
    (stepId, option) => {
      const nextSteps = config.builderSteps.map((s) => {
        if (s.id !== stepId) return s;
        return {
          ...s,
          options: [
            ...s.options,
            {
              id: `opt-${Date.now()}`,
              labelBn: option.labelBn,
              labelEn: option.labelEn,
              descBn: option.descBn || '',
              descEn: option.descEn || '',
              price: Number(option.price) || 0,
            },
          ],
        };
      });
      persistConfig({ ...config, builderSteps: nextSteps });
    },
    [config, persistConfig]
  );

  const updateStepOption = useCallback(
    (stepId, optionId, updates) => {
      const nextSteps = config.builderSteps.map((s) => {
        if (s.id !== stepId) return s;
        return {
          ...s,
          options: s.options.map((opt) =>
            opt.id === optionId
              ? {
                  ...opt,
                  ...updates,
                  price: Number(updates.price ?? opt.price) || 0,
                }
              : opt
          ),
        };
      });
      persistConfig({ ...config, builderSteps: nextSteps });
    },
    [config, persistConfig]
  );

  const deleteStepOption = useCallback(
    (stepId, optionId) => {
      const nextSteps = config.builderSteps.map((s) => {
        if (s.id !== stepId) return s;
        return {
          ...s,
          options: s.options.filter((opt) => opt.id !== optionId),
        };
      });
      persistConfig({ ...config, builderSteps: nextSteps });
    },
    [config, persistConfig]
  );

  return (
    <SiteConfigContext.Provider
      value={{
        config,
        hydrated,
        updateHeaderContent,
        addHeaderMenuItem,
        updateHeaderMenuItem,
        deleteHeaderMenuItem,
        moveHeaderMenuItem,
        updateFooterContent,
        addFooterColumnLink,
        updateFooterColumnLink,
        deleteFooterColumnLink,
        addUmrahPackage,
        updateUmrahPackage,
        deleteUmrahPackage,
        moveUmrahPackage,
        addBuilderStep,
        updateBuilderStep,
        deleteBuilderStep,
        moveBuilderStep,
        addStepOption,
        updateStepOption,
        deleteStepOption,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    return FALLBACK_CONTEXT;
  }
  return ctx;
}