'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import Link from 'next/link';

import {
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    Box,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    Facebook,
    Factory,
    Filter,
    Globe,
    Heart,
    HelpCircle,
    Instagram,
    Linkedin,
    Lock,
    Mail,
    MapPin,
    Menu,
    Phone,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    ThermometerSun,
    Truck,
    Twitter,
    User,
    X,
    Zap
} from 'lucide-react';

/**
 * AGROSPACE ENTERPRISE ARCHITECTURE
 * MODULE: BROWSE CATEGORIES & DYNAMIC FILTERING ENGINE
 * FILE: app/browse-categories/page.tsx
 *
 * AUTHOR: Lead Full-Stack Engineer
 * SPECIFICATION: Ultra-Detailed, SPA Logic, Glassmorphism UI
 */

// --- 1. CONFIGURATION & TYPES (STRICT TYPING) ---

type Language = 'en' | 'am' | 'or' | 'ti';

interface TranslationSet {
    top: { text: string; cur: string; phone: string };
    search: { placeholder: string; btn: string; all: string };
    hero: { title: string; subtitle: string; verified: string };
    filters: { title: string; sort: string; price: string; grade: string; location: string };
    prod: {
        provenance: string;
        seller: string;
        harvest: string;
        stock: string;
        contact: string;
        offer: string;
        grade: string;
    };
    footer: { stay: string; sub_text: string; btn: string; priv: string; terms: string };
}

interface Product {
    id: string;
    name: string;
    category_id: string;
    price: number;
    unit: string;
    seller: string;
    location: string;
    harvest: string;
    stock: number;
    image: string;
    verified: boolean;
    grade: string;
    description: string;
}

interface Category {
    id: string;
    name: Record<Language, string>;
    icon: React.ReactNode;
    count: number;
    description: Record<Language, string>;
    image: string; // 4K URL
    gradient: string;
}

// --- 2. DATA LAYER (DATABASE MOCKUP) ---

const TRANSLATIONS: Record<Language, TranslationSet> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'SEARCH', all: 'ALL' },
        hero: {
            title: 'GLOBAL SOURCING',
            subtitle: 'Select a sector to filter our verified database.',
            verified: 'Verified Producers'
        },
        filters: {
            title: 'Active Filters',
            sort: 'Sort By',
            price: 'Price Range',
            grade: 'Quality Grade',
            location: 'Region'
        },
        prod: {
            provenance: 'Provenance',
            seller: 'Seller',
            harvest: 'Harvest',
            stock: 'Stock',
            contact: 'Contact Seller',
            offer: 'Make Offer',
            grade: 'Grade'
        },
        footer: {
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals.',
            btn: 'SUBSCRIBE',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
        hero: { title: 'ዓለም አቀፍ ምንጭ', subtitle: 'የተረጋገጠውን የመረጃ ቋታችንን ለማጣራት ዘርፍ ይምረጡ።', verified: 'የተረጋገጡ አምራቾች' },
        filters: { title: 'ማጣሪያዎች', sort: 'ቅደም ተከተል', price: 'የዋጋ ክልል', grade: 'የጥራት ደረጃ', location: 'ክልል' },
        prod: {
            provenance: 'መነሻ ቦታ',
            seller: 'ሻጭ',
            harvest: 'ምርት',
            stock: 'ክምችት',
            contact: 'ሻጩን ያግኙ',
            offer: 'ዋጋ ይስጡ',
            grade: 'ደረጃ'
        },
        footer: {
            stay: 'መረጃ ያግኙ',
            sub_text: 'ከ50,000+ በላይ የግብርና ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB (Qarshii Itoophiyaa)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Buna, midhaan, sanyii barbaadaa...', btn: 'BARBAADI', all: 'HUNDA' },
        hero: {
            title: 'MADDA ADDUNYAA',
            subtitle: "Kuusaa deetaa keenya mirkanaa'e calaluuf sekteera filadhu.",
            verified: "Oomishtoota Mirkanaa'an"
        },
        filters: { title: 'Calaltuu', sort: 'Tartiiba', price: 'Gatii', grade: 'Sadarkaa', location: 'Naannoo' },
        prod: {
            provenance: 'Madda',
            seller: 'Gurguraa',
            harvest: 'Oomisha',
            stock: 'Kuusaa',
            contact: 'Quunnamaa',
            offer: 'Gatii Kenni',
            grade: 'Sadarkaa'
        },
        footer: {
            stay: 'Odeeffannoo',
            sub_text: 'Ogeeyyii qonnaa 50,000+ tiin makamaa.',
            btn: "GALMAA'I",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡን፣ እኽሊ፣ ቅባእ እኽሊ ድለይ...', btn: 'ድለይ', all: 'ኩሉ' },
        hero: { title: 'ዓለማዊ ምንጪ', subtitle: 'ብጽሬት ዝተረጋገጹ ፍርያት ንምርካብ ምድብ ምረጽ።', verified: 'ዝተረጋገጹ ኣፍረይቲ' },
        filters: { title: 'መጽረይ', sort: 'ቅደም ተከተል', price: 'ዋጋ', grade: 'ደረጃ', location: 'ቦታ' },
        prod: {
            provenance: 'ቦታ',
            seller: 'ሸቃጣይ',
            harvest: 'ምህርቲ',
            stock: 'ክምችት',
            contact: 'ርክብ',
            offer: 'ዋጋ ሃብ',
            grade: 'ደረጃ'
        },
        footer: { stay: 'ሓበሬታ ርኸብ', sub_text: 'ናብ 50,000+ ይቀላቀሉ።', btn: 'ምዝገባ', priv: 'ግላዊ ፖሊሲ', terms: 'ውዕል ኣገልግሎት' }
    }
};

