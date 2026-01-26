'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import Link from 'next/link';

import {
    ArrowRight,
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
    HelpCircle,
    Instagram,
    Linkedin,
    Lock,
    LogIn,
    Mail,
    MapPin,
    Menu,
    Microchip,
    Phone,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sprout,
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
 * CORRECTION : Liens mis à jour selon l'arborescence des fichiers (buy-a-product, discover-new-machines, etc.)
 */

// --- 1. CONFIGURATION & TYPES (STRICT TYPING) ---

type Language = 'en' | 'am' | 'or' | 'ti';

interface TranslationSet {
    top: { text: string; cur: string; phone: string };
    search: { placeholder: string; btn: string; all: string };
    hero: {
        title: string;
        subtitle: string;
        verified: string;
        items: { analysis: string; verify: string };
    };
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
    nav: {
        login: string;
        browse: string;
        ship: string;
        mach: string;
        seed: string;
        processed: string;
        logistic: string;
        biz: string;
        help: string;
    };
    logistics: { title_2: string };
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
    image: string;
    gradient: string;
}

// --- 2. DATA LAYER (FULL DATABASE RESTORED) ---

const TRANSLATIONS: Record<Language, TranslationSet> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'SEARCH', all: 'ALL' },
        hero: {
            title: 'GLOBAL SOURCING',
            subtitle: 'Select a sector to filter our verified database.',
            verified: 'Verified Producers',
            items: { analysis: 'Market Analysis', verify: 'Quality Verification' }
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
        nav: {
            login: 'LOGIN',
            browse: 'BROWSE\nCATEGORIES',
            ship: 'BUY A PRODUCT',
            mach: 'MACHINERY & TOOLS',
            seed: 'SEEDS & FERTILIZER',
            processed: 'PROCESSED PRODUCTS',
            logistic: 'LOGISTIC',
            biz: 'BUSINESS & NEWS',
            help: 'FARMER HELP LINE'
        },
        logistics: { title_2: 'Logistics Hub' },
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
        hero: {
            title: 'ዓለም አቀፍ ምንጭ',
            subtitle: 'የተረጋገጠውን የመረጃ ቋታችንን ለማጣራት ዘርፍ ይምረጡ።',
            verified: 'የተረጋገጡ አምራቾች',
            items: { analysis: 'የገበያ ትንተና', verify: 'የጥራት ማረጋገጫ' }
        },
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
        nav: {
            login: 'ግባ',
            browse: 'ምድቦችን\nይመልከቱ',
            ship: 'ምርት ይግዙ',
            mach: 'ማሽነሪ',
            seed: 'ዘሮች',
            processed: 'የተዘጋጁ ምርቶች',
            logistic: 'ሎጅስቲክስ',
            biz: 'ዜና',
            help: 'እርዳታ'
        },
        logistics: { title_2: 'የሎጅስቲክስ ማዕከል' },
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
            verified: "Oomishtoota Mirkanaa'an",
            items: { analysis: 'Qaaccessa Gabaa', verify: 'Mirkaneessa Qulqullinaa' }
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
        nav: {
            login: 'SEENI',
            browse: 'GOSA\nFILADHU',
            ship: 'OMISHA BITI',
            mach: 'MAASHINII',
            seed: 'SANYII',
            processed: "OMISHA QOPHAA'E",
            logistic: 'LOJISTIKSII',
            biz: 'ODUU',
            help: 'GARGAARSA'
        },
        logistics: { title_2: 'Wiirtuu Lojistiksii' },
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
        hero: {
            title: 'ዓለማዊ ምንጪ',
            subtitle: 'ብጽሬት ዝተረጋገጹ ፍርያት ንምርካብ ምድብ ምረጽ።',
            verified: 'ዝተረጋገጹ ኣፍረይቲ',
            items: { analysis: 'ንተነ ዕዳጋ', verify: 'መርግገጺ ጽሬት' }
        },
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
        nav: {
            login: 'እጠው',
            browse: 'ምድባት\nርአ',
            ship: 'ምርቲ ግዛእ',
            mach: 'ማሽነሪ',
            seed: 'ዘርኢ',
            processed: 'ዝተሰርሑ ፍርያት',
            logistic: 'ሎጅስቲክስ',
            biz: 'ዜና',
            help: 'ሓገዝ'
        },
        logistics: { title_2: 'ማእከል ሎጅስቲክስ' },
        footer: { stay: 'ሓበሬታ ርኸብ', sub_text: 'ናብ 50,000+ ይቀላቀሉ።', btn: 'ምዝገባ', priv: 'ግላዊ ፖሊሲ', terms: 'ውዕል ኣገልግሎት' }
    }
};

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
    <div className='border-b border-white/5 bg-[#15231a] px-6 py-1.5 text-[11px] font-medium text-white/80'>
        <div className='mx-auto flex max-w-[1600px] items-center justify-between'>
            <div className='flex items-center gap-6'>
                <div className='flex cursor-pointer items-center gap-2 hover:text-white'>
                    <Globe size={12} className='text-[#4CAF50]' />
                    <div className='flex gap-3'>
                        {(['en', 'am', 'or', 'ti'] as Language[]).map((l) => (
                            <button
                                key={l}
                                onClick={() => setLang(l)}
                                className={`uppercase transition-colors hover:text-[#4CAF50] ${lang === l ? 'font-bold text-[#4CAF50] underline decoration-2 underline-offset-4' : 'opacity-80'}`}>
                                {l === 'en' ? 'English' : l === 'am' ? 'አማርኛ' : l === 'or' ? 'Oromo' : 'ትግርኛ'}
                            </button>
                        ))}
                    </div>
                </div>
                <div className='h-3 w-px bg-white/20'></div>
                <span className='font-bold tracking-wide text-[#4CAF50]'>{t.top.cur}</span>
            </div>
            <a href='tel:+2510904003068' className='flex items-center gap-2 transition-colors hover:text-[#4CAF50]'>
                <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
            </a>
        </div>
    </div>
);

