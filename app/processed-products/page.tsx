'use client';

import React, { useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    BadgeCheck,
    BarChart3,
    Bell,
    CheckCircle2,
    ChevronDown,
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
    Star,
    Truck,
    Twitter,
    X,
    Zap
} from 'lucide-react';

// --- 1. CONFIGURATION & IMAGES ---

const PRODUCT_IMAGES: Record<string, string> = {
    OILS_FATS: 'https://images.unsplash.com/photo-1474979266404-7cadd259d366?q=80&w=800&auto=format&fit=crop',
    HONEY: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=800&auto=format&fit=crop',
    DAIRY: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?q=80&w=800&auto=format&fit=crop',
    FLOURS: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    BEVERAGES_NON_ALC: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=800&auto=format&fit=crop',
    BEVERAGES_ALC: 'https://images.unsplash.com/photo-1586996292898-71f4036c4e40?q=80&w=800&auto=format&fit=crop',
    PROCESSED_FRUIT_VEG: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800&auto=format&fit=crop',
    NUTS_PULSES_PROC: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?q=80&w=800&auto=format&fit=crop',
    MEAT: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=800&auto=format&fit=crop',
    FISH: 'https://images.unsplash.com/photo-1519708227418-c8fd9a3a2b7b?q=80&w=800&auto=format&fit=crop',
    default: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop'
};

const NAV_LINKS = [
    { name: 'BROWSE CATEGORIES', url: '/browse-categories' },
    { name: 'BUY A PRODUCT', url: '/buy-a-product' },
    { name: 'MACHINERY & TOOLS', url: '/machinery-tools' },
    { name: 'SEEDS & FERTILIZER', url: '/seeds-fertilizer' },
    { name: 'PROCESSED PRODUCTS', url: '/processed-products' },
    { name: 'LOGISTIC', url: '/logistic' },
    { name: 'BUSINESS & NEWS', url: '/business-news' }
];

const SIDEBAR_CATEGORIES = [
    'ALL PROCESSED',
    'OILS FATS',
    'HONEY',
    'DAIRY',
    'FLOURS',
    'BEVERAGES NON_ALC',
    'BEVERAGES ALC',
    'PROCESSED FRUIT_VEG',
    'NUTS PULSES_PROC',
    'MEAT',
    'FISH'
];

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search processed goods (e.g. Oil, Honey)...', btn: 'Search', all: 'All' },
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
            title: 'PROCESSED PRODUCTS',
            subtitle: 'Value-added agricultural goods. Certified quality for export and local markets.',
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistic Hub',
                verify: 'Quality Verification'
            }
        },
        logistics: { title_2: 'Logistic Hub' },
        modal: {
            provenance: 'Brand/Origin',
            seller: 'Distributor',
            harvest: 'Expiry Date',
            stock: 'In Stock',
            contact: 'CONTACT SELLER',
            offer: 'PUT IN MY SHOPPING BASKET'
        },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            sub_vision:
                'Securing the value chain through advanced KYC, real-time price intelligence, and logistic automation.',
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'SUBSCRIBE PULSE',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB', phone: '+251 09 0400 3068' },
        search: { placeholder: 'የተለወጡ ምርቶች ፈልግ...', btn: 'ፈልግ', all: 'ሁሉም' },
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
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '+251...' },
        search: { placeholder: '...', btn: 'Barbaadi', all: 'Hunda' },
        nav: {
            browse: '...',
            ship: '...',
            mach: '...',
            seed: '...',
            biz: '...',
            help: '...',
            login: 'Seenuu',
            processed: '...',
            logistic: '...'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '+251...' },
        search: { placeholder: '...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: {
            browse: '...',
            ship: '...',
            mach: '...',
            seed: '...',
            biz: '...',
            help: '...',
            login: 'እቶ',
            processed: '...',
            logistic: '...'
        }
    }
};