// FULL DATA SET FOR PRECISE FILTERING
const CATEGORIES_DB: Category[] = [
    {
        id: 'coffee',
        name: { en: 'Coffee', am: 'ቡና', or: 'Buna', ti: 'ቡን' },
        icon: <Sprout />,
        count: 450,
        description: {
            en: 'Specialty Grade organic coffee from the birthplace of Arabica.',
            am: 'ከአረቢካ መገኛ ልዩ ደረጃ ያለው ኦርጋኒክ ቡና።',
            or: 'Buna qulqullina olaanaa qabu iddoo dhaloota Arabica irraa.',
            ti: 'ካብ መቦቀል ኣረቢካ ዝመጸ ብሉጽ ኦርጋኒክ ቡን።'
        },
        image: 'https://images.unsplash.com/photo-1552346989-e069318e2035?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#3E2723] to-[#1a1a1a]'
    },
    {
        id: 'herbs',
        name: { en: 'Herbs & Spices', am: 'ቅመማ ቅመም', or: 'Urgooftuu', ti: 'ቀመማት' },
        icon: <Sprout />,
        count: 320,
        description: {
            en: 'Our platform bridges the gap between ancient spice traditions and modern global markets.',
            am: 'የመድረክ ስራችን በጥንታዊ የቅመማ ቅመም ወጎች እና በዘመናዊ ዓለም አቀፍ ገበያዎች መካከል ያለውን ልዩነት ያስተካክላል።',
            or: 'Madalichi keenya aadaa urgooftuu durii fi gabaa addunyaa ammayyaa gidduutti riqicha uuma.',
            ti: 'መድረኽና ኣብ መንጎ ጥንታዊ ልምድታት ቀመማትን ዘመናዊ ዓለማዊ ዕዳጋታትን ዘሎ ጋግ ይስዕር።'
        },
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#BF360C] to-[#1a1a1a]'
    },
    {
        id: 'grains',
        name: { en: 'Grains', am: 'እህል', or: 'Midhaan', ti: 'እኽሊ' },
        icon: <Sprout />,
        count: 890,
        description: {
            en: 'Pure, moisture-verified grains ensuring food security and premium quality.',
            am: 'የምግብ ዋስትናን የሚያረጋግጥ ንጹህ እህል እና ከፍተኛ ጥራት።',
            or: 'Midhaan qulqulluu wabii nyaataa mirkaneessu fi qulqullina olaanaa.',
            ti: 'ውሕስነት መግቢ ዝረጋግጽ ጽሩይ እኽሊ።'
        },
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#F57F17] to-[#1a1a1a]'
    },
    {
        id: 'oilseeds',
        name: { en: 'Oilseeds', am: 'የቅባት እህሎች', or: 'Sanyii Zayitaa', ti: 'ቅባእ እኽሊ' },
        icon: <Sprout />,
        count: 230,
        description: {
            en: 'High-oil content Sesame and Niger Seeds.',
            am: 'ከፍተኛ ዘይት ያለው ሰሊጥ እና ኑግ።',
            or: 'Saliixii fi Nuugii qabiyyee zayitaa olaanaa qabu.',
            ti: 'ልዑል ትሕዝቶ ዘይቲ ዘለዎ ሰሊጥን ኒሁግን።'
        },
        image: 'https://images.unsplash.com/photo-1473973266708-87413f423630?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#FBC02D] to-[#1a1a1a]'
    },
    {
        id: 'pulses',
        name: { en: 'Pulses', am: 'ጥራጥሬዎች', or: 'Ateraa', ti: 'ጥራጥሬ' },
        icon: <Sprout />,
        count: 180,
        description: {
            en: 'Organic Lentils, Chickpeas, and Faba Beans.',
            am: 'ኦርጋኒክ ምስር፣ ሽምብራ እና ባቄላ።',
            or: 'Misira, Shimbuuraa fi Baaqelaa.',
            ti: 'ኦርጋኒክ ብርሰን፣ ሽምብራን ባልዳንጓን።'
        },
        image: 'https://images.unsplash.com/photo-1594314418659-197e4293f417?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#2E7D32] to-[#1a1a1a]'
    },
    {
        id: 'veg',
        name: { en: 'Fresh Vegetables', am: 'አትክልት', or: 'Mboga', ti: 'አሕምልቲ' },
        icon: <Sprout />,
        count: 1200,
        description: {
            en: 'Farm-to-Table logistics for perishable goods.',
            am: 'ለሚበላሹ ምርቶች ከእርሻ ወደ ጠረጴዛ ሎጅስቲክስ።',
            or: 'Lojistikii qonnaa-gara-maaddii.',
            ti: 'ካብ ሕርሻ ናብ መኣዲ ሎጅስቲክስ።'
        },
        image: 'https://images.unsplash.com/photo-1518977822534-7049a61e0c16?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#1B5E20] to-[#1a1a1a]'
    },
    {
        id: 'fruits',
        name: { en: 'Fruits', am: 'ፍራፍሬዎች', or: 'Fuduraalee', ti: 'ፍረታት' },
        icon: <Sprout />,
        count: 540,
        description: {
            en: 'Tropical Avocados, Mangoes, and Bananas.',
            am: 'ትሮፒካል አቮካዶ፣ ማንጎ እና ሙዝ።',
            or: 'Avokaado, Maango fi Muuzii.',
            ti: 'ትሮፒካል ኣቮካዶ፣ ማንጎን ባናናን።'
        },
        image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#E65100] to-[#1a1a1a]'
    },
    {
        id: 'flour',
        name: { en: 'Flour & Baking', am: 'ዱቄት', or: 'Daakuu', ti: 'ድኩም' },
        icon: <Sprout />,
        count: 210,
        description: {
            en: 'Processed flours and bakery ingredients.',
            am: 'የተዘጋጀ ዱቄት እና የዳቦ መጋገሪያ ግብአቶች።',
            or: "Daakuu qophaa'aa.",
            ti: 'ዝተዳለወ ሓርጭ።'
        },
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
        gradient: 'from-[#8D6E63] to-[#1a1a1a]'
    }
];

