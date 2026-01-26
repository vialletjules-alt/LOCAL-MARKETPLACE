'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    Activity,
    AlertTriangle,
    BarChart3,
    Bell,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Cloud,
    CloudLightning,
    CloudRain,
    CreditCard,
    Droplets,
    Facebook,
    Factory,
    Filter,
    Globe,
    GraduationCap,
    HelpCircle,
    Instagram,
    Layers,
    Linkedin,
    Lock,
    LogIn,
    Mail,
    MapPin,
    Menu,
    MessageCircle,
    Mic,
    Microchip,
    Phone,
    PhoneCall,
    PlayCircle,
    Search,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Speaker,
    Sun,
    Thermometer,
    Timer,
    Truck,
    Twitter,
    Users,
    Video,
    Wind,
    X,
    Zap
} from 'lucide-react';

// --- CONSTANTS & IMAGES ---

const HERO_IMAGE = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000&auto=format&fit=crop'; // Drone/Tablet field
const RADAR_MAP = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop'; // Satellite View

// --- MOCK DATA: EXPERTS ---
const EXPERTS_DATA = [
    {
        id: 1,
        name: 'Dr. Almaz Bekele',
        role: 'Veterinary Surgeon',
        specialty: 'Livestock Disease Control',
        status: 'online',
        rating: 4.9,
        reviews: 128,
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop',
        desc: 'Specialist in bovine respiratory diseases and preventive vaccination. 15 years experience in Oromia region.'
    },
    {
        id: 2,
        name: 'Ato Girma Tadesse',
        role: 'Senior Agronomist',
        specialty: 'Soil Health & Fertilizer',
        status: 'busy',
        rating: 4.7,
        reviews: 84,
        image: 'https://images.unsplash.com/photo-1537047902294-622870273242?q=80&w=400&auto=format&fit=crop',
        desc: 'Expert in soil acidity correction (Lime application) and NPK optimization for Teff and Wheat yields.'
    },
    {
        id: 3,
        name: 'Eng. Sarah Mohammed',
        role: 'Irrigation Engineer',
        specialty: 'Smart Water Systems',
        status: 'offline',
        rating: 5.0,
        reviews: 42,
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
        desc: 'Certified in solar pump installation and drip irrigation design. Helps reduce water usage by 40%.'
    },
    {
        id: 4,
        name: 'Dr. Yonas Kassa',
        role: 'Plant Pathologist',
        specialty: 'Crop Protection',
        status: 'online',
        rating: 4.8,
        reviews: 210,
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop',
        desc: 'Quick diagnosis of fungal infections (Rust, Blight). Recommends biological control agents.'
    }
];