// 3.2 HEADER - VERSION CORRIGÉE (Correspondance exacte aux dossiers de fichiers)
const MainHeader = ({ t }: { t: TranslationSet }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showLogin, setShowLogin] = useState(false);

    return (
        <header className='relative z-50 bg-[#1a2e21] pb-0 shadow-2xl'>
            <div className='mx-auto max-w-[1600px] px-6 pt-5 pb-4'>
                {/* TOP ROW: LOGO, SEARCH, ACTIONS */}
                <div className='mb-6 flex items-center justify-between gap-8'>
                    {/* LOGO - AGROSPACE */}
                    <Link href='/' className='group flex shrink-0 items-center gap-3'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/5'>
                            <Factory className='text-[#4CAF50]' size={24} />
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-2xl leading-none font-black tracking-tighter text-white'>
                                AGROSPACE
                            </span>
                            <span className='mt-0.5 text-[10px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                ETHIOPIAN MARKETPLACE
                            </span>
                        </div>
                    </Link>

                    {/* SEARCH BAR */}
                    <div className='flex h-12 max-w-3xl flex-1 items-center overflow-hidden rounded-md bg-white shadow-lg'>
                        <button className='flex h-full items-center gap-3 border-r border-gray-200 px-5 text-xs font-black tracking-wide text-gray-600 uppercase transition-colors hover:bg-gray-50'>
                            <Menu size={16} /> {t.search.all}
                        </button>

                        <div className='relative flex flex-1 items-center px-4'>
                            <input
                                type='text'
                                placeholder={t.search.placeholder}
                                className='h-full w-full bg-transparent text-sm font-semibold text-gray-800 outline-none placeholder:text-gray-400'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <div className='absolute right-4 flex items-center gap-3'>
                                <Microchip size={18} className='cursor-pointer text-gray-300 hover:text-[#4CAF50]' />
                                <Filter size={18} className='cursor-pointer text-gray-300 hover:text-[#4CAF50]' />
                            </div>
                        </div>

                        <Link
                            href={`/search?q=${encodeURIComponent(searchQuery)}`}
                            className='flex h-full items-center gap-2 bg-[#4CAF50] px-8 text-xs font-black tracking-widest text-white uppercase transition-colors hover:bg-[#43a047]'>
                            <Search size={16} strokeWidth={3} /> {t.search.btn}
                        </Link>
                    </div>

                    {/* ACTIONS: LOGIN, NOTIFICATIONS, SHOPPING CART */}
                    <div className='flex items-center gap-6'>
                        {/* LOGIN BUTTON */}
                        <Link
                            href='/login'
                            className='flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-black tracking-widest text-black shadow-lg shadow-black/20 transition hover:bg-gray-100'>
                            <LogIn size={16} strokeWidth={2.5} /> {t.nav.login}
                        </Link>

                        {/* NOTIFICATIONS */}
                        <Link
                            href='/notifications'
                            className='relative cursor-pointer text-white transition hover:text-[#4CAF50]'>
                            <Bell size={26} strokeWidth={1.5} />
                            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-red-600 text-[9px] font-bold text-white'>
                                1
                            </span>
                        </Link>

                        {/* SHOPPING CART (Assurez-vous d'avoir le dossier app/cart) */}
                        <Link
                            href='/cart'
                            className='relative cursor-pointer text-white transition hover:text-[#4CAF50]'>
                            <ShoppingCart size={26} strokeWidth={1.5} />
                            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold text-white'>
                                12
                            </span>
                        </Link>
                    </div>
                </div>

                {/* BOTTOM ROW: NAVIGATION - LIENS CORRIGÉS */}
                <div className='flex items-center justify-between border-t border-white/10 pt-5 pb-2'>
                    <div className='flex w-full items-center'>
                        {/* BROWSE CATEGORIES BUTTON */}
                        <div className='mr-12'>
                            <Link
                                href='/browse-categories'
                                className='group flex items-center gap-4 rounded-md bg-[#4CAF50] px-8 py-3 text-white shadow-lg shadow-[#4CAF50]/20 transition hover:bg-[#43a047]'>
                                <Menu size={20} />
                                <span className='text-left text-xs leading-tight font-black tracking-widest whitespace-pre-line uppercase'>
                                    {t.nav.browse}
                                </span>
                            </Link>
                        </div>

                        {/* NAVIGATION LINKS */}
                        <nav className='flex flex-1 items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
                            {/* BUY A PRODUCT (Mise à jour: buy-a-product) */}
                            <Link
                                href='/buy-a-product'
                                className='border-b-2 border-[#4CAF50] pb-1 transition hover:text-[#4CAF50]'>
                                {t.nav.ship}
                            </Link>

                            {/* MACHINERY & TOOLS (Mise à jour: discover-new-machines) */}
                            <Link
                                href='/discover-new-machines'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.mach}
                            </Link>

                            {/* SEEDS & FERTILIZER (Créez ce dossier si manquant) */}
                            <Link
                                href='/seeds-fertilizer'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.seed}
                            </Link>

                            {/* PROCESSED PRODUCTS (Créez ce dossier si manquant) */}
                            <Link
                                href='/processed-products'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.processed}
                            </Link>

                            {/* LOGISTIC (Correct) */}
                            <Link
                                href='/logistic'
                                className='rounded-full border border-white/30 px-5 py-1.5 transition hover:bg-white hover:text-[#1a2e21]'>
                                {t.nav.logistic}
                            </Link>

                            {/* BUSINESS & NEWS (Mise à jour: business-&-news) */}
                            <Link
                                href='/business-&-news'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.biz}
                            </Link>

                            {/* FARMER HELP LINE (Mise à jour: farmer-help-line) */}
                            <Link href='/farmer-help-line' className='text-[#4CAF50] transition hover:text-white'>
                                {t.nav.help}
                            </Link>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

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

