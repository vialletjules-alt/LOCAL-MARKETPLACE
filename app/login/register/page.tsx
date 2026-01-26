'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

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

// ==============================
// 1. DONNÉES & TRADUCTIONS
// ==============================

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

const REGIONS_ETHIOPIA = [
    'Addis Ababa',
    'Afar',
    'Amhara',
    'Benishangul-Gumuz',
    'Central Ethiopia',
    'Gambela',
    'Harari',
    'Oromia',
    'Sidama',
    'South Ethiopia',
    'South West Ethiopia',
    'Somali',
    'Tigray',
    'Dire Dawa'
];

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
        },
        reg: {
            title: 'Register',
            fn: 'First Name',
            ln: 'Last Name',
            comp: 'Company Name',
            tel: 'Phone',
            email: 'Email (Optional)',
            act: 'Activity Type',
            region: 'Region',
            city: 'City',
            submit: 'Create Account'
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
            logistic: 'ሎጂስቲክስ',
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
        },
        reg: {
            title: 'ይመዝገቡ',
            fn: 'ስም',
            ln: 'የአባት ስም',
            comp: 'የድርጅት ስም',
            tel: 'ስልክ',
            email: 'ኢሜል (አማራጭ)',
            act: 'የስራ አይነት',
            region: 'ክልል',
            city: 'ከተማ',
            submit: 'አካውንት ፍጠር'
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
        },
        reg: {
            title: 'Galmeessi',
            fn: 'Maqaa',
            ln: 'Maqaa Abbaa',
            comp: 'Maqaa Dhabbataa',
            tel: 'Bilbila',
            email: 'Email (Filannoo)',
            act: 'Gosa Hojii',
            region: 'Naannoo',
            city: 'Magaalaa',
            submit: 'Account Bani'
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
        },
        reg: {
            title: 'ምዝገባ',
            fn: 'ስም',
            ln: 'ሽም አቦ',
            comp: 'ሽም ትካል',
            tel: 'ስልኪ',
            email: 'ኢሜል (አማራጭ)',
            act: 'ዓይነት ስራሕ',
            region: 'ዞባ/ክልል',
            city: 'ከተማ',
            submit: 'አካውንት ክፈት'
        }
    }
};

// ==============================
// 2. TOPBAR COMPONENT
// ==============================

interface TopBarProps {
    lang: string;
    setLang: (lang: string) => void;
    t: any;
}

const TopBar = ({ lang, setLang, t }: TopBarProps) => {
    const getLangClass = (targetLang: string) => {
        return lang === targetLang
            ? 'font-black text-[#4CAF50] underline transition hover:opacity-100'
            : 'opacity-70 transition hover:opacity-100';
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

// ==============================
// 3. MainHeader Component
// ==============================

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
                        <Link
                            href='/processed-products'
                            className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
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

                        {/* Removed Farmer Help Line */}
                    </nav>
                </div>
            </div>
        </header>
    );
};

// ==============================
// 4. Header Wrapper Component
// ==============================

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

// ==============================
// 5. Footer Component
// ==============================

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
                                    label: t.hero?.items?.logistics || 'Logistics Hub',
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

// ==============================
// 6. MAIN REGISTER PAGE
// ==============================