// --- MOCK DATA: COURSES ---
const COURSES_DATA = [
    {
        id: 101,
        title: 'Advanced Drip Irrigation Mastery',
        level: 'Advanced',
        duration: '4h 30m',
        modules: 12,
        image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=600&auto=format&fit=crop',
        tutor: 'Israeli Water Inst.'
    },
    {
        id: 102,
        title: 'Post-Harvest Loss Prevention',
        level: 'Intermediate',
        duration: '2h 15m',
        modules: 8,
        image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=600&auto=format&fit=crop',
        tutor: 'Haramaya University'
    },
    {
        id: 103,
        title: 'Drone Mapping for Smallholders',
        level: 'Beginner',
        duration: '6h 00m',
        modules: 18,
        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=600&auto=format&fit=crop',
        tutor: 'Addis Agrotech'
    }
];

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search courses, experts...', all: 'All', btn: 'Search' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Buy a Product',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Farmer Help Line',
            login: 'LOGIN',
            processed: 'Processed Products',
            logistic: 'Logistic Services'
        },
        hero: {
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistic Hub',
                verify: 'Quality Verification'
            }
        },
        logistics: { title_2: 'Logistic Hub' },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            sub_vision:
                'Securing the value chain through advanced KYC, real-time price intelligence, and logistic automation.',
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'SUBSCRIBE PULSE',
            priv: 'Privacy Policy',
            terms: 'Terms of Service',
            browse_title: 'Categories',
            trade_title: 'Trade Services'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ኮርሶችን፣ ባለሙያዎችን ይፈልጉ...', all: 'ሁሉም', btn: 'ፈልግ' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ምርት ይግዙ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ መስመር',
            login: 'ግባ',
            processed: 'የተዘጋጁ ምርቶች',
            logistic: 'ሎጂስቲክስ'
        },
        hero: { items: { analysis: 'የገበያ ትንተና', logistics: 'የሎጂስቲክስ ማዕከል', verify: 'የጥራት ማረጋገጫ' } },
        logistics: { title_2: 'የሎጂስቲክስ ማዕከል' },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            sub_vision: 'በከፍተኛ የKYC፣ የቀጥታ የዋጋ መረጃ እና የሎጂስቲክስ አውቶሜሽን የእሴት ሰንሰለቱን ማረጋገጥ።',
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል',
            browse_title: 'Categories',
            trade_title: 'የንግድ አገልግሎቶች'
        }
    },
    // Adding minimal fallbacks
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Barbaadi...', all: 'Hunda', btn: 'Barbaadi' },
        nav: {
            browse: 'Ramaddii',
            ship: 'Gataa',
            mach: 'Maashinii',
            seed: 'Sanyii',
            biz: 'Daldala',
            help: 'Gargaarsa',
            login: 'Seenuu',
            processed: "Qophaa'e",
            logistic: 'Loojistikii'
        },
        hero: { items: { analysis: 'Xiinxala', logistics: 'Lojistikii', verify: 'Qulqullina' } },
        logistics: { title_2: 'Wiirtuu Lojistikii' },
        footer: {
            stay: 'Odeeffannoo',
            sub_text: 'Ogeeyyii 50,000+ makamaa.',
            btn: "GALMAA'AA",
            priv: 'Imaammata',
            terms: 'Waliigaltee',
            browse_title: 'Categories',
            trade_title: 'Trade Services'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ድለይ...', all: 'ኩሉ', btn: 'ድለይ' },
        nav: {
            browse: 'ምድባት',
            ship: 'ግዛእ',
            mach: 'ማሽናት',
            seed: 'ዘርኢ',
            biz: 'ንግዲ',
            help: 'ሓገዝ',
            login: 'እቶ',
            processed: 'ዝተዳለወ',
            logistic: 'ሎጂስቲክስ'
        },
        hero: { items: { analysis: 'ትንተና', logistics: 'ሎጂስቲክስ', verify: 'ጽሬት' } },
        logistics: { title_2: 'ማእከል ሎጂስቲክስ' },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: '50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል',
            browse_title: 'Categories',
            trade_title: 'Trade Services'
        }
    }
};

// Fill missing nested objects for safety
['am', 'or', 'ti'].forEach((lang) => {
    TRANSLATIONS[lang] = { ...TRANSLATIONS.en, ...TRANSLATIONS[lang] };
    TRANSLATIONS[lang].nav = { ...TRANSLATIONS.en.nav, ...TRANSLATIONS[lang].nav };
    TRANSLATIONS[lang].footer = { ...TRANSLATIONS.en.footer, ...TRANSLATIONS[lang].footer };
    if (!TRANSLATIONS[lang].hero) TRANSLATIONS[lang].hero = TRANSLATIONS.en.hero;
    if (!TRANSLATIONS[lang].logistics) TRANSLATIONS[lang].logistics = TRANSLATIONS.en.logistics;
});

const BROWSE_IMAGES = {
    coffee: 'https://images.unsplash.com/photo-1552346989-e069318e2035?q=80&w=600&auto=format&fit=crop',
    oilseeds: 'https://images.unsplash.com/photo-1473973266708-87413f423630?q=80&w=600&auto=format&fit=crop',
    pulses: 'https://images.unsplash.com/photo-1594314418659-197e4293f417?q=80&w=600&auto=format&fit=crop',
    grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600&auto=format&fit=crop',
    veg: 'https://images.unsplash.com/photo-1518977822534-7049a61e0c16?q=80&w=600&auto=format&fit=crop',
    fruit: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=600&auto=format&fit=crop',
    herbs: 'https://images.unsplash.com/photo-1532336414038-5178619df336?q=80&w=600&auto=format&fit=crop',
    flour: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop'
};