// Footer Component (LIENS MIS À JOUR)
const Footer = ({ t }: { t: TranslationSet }) => (
    <footer className='border-t-[16px] border-[#1a2e21] bg-slate-900 pt-32 pb-12 text-white'>
        <div className='mx-auto max-w-[1600px] px-6'>
            <div className='grid grid-cols-12 gap-20 pb-24'>
                <div className='col-span-12 space-y-10 md:col-span-4'>
                    <div className='flex items-center gap-4'>
                        <div className='rounded-2xl bg-white p-3 text-slate-900'>
                            <Factory size={32} />
                        </div>
                        <div>
                            <h3 className='text-3xl leading-none font-[1000] tracking-tighter'>AGROSPACE</h3>
                            <p className='mt-1 text-[10px] font-black tracking-[0.4em] text-[#4CAF50] uppercase'>
                                Ethiopian Marketplace
                            </p>
                        </div>
                    </div>
                    <p className='max-w-sm text-justify text-xs leading-relaxed font-medium tracking-tighter text-slate-500 uppercase'>
                        Leading industrial-scale digital infrastructure for the Ethiopian agricultural agricultural
                        ecosystem. Securing the value chain through advanced KYC, real-time price intelligence, and
                        local logistic automation.
                    </p>
                    <div className='flex gap-4'>
                        {[Facebook, Twitter, Instagram, Linkedin, Mail].map((Icon, i) => (
                            <Link
                                key={i}
                                href={
                                    i === 0
                                        ? 'https://facebook.com'
                                        : i === 1
                                          ? 'https://twitter.com'
                                          : i === 2
                                            ? 'https://instagram.com'
                                            : i === 3
                                              ? 'https://linkedin.com'
                                              : 'mailto:contact@agrospace.com'
                                }
                                target='_blank'
                                className='group flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 transition hover:bg-[#4CAF50] hover:text-white'>
                                <Icon size={20} className='transition group-hover:scale-110' />
                            </Link>
                        ))}
                    </div>
                </div>
                <div className='col-span-6 space-y-8 md:col-span-2'>
                    <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                        Categories
                    </h5>
                    <nav className='flex flex-col gap-4 text-xs font-black tracking-widest text-slate-500 uppercase'>
                        <Link
                            href='/browse-categories?category=coffee'
                            className='flex items-center justify-between transition hover:text-white'>
                            Coffee <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories?category=oilseeds'
                            className='flex items-center justify-between transition hover:text-white'>
                            Oilseeds <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories?category=grains'
                            className='flex items-center justify-between transition hover:text-white'>
                            Grains <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories?category=vegetables'
                            className='flex items-center justify-between transition hover:text-white'>
                            Vegetables <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories?category=fruits'
                            className='flex items-center justify-between transition hover:text-white'>
                            Fruits <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories?category=herbs'
                            className='flex items-center justify-between transition hover:text-white'>
                            Herbs <ChevronRight size={12} />
                        </Link>
                    </nav>
                </div>
                <div className='col-span-6 space-y-8 md:col-span-3'>
                    <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                        Trade Services
                    </h5>
                    <div className='grid grid-cols-1 gap-4'>
                        {[
                            { label: t.hero.items.analysis, icon: <BarChart3 size={16} />, link: '/market-analysis' },
                            { label: t.logistics.title_2, icon: <Truck size={16} />, link: '/logistic' },
                            {
                                label: t.hero.items.verify,
                                icon: <ShieldCheck size={16} />,
                                link: '/quality-verification'
                            },
                            { label: 'Technology Hub', icon: <Microchip size={16} />, link: '/technology-hub' },
                            { label: t.nav.help, icon: <HelpCircle size={16} />, link: '/farmer-help-line' },
                            { label: 'Trade Assurance', icon: <Lock size={16} />, link: '/trade-assurance' }
                        ].map((s, i) => (
                            <Link
                                key={i}
                                href={s.link}
                                className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                <span className='text-[#4CAF50] transition group-hover:scale-125'>{s.icon}</span>{' '}
                                {s.label}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className='col-span-12 space-y-10 md:col-span-3'>
                    <div className='rounded-[2rem] border border-white/5 bg-[#1a2e21] p-8 shadow-2xl'>
                        <h5 className='mb-6 text-xs font-black tracking-[0.2em] text-[#4CAF50] uppercase'>
                            {t.footer.stay}
                        </h5>
                        <p className='mb-6 text-[10px] leading-relaxed font-bold text-slate-400'>{t.footer.sub_text}</p>
                        <div className='flex flex-col gap-3'>
                            <div className='flex items-center gap-3 rounded-xl border border-white/5 bg-slate-800 p-3 ring-[#4CAF50]/50 transition focus-within:ring-2'>
                                <Mail size={16} className='text-slate-500' />
                                <input
                                    type='email'
                                    placeholder='Email Address'
                                    className='w-full bg-transparent text-xs font-bold text-white outline-none'
                                />
                            </div>
                            <Link
                                href='/subscribe'
                                className='rounded-xl bg-[#4CAF50] py-4 text-center text-[10px] font-black tracking-[0.3em] text-white uppercase shadow-xl shadow-[#4CAF50]/20 transition hover:bg-[#45a049] active:scale-95'>
                                {t.footer.btn}
                            </Link>
                        </div>
                    </div>
                    <div className='flex items-center gap-4 px-4 opacity-50 grayscale transition duration-1000 hover:grayscale-0'>
                        <Link href='/payment-methods'>
                            <CreditCard size={32} />
                        </Link>
                        <Link href='/security'>
                            <Lock size={32} />
                        </Link>
                        <Link href='/verified'>
                            <CheckCircle2 size={32} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className='flex flex-col items-center gap-6 border-t border-slate-800 pt-12'>
                <div className='flex gap-12 text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase'>
                    <Link href='/privacy-policy' className='transition hover:text-white'>
                        {t.footer.priv}
                    </Link>
                    <Link
                        href='/terms-of-service'
                        className='border-x border-slate-800 px-12 transition hover:text-white'>
                        {t.footer.terms}
                    </Link>
                    <Link href='/security-audit' className='transition hover:text-white'>
                        Security Audit 2026
                    </Link>
                </div>
                <p className='text-[9px] font-black tracking-[0.6em] text-slate-700 uppercase'>
                    © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                </p>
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

            {/* 2. HEADER WITH ACTIVE STATE (UPDATED) */}
            <MainHeader t={t} />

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
                                        <Link
                                            href='/advanced-filters'
                                            className='rounded-2xl border border-gray-100 bg-white p-4 text-gray-600 shadow-sm transition-colors hover:border-[#4CAF50] hover:text-[#4CAF50]'>
                                            <Filter size={20} />
                                        </Link>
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
                                    <Link
                                        href='/submit-offer'
                                        className='block w-full rounded-xl bg-[#4CAF50] py-5 text-center text-xs font-black tracking-[0.2em] text-white uppercase shadow-xl transition-all hover:bg-[#3d8b40]'>
                                        Send Official Offer
                                    </Link>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* 3. FOOTER (UPDATED) */}
            <Footer t={t} />

            {/* 4. FLOATING ACTION BUTTONS */}
            <div className='fixed right-8 bottom-8 z-40 flex flex-col gap-4'>
                <Link
                    href='/farmer-help-line'
                    className='flex h-14 w-14 items-center justify-center rounded-full border border-gray-100 bg-white text-[#1a2e21] shadow-2xl transition-transform hover:scale-110'>
                    <HelpCircle size={24} />
                </Link>
                <Link
                    href='/quick-action'
                    className='flex h-16 w-16 items-center justify-center rounded-full bg-[#1a2e21] text-white shadow-2xl shadow-black/30 transition-transform hover:scale-110 hover:bg-[#4CAF50]'>
                    <Zap size={28} fill='currentColor' />
                </Link>
            </div>
        </div>
    );
}
