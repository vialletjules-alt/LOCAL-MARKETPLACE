'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import {
    AlertTriangle,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    Box,
    Briefcase,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    CreditCard,
    Facebook,
    Factory,
    FileText,
    Filter,
    Globe,
    Heart,
    HelpCircle,
    Instagram,
    KeyRound,
    LayoutGrid,
    Linkedin,
    Lock,
    LogIn,
    Mail,
    Mail as MailIcon,
    MapPin,
    Menu,
    Microchip,
    Phone,
    Search,
    Share2,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Sprout,
    ThermometerSun,
    Truck,
    Twitter,
    User,
    X,
    Zap
} from 'lucide-react';

// --- CONSTANTES & TRADUCTIONS ---
const BROWSE_IMAGES = {
    coffee: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=100&auto=format&fit=crop',
    oilseeds: 'https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?q=80&w=100&auto=format&fit=crop',
    pulses: 'https://images.unsplash.com/photo-1515942400420-2b98fed1f515?q=80&w=100&auto=format&fit=crop',
    grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=100&auto=format&fit=crop',
    veg: 'https://images.unsplash.com/photo-1566385101042-1a000c1267c4?q=80&w=100&auto=format&fit=crop',
    fruit: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=100&auto=format&fit=crop',
    herbs: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=100&auto=format&fit=crop',
    flour: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=100&auto=format&fit=crop'
};

const TRANSLATIONS: any = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { all: 'All', placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Buy a Product',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            processed: 'Processed Products',
            logistic: 'Logistic',
            biz: 'Business & News',
            shortcuts: 'Market Shortcuts',
            help: 'Farmer Help Line',
            login: 'LOGIN'
        },
        hero: {
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistics Hub',
                verify: 'Quality Verification',
                discover: 'Discover New Machines',
                seed: 'Seed Market'
            }
        },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            sub_vision:
                'Securing the value chain through advanced KYC, real-time price intelligence, and logistic automation.',
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'Subscribe Pulse',
            priv: 'Privacy Policy',
            terms: 'Terms of Service',
            browse_title: 'Categories',
            trade_title: 'Trade Services'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { all: 'ሁሉም', placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ምርት ይግዙ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            processed: 'የተቀነባበሩ ምርቶች',
            logistic: 'ሎጅስቲክስ',
            biz: 'ቢዝነስ እና ዜና',
            shortcuts: 'የገበያ አማራጮች',
            help: 'የገበሬ እርዳታ መስመር',
            login: 'ግባ'
        },
        hero: {
            items: {
                analysis: 'የገበያ ትንተና',
                logistics: 'ሎጅስቲክስ',
                verify: 'የጥራት ማረጋገጫ',
                discover: 'አዳዲስ ማሽኖችን ያግኙ',
                seed: 'የዘር ገበያ'
            }
        },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            sub_vision: 'በከፍተኛ የKYC፣ የቀጥታ የዋጋ መረጃ እና የሎጂስቲክስ አውቶሜሽን የእሴት ሰንሰለቱን ማረጋገጥ።',
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል',
            browse_title: 'ምድቦችን ያስሱ',
            trade_title: 'የንግድ አገልግሎቶች'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB (Qarshii Itoophiyaa)', phone: '+251 09 0400 3068' },
        search: { all: 'Hunda', placeholder: 'Buna, midhaan, sanyii barbaadaa...', btn: 'Barbaadi' },
        nav: {
            browse: 'Kutaalee Gabaa',
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota & Meeshaalee',
            seed: "Sanyii & Xaa'oo",
            processed: "Oomisha Qophaa'e",
            logistic: 'Lojistikii',
            biz: 'Daldala & Oduu',
            shortcuts: 'Karaa Gabaa',
            help: 'Sarara Gargaarsaa',
            login: 'Seenuu'
        },
        hero: {
            items: {
                analysis: 'Xiinxala Gabaa',
                logistics: 'Lojistikii',
                verify: 'Qulqullina Mirkaneessuu',
                discover: 'Maashinoota Haaraa',
                seed: 'Gabaa Sanyii'
            }
        },
        footer: {
            stay: 'Odeeffannoo Argadhaa',
            sub_text: 'Ogeeyyii qonnaa 50,000+ odeeffannoo gabaa torbanii argatanitti makamaa.',
            btn: "Mallattoo Galmaa'aa",
            priv: 'Imaammata',
            terms: 'Waliigaltee',
            browse_title: 'Kutaalee Gabaa',
            trade_title: 'Tajaajila Daldalaa'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { all: 'ኩሉ', placeholder: 'ቡን፣ እኽሊ፣ ቅባእ እኽሊ ድለይ...', btn: 'ድለይ' },
        nav: {
            browse: 'ምድባት ዞር',
            ship: 'ንሰደድ ድሉw',
            mach: 'ማሽናትን መሳርሒን',
            seed: 'ዘርእን ድኽዒን',
            processed: 'ዝተሰናድኡ ፍርያት',
            logistic: 'ሎጂስቲክስ',
            biz: 'ንግድን ዜናን',
            shortcuts: 'ናይ ዕዳጋ አማራጺ',
            help: 'ናይ ሓረስቶት ሓገዝ',
            login: 'እቶ'
        },
        hero: {
            items: {
                analysis: 'ናይ ዕዳጋ ትንተና',
                logistics: 'ሎጂስቲክስ',
                verify: 'ጽሬት ምክትታል',
                discover: 'ሓዳስ ማሽናት ርከብ',
                seed: 'ናይ ዘርኢ ዕዳጋ'
            }
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: 'ሳምንታዊ ዜና ንዝረኽቡ 50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል ኣገልግሎት',
            browse_title: 'ምድባት ዞር',
            trade_title: 'ንግዳዊ ኣገልግሎት'
        }
    }
};