const PRODUCTS_DB: Product[] = [
    // HERBS
    {
        id: 'h1',
        name: 'KORARIMA (BLACK CARDAMOM)',
        category_id: 'herbs',
        price: 8500,
        unit: 'Kg',
        seller: 'Bonga Spice Union',
        location: 'Kaffa Biosphere',
        harvest: 'Nov 2025',
        stock: 45,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600',
        verified: true,
        grade: 'Export A',
        description: 'Sun-dried premium pods.'
    },
    {
        id: 'h2',
        name: 'ORGANIC TURMERIC ROOTS',
        category_id: 'herbs',
        price: 3200,
        unit: 'Qtl',
        seller: 'Tepi Green Farm',
        location: 'Tepi',
        harvest: 'Jan 2026',
        stock: 120,
        image: 'https://images.unsplash.com/photo-1615485500704-8e99099928b3?q=80&w=600',
        verified: true,
        grade: 'Grade 1',
        description: 'High curcumin content.'
    },
    {
        id: 'h3',
        name: 'RED CHILI PEPPER (BERBERE)',
        category_id: 'herbs',
        price: 4100,
        unit: 'Qtl',
        seller: 'Butajira Traders',
        location: 'Mareko',
        harvest: 'Dec 2025',
        stock: 80,
        image: 'https://images.unsplash.com/photo-1588833946439-f4d22cb54886?q=80&w=600',
        verified: false,
        grade: 'Local',
        description: 'Spicy variety.'
    },
    // COFFEE
    {
        id: 'c1',
        name: 'COFFEE YIRGACHEFFE G1',
        category_id: 'coffee',
        price: 13500,
        unit: 'Qtl',
        seller: 'Oromia Union',
        location: 'Yirgacheffe',
        harvest: 'Oct 2025',
        stock: 120,
        image: 'https://images.unsplash.com/photo-1611566065507-b35c05299496?q=80&w=600',
        verified: true,
        grade: 'G1',
        description: 'Floral notes, washed.'
    },
    {
        id: 'c2',
        name: 'COFFEE SIDAMA G2',
        category_id: 'coffee',
        price: 11200,
        unit: 'Qtl',
        seller: 'Sidama Coop',
        location: 'Sidama',
        harvest: 'Nov 2025',
        stock: 300,
        image: 'https://images.unsplash.com/photo-1552346989-e069318e2035?q=80&w=600',
        verified: true,
        grade: 'G2',
        description: 'Natural process.'
    },
    // GRAINS
    {
        id: 'g1',
        name: 'WHITE TEFF (MAGNA)',
        category_id: 'grains',
        price: 9200,
        unit: 'Qtl',
        seller: 'Adet Coop',
        location: 'East Gojjam',
        harvest: 'Dec 2025',
        stock: 500,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600',
        verified: true,
        grade: 'Premium',
        description: 'Pure white teff.'
    },
    {
        id: 'g2',
        name: 'WHEAT GRAIN',
        category_id: 'grains',
        price: 5600,
        unit: 'Qtl',
        seller: 'Bale Farmers',
        location: 'Bale',
        harvest: 'Jan 2026',
        stock: 1000,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600',
        verified: true,
        grade: 'Grade 2',
        description: 'For flour milling.'
    }
];

// --- 3. SUB-COMPONENTS (REUSABLE UI BLOCKS) ---

