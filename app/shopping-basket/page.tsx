'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import {
    ArrowRight,
    BarChart3,
    Bell,
    CheckCircle2,
    ChevronRight,
    CreditCard,
    Facebook,
    Factory,
    Filter,
    Globe,
    HelpCircle,
    Instagram,
    Leaf,
    Linkedin,
    Lock,
    LogIn,
    Mail,
    Menu,
    Microchip,
    Minus,
    Phone,
    Plus,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    Trash2,
    Truck,
    Twitter,
    User
} from 'lucide-react';

// --- CONFIGURATION & DONNÉES ---

// Palette de couleurs
const COLORS = {
    forest: '#2D5A27',
    earth: '#F5E6D3',
    gold: '#EAB308',
    dark: '#1a2e21',
    slate: '#1e293b'
};

// Données de traduction
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search', all: 'All' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Farmer Help Line',
            login: 'Login',
            processed: 'Processed Products',
            logistic: 'Logistics Hub'
        },
        hero: {
            items: { analysis: 'Market Analysis', verify: 'Verification Services' }
        },
        logistics: {
            title_2: 'Transport Solutions'
        },
        footer: {
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'Subscribe Pulse',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        },
        cart: { title: 'Your Basket', empty: 'Your basket is empty', checkout: 'Proceed to Checkout' }
    },
    am: {
        top: { text: 'አማርኛ', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ መስመር',
            login: 'ግባ',
            processed: 'የተዘጋጁ ምርቶች',
            logistic: 'ሎጂስቲክስ'
        },
        hero: {
            items: { analysis: 'የገበያ ትንተና', verify: 'ማረጋገጫ አገልግሎቶች' }
        },
        logistics: {
            title_2: 'የትራንስፖርት መፍትሄዎች'
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: 'ሳምንታዊ ዜና ንዝረኽቡ 50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል ኣገልግሎት'
        },
        cart: { title: 'የገበያ ቅርጫት', empty: 'ቅርጫትዎ ባዶ ነው', checkout: 'ወደ ክፍያ ይቀጥሉ' }
    },
    or: {
        top: { text: 'Oromoo', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Buna, midhaan, sanyii barbaadaa...', btn: 'Barbaadi', all: 'Hunda' },
        nav: {
            browse: 'Kutaalee Gabaa',
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota & Meeshaalee',
            seed: "Sanyii & Xaa'oo",
            biz: 'Daldala & Oduu',
            help: 'Sarara Gargaarsaa',
            login: 'Seenuu',
            processed: 'Oomishaalee Qophaa',
            logistic: 'Giddugala Geejjibaa'
        },
        hero: {
            items: { analysis: 'Xiinxala Gabaa', verify: 'Tajaajila Mirkaneessuu' }
        },
        logistics: {
            title_2: 'Furmaata Geejjibaa'
        },
        footer: {
            stay: 'Odeeffannoo Argadhaa',
            sub_text: 'Ogeeyyii qonnaa 50,000+ odeeffannoo gabaa torbanii argatanitti makamaa.',
            btn: "Mallattoo Galmaa'aa",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        },
        cart: { title: 'Guuboo Gabaa', empty: 'Guuboon keessan duwwaadha', checkout: 'Kaffaltii' }
    },
    ti: {
        top: { text: 'ትግርኛ', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡን፣ እኽሊ፣ ቅባእ እኽሊ ድለይ...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: {
            browse: 'ምድባት ዞር',
            ship: 'ንሰደድ ድሉw',
            mach: 'ማሽናትን መሳርሒን',
            seed: 'ዘርእን ድኽዒን',
            biz: 'ንግድን ዜናን',
            help: 'ናይ ሓረስቶት ሓገዝ',
            login: 'እቶ',
            processed: 'ምርቲ ፋብሪካ',
            logistic: 'ሎጂስቲክስ'
        },
        hero: {
            items: { analysis: 'ትንታነ ዕዳጋ', verify: 'ናይ ምረጋገፅ ኣገልግሎት' }
        },
        logistics: {
            title_2: 'ናይ ትራንስፖርት መፍትሒ'
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: 'ሳምንታዊ ዜና ንዝረኽቡ 50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል ኣገልግሎት'
        },
        cart: { title: 'ናይ ዕዳጋ ቅርጫት', empty: 'ቅርጫትኩም ባዶ እዩ', checkout: 'ክፈሉ' }
    }
};

// Interface Produit
interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
    quantity: number;
}