const TopBar = ({ lang, setLang, t }: { lang: string; setLang: any; t: any }) => {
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

// --- NOUVEAU HEADER COMPONENT ---
const MainHeader = ({ t }: { t: any }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showLogin, setShowLogin] = useState(false);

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
                        {/* WHITE PILL LOGIN BUTTON */}
                        <button
                            onClick={() => setShowLogin(!showLogin)}
                            className='flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-black tracking-widest text-black shadow-lg shadow-black/20 transition hover:bg-gray-100'>
                            <LogIn size={16} strokeWidth={2.5} /> {t.nav.login}
                        </button>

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

                {/* BOTTOM ROW: NAVIGATION STRIP - MODIFIED (Centered, No Browse Button, No Help Line) */}
                <div className='flex items-center justify-center border-t border-white/10 pt-5 pb-2'>
                    <nav className='flex items-center gap-12 text-[11px] font-black tracking-[0.15em] text-white uppercase'>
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
                    </nav>
                </div>
            </div>
        </header>
    );
};

// --- NOUVEAU FOOTER COMPONENT ---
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
                            { label: t.hero.items.logistics, icon: <Truck size={16} />, link: '/logistic' },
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

export default function Connect() {
    const [lang, setLang] = useState('en');
    const [searchQuery, setSearchQuery] = useState('');
    const [view, setView] = useState<'login' | 'forgot' | 'otp' | 'reset' | 'success'>('login');
    const [phone, setPhone] = useState('');
    const t = TRANSLATIONS[lang];

    return (
        <div className='min-h-screen bg-[#0a0f0d] text-white selection:bg-[#4CAF50]/30'>
            {/* --- HEADER COMPLET AVEC SHORTCUTS --- */}
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} />

            {/* --- SECTION LOGIN --- */}
            <main className='relative flex flex-col items-center justify-center pt-24 pb-32'>
                <div className='pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4CAF50]/10 blur-[120px]'></div>

                <div className='animate-in fade-in zoom-in-95 relative z-10 w-full max-w-md rounded-3xl border border-white/5 bg-[#121d17] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] duration-700'>
                    <div className='absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent opacity-50'></div>

                    {view === 'login' && (
                        <>
                            <div className='mb-10 text-center'>
                                <h1 className='mb-2 text-3xl font-black tracking-tighter text-white'>
                                    Connect on your profile
                                </h1>
                                <p className='text-sm font-medium tracking-tight text-gray-400 uppercase'>
                                    Security Verified Access
                                </p>
                            </div>
                            <form
                                className='space-y-6'
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    // 1. Logique de connexion (Vérification credentials)
                                    // Simuler une authentification réussie pour l'exemple
                                    const isAuthenticated = true; // Remplacer par votre vraie logique

                                    // 2. Si succès :
                                    if (isAuthenticated) {
                                        // Redirection réelle si nécessaire
                                        // const router = (await import('next/navigation')).useRouter();
                                        // router.push('/profile');
                                        alert('Login Successful!');
                                    }
                                }}>
                                <div className='space-y-2'>
                                    <label className='ml-1 text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                        Email or Phone Number
                                    </label>
                                    <div className='group relative'>
                                        <div className='pointer-events-none absolute top-1/2 left-4 flex -translate-y-1/2 items-center gap-2 text-gray-500 transition-colors group-focus-within:text-[#4CAF50]'>
                                            <MailIcon size={18} /> <span className='text-white opacity-20'>|</span>{' '}
                                            <Smartphone size={18} />
                                        </div>
                                        <input
                                            type='text'
                                            placeholder='Enter your credentials'
                                            className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] py-4 pr-4 pl-20 text-sm font-bold text-white transition-all outline-none placeholder:text-gray-700 focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                                        />
                                    </div>
                                </div>
                                <div className='space-y-2'>
                                    <div className='flex items-center justify-between px-1'>
                                        <label className='ml-1 text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                            Password
                                        </label>
                                        <button
                                            type='button'
                                            onClick={() => setView('forgot')}
                                            className='text-[10px] font-black tracking-tighter text-gray-500 uppercase hover:text-white'>
                                            Forgot Password?
                                        </button>
                                    </div>
                                    <div className='group relative'>
                                        <Lock
                                            className='absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#4CAF50]'
                                            size={20}
                                        />
                                        <input
                                            type='password'
                                            placeholder='••••••••'
                                            className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] py-4 pr-4 pl-12 text-sm font-bold text-white outline-none focus:border-[#4CAF50]'
                                        />
                                    </div>
                                </div>
                                <button
                                    type='submit'
                                    className='group flex w-full items-center justify-center gap-3 rounded-xl bg-[#4CAF50] py-4 font-black text-white shadow-xl transition-all hover:bg-[#45a049] active:scale-95'>
                                    CONNECT ON YOUR PROFILE{' '}
                                    <ArrowRight size={18} className='transition group-hover:translate-x-1' />
                                </button>
                            </form>
                            <div className='mt-10 border-t border-white/5 pt-8 text-center'>
                                <p className='text-xs font-bold text-gray-500'>
                                    Don't have an account?{' '}
                                    <Link
                                        href='/login/register' // LIEN ACTIVE VERS REGISTER
                                        className='ml-1 border-b border-[#4CAF50] pb-0.5 text-white hover:text-[#4CAF50]'>
                                        Join the marketplace
                                    </Link>
                                </p>
                            </div>
                        </>
                    )}

                    {view === 'forgot' && (
                        <div className='animate-in slide-in-from-right-5 space-y-8 duration-300'>
                            <h2 className='text-center text-2xl font-black tracking-tighter text-white uppercase'>
                                Account Recovery
                            </h2>
                            <p className='text-center text-xs font-bold text-gray-400'>
                                Enter your phone number to receive a secure OTP code.
                            </p>
                            <div className='group relative'>
                                <Smartphone
                                    className='absolute top-1/2 left-4 -translate-y-1/2 text-[#4CAF50]'
                                    size={20}
                                />
                                <input
                                    type='tel'
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder='+251 ...'
                                    className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] py-4 pr-4 pl-12 font-bold text-white outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <button
                                onClick={() => setView('otp')}
                                className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-widest uppercase hover:bg-[#45a049]'>
                                Send OTP Code
                            </button>
                            <button
                                onClick={() => setView('login')}
                                className='w-full text-[10px] font-bold tracking-widest text-gray-500 uppercase hover:text-white'>
                                Back to Login
                            </button>
                        </div>
                    )}

                    {view === 'otp' && (
                        <div className='space-y-8'>
                            <div className='flex justify-center'>
                                <KeyRound size={48} className='animate-pulse text-[#4CAF50]' />
                            </div>
                            <h2 className='text-center text-2xl font-black text-white'>Enter OTP Code</h2>
                            <p className='text-center text-xs font-bold tracking-tighter text-gray-400 uppercase'>
                                Sent to: <span className='text-white'>{phone}</span>
                            </p>
                            <input
                                type='text'
                                maxLength={6}
                                placeholder='0 0 0 0 0 0'
                                className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] py-5 text-center text-2xl font-black tracking-[0.5em] text-white outline-none focus:border-[#4CAF50]'
                            />
                            <button
                                onClick={() => setView('reset')}
                                className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-widest uppercase hover:bg-[#45a049]'>
                                Verify Code
                            </button>
                        </div>
                    )}

                    {view === 'reset' && (
                        <div className='space-y-6'>
                            <h2 className='text-center text-2xl font-black text-white'>New Password</h2>
                            <input
                                type='password'
                                placeholder='New Password'
                                className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] px-4 py-4 text-white outline-none focus:border-[#4CAF50]'
                            />
                            <input
                                type='password'
                                placeholder='Confirm Password'
                                className='w-full rounded-xl border border-white/10 bg-[#0a0f0d] px-4 py-4 text-white outline-none focus:border-[#4CAF50]'
                            />
                            <button
                                onClick={() => setView('success')}
                                className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-widest uppercase hover:bg-[#45a049]'>
                                Update Password
                            </button>
                        </div>
                    )}

                    {view === 'success' && (
                        <div className='space-y-6 py-6 text-center'>
                            <div className='flex justify-center'>
                                <CheckCircle2 size={64} className='text-[#4CAF50]' />
                            </div>
                            <h2 className='text-2xl font-black text-white'>Password Secured!</h2>
                            <p className='text-sm text-gray-400'>Your credentials have been updated successfully.</p>
                            <button
                                onClick={() => setView('login')}
                                className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-widest uppercase hover:bg-[#45a049]'>
                                Login Now
                            </button>
                        </div>
                    )}
                </div>
            </main>

            {/* --- FOOTER COMPLET --- */}
            <Footer t={t} />
        </div>
    );
}
