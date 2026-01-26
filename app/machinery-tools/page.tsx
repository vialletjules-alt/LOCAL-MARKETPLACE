'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    AlertTriangle,
    BarChart3,
    Bell,
    CheckCircle2,
    ChevronRight,
    CreditCard,
    Facebook,
    Factory,
    Filter,
    Gauge,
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
    Settings,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    Truck,
    Twitter,
    Wrench,
    X
} from 'lucide-react';

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for tractors, pumps, tools...', btn: 'Search', all: 'All' },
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
            shortcuts: 'Market Shortcuts',
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistics Hub',
                verify: 'Quality Verification',
                discover: 'Discover New Machines',
                seed: 'Seed Market'
            }
        },
        logistics: { title_2: 'Logistics Hub' },
        modal: {
            provenance: 'Manufacturer',
            seller: 'Distributor',
            harvest: 'Model Year',
            stock: 'In Stock',
            contact: 'CONTACT DISTRIBUTOR',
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
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ትራክተሮች፣ ፓምፖች፣ መሳሪያዎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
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
        hero: { items: { analysis: 'የገበያ ትንተና', logistics: 'ሎጅስቲክስ', verify: 'የጥራት ማረጋገጫ' } },
        logistics: { title_2: 'የሎጂስቲክስ ማዕከል' },
        modal: {
            provenance: 'አምራች',
            seller: 'አከፋፋይ',
            harvest: 'የሞዴል ዓመት',
            stock: 'ክምችት',
            contact: 'አከፋፋዩን ያነጋግሩ',
            offer: 'ወደ ቅርጫት አስገባ'
        },
        footer: {
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB (Qarshii Itoophiyaa)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Traaktara, paampii, meeshaalee...', btn: 'Barbaadi', all: 'Hunda' },
        nav: {
            browse: 'Kutaalee Gabaa',
            ship: 'Oomisha Gataa',
            mach: 'Maashinoota',
            seed: 'Sanyii',
            biz: 'Daldala',
            help: 'Gargaarsa',
            login: 'Seenuu',
            processed: 'Oomishaalee Qophaa',
            logistic: 'Lojistikii'
        },
        hero: { items: { analysis: 'Xiinxala', logistics: 'Lojistikii', verify: 'Qulqullina' } },
        logistics: { title_2: 'Wiirtuu Lojistikii' },
        modal: {
            provenance: 'Oomishtuu',
            seller: 'Raabsaa',
            harvest: 'Bara Moodelaa',
            stock: 'Kuusaa',
            contact: 'GURGURAA QUNNAMAA',
            offer: 'GATII GAFADHAA'
        },
        footer: {
            stay: 'Odeeffannoo',
            sub_text: 'Ogeeyyii 50,000+ makamaa.',
            btn: "GALMAA'AA",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ትራክተራት፣ ፓምፕታት፣ መሳርሒ...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: {
            browse: 'ምድባት ዞር',
            ship: 'ምርቲ ግዛእ',
            mach: 'ማሽናት',
            seed: 'ዘርኢ',
            biz: 'ንግዲ',
            help: 'ሓገዝ',
            login: 'እቶ',
            processed: 'ዝተዳለወ ምህርቲ',
            logistic: 'ሎጂስቲክስ'
        },
        hero: { items: { analysis: 'ትንተና', logistics: 'ሎጂስቲክስ', verify: 'ጽሬት' } },
        logistics: { title_2: 'ማእከል ሎጂስቲክስ' },
        modal: {
            provenance: 'ፍርያት',
            seller: 'መከፋፈሊ',
            harvest: 'ዓመተ ምህረት',
            stock: 'ክምችት',
            contact: 'መከፋፈሊ ተወከስ',
            offer: 'ዋጋ ሕተት'
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: '50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል'
        }
    }
};

// --- TopBar Component ---
interface TopBarProps {
    lang: string;
    setLang: (lang: string) => void;
    t: any;
}

const TopBar = ({ lang, setLang, t }: TopBarProps) => {
    const getLangClass = (targetLang: string) =>
        lang === targetLang
            ? 'font-black text-[#4CAF50] underline transition hover:opacity-100'
            : 'opacity-70 transition hover:opacity-100';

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
                    <a href='#' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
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

                        <button className='flex h-full items-center gap-2 bg-[#4CAF50] px-8 text-xs font-black tracking-widest text-white uppercase transition-colors hover:bg-[#43a047]'>
                            <Search size={16} strokeWidth={3} /> {t.search.btn}
                        </button>
                    </div>

                    {/* ACTIONS: LOGIN, BELL, CART */}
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

                {/* BOTTOM ROW: NAVIGATION STRIP */}
                <div className='flex items-center justify-center border-t border-white/10 pt-5 pb-2'>
                    {/* Centered Navigation without Browse Button and Help Line */}
                    <nav className='flex w-full max-w-5xl items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
                        <Link
                            href='/buy-a-product'
                            className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                            {t.nav.ship}
                        </Link>
                        {/* ACTIVE PAGE: MACHINERY */}
                        <Link
                            href='/machinery-tools'
                            className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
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
                                    label: t.hero.items.analysis,
                                    icon: <BarChart3 size={16} />,
                                    link: '/business-&-news'
                                },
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
                            <p className='mb-6 text-[10px] leading-relaxed font-bold text-slate-400'>
                                {t.footer.sub_text}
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
};