// --- TopBar Component ---
interface TopBarProps {
    lang: string;
    setLang: (l: string) => void;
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
                            {['en', 'am', 'or', 'ti'].map((l) => (
                                <button key={l} type='button' onClick={() => setLang(l)} className={getLangClass(l)}>
                                    {l === 'en' ? 'English' : l === 'am' ? 'አማርኛ' : l === 'or' ? 'Oromoo' : 'ትግርኛ'}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='h-3 w-px bg-white/20'></div>
                    <div className='flex items-center gap-2 font-bold tracking-widest text-[#4CAF50]'>
                        <span>{t.top.cur}</span>
                    </div>
                </div>
                <div className='flex items-center gap-6 font-semibold tracking-tighter uppercase opacity-80'>
                    <a href='tel:+2510904003068' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
                        <Phone size={12} /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

// --- MainHeader Component ---
interface MainHeaderProps {
    t: any;
    cartCount: number;
    onCartClick: () => void;
}

const MainHeader = ({ t, cartCount, onCartClick }: MainHeaderProps) => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className='relative z-50 bg-[#1a2e21] pb-0 shadow-2xl'>
            <div className='mx-auto max-w-[1600px] px-6 pt-5 pb-4'>
                <div className='mb-6 flex items-center justify-between gap-8'>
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

                    <div className='flex items-center gap-6'>
                        {/* WHITE PILL LOGIN BUTTON - Lien vers la page de login */}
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

                        <button
                            onClick={onCartClick}
                            className='relative cursor-pointer text-white transition hover:text-[#4CAF50]'>
                            <ShoppingCart size={26} strokeWidth={1.5} />
                            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold text-white'>
                                {cartCount}
                            </span>
                        </button>
                    </div>
                </div>

                <div className='flex items-center justify-center border-t border-white/10 pt-5 pb-2'>
                    {/* Centered Navigation */}
                    <nav className='flex w-full max-w-5xl items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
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
                        {/* ACTIVE LINK */}
                        <Link
                            href='/processed-products'
                            className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
                            {t.nav.processed}
                        </Link>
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
                    </nav>
                </div>
            </div>
        </header>
    );
};

// --- Header Wrapper Component ---
interface HeaderProps {
    lang: string;
    setLang: (lang: string) => void;
    cartCount: number;
    onCartClick: () => void;
}

const Header = ({ lang, setLang, cartCount, onCartClick }: HeaderProps) => {
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];

    return (
        <>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} cartCount={cartCount} onCartClick={onCartClick} />
        </>
    );
};

// --- Footer Component ---
interface FooterProps {
    lang: string;
}