// ==============================
// 1. TOP BAR COMPONENT
// ==============================

interface TopBarProps {
    lang: string;
    setLang: (lang: string) => void;
    t: any;
}

const TopBar = ({ lang, setLang, t }: TopBarProps) => {
    const getLangClass = (targetLang: string) => {
        const baseClass = 'transition hover:opacity-100';
        const activeClass = 'font-black text-[#4CAF50] underline';
        const inactiveClass = 'opacity-70';

        return lang === targetLang ? `${activeClass} ${baseClass}` : `${inactiveClass} ${baseClass}`;
    };

    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
            <div className='mx-auto flex max-w-[1600px] items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                        <Globe size={14} className='transition group-hover:text-[#4CAF50]' />
                        <div className='flex gap-3'>
                            <button type='button' onClick={() => setLang('en')} className={getLangClass('en')}>
                                English
                            </button>
                            <button type='button' onClick={() => setLang('am')} className={getLangClass('am')}>
                                አማርኛ
                            </button>
                            <button type='button' onClick={() => setLang('or')} className={getLangClass('or')}>
                                Oromoo
                            </button>
                            <button type='button' onClick={() => setLang('ti')} className={getLangClass('ti')}>
                                ትግርኛ
                            </button>
                        </div>
                    </div>
                    <div className='h-3 w-px bg-white/20'></div>
                    <div className='flex items-center gap-2 font-bold tracking-widest text-[#4CAF50]'>
                        <span>{t.top.cur}</span>
                    </div>
                </div>
                <div className='flex items-center gap-6 font-semibold tracking-tighter uppercase opacity-80'>
                    <a href='tel:+2510904003068' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
                        <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

// ==============================
// 2. MAIN HEADER (LE BON HEADER)
// ==============================

const MainHeader = ({ t }: { t: any }) => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className='relative z-50 bg-[#1a2e21] pb-0 shadow-2xl'>
            <div className='mx-auto max-w-[1600px] px-6 pt-5 pb-4'>
                {/* TOP ROW: LOGO, SEARCH, ACTIONS */}
                <div className='mb-6 flex items-center justify-between gap-8'>
                    {/* LOGO */}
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

                    {/* SEARCH BAR (PIXEL PERFECT) */}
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

                        <button className='flex h-full items-center gap-2 bg-[#4CAF50] px-8 text-xs font-black tracking-widest text-white uppercase transition-colors hover:bg-[#43a047]'>
                            <Search size={16} strokeWidth={3} /> {t.search.btn}
                        </button>
                    </div>

                    {/* ACTIONS: LOGIN, BELL, CART */}
                    <div className='flex items-center gap-6'>
                        {/* WHITE PILL LOGIN BUTTON - LIEN VERS LA PAGE LOGIN */}
                        <Link
                            href='/login'
                            className='flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-black tracking-widest text-black shadow-lg shadow-black/20 transition hover:bg-gray-100'>
                            <LogIn size={16} strokeWidth={2.5} /> {t.nav.login}
                        </Link>

                        <div className='relative cursor-pointer text-white transition hover:text-[#4CAF50]'>
                            <Bell size={26} strokeWidth={1.5} />
                            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-red-600 text-[9px] font-bold text-white'>
                                1
                            </span>
                        </div>

                        <Link
                            href='/shopping-basket'
                            className='relative cursor-pointer text-white transition hover:text-[#4CAF50]'>
                            <ShoppingCart size={26} strokeWidth={1.5} />
                            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold text-white'>
                                12
                            </span>
                        </Link>
                    </div>
                </div>

                {/* BOTTOM ROW: NAVIGATION STRIP - CORRECTED LINKS */}
                <div className='flex items-center justify-between border-t border-white/10 pt-5 pb-2'>
                    <div className='flex w-full items-center'>
                        {/* BIG GREEN BROWSE BUTTON */}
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

                        {/* NAV LINKS (USING ACTUAL NEXT.JS LINKS TO PAGES) */}
                        <nav className='flex flex-1 items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
                            <Link
                                href='/buy-a-product'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.ship}
                            </Link>
                            <Link
                                href='/machinery-tools'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.mach}
                            </Link>
                            <Link
                                href='/seeds-fertilizer'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.seed}
                            </Link>
                            <Link
                                href='/processed-products'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.processed}
                            </Link>

                            {/* OUTLINED LOGISTIC BUTTON */}
                            <Link
                                href='/logistic'
                                className='rounded-full border border-white/30 px-5 py-1.5 transition hover:bg-white hover:text-[#1a2e21]'>
                                {t.nav.logistic}
                            </Link>

                            <Link
                                href='/business-&-news'
                                className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                                {t.nav.biz}
                            </Link>

                            {/* ACTIVE PAGE: FARMER HELP LINE (avec bordure verte) */}
                            <Link
                                href='/farmer-help-line'
                                className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
                                {t.nav.help}
                            </Link>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