// Données initiales
const INITIAL_PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Teff Seeds (White)',
        category: 'Seeds',
        price: 850,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Teff+Seeds',
        quantity: 1
    },
    {
        id: 2,
        name: 'Coffee Plantlings',
        category: 'Seedlings',
        price: 2500,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Coffee+Plants',
        quantity: 1
    },
    {
        id: 3,
        name: 'DAP Fertilizer',
        category: 'Fertilizer',
        price: 4200,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=DAP+Fertilizer',
        quantity: 1
    },
    {
        id: 4,
        name: 'Hand Plough',
        category: 'Tools',
        price: 1800,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Hand+Plough',
        quantity: 1
    },
    {
        id: 5,
        name: 'Irrigation Sprinkler',
        category: 'Machinery',
        price: 3750,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Sprinkler',
        quantity: 1
    },
    {
        id: 6,
        name: 'Harvesting Sickle',
        category: 'Tools',
        price: 450,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Sickle',
        quantity: 1
    },
    {
        id: 7,
        name: 'Beehive',
        category: 'Livestock',
        price: 6500,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Beehive',
        quantity: 1
    },
    {
        id: 8,
        name: 'Organic Pesticide',
        category: 'Chemicals',
        price: 1200,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Pesticide',
        quantity: 1
    },
    {
        id: 9,
        name: 'Greenhouse Sheet',
        category: 'Infrastructure',
        price: 9000,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Greenhouse',
        quantity: 1
    },
    {
        id: 10,
        name: 'Wheat Seeds',
        category: 'Seeds',
        price: 1100,
        image: 'https://placehold.co/200x200/F5E6D3/2D5A27?text=Wheat+Seeds',
        quantity: 1
    }
];

const SHIPPING_COST = 500;

// --- SOUS-COMPOSANTS ---