// --- INTERFACE ---
interface Machine {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    image_url: string;
    brand: string;
    condition: 'New' | 'Used' | 'Refurbished';
    power: string;
    seller: string;
    location: string;
    year: number;
}

// --- DATA GENERATION WITH STRICT IMAGE CORRESPONDENCE ---
const CATEGORIES = [
    'Tractors',
    'Harvesters',
    'Irrigation Pumps',
    'Tillers & Cultivators',
    'Planters & Seeders',
    'Sprayers',
    'Farm Drones',
    'Hand Tools'
];

const generateMachinery = (): Machine[] => {
    const baseMachinery = [
        {
            name: 'John Deere 5050D Tractor',
            category: 'Tractors',
            brand: 'John Deere',
            image: 'https://images.unsplash.com/photo-1592869688463-54907a3dfc58?q=80&w=800&auto=format&fit=crop',
            desc: '50HP utility tractor, 4WD, suited for heavy ploughing. Iconic green body.',
            price: 1800000,
            power: '50 HP'
        },
        {
            name: 'Massey Ferguson 385',
            category: 'Tractors',
            brand: 'Massey Ferguson',
            image: 'https://images.unsplash.com/photo-1632731865902-6c39f20658b1?q=80&w=800&auto=format&fit=crop',
            desc: 'Durable 85HP tractor, high torque, fuel efficient. Classic red finish.',
            price: 2100000,
            power: '85 HP'
        },
        {
            name: 'Combine Harvester XL',
            category: 'Harvesters',
            brand: 'New Holland',
            image: 'https://images.unsplash.com/photo-1595183979402-23c220dfdb85?q=80&w=800&auto=format&fit=crop',
            desc: 'High capacity grain harvester for wheat and barley.',
            price: 8500000,
            power: '240 HP'
        },
        {
            name: 'Diesel Irrigation Pump',
            category: 'Irrigation Pumps',
            brand: 'Honda',
            image: 'https://images.unsplash.com/photo-1587355745166-7a875a00465a?q=80&w=800&auto=format&fit=crop',
            desc: '4-inch diesel water pump for irrigation.',
            price: 45000,
            power: '8 HP'
        },
        {
            name: 'Rotary Tiller (Cultivator)',
            category: 'Tillers & Cultivators',
            brand: 'Kubota',
            image: 'https://images.unsplash.com/photo-1591276081519-c70977053535?q=80&w=800&auto=format&fit=crop',
            desc: 'Heavy duty rotary tiller for soil preparation.',
            price: 120000,
            power: 'N/A'
        },
        {
            name: 'Agricultural Drone Sprayer',
            category: 'Farm Drones',
            brand: 'DJI',
            image: 'https://images.unsplash.com/photo-1506947411487-a5673826e6e0?q=80&w=800&auto=format&fit=crop',
            desc: 'Precision spraying drone with 10L tank and GPS.',
            price: 650000,
            power: 'Electric'
        },
        {
            name: 'Knapsack Sprayer',
            category: 'Sprayers',
            brand: 'Matabi',
            image: 'https://images.unsplash.com/photo-1622971295790-255d64478170?q=80&w=800&auto=format&fit=crop',
            desc: '16L manual knapsack sprayer for pesticides.',
            price: 3500,
            power: 'Manual'
        },
        {
            name: 'Farm Shovel & Spade Set',
            category: 'Hand Tools',
            brand: 'Fiskars',
            image: 'https://images.unsplash.com/photo-1416879745582-7f55b65222e5?q=80&w=800&auto=format&fit=crop',
            desc: 'High quality steel shovel and spade for manual labor.',
            price: 1500,
            power: 'Manual'
        },
        {
            name: 'Solar Submersible Pump',
            category: 'Irrigation Pumps',
            brand: 'Lorentz',
            image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop',
            desc: 'Solar powered submersible pump for deep wells.',
            price: 180000,
            power: 'Solar'
        },
        {
            name: 'Multi-Row Planter',
            category: 'Planters & Seeders',
            brand: 'John Deere',
            image: 'https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=800&auto=format&fit=crop',
            desc: '4-row mechanical planter for maize and beans.',
            price: 350000,
            power: 'PTO Driven'
        }
    ];

    const locations = ['Addis Ababa', 'Adama', 'Bahir Dar', 'Hawassa', 'Jimma', 'Dire Dawa'];
    const sellers = [
        'Ethio-Agri Mech',
        'Nile Machinery',
        'Green Field Equipment',
        'Abyssinia Motors',
        'Farmers Choice'
    ];

    const machines: Machine[] = [];

    for (let i = 0; i < 50; i++) {
        const base = baseMachinery[i % baseMachinery.length];

        machines.push({
            id: `MACH-${2000 + i}`,
            name: `${base.name}`,
            category: base.category,
            price: base.price,
            description: base.desc,
            image_url: base.image,
            brand: base.brand,
            condition: i % 3 === 0 ? 'Used' : 'New',
            power: base.power,
            seller: sellers[i % sellers.length],
            location: locations[i % locations.length],
            year: 2020 + (i % 6)
        });
    }

    return machines;
};