export default function RegisterPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const router = useRouter();

    const [userType, setUserType] = useState('BUYER');
    const [tin, setTin] = useState('');
    const [idFront, setIdFront] = useState<File | null>(null);
    const [idBack, setIdBack] = useState<File | null>(null);
    const [cartItems] = useState<any[]>([]);

    const isFormValid = () => {
        if (userType === 'SELLER') {
            return tin.trim() !== '' && idFront && idBack;
        }

        return true;
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const accountCreatedSuccessfully = true;

            if (accountCreatedSuccessfully) {
                router.push('/profile');
            }
        } catch (error) {
            console.error('Registration error:', error);
        }
    };

    const handleCartClick = () => {
        alert(`Cart has ${cartItems.length} items`);
    };

    return (
        <div className='min-h-screen bg-white'>
            <Header lang={lang} setLang={setLang} cartCount={cartItems.length} onCartClick={handleCartClick} />

            <div className='bg-[#1a2e21] py-16 text-center text-white'>
                <h1 className='text-5xl font-black tracking-tighter uppercase'>Join the Ecosystem</h1>
                <p className='mt-4 text-sm font-bold tracking-[0.3em] text-[#4CAF50] uppercase'>
                    Scale your business with Agrospace
                </p>
            </div>

            <main className='mx-auto max-w-2xl px-6 py-20'>
                <div className='rounded-3xl border border-gray-100 bg-white p-12 shadow-2xl'>
                    <h2 className='mb-8 text-3xl font-black tracking-tighter text-[#1a2e21] uppercase'>
                        {t.reg?.title || 'Register'}
                    </h2>
                    <form className='grid grid-cols-2 gap-6' onSubmit={handleRegister}>
                        <div className='col-span-2 mb-4 flex gap-4'>
                            <label
                                className={`flex-1 cursor-pointer rounded-xl border-2 p-4 text-center font-black transition-all ${userType === 'BUYER' ? 'border-[#4CAF50] bg-[#4CAF50]/10 text-[#4CAF50]' : 'border-gray-100 bg-gray-50 text-gray-400'}`}>
                                <input
                                    type='radio'
                                    name='role'
                                    value='BUYER'
                                    checked={userType === 'BUYER'}
                                    onChange={() => setUserType('BUYER')}
                                    className='hidden'
                                />
                                BUYER
                            </label>
                            <label
                                className={`flex-1 cursor-pointer rounded-xl border-2 p-4 text-center font-black transition-all ${userType === 'SELLER' ? 'border-[#4CAF50] bg-[#4CAF50]/10 text-[#4CAF50]' : 'border-gray-100 bg-gray-50 text-gray-400'}`}>
                                <input
                                    type='radio'
                                    name='role'
                                    value='SELLER'
                                    checked={userType === 'SELLER'}
                                    onChange={() => setUserType('SELLER')}
                                    className='hidden'
                                />
                                SELLER
                            </label>
                        </div>

                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.fn || 'First Name'}
                            </label>
                            <input
                                type='text'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.ln || 'Last Name'}
                            </label>
                            <input
                                type='text'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>
                        <div className='col-span-2 space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.comp || 'Company Name'}
                            </label>
                            <input
                                type='text'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.tel || 'Phone'}
                            </label>
                            <input
                                type='tel'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.email || 'Email (Optional)'}
                            </label>
                            <input
                                type='email'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                            />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.act || 'Activity Type'}
                            </label>
                            <input
                                type='text'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.region || 'Region'}
                            </label>
                            <select className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'>
                                {REGIONS_ETHIOPIA.map((r) => (
                                    <option key={r} value={r}>
                                        {r}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='col-span-2 space-y-2'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {t.reg?.city || 'City'}
                            </label>
                            <input
                                type='text'
                                className='w-full rounded-xl bg-gray-50 p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                required
                            />
                        </div>

                        {userType === 'SELLER' && (
                            <div className='animate-in fade-in slide-in-from-top-4 col-span-2 mt-4 space-y-6 rounded-xl border border-dashed border-[#4CAF50]/50 bg-[#4CAF50]/5 p-6'>
                                <div className='space-y-2'>
                                    <label className='text-[10px] font-black text-gray-600 uppercase'>
                                        TIN (Tax Identification Number) <span className='text-red-500'>*</span>
                                    </label>
                                    <input
                                        type='text'
                                        value={tin}
                                        onChange={(e) => setTin(e.target.value)}
                                        className='w-full rounded-xl bg-white p-4 text-sm font-bold ring-[#4CAF50]/20 outline-none focus:ring-4'
                                        placeholder='Enter TIN Number'
                                        required
                                    />
                                </div>
                                <div className='grid grid-cols-2 gap-4'>
                                    <div className='space-y-2'>
                                        <label className='text-[10px] font-black text-gray-600 uppercase'>
                                            Fayda / ID Card (Front) <span className='text-red-500'>*</span>
                                        </label>
                                        <input
                                            type='file'
                                            accept='image/*'
                                            onChange={(e) => setIdFront(e.target.files?.[0] || null)}
                                            className='w-full text-xs font-bold text-gray-500 file:mr-4 file:rounded-full file:border-0 file:bg-[#4CAF50] file:px-4 file:py-2 file:text-xs file:font-black file:text-white hover:file:bg-[#45a049]'
                                            required
                                        />
                                    </div>
                                    <div className='space-y-2'>
                                        <label className='text-[10px] font-black text-gray-600 uppercase'>
                                            Fayda / ID Card (Back) <span className='text-red-500'>*</span>
                                        </label>
                                        <input
                                            type='file'
                                            accept='image/*'
                                            onChange={(e) => setIdBack(e.target.files?.[0] || null)}
                                            className='w-full text-xs font-bold text-gray-500 file:mr-4 file:rounded-full file:border-0 file:bg-[#4CAF50] file:px-4 file:py-2 file:text-xs file:font-black file:text-white hover:file:bg-[#45a049]'
                                            required
                                        />
                                    </div>
                                </div>
                                <div className='flex items-center gap-2 text-[10px] font-bold text-[#4CAF50]'>
                                    <ShieldCheck size={14} />
                                    <span>Mandatory Verification for Sellers</span>
                                </div>
                            </div>
                        )}

                        <button
                            type='submit'
                            disabled={!isFormValid()}
                            className={`col-span-2 mt-4 py-5 text-xs font-black text-white uppercase shadow-xl transition-all active:scale-95 ${!isFormValid() ? 'cursor-not-allowed bg-gray-300 shadow-none' : 'bg-[#4CAF50] shadow-[#4CAF50]/20 hover:bg-[#45a049]'}`}>
                            {t.reg?.submit || 'Create Account'}
                        </button>
                    </form>
                </div>
            </main>

            <Footer lang={lang} />
        </div>
    );
}