const Footer = ({ lang }: FooterProps) => {
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];

    return (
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
                            Leading industrial-scale digital infrastructure for the Ethiopian agricultural ecosystem.
                            Securing the value chain through advanced KYC, real-time price intelligence, and local
                            logistic automation.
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
                                {
                                    label: t.hero?.items?.analysis || 'Market Analysis',
                                    icon: <BarChart3 size={16} />,
                                    link: '/business-&-news'
                                },
                                {
                                    label: t.logistics?.title_2 || 'Logistic Hub',
                                    icon: <Truck size={16} />,
                                    link: '/logistic'
                                },
                                {
                                    label: t.hero?.items?.verify || 'Quality Verification',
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
                                {t.footer?.stay || 'Stay Informed'}
                            </h5>
                            <p className='mb-6 text-[10px] leading-relaxed font-bold text-slate-400'>
                                {t.footer?.sub_text ||
                                    'Join 50,000+ agribusiness professionals receiving weekly market pulses.'}
                            </p>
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
                                    {t.footer?.btn || 'SUBSCRIBE PULSE'}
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
                            {t.footer?.priv || 'Privacy Policy'}
                        </a>
                        <a href='#' className='border-x border-slate-800 px-12 transition hover:text-white'>
                            {t.footer?.terms || 'Terms of Service'}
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
};

// --- DATA GENERATION ---
const generateProducts = () => {
    const products: any[] = [];
    let idCounter = 1000;

    // 1. Top Products (Images spécifiques forcées)
    const topProducts = [
        {
            name: 'Ethiopian Black Seed Oil (Nigella)',
            category: 'OILS_FATS',
            price: 4500,
            unit: 'LITER',
            location: 'BALE',
            rating: 4.9,
            stock: 85,
            certified: true,
            distributor: 'Bale Robe Agribusiness',
            img: 'https://images.unsplash.com/photo-1615485925763-867862780c73?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Niger Oil',
            category: 'OILS_FATS',
            price: 850,
            unit: 'LITER',
            location: 'ADAMA',
            rating: 4.8,
            stock: 120,
            certified: true,
            distributor: 'Seed Enterprise',
            img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Gojjam White Honey',
            category: 'HONEY',
            price: 12500,
            unit: 'QUINTAL',
            location: 'GOJJAM',
            rating: 5.0,
            stock: 240,
            certified: true,
            distributor: 'Amhara Apiculture',
            img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=800&auto=format&fit=crop'
        },
        {
            name: 'Shola Pasteurized Milk',
            category: 'DAIRY',
            price: 150,
            unit: 'LITER',
            location: 'ADDIS ABABA',
            rating: 4.7,
            stock: 500,
            certified: true,
            distributor: 'Shola Dairy',
            img: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?q=80&w=800&auto=format&fit=crop'
        }
    ];

    topProducts.forEach((p) => {
        products.push({
            id: `PROC-${idCounter++}`,
            ...p,
            minOrder: '50KG',
            expiry: '2026',
            desc: `Premium quality ${p.name}. Verified and processed under strict industrial standards.`
        });
    });

    // 2. Remplissage standard
    const BASE_ITEMS: Record<string, string[]> = {
        OILS_FATS: ['Sesame Oil', 'Linseed Oil', 'Sunflower Oil', 'Corn Oil'],
        HONEY: ['Liquid Honey', 'Beeswax', 'Comb Honey'],
        DAIRY: ['Ayib Cheese', 'Table Butter', 'Yoghurt', 'Milk Powder'],
        FLOURS: ['Brown Teff Flour', 'White Teff Flour', 'Wheat Flour', 'Maize Flour'],
        BEVERAGES_NON_ALC: ['Mango Juice', 'Mineral Water', 'Roasted Coffee', 'Tea Bags'],
        BEVERAGES_ALC: ['Lager Beer', 'Tej (Honey Wine)', 'Red Wine', 'Local Araki'],
        PROCESSED_FRUIT_VEG: ['Tomato Paste', 'Dried Mango', 'Berbere Mix', 'Orange Jam'],
        NUTS_PULSES_PROC: ['Roasted Sesame', 'Shiro Powder', 'Red Lentils', 'Roasted Peanuts'],
        MEAT: ['Dried Beef', 'Beef Sausages', 'Mortadella', 'Smoked Ham'],
        FISH: ['Dried Fish', 'Smoked Catfish', 'Canned Sardines', 'Fish Powder']
    };

    for (let i = 0; i < 4; i++) {
        Object.entries(BASE_ITEMS).forEach(([cat, items]) => {
            items.forEach((name) => {
                const price = Math.floor(Math.random() * 4000) + 200;
                const certified = Math.random() > 0.4;
                products.push({
                    id: `PROC-${idCounter++}`,
                    name: name,
                    category: cat,
                    price: price,
                    unit: ['KG', 'LITER', 'BAG', 'BOX'][Math.floor(Math.random() * 4)],
                    location: ['ADDIS ABABA', 'ADAMA', 'BAHIR DAR', 'HAWASSA', 'MEKELLE', 'JIMMA'][
                        Math.floor(Math.random() * 6)
                    ],
                    rating: (3.8 + Math.random() * 1.2).toFixed(1),
                    stock: Math.floor(Math.random() * 500),
                    certified: certified,
                    distributor: 'Global Agro Suppliers',
                    img: PRODUCT_IMAGES[cat] || PRODUCT_IMAGES.default,
                    minOrder: '10 UNITS',
                    expiry: '2027',
                    desc: `Standard export quality ${name}. Packaging suitable for long-distance logistics.`
                });
            });
        });
    }

    return products;
};

const ALL_PRODUCTS = generateProducts();

// --- 3. PAGE PRINCIPALE ---

export default function ProcessedProductsPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);

    // Filtres & Tri
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL PROCESSED');
    const [sortOption, setSortOption] = useState('relevance');

    // Panier
    const [basketStep, setBasketStep] = useState<'idle' | 'input'>('idle');
    const [basketQuantity, setBasketQuantity] = useState(1);
    const [basketUnit, setBasketUnit] = useState('Unit');
    const [basketItem, setBasketItem] = useState<{
        name: string;
        category: string;
        price: number;
        qty: number;
        total: number;
    } | null>(null);

    const [cartItems, setCartItems] = useState<any[]>([]);

    // Suggestions de recherche
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    // Modal
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Logique de filtrage Produits
    const filtered = ALL_PRODUCTS.filter((p) => {
        const matchCat =
            selectedCategory === 'ALL PROCESSED'
                ? true
                : p.category.replace('_', ' ') === selectedCategory.replace('_', ' ');
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());

        return matchCat && matchSearch;
    });

    // Logique de tri
    if (sortOption === 'low') filtered.sort((a, b) => a.price - b.price);
    if (sortOption === 'high') filtered.sort((a, b) => b.price - a.price);

    const handleAddToBasket = () => {
        if (!selectedProduct) return;
        const total = selectedProduct.price * basketQuantity;
        const newItem = {
            name: selectedProduct.name,
            category: selectedProduct.category.replace('_', ' '),
            price: selectedProduct.price,
            qty: basketQuantity,
            total: total
        };
        setBasketItem(newItem);
        setCartItems([...cartItems, newItem]);
        setSelectedProduct(null);
        setBasketStep('idle');
        setBasketQuantity(1);
    };

    const handleCartClick = () => {
        alert(`Cart has ${cartItems.length} items`);
    };

    return (
        <div className='min-h-screen bg-gray-50 font-sans text-[#1a2e21]'>
            {/* HEADER COMPLET */}
            <Header lang={lang} setLang={setLang} cartCount={cartItems.length} onCartClick={handleCartClick} />

            {/* CONTENU PRINCIPAL */}
            <main className='mx-auto max-w-[1400px] px-6 py-8'>
                {/* Titre & Contrôles */}
                <div className='mb-8 flex flex-col items-end justify-between border-b pb-4 md:flex-row'>
                    <div>
                        <h1 className='mb-2 text-3xl font-black tracking-tighter text-[#1a2e21]'>
                            {t.hero?.title || 'PROCESSED PRODUCTS'}
                        </h1>
                        <p className='text-xs font-bold tracking-wider text-gray-500 uppercase'>
                            {t.hero?.subtitle ||
                                'Value-added agricultural goods. Certified quality for export and local markets.'}
                        </p>
                    </div>
                    <div className='mt-4 flex items-center gap-6 md:mt-0'>
                        <span className='rounded bg-gray-100 px-3 py-1 text-xs font-bold text-gray-400'>
                            Showing {filtered.length} items for{' '}
                            <span className='text-[#1a2e21]'>
                                "{selectedCategory === 'ALL PROCESSED' ? 'All' : selectedCategory}"
                            </span>
                        </span>
                        <div className='flex items-center gap-2 text-xs font-black text-[#1a2e21]'>
                            SORT BY:
                            <div className='group relative'>
                                <select
                                    className='cursor-pointer appearance-none bg-transparent pr-4 font-black text-[#4CAF50] uppercase outline-none'
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}>
                                    <option value='relevance'>RELEVANCE</option>
                                    <option value='low'>PRICE: LOW TO HIGH</option>
                                    <option value='high'>PRICE: HIGH TO LOW</option>
                                </select>
                                <ChevronDown
                                    size={12}
                                    className='pointer-events-none absolute top-1 right-0 text-[#4CAF50]'
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex gap-8'>
                    {/* Sidebar Catégories */}
                    <aside className='hidden w-60 shrink-0 md:block'>
                        <div className='sticky top-32 rounded-xl border border-gray-100 bg-white p-6'>
                            <h3 className='mb-4 border-b border-[#4CAF50] pb-2 text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                CATEGORIES
                            </h3>
                            <ul className='space-y-1'>
                                {SIDEBAR_CATEGORIES.map((cat, i) => (
                                    <li
                                        key={i}
                                        onClick={() => {
                                            setSelectedCategory(cat);
                                            setSearchQuery('');
                                        }}
                                        className={`cursor-pointer rounded px-2 py-2 text-[10px] font-black tracking-wider uppercase transition-colors ${selectedCategory === cat ? 'bg-[#1a2e21] text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-[#1a2e21]'}`}>
                                        {cat.replace('_', ' ')}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Grille Produits */}
                    <div className='grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
                        {filtered.map((product) => (
                            <div
                                key={product.id}
                                onClick={() => setSelectedProduct(product)}
                                className='group flex h-[380px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:border-[#4CAF50]/50 hover:shadow-2xl'>
                                {/* Image BORD À BORD */}
                                <div className='relative h-48 w-full overflow-hidden bg-gray-200'>
                                    <span
                                        className={`absolute top-0 right-0 z-10 rounded-bl-xl px-3 py-1 text-[9px] font-black tracking-widest text-white uppercase ${product.certified ? 'bg-[#4CAF50]' : 'bg-blue-600'}`}>
                                        {product.certified ? 'CERTIFIED' : 'STANDARD'}
                                    </span>
                                    <Image
                                        src={product.img}
                                        alt={product.name}
                                        fill
                                        className='object-cover transition-transform duration-700 group-hover:scale-110'
                                        unoptimized={true}
                                    />
                                    {/* Overlay Quick View */}
                                    <div className='absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100'>
                                        <span className='rounded bg-white px-4 py-2 text-[10px] font-black tracking-widest text-[#1a2e21] uppercase shadow-lg'>
                                            QUICK VIEW
                                        </span>
                                    </div>
                                </div>

                                {/* Détails */}
                                <div className='flex flex-1 flex-col p-4'>
                                    <div className='mb-1 flex items-start justify-between'>
                                        <span className='line-clamp-1 text-[9px] font-bold tracking-wider text-gray-400 uppercase'>
                                            {product.category.replace('_', ' ')}
                                        </span>
                                        <div className='flex items-center gap-1 text-[10px] font-black text-[#F59E0B]'>
                                            <Star size={10} fill='currentColor' /> {product.rating}
                                        </div>
                                    </div>

                                    <h3 className='mb-4 line-clamp-2 text-sm leading-tight font-black text-[#1a2e21] transition-colors group-hover:text-[#4CAF50]'>
                                        {product.name}
                                    </h3>

                                    <div className='mt-auto border-t border-dashed border-gray-200 pt-3'>
                                        <div className='flex items-end justify-between'>
                                            <div>
                                                <span className='block text-lg font-black text-[#1a2e21]'>
                                                    {product.price.toLocaleString()}{' '}
                                                    <span className='text-[10px] font-bold text-gray-400'>ETB</span>
                                                </span>
                                            </div>
                                            <div className='text-right'>
                                                <div className='flex items-center justify-end gap-1 text-[9px] font-bold text-gray-400 uppercase'>
                                                    <MapPin size={10} /> {product.location}
                                                </div>
                                                <div className='mt-1 inline-block rounded bg-green-50 px-2 py-0.5 text-[9px] font-black text-[#1a2e21] uppercase'>
                                                    {product.unit} BAG
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filtered.length === 0 && (
                            <div className='col-span-full flex flex-col items-center justify-center py-12 text-gray-400'>
                                <Search size={48} className='mb-4 opacity-50' />
                                <p className='text-xs font-black tracking-widest uppercase'>
                                    No products match your search
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('ALL PROCESSED');
                                    }}
                                    className='mt-4 text-xs font-bold text-[#4CAF50] underline'>
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* MODAL DETAIL */}
            {selectedProduct && (
                <div className='animate-in fade-in zoom-in fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm duration-200'>
                    <div className='relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row'>
                        <button
                            onClick={() => setSelectedProduct(null)}
                            className='absolute top-4 right-4 z-20 rounded-full bg-white p-2 shadow transition hover:text-red-500'>
                            <X size={20} />
                        </button>

                        {/* Image Modal */}
                        <div className='relative h-64 w-full bg-gray-100 md:h-auto md:w-1/2'>
                            <Image
                                src={selectedProduct.img}
                                alt={selectedProduct.name}
                                fill
                                className='object-cover'
                                unoptimized={true}
                            />
                            {selectedProduct.certified && (
                                <div className='absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-1.5 text-[10px] font-black tracking-widest text-white uppercase shadow-lg'>
                                    <BadgeCheck size={14} /> CERTIFIED
                                </div>
                            )}
                        </div>

                        {/* Contenu Modal */}
                        <div className='w-full overflow-y-auto p-8 md:w-1/2 md:p-10'>
                            <span className='mb-2 block text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                {selectedProduct.category.replace('_', ' ')}
                            </span>
                            <h2 className='mb-6 text-3xl leading-none font-black text-[#1a2e21]'>
                                {selectedProduct.name}
                            </h2>

                            <div className='mb-8 flex items-center gap-6 border-b border-gray-100 pb-6'>
                                <span className='text-4xl font-black text-[#4CAF50]'>
                                    {selectedProduct.price.toLocaleString()}{' '}
                                    <span className='text-sm text-gray-400'>ETB</span>
                                </span>
                                <div className='flex flex-col'>
                                    <span className='text-[10px] font-bold tracking-widest text-gray-400 uppercase'>
                                        MIN ORDER
                                    </span>
                                    <span className='text-sm font-black text-[#1a2e21]'>
                                        {selectedProduct.minOrder}
                                    </span>
                                </div>
                            </div>

                            <div className='mb-8 grid grid-cols-2 gap-x-4 gap-y-6 text-xs'>
                                <div>
                                    <span className='mb-1 block text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                        ORIGIN / LOCATION
                                    </span>
                                    <span className='flex items-center gap-2 font-bold text-[#1a2e21]'>
                                        <MapPin size={14} className='text-[#4CAF50]' /> {selectedProduct.location}
                                    </span>
                                </div>
                                <div>
                                    <span className='mb-1 block text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                        DISTRIBUTOR
                                    </span>
                                    <span className='flex items-center gap-2 font-bold text-[#1a2e21]'>
                                        <Factory size={14} className='text-[#4CAF50]' /> {selectedProduct.distributor}
                                    </span>
                                </div>
                                <div>
                                    <span className='mb-1 block text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                        EXPIRY DATE
                                    </span>
                                    <span className='font-bold text-[#1a2e21]'>{selectedProduct.expiry}</span>
                                </div>
                                <div>
                                    <span className='mb-1 block text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                        AVAILABILITY
                                    </span>
                                    <span className='flex items-center gap-2 font-bold text-green-600'>
                                        <CheckCircle2 size={14} /> IN STOCK ({selectedProduct.stock})
                                    </span>
                                </div>
                            </div>

                            {/* BASKET ACTION LOGIC */}
                            <div className='mt-8'>
                                {basketStep === 'idle' ? (
                                    <div className='flex gap-4'>
                                        <button className='flex-1 rounded-xl bg-[#1a2e21] py-4 text-xs font-black tracking-widest text-white uppercase shadow-lg transition hover:bg-[#2d4635]'>
                                            {t.modal?.contact || 'CONTACT SELLER'}
                                        </button>
                                        <button
                                            onClick={() => setBasketStep('input')}
                                            className='flex-1 rounded-xl border-2 border-[#1a2e21] py-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase transition hover:bg-gray-50'>
                                            {t.modal?.offer || 'PUT IN MY SHOPPING BASKET'}
                                        </button>
                                    </div>
                                ) : (
                                    <div className='animate-in fade-in slide-in-from-bottom-2 rounded-xl border border-gray-200 bg-gray-50 p-4'>
                                        <p className='mb-2 text-xs font-bold text-gray-600 uppercase'>Add to Basket</p>
                                        <div className='flex items-center gap-4'>
                                            <input
                                                type='number'
                                                min='1'
                                                value={basketQuantity}
                                                onChange={(e) => setBasketQuantity(parseInt(e.target.value) || 1)}
                                                className='w-20 rounded-lg border border-gray-300 p-2 text-center font-bold outline-none focus:border-[#4CAF50]'
                                            />
                                            <select
                                                value={basketUnit}
                                                onChange={(e) => setBasketUnit(e.target.value)}
                                                className='rounded-lg border border-gray-300 bg-white p-2 text-xs font-bold outline-none focus:border-[#4CAF50]'>
                                                <option value={selectedProduct.unit}>{selectedProduct.unit}</option>
                                                <option value='Carton'>Carton</option>
                                                <option value='Pallet'>Pallet</option>
                                            </select>
                                            <button
                                                onClick={handleAddToBasket}
                                                className='flex-1 rounded-lg bg-[#4CAF50] py-2 text-xs font-black text-white uppercase shadow-md hover:bg-[#45a049]'>
                                                CONFIRM
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* BASKET NOTIFICATION TOAST */}
            {basketItem && (
                <div className='animate-in slide-in-from-right-10 fade-in fixed top-32 right-10 z-[300] w-80 duration-500'>
                    <div className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl'>
                        <div className='bg-[#1a2e21] px-4 py-2'>
                            <span className='text-xs font-black text-white uppercase'>{basketItem.name}</span>
                        </div>
                        <div className='p-4'>
                            <p className='text-[10px] font-black tracking-widest text-[#4CAF50] uppercase'>
                                {basketItem.category}
                            </p>
                            <p className='text-sm font-bold text-gray-800'>{basketItem.name}</p>
                            <p className='mt-1 text-xs text-gray-500'>
                                Unit Price: ETB {basketItem.price.toLocaleString()}
                            </p>

                            <div className='my-3 flex items-center justify-between border-y border-gray-100 py-2'>
                                <span className='rounded-md bg-gray-100 px-2 py-1 text-xs font-bold'>
                                    {basketItem.qty} {basketUnit}
                                </span>
                                <span className='text-sm font-black text-[#1a2e21]'>
                                    ETB {basketItem.total.toLocaleString()}
                                </span>
                            </div>

                            <button
                                onClick={() => {
                                    setBasketItem(null);
                                    setCartItems(cartItems.filter((item) => item.name !== basketItem.name));
                                }}
                                className='w-full rounded bg-red-50 py-1.5 text-[10px] font-black tracking-widest text-red-600 uppercase transition hover:bg-red-100'>
                                REMOVE
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* FOOTER */}
            <Footer lang={lang} />
        </div>
    );
}