// --- MAIN PAGE COMPONENT ---
export default function MachineryToolsPage() {
    // State
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    const [machinery, setMachinery] = useState<Machine[]>([]);
    const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
    const [activeTab, setActiveTab] = useState('All');

    // Basket Logic State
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

    const filteredMachinery = machinery.filter((m) => {
        const lowerQuery = searchQuery.toLowerCase();
        const matchesSearch =
            m.name.toLowerCase().includes(lowerQuery) ||
            m.brand.toLowerCase().includes(lowerQuery) ||
            m.seller.toLowerCase().includes(lowerQuery);

        const matchesTab = activeTab === 'All' || m.category === activeTab;

        return matchesSearch && matchesTab;
    });

    useEffect(() => {
        setMachinery(generateMachinery());
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleAddToBasket = () => {
        if (!selectedMachine) return;
        const total = selectedMachine.price * basketQuantity;
        const newItem = {
            name: selectedMachine.name,
            category: selectedMachine.category.toUpperCase(),
            price: selectedMachine.price,
            qty: basketQuantity,
            total: total
        };
        setBasketItem(newItem);
        setCartItems([...cartItems, newItem]);
        setSelectedMachine(null);
        setBasketStep('idle');
        setBasketQuantity(1);
    };

    const handleCartClick = () => {
        // Rediriger vers la page du panier ou ouvrir un modal
        alert(`Cart has ${cartItems.length} items`);
    };

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* --- HEADER --- */}
            <Header lang={lang} setLang={setLang} cartCount={cartItems.length} onCartClick={handleCartClick} />

            {/* PAGE TITLE BANNER */}
            <div className='border-t border-white/10 bg-[#1a2e21] px-8 py-10 text-white shadow-lg'>
                <div className='mx-auto max-w-7xl'>
                    <div className='mb-2 flex items-center gap-3'>
                        <Wrench className='text-[#4CAF50]' size={32} />
                        <h1 className='text-3xl font-black tracking-tighter uppercase'>MACHINERY & TOOLS</h1>
                    </div>
                    <p className='pl-10 text-green-100 opacity-80'>
                        Equip your farm with reliable machinery. Verified dealers and repair support.
                    </p>
                </div>
            </div>

            {/* TAB SYSTEM */}
            <div className='sticky top-[0px] z-[90] border-b border-gray-200 bg-white shadow-sm'>
                <div className='mx-auto max-w-7xl overflow-x-auto px-6 py-4'>
                    <div className='flex gap-4'>
                        <button
                            onClick={() => setActiveTab('All')}
                            className={`shrink-0 rounded-full px-6 py-2 text-xs font-bold uppercase transition-all ${
                                activeTab === 'All'
                                    ? 'bg-[#1a2e21] text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}>
                            All Equipment
                        </button>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`shrink-0 rounded-full px-6 py-2 text-xs font-bold uppercase transition-all ${
                                    activeTab === cat
                                        ? 'bg-[#4CAF50] text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* MAIN GRID CONTENT */}
            <div className='mx-auto max-w-7xl px-6 py-10'>
                <div className='mb-6 flex items-center justify-between'>
                    <div className='text-sm font-bold text-gray-500'>
                        Showing {filteredMachinery.length} machines for "{searchQuery || 'All Items'}" in{' '}
                        <span className='text-[#4CAF50]'>{activeTab}</span>
                    </div>
                    <div className='text-xs font-black tracking-widest text-gray-400 uppercase'>Sort by: Relevance</div>
                </div>

                <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'>
                    {filteredMachinery.map((machine) => (
                        <div
                            key={machine.id}
                            onClick={() => setSelectedMachine(machine)}
                            className='group relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(26,46,33,0.2)]'>
                            <div className='relative h-48 w-full bg-gray-200'>
                                <Image
                                    src={machine.image_url}
                                    alt={machine.name}
                                    fill
                                    className='object-cover transition-transform group-hover:scale-110'
                                    unoptimized={true}
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/40 to-transparent' />
                                <div
                                    className={`absolute top-2 right-2 flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold text-white shadow-md ${machine.condition === 'New' ? 'bg-[#4CAF50]' : 'bg-orange-500'}`}>
                                    {machine.condition === 'New' ? <CheckCircle2 size={10} /> : <Settings size={10} />}
                                    {machine.condition.toUpperCase()}
                                </div>
                            </div>
                            <div className='p-4'>
                                <div className='mb-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                    {machine.brand}
                                </div>
                                <h3 className='line-clamp-2 min-h-[40px] text-sm font-bold text-gray-800 transition-colors group-hover:text-[#4CAF50]'>
                                    {machine.name}
                                </h3>
                                <div className='mt-3 flex items-baseline justify-between'>
                                    <p className='font-black text-[#1a2e21]'>{machine.price.toLocaleString()} ETB</p>
                                </div>
                                <div className='mt-2 flex items-center justify-between border-t border-gray-100 pt-2 text-[10px] tracking-wider text-gray-400 uppercase'>
                                    <div className='flex items-center gap-1'>
                                        <MapPin size={10} />
                                        {machine.location}
                                    </div>
                                    <div className='flex items-center gap-1 font-bold text-gray-500'>
                                        <Gauge size={10} />
                                        {machine.year}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredMachinery.length === 0 && (
                        <div className='col-span-full py-20 text-center text-gray-400'>
                            <Settings size={48} className='mx-auto mb-4 opacity-20' />
                            <p className='text-xl font-bold'>No machinery found for "{searchQuery}"</p>
                            <p className='text-sm'>Try adjusting the filters or search for a specific model.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL VIEW */}
            {selectedMachine && (
                <div className='fixed inset-0 z-[200] flex items-center justify-center p-4'>
                    <div
                        className='absolute inset-0 bg-black/70 backdrop-blur-sm'
                        onClick={() => {
                            setSelectedMachine(null);
                            setBasketStep('idle');
                        }}
                    />
                    <div className='relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:flex-row'>
                        <button
                            onClick={() => {
                                setSelectedMachine(null);
                                setBasketStep('idle');
                            }}
                            className='absolute top-4 right-4 z-10 rounded-full bg-white/50 p-2 text-gray-800 transition hover:bg-white'>
                            <X size={20} />
                        </button>
                        <div className='relative h-64 w-full md:h-auto md:w-1/2'>
                            <Image
                                src={selectedMachine.image_url}
                                alt={selectedMachine.name}
                                fill
                                unoptimized={true}
                                className='object-cover'
                            />
                        </div>
                        <div className='flex flex-col justify-between p-8 md:w-1/2'>
                            <div>
                                <div className='flex items-center gap-2'>
                                    <span className='rounded bg-gray-100 px-2 py-1 text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                        {selectedMachine.category}
                                    </span>
                                    <span className='text-[10px] font-bold text-gray-400 uppercase'>
                                        ID: {selectedMachine.id}
                                    </span>
                                </div>

                                <h2 className='mt-2 text-3xl font-bold text-gray-900'>{selectedMachine.name}</h2>
                                <p className='mt-2 text-2xl font-black text-[#1a2e21]'>
                                    {selectedMachine.price.toLocaleString()} ETB
                                </p>

                                <p className='mt-4 text-sm leading-relaxed text-gray-600'>
                                    {selectedMachine.description}
                                </p>

                                <div className='mt-6 grid grid-cols-2 gap-4'>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.provenance}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedMachine.brand}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.seller}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedMachine.seller}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.harvest}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedMachine.year}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>{t.modal.stock}</p>
                                        <p className='text-sm font-bold text-gray-800'>Available</p>
                                    </div>
                                </div>
                            </div>

                            {/* BASKET ACTION LOGIC */}
                            <div className='mt-8'>
                                {basketStep === 'idle' ? (
                                    <div className='flex gap-4'>
                                        <button className='flex-1 rounded-xl bg-[#1a2e21] py-4 text-xs font-black tracking-widest text-white uppercase shadow-lg transition-colors hover:bg-[#4CAF50]'>
                                            {t.modal.contact}
                                        </button>
                                        <button
                                            onClick={() => setBasketStep('input')}
                                            className='flex-1 rounded-xl border-2 border-[#1a2e21] py-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase transition-colors hover:bg-gray-50'>
                                            {t.modal.offer}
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
                                                <option value='Unit'>Unit</option>
                                                <option value='Set'>Set</option>
                                                <option value='Container'>Container</option>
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

            {/* --- FOOTER --- */}
            <Footer lang={lang} />

            {/* FLOATING ACTION BUTTONS */}
            <div className='fixed right-10 bottom-10 z-[200] flex flex-col gap-4'>
                <div className='relative'>
                    {showBubbleHelp && (
                        <div className='animate-in slide-in-from-right-4 absolute top-4 right-20 w-48 rounded-lg bg-white p-3 text-xs font-bold shadow-xl'>
                            Need technical support for a machine?
                        </div>
                    )}
                    <button
                        onClick={() => setShowBubbleHelp(!showBubbleHelp)}
                        className='group flex h-16 w-16 items-center justify-center rounded-4xl bg-[#4CAF50] text-white shadow-2xl shadow-[#4CAF50]/40 transition-all hover:scale-110 active:scale-95'>
                        <HelpCircle size={32} />
                    </button>
                </div>
                <div className='relative'>
                    {showBubbleAlert && (
                        <div className='animate-in slide-in-from-right-4 absolute top-4 right-20 w-48 rounded-lg bg-white p-3 text-xs font-bold text-red-600 shadow-xl'>
                            Report a breakdown or safety issue.
                        </div>
                    )}
                    <button
                        onClick={() => setShowBubbleAlert(!showBubbleAlert)}
                        className='group flex h-16 w-16 items-center justify-center rounded-4xl border border-white/10 bg-[#1a2e21] text-white shadow-2xl shadow-black/20 transition-all hover:scale-110 active:scale-95'>
                        <AlertTriangle size={32} className='animate-pulse text-red-500' />
                    </button>
                </div>
            </div>

            {/* ANCHOR FOR CONTACT */}
            <div id='contact-us' className='hidden'></div>
        </div>
    );
}