const TopBar = ({ lang, setLang, t }: { lang: Language; setLang: (l: Language) => void; t: TranslationSet }) => (
    <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
        <div className='mx-auto flex max-w-[1600px] items-center justify-between'>
            <div className='flex items-center gap-6'>
                <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                    <Globe size={14} className='transition group-hover:text-[#4CAF50]' />
                    <div className='flex gap-3'>
                        {(['en', 'am', 'or', 'ti'] as Language[]).map((l) => (
                            <button
                                key={l}
                                onClick={() => setLang(l)}
                                className={`uppercase transition hover:text-[#4CAF50] ${lang === l ? 'font-black text-[#4CAF50] underline' : 'opacity-70'}`}>
                                {l}
                            </button>
                        ))}
                    </div>
                </div>
                <div className='h-3 w-px bg-white/20'></div>
                <span className='font-bold tracking-widest text-[#4CAF50]'>{t.top.cur}</span>
            </div>
            <a
                href='#'
                className='flex items-center gap-2 font-semibold tracking-tighter uppercase opacity-80 hover:text-[#4CAF50]'>
                <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
            </a>
        </div>
    </div>
);

// High-End Header Component (Must match screenshot)
const MainHeader = ({ t, activeCat }: { t: TranslationSet; activeCat: boolean }) => {
    return (
        <header className='sticky top-0 z-40 border-b border-white/5 bg-[#1a2e21] shadow-xl'>
            <div className='mx-auto max-w-[1600px] px-6 py-4'>
                <div className='flex items-center justify-between gap-8'>
                    {/* Branding */}
                    <Link href='/' className='group flex items-center gap-3'>
                        <div className='rounded-xl bg-white p-2 transition-transform group-hover:scale-105'>
                            <Factory size={28} className='text-[#1a2e21]' />
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-2xl leading-none font-[1000] tracking-tighter text-white'>
                                AGROSPACE
                            </span>
                            <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50]'>MARKETPLACE</span>
                        </div>
                    </Link>

                    {/* Search Engine */}
                    <div className='hidden h-12 max-w-2xl flex-1 overflow-hidden rounded-xl bg-white shadow-inner lg:flex'>
                        <button className='flex items-center gap-2 border-r border-gray-100 bg-gray-50 px-6 text-xs font-black text-gray-500 hover:bg-gray-100'>
                            <Menu size={16} /> {t.search.all}
                        </button>
                        <input
                            type='text'
                            placeholder={t.search.placeholder}
                            className='flex-1 px-4 text-sm font-bold text-gray-800 outline-none placeholder:text-gray-300'
                        />
                        <div className='flex items-center gap-2 px-3'>
                            <MicrochipButton />
                            <FilterButton />
                        </div>
                        <button className='flex items-center gap-2 bg-[#4CAF50] px-8 text-xs font-black tracking-widest text-white transition-colors hover:bg-[#3d8b40]'>
                            <Search size={16} strokeWidth={3} /> {t.search.btn}
                        </button>
                    </div>

                    {/* User Actions */}
                    <div className='flex items-center gap-6 text-white'>
                        <Link
                            href='/login'
                            className='flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-black tracking-widest text-[#1a2e21] uppercase shadow-[0_0_20px_rgba(76,175,80,0.3)] transition-transform hover:scale-105'>
                            <User size={16} /> LOGIN
                        </Link>
                        <div className='relative cursor-pointer transition hover:text-[#4CAF50]'>
                            <Bell size={24} />
                            <span className='absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-[#1a2e21] bg-red-500'></span>
                        </div>
                        <div className='relative cursor-pointer transition hover:text-[#4CAF50]'>
                            <ShoppingCart size={24} />
                            <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold'>
                                12
                            </span>
                        </div>
                    </div>
                </div>

                {/* Navigation Strip (The Pointing Element) */}
                <div className='mt-6 flex items-center justify-center gap-10 border-t border-white/10 pt-4'>
                    {/* THE BUTTON REQUESTED IN THE PROMPT */}
                    <button
                        className={`flex items-center gap-2 rounded-lg px-6 py-2 text-xs font-black tracking-widest transition-all ${
                            activeCat
                                ? 'scale-105 bg-[#4CAF50] text-white shadow-lg ring-2 ring-[#4CAF50]/50'
                                : 'text-white/70 hover:text-white'
                        }`}>
                        <Menu size={16} /> BROWSE CATEGORIES
                    </button>

                    {['BUY A PRODUCT', 'MACHINERY', 'SEEDS', 'LOGISTICS', 'NEWS', 'HELP LINE'].map((item) => (
                        <Link
                            key={item}
                            href='#'
                            className='text-xs font-bold tracking-widest text-white/60 transition-colors hover:text-[#4CAF50]'>
                            {item}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
};

const MicrochipButton = () => (
    <button className='text-gray-300 hover:text-[#4CAF50]'>
        <Zap size={18} />
    </button>
);
const FilterButton = () => (
    <button className='text-gray-300 hover:text-[#4CAF50]'>
        <Filter size={18} />
    </button>
);

// Glassmorphism Product Card with Schema Data
const ProductSchemaCard = ({ product, t, onOpen }: { product: Product; t: TranslationSet; onOpen: () => void }) => (
    <div className='group relative overflow-hidden rounded-3xl border border-gray-100 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl'>
        <div className='relative h-64 overflow-hidden bg-gray-100'>
            <img
                src={product.image}
                alt={product.name}
                className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100'></div>

            <div className='absolute top-4 left-4 rounded-lg bg-white/95 px-3 py-1 text-[10px] font-black tracking-widest text-[#1a2e21] shadow-sm backdrop-blur'>
                {product.harvest}
            </div>

            {product.verified && (
                <div className='absolute top-4 right-4 flex items-center gap-1 rounded-full bg-[#4CAF50] px-3 py-1 text-[9px] font-bold text-white shadow-lg shadow-green-900/20'>
                    <ShieldCheck size={12} /> VERIFIED
                </div>
            )}

            <div className='absolute bottom-4 left-0 w-full translate-y-full transform px-4 transition-transform duration-300 group-hover:translate-y-0'>
                <button
                    onClick={onOpen}
                    className='w-full rounded-xl bg-white py-3 text-xs font-black tracking-widest text-[#1a2e21] uppercase shadow-lg transition-colors hover:bg-[#4CAF50] hover:text-white'>
                    QUICK VIEW
                </button>
            </div>
        </div>

        <div className='space-y-4 p-6'>
            <div className='flex items-start justify-between'>
                <h4 className='max-w-[80%] text-lg leading-tight font-[1000] text-[#1a2e21] uppercase'>
                    {product.name}
                </h4>
                <div className='flex flex-col items-end'>
                    <div className='flex gap-0.5 text-yellow-400'>
                        {[1, 2, 3, 4, 5].map((i) => (
                            <span key={i} className='text-[8px]'>
                                ★
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className='flex items-baseline gap-2 border-b border-dashed border-gray-200 pb-4'>
                <span className='text-xs font-bold text-gray-400 uppercase'>Price:</span>
                <span className='text-2xl font-[1000] text-[#4CAF50]'>{product.price.toLocaleString()} ETB</span>
                <span className='text-xs font-bold text-gray-400'>/ {product.unit}</span>
            </div>

            <div className='grid grid-cols-2 gap-y-3 text-[10px]'>
                <div>
                    <span className='block font-bold text-gray-400 uppercase'>{t.prod.provenance}</span>
                    <span className='flex items-center gap-1 font-black text-[#1a2e21]'>
                        <MapPin size={10} className='text-[#4CAF50]' /> {product.location}
                    </span>
                </div>
                <div className='text-right'>
                    <span className='block font-bold text-gray-400 uppercase'>{t.prod.seller}</span>
                    <span className='font-black text-[#1a2e21]'>{product.seller}</span>
                </div>
                <div>
                    <span className='block font-bold text-gray-400 uppercase'>{t.prod.stock}</span>
                    <span className='font-black text-[#1a2e21]'>{product.stock} Qtl</span>
                </div>
                <div className='text-right'>
                    <span className='block font-bold text-gray-400 uppercase'>{t.prod.grade}</span>
                    <span className='rounded bg-gray-100 px-2 font-black text-[#1a2e21]'>{product.grade}</span>
                </div>
            </div>

            <div className='flex gap-3 pt-2'>
                <button
                    onClick={onOpen}
                    className='flex-1 rounded-xl border-2 border-[#1a2e21] py-3 text-[10px] font-black tracking-widest text-[#1a2e21] uppercase transition-colors hover:bg-[#1a2e21] hover:text-white'>
                    {t.prod.contact}
                </button>
                <button
                    onClick={onOpen}
                    className='flex-1 rounded-xl bg-[#4CAF50] py-3 text-[10px] font-black tracking-widest text-white uppercase shadow-lg shadow-[#4CAF50]/30 transition-colors hover:bg-[#3d8b40]'>
                    {t.prod.offer}
                </button>
            </div>
        </div>
    </div>
);

// Footer Component (Exactly as requested)
const Footer = ({ t }: { t: TranslationSet }) => (
    <footer className='border-t-8 border-[#4CAF50] bg-[#1a2e21] pt-24 pb-12 text-white'>
        <div className='mx-auto max-w-[1600px] px-6'>
            <div className='mb-20 grid grid-cols-1 gap-12 md:grid-cols-4'>
                <div className='space-y-6'>
                    <div className='flex items-center gap-3'>
                        <div className='rounded-lg bg-white p-2'>
                            <Factory size={24} className='text-[#1a2e21]' />
                        </div>
                        <span className='text-2xl font-[1000] tracking-tighter'>AGROSPACE</span>
                    </div>
                    <p className='text-xs leading-relaxed font-medium text-white/60'>
                        Leading industrial-scale digital infrastructure for the Ethiopian agricultural ecosystem.
                        Securing value chains through advanced KYC and AI.
                    </p>
                    <div className='flex gap-4'>
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <div
                                key={i}
                                className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white/5 transition-colors hover:bg-[#4CAF50]'>
                                <Icon size={18} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className='space-y-6'>
                    <h4 className='text-xs font-black tracking-[0.2em] text-[#4CAF50] uppercase'>Platform</h4>
                    <ul className='space-y-4 text-xs font-bold text-white/70 uppercase'>
                        {['Market Analysis', 'Logistics Hub', 'Quality Verify', 'Trade Assurance'].map((item) => (
                            <li key={item} className='flex cursor-pointer items-center gap-2 hover:text-white'>
                                <ChevronRight size={12} className='text-[#4CAF50]' /> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='col-span-2 space-y-6'>
                    <div className='relative overflow-hidden rounded-[2rem] bg-[#4CAF50] p-8'>
                        <div className='relative z-10'>
                            <h4 className='mb-2 text-xl font-[1000] uppercase'>{t.footer.stay}</h4>
                            <p className='mb-6 text-xs font-medium text-white/90'>{t.footer.sub_text}</p>
                            <div className='flex gap-2'>
                                <input
                                    type='email'
                                    placeholder='Email Address'
                                    className='flex-1 rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-xs font-bold text-white backdrop-blur outline-none placeholder:text-white/60 focus:bg-white/30'
                                />
                                <button className='rounded-xl bg-white px-6 text-xs font-black text-[#4CAF50] uppercase transition-colors hover:bg-[#1a2e21] hover:text-white'>
                                    {t.footer.btn}
                                </button>
                            </div>
                        </div>
                        <div className='absolute -right-10 -bottom-10 opacity-20'>
                            <Mail size={150} />
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row'>
                <p className='text-[10px] font-black tracking-[0.3em] text-white/40 uppercase'>
                    © 2026 AgroSpace • Addis Ababa
                </p>
                <div className='flex gap-8 text-[10px] font-bold text-white/60 uppercase'>
                    <a href='#' className='hover:text-white'>
                        {t.footer.priv}
                    </a>
                    <a href='#' className='hover:text-white'>
                        {t.footer.terms}
                    </a>
                    <span className='flex items-center gap-2'>
                        <Lock size={10} /> 256-bit SSL Secured
                    </span>
                </div>
                <div className='flex gap-2 opacity-50 grayscale transition-all hover:grayscale-0'>
                    <CreditCard /> <CheckCircle2 /> <ShieldCheck />
                </div>
            </div>
        </div>
    </footer>
);

// --- 4. MAIN PAGE LOGIC (SPA ENGINE) ---

export default function BrowseCategoriesPage() {
    // STATE
    const [lang, setLang] = useState<Language>('en');
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'filter'>('grid');
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // HOOKS
    const t = TRANSLATIONS[lang];
    const topRef = useRef<HTMLDivElement>(null);

    // FILTER LOGIC
    const filteredProducts = useMemo(() => {
        if (!activeCategory) return [];

        return PRODUCTS_DB.filter(
            (p) =>
                p.category_id === activeCategory &&
                (searchTerm === '' || p.name.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [activeCategory, searchTerm]);

    const currentCatData = useMemo(() => CATEGORIES_DB.find((c) => c.id === activeCategory), [activeCategory]);

    // HANDLERS
    const handleCategoryClick = (id: string) => {
        setLoading(true);
        // Simulation of network/state transition latency
        setTimeout(() => {
            setActiveCategory(id);
            setViewMode('filter');
            setLoading(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 400);
    };

    const handleBackToGrid = () => {
        setViewMode('grid');
        setTimeout(() => setActiveCategory(null), 300);
    };

    return (
        <div className='min-h-screen bg-[#f8fafc] font-sans text-[#1a2e21] selection:bg-[#4CAF50] selection:text-white'>
            {/* 1. TOP BAR */}
            <TopBar lang={lang} setLang={setLang} t={t} />

            {/* 2. HEADER WITH ACTIVE STATE */}
            <MainHeader t={t} activeCat={true} />

            <main ref={topRef} className='relative min-h-screen'>
                {/* LOADING OVERLAY */}
                {loading && (
                    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-md'>
                        <div className='flex flex-col items-center'>
                            <div className='h-16 w-16 animate-spin rounded-full border-4 border-[#4CAF50] border-t-transparent'></div>
                            <span className='mt-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase'>
                                Loading Products...
                            </span>
                        </div>
                    </div>
                )}

                {/* VIEW SWITCHER */}
                {viewMode === 'grid' ? (
                    // === GRID VIEW ===
                    <div className='animate-in fade-in slide-in-from-bottom-8 duration-700'>
                        {/* HERO */}
                        <section className='relative flex h-[50vh] min-h-[500px] items-center justify-center overflow-hidden bg-[#1a2e21]'>
                            <div className='absolute inset-0'>
                                <img
                                    src='https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2000'
                                    className='h-full w-full object-cover opacity-40'
                                    alt='Agro Background'
                                />
                                <div className='absolute inset-0 bg-gradient-to-b from-[#1a2e21]/80 via-transparent to-[#f8fafc]'></div>
                            </div>
                            <div className='relative z-10 max-w-4xl px-6 text-center'>
                                <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black tracking-widest text-white uppercase backdrop-blur'>
                                    <Globe size={12} className='text-[#4CAF50]' /> {t.hero.verified}
                                </div>
                                <h1 className='mb-6 text-6xl font-[1000] tracking-tighter text-white uppercase drop-shadow-2xl md:text-8xl'>
                                    {t.hero.title}
                                </h1>
                                <p className='mx-auto max-w-2xl text-lg leading-relaxed font-medium text-white/80 md:text-xl'>
                                    {t.hero.subtitle}
                                </p>
                            </div>
                        </section>

                        {/* CATEGORY GRID */}
                        <section className='relative z-20 mx-auto -mt-32 max-w-[1600px] px-6 pb-32'>
                            <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4'>
                                {CATEGORIES_DB.map((cat) => (
                                    <div
                                        key={cat.id}
                                        onClick={() => handleCategoryClick(cat.id)}
                                        className='group relative h-96 cursor-pointer overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]'>
                                        <img
                                            src={cat.image}
                                            alt={cat.name[lang]}
                                            className='absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110'
                                        />
                                        <div
                                            className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-80 transition-opacity duration-500 group-hover:opacity-90`}></div>

                                        <div className='absolute inset-0 flex flex-col justify-end p-8'>
                                            {/* Hover Reveal Content */}
                                            <div className='mb-auto translate-y-8 transform pt-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100'>
                                                <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-white backdrop-blur-md'>
                                                    <ArrowRight size={24} />
                                                </div>
                                            </div>

                                            <div className='transform transition-transform duration-500 group-hover:-translate-y-4'>
                                                <h3 className='mb-3 text-3xl leading-none font-[1000] text-white uppercase'>
                                                    {cat.name[lang]}
                                                </h3>
                                                <div className='mb-4 h-1 w-12 bg-[#4CAF50]'></div>
                                                <p className='mb-2 text-xs font-bold tracking-widest text-white/90 uppercase'>
                                                    {cat.count} {t.search.all} Products
                                                </p>
                                                <p className='line-clamp-2 text-sm leading-relaxed text-white/70'>
                                                    {cat.description[lang]}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                ) : (
                    // === FILTER VIEW (SPA) ===
                    <div className='animate-in fade-in slide-in-from-right-10 duration-500'>
                        {/* DYNAMIC HEADER */}
                        <section className='relative flex h-[60vh] items-center justify-center overflow-hidden'>
                            <img
                                src={currentCatData?.image}
                                className='absolute inset-0 h-full w-full object-cover'
                                alt='Header'
                            />
                            <div className='absolute inset-0 bg-[#1a2e21]/60 backdrop-blur-sm'></div>

                            <div className='relative z-10 w-full max-w-[1600px] px-6'>
                                <button
                                    onClick={handleBackToGrid}
                                    className='group mb-10 flex items-center gap-3 text-xs font-black tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-white'>
                                    <div className='rounded-full border border-white/20 p-2 transition-colors group-hover:border-[#4CAF50] group-hover:bg-[#4CAF50]'>
                                        <ChevronLeft size={14} />
                                    </div>
                                    Back to Categories
                                </button>

                                <div className='grid grid-cols-1 items-end gap-12 lg:grid-cols-2'>
                                    <div>
                                        <div className='mb-6 inline-flex items-center gap-2 rounded-lg bg-[#4CAF50] px-4 py-2 text-[10px] font-black tracking-widest text-white uppercase shadow-xl shadow-[#4CAF50]/20'>
                                            <Sprout size={14} /> {currentCatData?.name[lang]} Sector
                                        </div>
                                        <h1 className='mb-6 text-7xl leading-none font-[1000] tracking-tighter text-white uppercase'>
                                            {currentCatData?.name[lang]}
                                        </h1>
                                        <p className='max-w-xl text-xl leading-relaxed font-medium text-white/80'>
                                            {currentCatData?.description[lang]}
                                        </p>
                                    </div>

                                    {/* Glassmorphism Stats Box */}
                                    <div className='flex items-center justify-between rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl'>
                                        <div className='border-r border-white/10 px-6 text-center'>
                                            <div className='text-4xl font-[1000] text-white'>
                                                {currentCatData?.count}
                                            </div>
                                            <div className='text-[9px] font-black tracking-widest text-white/50 uppercase'>
                                                Listings
                                            </div>
                                        </div>
                                        <div className='border-r border-white/10 px-6 text-center'>
                                            <div className='text-4xl font-[1000] text-[#4CAF50]'>24h</div>
                                            <div className='text-[9px] font-black tracking-widest text-white/50 uppercase'>
                                                Delivery
                                            </div>
                                        </div>
                                        <div className='px-6 text-center'>
                                            <div className='text-4xl font-[1000] text-white'>100%</div>
                                            <div className='text-[9px] font-black tracking-widest text-white/50 uppercase'>
                                                Verified
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FILTER BAR & LIST */}
                        <section className='min-h-screen bg-slate-50 py-20'>
                            <div className='mx-auto max-w-[1600px] px-6'>
                                {/* Controls */}
                                <div className='sticky top-24 z-30 mb-12 flex flex-col items-center justify-between gap-6 border-b border-gray-200 bg-slate-50/95 py-4 backdrop-blur md:flex-row'>
                                    <div className='flex w-full items-center gap-4 md:w-auto'>
                                        <div className='relative w-full md:w-96'>
                                            <Search
                                                className='absolute top-1/2 left-5 -translate-y-1/2 text-gray-400'
                                                size={18}
                                            />
                                            <input
                                                type='text'
                                                placeholder={`${t.search.placeholder}`}
                                                className='w-full rounded-2xl border-2 border-transparent bg-white py-4 pr-6 pl-12 text-sm font-bold shadow-sm transition-all outline-none focus:border-[#4CAF50]'
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </div>
                                        <button className='rounded-2xl border border-gray-100 bg-white p-4 text-gray-600 shadow-sm transition-colors hover:border-[#4CAF50] hover:text-[#4CAF50]'>
                                            <Filter size={20} />
                                        </button>
                                    </div>

                                    <div className='flex items-center gap-4'>
                                        <span className='text-xs font-bold tracking-widest text-gray-400 uppercase'>
                                            {t.filters.sort}:
                                        </span>
                                        <select className='cursor-pointer rounded-xl border-none bg-white px-6 py-3 text-xs font-black uppercase shadow-sm outline-none hover:text-[#4CAF50]'>
                                            <option>{t.filters.price}: Low to High</option>
                                            <option>{t.filters.price}: High to Low</option>
                                            <option>{t.filters.grade}</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Results Grid */}
                                {filteredProducts.length > 0 ? (
                                    <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4'>
                                        {filteredProducts.map((product) => (
                                            <ProductSchemaCard
                                                key={product.id}
                                                product={product}
                                                t={t}
                                                onOpen={() => setShowPopup(true)}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className='flex flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-gray-200 py-32 opacity-50'>
                                        <Box size={64} className='mb-6 text-gray-300' />
                                        <h3 className='text-xl font-bold tracking-widest text-gray-400 uppercase'>
                                            No products found
                                        </h3>
                                        <p className='text-sm text-gray-400'>
                                            Try adjusting your filters for {currentCatData?.name[lang]}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                )}

                {/* POPUP MODAL */}
                {showPopup && (
                    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-[#1a2e21]/80 p-4 backdrop-blur-sm'>
                        <div className='animate-in zoom-in-95 w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl'>
                            <div className='flex items-center justify-between bg-[#1a2e21] p-6 text-white'>
                                <h3 className='text-xl font-[1000] tracking-tighter uppercase'>
                                    Connect with Producer
                                </h3>
                                <button
                                    onClick={() => setShowPopup(false)}
                                    className='rounded-full p-2 transition-colors hover:bg-white/10'>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className='p-8'>
                                <div className='mb-6 flex gap-4'>
                                    <div className='flex h-16 w-16 items-center justify-center rounded-full bg-gray-100'>
                                        <User size={32} className='text-gray-400' />
                                    </div>
                                    <div>
                                        <h4 className='text-lg font-black text-[#1a2e21] uppercase'>
                                            Oromia Coffee Union
                                        </h4>
                                        <p className='flex items-center gap-1 text-xs font-bold text-[#4CAF50] uppercase'>
                                            <CheckCircle2 size={12} /> Verified Seller • Gold Member
                                        </p>
                                    </div>
                                </div>
                                <form className='space-y-4'>
                                    <div className='grid grid-cols-2 gap-4'>
                                        <div className='space-y-1'>
                                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                                Target Price (ETB)
                                            </label>
                                            <input
                                                type='number'
                                                className='w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-bold outline-none focus:border-[#4CAF50]'
                                                placeholder='0.00'
                                            />
                                        </div>
                                        <div className='space-y-1'>
                                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                                Quantity (Quintals)
                                            </label>
                                            <input
                                                type='number'
                                                className='w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-bold outline-none focus:border-[#4CAF50]'
                                                placeholder='Min 50'
                                            />
                                        </div>
                                    </div>
                                    <div className='space-y-1'>
                                        <label className='text-[10px] font-black text-gray-400 uppercase'>
                                            Message
                                        </label>
                                        <textarea
                                            rows={4}
                                            className='w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-bold outline-none focus:border-[#4CAF50]'
                                            placeholder='I am interested in your harvest...'></textarea>
                                    </div>
                                    <button
                                        type='button'
                                        onClick={() => setShowPopup(false)}
                                        className='w-full rounded-xl bg-[#4CAF50] py-5 text-xs font-black tracking-[0.2em] text-white uppercase shadow-xl transition-all hover:bg-[#3d8b40]'>
                                        Send Official Offer
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* 3. FOOTER */}
            <Footer t={t} />

            {/* 4. FLOATING ACTION BUTTONS */}
            <div className='fixed right-8 bottom-8 z-40 flex flex-col gap-4'>
                <button className='flex h-14 w-14 items-center justify-center rounded-full border border-gray-100 bg-white text-[#1a2e21] shadow-2xl transition-transform hover:scale-110'>
                    <HelpCircle size={24} />
                </button>
                <button className='flex h-16 w-16 items-center justify-center rounded-full bg-[#1a2e21] text-white shadow-2xl shadow-black/30 transition-transform hover:scale-110 hover:bg-[#4CAF50]'>
                    <Zap size={28} fill='currentColor' />
                </button>
            </div>
        </div>
    );
}