const TopBar = ({ lang, setLang, t }: { lang: string; setLang: (l: string) => void; t: any }) => {
    const getLangClass = (targetLang: string) =>
        lang === targetLang ? 'font-black text-[#4CAF50] underline' : 'opacity-70 hover:opacity-100';

    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
            <div className='mx-auto flex max-w-[1600px] items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                        <Globe size={14} className='transition group-hover:text-[#4CAF50]' />
                        <div className='flex gap-3'>
                            {['en', 'am', 'or', 'ti'].map((l) => (
                                <button key={l} onClick={() => setLang(l)} className={getLangClass(l)}>
                                    {l === 'en' ? 'English' : l === 'am' ? 'አማርኛ' : l === 'or' ? 'Oromoo' : 'ትግርኛ'}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='h-3 w-px bg-white/20'></div>
                    <div className='flex items-center gap-2 font-semibold tracking-tighter uppercase opacity-80'>
                        <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- MAIN HEADER AVEC LIEN LOGIN DIRECT ---
const MainHeader = ({ t, cartCount }: { t: any; cartCount: number }) => {
    const [searchQuery, setSearchQuery] = useState('');
    // Suppression du state showLogin pour éviter la modale

    return (
        <header className='relative z-40 bg-[#1a2e21] pb-0 shadow-2xl'>
            <div className='mx-auto max-w-[1600px] px-6 pt-5 pb-4'>
                {/* TOP ROW: LOGO, SEARCH, ACTIONS */}
                <div className='mb-6 flex flex-col items-center justify-between gap-8 md:flex-row'>
                    {/* LOGO */}
                    <Link href='/' className='group flex shrink-0 items-center gap-3 decoration-0'>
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
                    <div className='flex h-12 w-full max-w-3xl flex-1 items-center overflow-hidden rounded-md bg-white shadow-lg'>
                        <button className='flex h-full items-center gap-3 border-r border-gray-200 px-5 text-xs font-black tracking-wide text-gray-600 uppercase transition-colors hover:bg-gray-50'>
                            <Menu size={16} /> <span className='hidden sm:inline'>{t.search.all}</span>
                        </button>

                        <div className='relative flex flex-1 items-center px-4'>
                            <input
                                type='text'
                                placeholder={t.search.placeholder}
                                className='h-full w-full bg-transparent text-sm font-semibold text-gray-800 outline-none placeholder:text-gray-400'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <div className='absolute right-4 hidden items-center gap-3 sm:flex'>
                                <Microchip size={18} className='cursor-pointer text-gray-300 hover:text-[#4CAF50]' />
                                <Filter size={18} className='cursor-pointer text-gray-300 hover:text-[#4CAF50]' />
                            </div>
                        </div>

                        <button className='flex h-full items-center gap-2 bg-[#4CAF50] px-8 text-xs font-black tracking-widest text-white uppercase transition-colors hover:bg-[#43a047]'>
                            <Search size={16} strokeWidth={3} />{' '}
                            <span className='hidden sm:inline'>{t.search.btn}</span>
                        </button>
                    </div>

                    {/* ACTIONS: LOGIN, BELL, CART */}
                    <div className='flex items-center gap-6'>
                        {/* LINK DIRECT VERS LA PAGE DE LOGIN */}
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
                                {cartCount}
                            </span>
                        </Link>
                    </div>
                </div>

                {/* BOTTOM ROW: NAVIGATION STRIP */}
                <div className='hidden items-center justify-between border-t border-white/10 pt-5 pb-2 lg:flex'>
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

                        {/* NAV LINKS */}
                        <nav className='flex flex-1 items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
                            <Link
                                href='/buy-a-product'
                                className='border-b-2 border-[#4CAF50] pb-1 transition hover:text-[#4CAF50]'>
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

// --- FOOTER ---
const Footer = ({ t }: { t: any }) => (
    <footer className='border-t-[16px] border-[#1a2e21] bg-slate-900 pt-32 pb-12 text-white'>
        <div className='mx-auto max-w-[1600px] px-6'>
            <div className='grid grid-cols-1 gap-20 pb-24 lg:grid-cols-12'>
                <div className='space-y-10 lg:col-span-4'>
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
                <div className='space-y-8 lg:col-span-2'>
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
                <div className='space-y-8 lg:col-span-3'>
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
                <div className='space-y-10 lg:col-span-3'>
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
                <div className='flex flex-wrap justify-center gap-12 text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase'>
                    <a href='#' className='transition hover:text-white'>
                        {t.footer.priv}
                    </a>
                    <a href='#' className='transition hover:text-white md:border-x md:border-slate-800 md:px-12'>
                        {t.footer.terms}
                    </a>
                    <a href='#' className='transition hover:text-white'>
                        Security Audit 2026
                    </a>
                </div>
                <p className='text-center text-[9px] font-black tracking-[0.6em] text-slate-700 uppercase'>
                    © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                </p>
            </div>
        </div>
    </footer>
);

// --- COMPOSANT PRINCIPAL ---

export default function ShoppingBasketPage() {
    // State UI Globale
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];

    // State Panier
    const [items, setItems] = useState<Product[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Persistance LocalStorage
    useEffect(() => {
        const saved = localStorage.getItem('agrospace_basket');
        if (saved) {
            setItems(JSON.parse(saved));
        } else {
            setItems(INITIAL_PRODUCTS);
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('agrospace_basket', JSON.stringify(items));
        }
    }, [items, isLoaded]);

    // Actions Panier
    const incrementQty = (id: number) => {
        setItems((curr) => curr.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
    };

    const decrementQty = (id: number) => {
        setItems((curr) => curr.map((i) => (i.id === id && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i)));
    };

    const removeItem = (id: number) => {
        setItems((curr) => curr.filter((i) => i.id !== id));
    };

    // Calculs
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = subtotal + (items.length > 0 ? SHIPPING_COST : 0);

    // Formatteur
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-ET', { style: 'currency', currency: 'ETB', maximumFractionDigits: 0 }).format(
            price
        );
    };

    if (!isLoaded)
        return <div className='flex min-h-screen items-center justify-center bg-[#F5E6D3]'>Loading Market...</div>;

    return (
        <div className='flex min-h-screen flex-col bg-[#F9F9F9] font-sans text-slate-900'>
            {/* 1. TOP BAR & HEADER */}
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} cartCount={items.length} />

            {/* 2. CONTENU PANIER */}
            <main className='flex-grow bg-[#f8fafc] px-4 py-12 md:px-8'>
                <div className='mx-auto max-w-[1600px]'>
                    {/* Page Title */}
                    <div className='mb-8 flex items-center gap-4'>
                        <div className='rounded-xl bg-[#2D5A27] p-3 text-white shadow-lg shadow-green-900/20'>
                            <ShoppingCart size={32} />
                        </div>
                        <div>
                            <h1 className='text-3xl font-[900] tracking-tight text-[#2D5A27] uppercase'>
                                Shopping Basket
                            </h1>
                            <p className='text-sm font-bold tracking-widest text-gray-400 uppercase'>
                                {items.length} Items • Agrospace Marketplace
                            </p>
                        </div>
                    </div>

                    {items.length === 0 ? (
                        <div className='rounded-[2rem] border border-dashed border-gray-300 bg-white p-16 text-center shadow-xl'>
                            <Sprout size={64} className='mx-auto mb-6 text-gray-300' />
                            <h2 className='mb-4 text-2xl font-bold text-gray-600'>{t.cart.empty}</h2>
                            <Link
                                href='/'
                                className='inline-block rounded-xl bg-[#2D5A27] px-8 py-3 font-bold text-white transition hover:bg-[#23471f]'>
                                Return to Market
                            </Link>
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
                            {/* Left Column: Items List */}
                            <div className='space-y-4 lg:col-span-8'>
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className='group flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-green-100 hover:shadow-lg md:flex-row'>
                                        {/* Image */}
                                        <div className='relative h-32 w-full flex-shrink-0 overflow-hidden rounded-2xl bg-[#F5E6D3] md:w-32'>
                                            <div className='absolute inset-0 bg-black/5 transition-colors group-hover:bg-transparent'></div>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className='h-full w-full object-cover mix-blend-multiply'
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className='flex-grow space-y-1 text-center md:text-left'>
                                            <span className='inline-block rounded-md bg-green-50 px-2 py-1 text-[10px] font-black tracking-widest text-[#2D5A27] uppercase'>
                                                {item.category}
                                            </span>
                                            <h3 className='text-xl font-black tracking-tight text-slate-800'>
                                                {item.name}
                                            </h3>
                                            <p className='text-sm font-bold text-gray-400'>
                                                Unit Price: {formatPrice(item.price)}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className='flex min-w-[140px] flex-col items-center gap-4 md:items-end'>
                                            <div className='flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1'>
                                                <button
                                                    onClick={() => decrementQty(item.id)}
                                                    className='flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm transition hover:bg-red-50 hover:text-red-500'>
                                                    <Minus size={14} strokeWidth={3} />
                                                </button>
                                                <span className='w-10 text-center font-black text-slate-700'>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => incrementQty(item.id)}
                                                    className='flex h-8 w-8 items-center justify-center rounded-lg bg-[#2D5A27] text-white shadow-sm transition hover:bg-[#23471f]'>
                                                    <Plus size={14} strokeWidth={3} />
                                                </button>
                                            </div>

                                            <div className='text-right'>
                                                <p className='text-lg font-black text-[#2D5A27]'>
                                                    {formatPrice(item.price * item.quantity)}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className='flex items-center gap-1 text-[10px] font-bold tracking-widest text-red-400 uppercase transition-colors hover:text-red-600'>
                                                <Trash2 size={12} /> Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Right Column: Summary */}
                            <div className='lg:col-span-4'>
                                <div className='sticky top-28 rounded-[2rem] border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50'>
                                    <h3 className='mb-6 flex items-center gap-2 text-xl font-black tracking-tight text-[#1a2e21] uppercase'>
                                        <CreditCard className='text-[#EAB308]' /> Order Summary
                                    </h3>

                                    <div className='mb-8 space-y-4'>
                                        <div className='flex items-center justify-between text-sm font-bold text-gray-500'>
                                            <span>Subtotal ({items.length} items)</span>
                                            <span className='text-slate-800'>{formatPrice(subtotal)}</span>
                                        </div>
                                        <div className='flex items-center justify-between text-sm font-bold text-gray-500'>
                                            <span>Shipping (Flat Rate)</span>
                                            <span className='text-slate-800'>{formatPrice(SHIPPING_COST)}</span>
                                        </div>
                                        <div className='flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-3'>
                                            <ShieldCheck className='shrink-0 text-[#2D5A27]' size={18} />
                                            <p className='text-xs font-medium text-green-800'>
                                                <span className='font-bold'>Secure Trade:</span> Payment is held in
                                                escrow until product verification.
                                            </p>
                                        </div>
                                    </div>

                                    <div className='mb-8 border-t-2 border-dashed border-gray-100 pt-6'>
                                        <div className='flex items-end justify-between'>
                                            <span className='text-sm font-black tracking-widest text-gray-400 uppercase'>
                                                Total
                                            </span>
                                            <span className='text-3xl font-[900] text-[#2D5A27]'>
                                                {formatPrice(total)}
                                            </span>
                                        </div>
                                    </div>

                                    <button className='group flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2D5A27] py-5 text-sm font-black tracking-widest text-white uppercase shadow-xl shadow-green-900/20 transition-transform hover:bg-[#1f3f1b] active:scale-95'>
                                        Proceed to Checkout{' '}
                                        <ArrowRight
                                            size={18}
                                            className='transition-transform group-hover:translate-x-1'
                                        />
                                    </button>

                                    <div className='mt-6 text-center'>
                                        <Link
                                            href='/'
                                            className='text-xs font-bold text-gray-400 underline decoration-2 underline-offset-4 hover:text-[#2D5A27]'>
                                            Continue Shopping
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* 3. FOOTER */}
            <Footer t={t} />
        </div>
    );
}