// ==============================
// 3. FOOTER (LE BON FOOTER)
// ==============================

const Footer = ({ t }: { t: any }) => (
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
                            <button
                                key={i}
                                className='group flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 transition hover:bg-[#4CAF50] hover:text-white'>
                                <Icon size={20} className='transition group-hover:scale-110' />
                            </button>
                        ))}
                    </div>
                </div>
                <div className='col-span-6 space-y-8 md:col-span-2'>
                    <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                        Categories
                    </h5>
                    <nav className='flex flex-col gap-4 text-xs font-black tracking-widest text-slate-500 uppercase'>
                        <Link
                            href='/browse-categories'
                            className='flex items-center justify-between transition hover:text-white'>
                            Coffee <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories'
                            className='flex items-center justify-between transition hover:text-white'>
                            Oilseeds <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories'
                            className='flex items-center justify-between transition hover:text-white'>
                            Grains <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories'
                            className='flex items-center justify-between transition hover:text-white'>
                            Vegetables <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories'
                            className='flex items-center justify-between transition hover:text-white'>
                            Fruits <ChevronRight size={12} />
                        </Link>
                        <Link
                            href='/browse-categories'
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
                            { label: t.hero.items.analysis, icon: <BarChart3 size={16} />, link: '/business-&-news' },
                            { label: t.logistics.title_2, icon: <Truck size={16} />, link: '/logistic' },
                            {
                                label: t.hero.items.verify,
                                icon: <ShieldCheck size={16} />,
                                link: '/processed-products'
                            },
                            { label: 'Technology Hub', icon: <Microchip size={16} />, link: '/machinery-tools' },
                            { label: t.nav.help, icon: <HelpCircle size={16} />, link: '/farmer-help-line' },
                            { label: 'Trade Assurance', icon: <Lock size={16} />, link: '/buy-a-product' }
                        ].map((s, i) => (
                            <Link
                                href={s.link}
                                key={i}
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
                            <button
                                onClick={() => alert('Subscribed!')}
                                className='rounded-xl bg-[#4CAF50] py-4 text-[10px] font-black tracking-[0.3em] text-white uppercase shadow-xl shadow-[#4CAF50]/20 transition hover:bg-[#45a049] active:scale-95'>
                                {t.footer.btn}
                            </button>
                        </div>
                    </div>
                    <div className='flex items-center gap-4 px-4 opacity-50 grayscale transition duration-1000 hover:grayscale-0'>
                        <CreditCard size={32} />
                        <Lock size={32} />
                        <CheckCircle2 size={32} />
                    </div>
                </div>
            </div>
            <div className='flex flex-col items-center gap-6 border-t border-slate-800 pt-12'>
                <div className='flex gap-12 text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase'>
                    <a href='#' className='transition hover:text-white'>
                        {t.footer.priv}
                    </a>
                    <a href='#' className='border-x border-slate-800 px-12 transition hover:text-white'>
                        {t.footer.terms}
                    </a>
                    <a href='#' className='transition hover:text-white'>
                        Security Audit 2026
                    </a>
                </div>
                <p className='text-[9px] font-black tracking-[0.6em] text-slate-700 uppercase'>
                    © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                </p>
            </div>
        </div>
    </footer>
);

// ==============================
// 4. MAIN PAGE COMPONENT
// ==============================

export default function FarmerHelpLinePage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);

    // Interactive States
    const [selectedExpert, setSelectedExpert] = useState<any>(null);
    const [selectedCourse, setSelectedCourse] = useState<any>(null);
    const [radarActive, setRadarActive] = useState(true);
    const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'EXPERTS' | 'ACADEMY' | 'TOOLS'>('DASHBOARD');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className='flex min-h-screen flex-col bg-[#0f1712] font-sans text-slate-100 selection:bg-[#4CAF50] selection:text-white'>
            {/* --- TOP BAR avec sélecteur de langue --- */}
            <TopBar lang={lang} setLang={setLang} t={t} />

            {/* --- MAIN HEADER avec toutes les fonctions --- */}
            <MainHeader t={t} />

            {/* --- HERO DASHBOARD --- */}
            <div className='relative w-full overflow-hidden border-b border-white/10 bg-[#0a100c]'>
                <div className='absolute inset-0 z-0 opacity-40'>
                    <Image src={HERO_IMAGE} alt='Agro Tech' fill className='object-cover' priority unoptimized />
                    <div className='absolute inset-0 bg-gradient-to-r from-[#0f1712] via-[#0f1712]/90 to-transparent' />
                </div>

                <div className='relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-2'>
                    <div className='flex flex-col justify-center space-y-8'>
                        <div>
                            <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#4CAF50] uppercase backdrop-blur-md'>
                                <span className='relative flex h-2 w-2'>
                                    <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75'></span>
                                    <span className='relative inline-flex h-2 w-2 rounded-full bg-green-500'></span>
                                </span>
                                Live Command Center
                            </div>
                            <h1 className='text-5xl leading-none font-black tracking-tighter text-white uppercase drop-shadow-[0_0_15px_rgba(76,175,80,0.5)]'>
                                Farmer{' '}
                                <span className='bg-gradient-to-r from-[#4CAF50] to-teal-400 bg-clip-text text-transparent'>
                                    Help Line
                                </span>
                            </h1>
                            <p className='mt-4 max-w-lg text-sm leading-relaxed font-medium text-gray-400'>
                                Access real-time weather intelligence, connect with certified agronomy experts via
                                video, and diagnose crop health using our AI-driven radar system.
                            </p>
                        </div>

                        <div className='grid grid-cols-3 gap-4 border-t border-white/10 pt-8'>
                            <div className='space-y-1'>
                                <div className='text-2xl font-black text-white'>26°C</div>
                                <div className='flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase'>
                                    <Sun size={10} className='text-yellow-500' /> Adama
                                </div>
                            </div>
                            <div className='space-y-1'>
                                <div className='text-2xl font-black text-white'>
                                    82<span className='text-sm'>%</span>
                                </div>
                                <div className='flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase'>
                                    <Droplets size={10} className='text-blue-500' /> Humidity
                                </div>
                            </div>
                            <div className='space-y-1'>
                                <div className='text-2xl font-black text-white'>
                                    12<span className='text-sm'>km/h</span>
                                </div>
                                <div className='flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase'>
                                    <Wind size={10} className='text-gray-300' /> NW Wind
                                </div>
                            </div>
                        </div>

                        <div className='flex gap-4'>
                            <button
                                onClick={() => setActiveTab('EXPERTS')}
                                className='flex items-center gap-3 rounded-xl bg-[#4CAF50] px-8 py-4 text-xs font-black tracking-widest text-white uppercase shadow-[0_0_30px_rgba(76,175,80,0.4)] transition-all hover:scale-105 hover:bg-[#45a049]'>
                                <Video size={16} /> Consult Expert
                            </button>
                            <button className='flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-xs font-black tracking-widest text-white uppercase backdrop-blur-sm transition-all hover:bg-white/10'>
                                <Activity size={16} /> System Check
                            </button>
                        </div>
                    </div>

                    <div className='relative flex items-center justify-center'>
                        <div className='relative h-[400px] w-[400px] overflow-hidden rounded-full border-4 border-[#1a2e21] bg-black shadow-[0_0_50px_rgba(0,0,0,0.8)]'>
                            <Image
                                src={RADAR_MAP}
                                alt='Radar Map'
                                fill
                                className='object-cover opacity-60 grayscale'
                                unoptimized
                            />
                            <div className='absolute inset-0 z-10 bg-[radial-gradient(circle,transparent_20%,#1a2e21_21%,#1a2e21_22%,transparent_23%,transparent_50%,#1a2e21_51%,#1a2e21_52%,transparent_53%)] opacity-50'></div>
                            <div className='absolute top-1/2 left-0 z-10 h-px w-full bg-[#4CAF50]/30'></div>
                            <div className='absolute top-0 left-1/2 z-10 h-full w-px bg-[#4CAF50]/30'></div>
                            {radarActive && (
                                <div className='absolute inset-0 z-20 animate-[spin_4s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,#4CAF50_360deg)] opacity-40 blur-sm'></div>
                            )}
                            <div className='absolute top-1/3 left-1/4 z-30 h-3 w-3 animate-ping rounded-full bg-red-500'></div>
                            <div className='absolute top-1/3 left-1/4 z-30 h-3 w-3 rounded-full bg-red-500 shadow-[0_0_10px_red]'></div>
                            <div className='absolute right-0 bottom-6 left-0 z-40 text-center'>
                                <span className='inline-block rounded-md bg-black/80 px-3 py-1 text-[9px] font-black tracking-widest text-[#4CAF50] uppercase backdrop-blur'>
                                    SCANNING SECTOR 7G • RAIN PROB: 12%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- NAVIGATION TABS --- */}
            <div className='sticky top-[80px] z-[90] border-b border-white/5 bg-[#0f1712]/95 backdrop-blur-xl'>
                <div className='mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6'>
                    {[
                        { id: 'DASHBOARD', icon: Activity, label: 'Live Monitor' },
                        { id: 'EXPERTS', icon: Users, label: 'Expert Network' },
                        { id: 'ACADEMY', icon: GraduationCap, label: 'Agro Academy' },
                        { id: 'TOOLS', icon: Microchip, label: 'Smart Tools' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`group relative flex items-center gap-2 px-6 py-5 text-xs font-black tracking-[0.1em] uppercase transition-all ${
                                activeTab === tab.id ? 'text-[#4CAF50]' : 'text-gray-500 hover:text-white'
                            }`}>
                            <tab.icon size={16} className={activeTab === tab.id ? 'animate-pulse' : ''} />
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className='absolute bottom-0 left-0 h-0.5 w-full bg-[#4CAF50] shadow-[0_0_10px_#4CAF50]'></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- MAIN CONTENT AREA --- */}
            <div className='mx-auto min-h-[60vh] max-w-7xl px-6 py-12'>
                {activeTab === 'EXPERTS' && (
                    <div className='animate-in fade-in zoom-in-95 duration-500'>
                        <div className='mb-8 flex items-end justify-between'>
                            <div>
                                <h2 className='text-2xl font-black tracking-tight text-white uppercase'>
                                    <span className='text-[#4CAF50]'>•</span> On-Call Specialists
                                </h2>
                                <p className='mt-1 text-xs text-gray-400'>Video consultation rate: 250 ETB / 15 min</p>
                            </div>
                        </div>
                        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
                            {EXPERTS_DATA.map((expert) => (
                                <div
                                    key={expert.id}
                                    onClick={() => setSelectedExpert(expert)}
                                    className='group relative cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-[#141f18] transition-all hover:-translate-y-2 hover:border-[#4CAF50]/30 hover:shadow-[0_0_30px_rgba(76,175,80,0.1)]'>
                                    <div className='relative h-48 w-full'>
                                        <Image
                                            src={expert.image}
                                            alt={expert.name}
                                            fill
                                            className='object-cover grayscale transition-all group-hover:grayscale-0'
                                            unoptimized
                                        />
                                        <div className='absolute inset-0 bg-gradient-to-t from-[#141f18] via-transparent to-transparent'></div>
                                    </div>
                                    <div className='p-5'>
                                        <div className='mb-2 text-[10px] font-bold tracking-widest text-[#4CAF50] uppercase'>
                                            {expert.role}
                                        </div>
                                        <h3 className='mb-1 text-lg font-bold text-white'>{expert.name}</h3>
                                        <p className='mb-4 line-clamp-2 text-xs text-gray-400'>{expert.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'ACADEMY' && (
                    <div className='animate-in fade-in slide-in-from-right-8 duration-500'>
                        <h3 className='mb-6 text-sm font-black tracking-widest text-gray-500 uppercase'>
                            Featured Courses
                        </h3>
                        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
                            {COURSES_DATA.map((course) => (
                                <div
                                    key={course.id}
                                    onClick={() => setSelectedCourse(course)}
                                    className='group cursor-pointer'>
                                    <div className='relative mb-4 h-48 w-full overflow-hidden rounded-xl'>
                                        <Image
                                            src={course.image}
                                            alt={course.title}
                                            fill
                                            className='object-cover transition duration-700 group-hover:scale-110'
                                            unoptimized
                                        />
                                        <div className='absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100'>
                                            <PlayCircle size={48} className='text-white drop-shadow-lg' />
                                        </div>
                                    </div>
                                    <h4 className='text-base leading-tight font-bold text-white transition-colors group-hover:text-[#4CAF50]'>
                                        {course.title}
                                    </h4>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {(activeTab === 'DASHBOARD' || activeTab === 'TOOLS') && (
                    <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
                        <div className='col-span-1 rounded-3xl border border-white/5 bg-[#141f18] p-6'>
                            <h3 className='mb-6 flex items-center gap-2 text-sm font-black tracking-widest text-white uppercase'>
                                <CloudLightning size={16} className='text-[#4CAF50]' /> Forecast 24H
                            </h3>
                            <div className='space-y-6'>
                                {[
                                    { time: '14:00', temp: '28°', icon: Sun },
                                    { time: '17:00', temp: '25°', icon: Cloud }
                                ].map((item, i) => (
                                    <div key={i} className='flex items-center gap-4'>
                                        <item.icon size={16} className='text-gray-300' />
                                        <span className='text-sm font-bold text-white'>{item.time}</span>
                                        <span className='text-lg font-black text-[#4CAF50]'>{item.temp}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {selectedExpert && (
                <div className='fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md'>
                    <div className='w-full max-w-lg overflow-hidden rounded-3xl border border-[#4CAF50]/20 bg-[#1a2e21] shadow-2xl'>
                        <div className='relative h-32 bg-gradient-to-r from-black to-[#0f1712]'>
                            <button
                                onClick={() => setSelectedExpert(null)}
                                className='absolute top-4 right-4 text-white hover:text-[#4CAF50]'>
                                <X />
                            </button>
                        </div>
                        <div className='relative -mt-12 px-8 pb-8'>
                            <div className='relative h-24 w-24 overflow-hidden rounded-2xl border-4 border-[#1a2e21] shadow-lg'>
                                <Image
                                    src={selectedExpert.image}
                                    alt={selectedExpert.name}
                                    fill
                                    className='object-cover'
                                    unoptimized
                                />
                            </div>
                            <div className='mt-4'>
                                <h3 className='text-2xl font-black text-white uppercase'>{selectedExpert.name}</h3>
                                <p className='mb-8 text-sm leading-relaxed text-gray-300'>{selectedExpert.desc}</p>
                                <button className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black text-white uppercase shadow-lg hover:bg-[#45a049]'>
                                    Video Call Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FOOTER --- */}
            <Footer t={t} />
        </div>
    );
}
