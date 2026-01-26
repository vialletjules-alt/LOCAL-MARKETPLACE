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
    X
} from 'lucide-react';

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search', all: 'All' },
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
            provenance: 'Provenance',
            seller: 'Seller',
            harvest: 'Harvest',
            stock: 'Stock',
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
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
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
            provenance: 'መነሻ',
            seller: 'ሻጭ',
            harvest: 'ምርት',
            stock: 'ክምችት',
            contact: 'ሻጩን ያነጋግሩ',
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
        search: { placeholder: 'Buna, midhaan, sanyii barbaadaa...', btn: 'Barbaadi', all: 'Hunda' },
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
            provenance: 'Madda',
            seller: 'Gurguraa',
            harvest: 'Oomisha',
            stock: 'Kuusaa',
            contact: 'GURGURAA QUNNAMAA',
            offer: 'GATII DHIYEESSAA'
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
        search: { placeholder: 'ቡን፣ እኽሊ፣ ቅባእ እኽሊ ድለይ...', btn: 'ድለይ', all: 'ኩሉ' },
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
            provenance: 'ቦታ',
            seller: 'ሸቃጣይ',
            harvest: 'ምህርቲ',
            stock: 'ክምችት',
            contact: 'ሸቃጣይ ተወከስ',
            offer: 'ዋጋ ሃብ'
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

// --- TOP BAR COMPONENT ---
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

                    {/* ACTIONS */}
                    <div className='flex items-center gap-6'>
                        {/* BOUTON LOGIN ACTIF */}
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

                {/* BOTTOM ROW: NAVIGATION STRIP (MODIFIED) */}
                <div className='flex items-center justify-center border-t border-white/10 pt-5 pb-2'>
                    <nav className='flex w-full max-w-5xl items-center justify-between text-[11px] font-black tracking-[0.15em] text-white uppercase'>
                        {/* ACTIVE PAGE: BUY A PRODUCT */}
                        <Link
                            href='/buy-a-product'
                            className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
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
                        {/* FARMER HELP LINE REMOVED */}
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

// --- INTERFACE ---
interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    provenance: string;
    seller: string;
    weight: string;
    quantityAvailable: string;
    harvestDate: string;
    readyToShip: boolean;
    category: string;
    description: string;
}

// --- DATA GENERATION WITH 5 ITEMS PER CATEGORY ---
const generateProducts = (): Product[] => {
    const products: Product[] = [];

    const categoriesData = {
        COFFEE: [
            {
                name: 'Harrar Grade 1 Natural',
                price: 5200,
                image: 'https://images.unsplash.com/photo-1559525839-4f34240be8b5?q=80&w=800&auto=format&fit=crop',
                provenance: 'Harrar',
                seller: 'Alemu Coffee',
                desc: 'Intense blueberry notes, sun-dried natural.',
                stock: '45 Quintals'
            },
            {
                name: 'Yirgacheffe Washed G2',
                price: 13500,
                image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
                provenance: 'Gedeo Zone',
                seller: 'Yirga Union',
                desc: 'Floral, tea-like body with citrus finish.',
                stock: '60 Quintals'
            },
            {
                name: 'Sidamo Green Coffee Beans',
                price: 12800,
                image: 'https://images.unsplash.com/photo-1550953259-7b7132890525?q=80&w=800&auto=format&fit=crop',
                provenance: 'Sidama',
                seller: 'Sidama Coop',
                desc: 'Raw green beans, balanced acidity.',
                stock: '120 Quintals'
            },
            {
                name: 'Limu Premium Washed',
                price: 11000,
                image: 'https://images.unsplash.com/photo-1611854779393-1b2ae9d5af1d?q=80&w=800&auto=format&fit=crop',
                provenance: 'Limu',
                seller: 'Oromia Coffee FC',
                desc: 'Spicy and winey notes, medium roast potential.',
                stock: '30 Quintals'
            },
            {
                name: 'Jimma Commercial Grade 5',
                price: 4500,
                image: 'https://images.unsplash.com/photo-1587049359509-d47a6d028aaa?q=80&w=800&auto=format&fit=crop',
                provenance: 'Jimma',
                seller: 'Jimma Traders',
                desc: 'Strong body, ideal for bulk blends.',
                stock: '200 Quintals'
            }
        ],
        OILSEEDS: [
            {
                name: 'Whitish Humera Sesame',
                price: 9200,
                image: 'https://images.unsplash.com/photo-1627915509988-51f71f65f029?q=80&w=800&auto=format&fit=crop',
                provenance: 'Humera',
                seller: 'Green Gold Exp',
                desc: 'World renowned white sesame, high oil content.',
                stock: '200 Quintals'
            },
            {
                name: 'Wollega Sesame Seeds',
                price: 8800,
                image: 'https://images.unsplash.com/photo-1508061461508-a0d1e813958c?q=80&w=800&auto=format&fit=crop',
                provenance: 'Wollega',
                seller: 'Wollega Union',
                desc: 'Mixed color sesame, ideal for tahini.',
                stock: '150 Quintals'
            },
            {
                name: 'Niger Seeds (Nug)',
                price: 7400,
                image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=800&auto=format&fit=crop',
                provenance: 'Gondar',
                seller: 'Amhara Union',
                desc: 'Black Niger seeds essential for cooking oil.',
                stock: '120 Quintals'
            },
            {
                name: 'Linseeds (Telba)',
                price: 5600,
                image: 'https://images.unsplash.com/photo-1455612693675-112974d4880b?q=80&w=800&auto=format&fit=crop',
                provenance: 'Arsi',
                seller: 'Bale Farmers',
                desc: 'Rich in Omega-3, brown linseeds.',
                stock: '80 Quintals'
            },
            {
                name: 'Sunflower Seeds',
                price: 6100,
                image: 'https://images.unsplash.com/photo-1516246845818-b21027c67568?q=80&w=800&auto=format&fit=crop',
                provenance: 'Hawassa',
                seller: 'Rift Valley Oil',
                desc: 'Black striped sunflower seeds for pressing.',
                stock: '90 Quintals'
            }
        ],
        PULSES: [
            {
                name: 'Red Kidney Beans',
                price: 4200,
                image: 'https://images.unsplash.com/photo-1630145207908-1c93738e41eb?q=80&w=800&auto=format&fit=crop',
                provenance: 'Metema',
                seller: 'Tana Union',
                desc: 'High protein red kidney beans, export quality.',
                stock: '80 Quintals'
            },
            {
                name: 'Soya Beans',
                price: 3500,
                image: 'https://images.unsplash.com/photo-1579703698050-4d40212f4342?q=80&w=800&auto=format&fit=crop',
                provenance: 'Benishangul',
                seller: 'Ethio-Veg',
                desc: 'Yellow soya beans for industrial processing.',
                stock: '300 Quintals'
            },
            {
                name: 'Chickpeas (Desi)',
                price: 6200,
                image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?q=80&w=800&auto=format&fit=crop',
                provenance: 'Shoa',
                seller: 'Debre Zeit Research',
                desc: 'Small dark chickpeas, high fiber.',
                stock: '95 Quintals'
            },
            {
                name: 'Horse Beans (Faba)',
                price: 4800,
                image: 'https://images.unsplash.com/photo-1594314418659-197e4293f417?q=80&w=800&auto=format&fit=crop',
                provenance: 'Bale',
                seller: 'Bale Robe Farmers',
                desc: 'Large faba beans, staple for breakfast.',
                stock: '180 Quintals'
            },
            {
                name: 'Lentils (Misir)',
                price: 8900,
                image: 'https://images.unsplash.com/photo-1558221820-2c70ba435338?q=80&w=800&auto=format&fit=crop',
                provenance: 'Gojjam',
                seller: 'Amhara Pulses',
                desc: 'Split orange lentils, fast cooking.',
                stock: '55 Quintals'
            }
        ],
        GRAINS: [
            {
                name: 'White Teff (Magna)',
                price: 8500,
                image: 'https://images.unsplash.com/photo-1506684009106-95595c5c0655?q=80&w=800&auto=format&fit=crop',
                provenance: 'Adama',
                seller: 'Oromia Coop',
                desc: 'Premium white Teff, gluten-free, perfect for Injera.',
                stock: '38 Quintals'
            },
            {
                name: 'Red Teff (Sergegna)',
                price: 7800,
                image: 'https://images.unsplash.com/photo-1587393855524-72217c055992?q=80&w=800&auto=format&fit=crop',
                provenance: 'North Shoa',
                seller: 'Ankober Farmers',
                desc: 'Iron-rich red teff variety.',
                stock: '100 Quintals'
            },
            {
                name: 'Yellow Maize',
                price: 3800,
                image: 'https://images.unsplash.com/photo-1615485925694-a67905f60269?q=80&w=800&auto=format&fit=crop',
                provenance: 'Wollega',
                seller: 'Welega Maize',
                desc: 'Dried yellow maize for flour or feed.',
                stock: '500 Quintals'
            },
            {
                name: 'Wheat Grain',
                price: 4500,
                image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop',
                provenance: 'Arsi',
                seller: 'Assela Malt',
                desc: 'Hard wheat suitable for bread and pasta.',
                stock: '400 Quintals'
            },
            {
                name: 'Barley (Gebs)',
                price: 4200,
                image: 'https://images.unsplash.com/photo-1585822946571-067645f65076?q=80&w=800&auto=format&fit=crop',
                provenance: 'Bale',
                seller: 'Bale Agri',
                desc: 'High quality barley for malting or food.',
                stock: '250 Quintals'
            }
        ],
        VEGETABLES: [
            {
                name: 'Red Onions',
                price: 3200,
                image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=800&auto=format&fit=crop',
                provenance: 'Meki',
                seller: 'Meki Batu Union',
                desc: 'Pungent red onions, long shelf life.',
                stock: '80 Quintals'
            },
            {
                name: 'Garlic Bulbs',
                price: 5400,
                image: 'https://images.unsplash.com/photo-1615477395048-52c674254c7d?q=80&w=800&auto=format&fit=crop',
                provenance: 'Tulu Bolo',
                seller: 'Shewa Veg',
                desc: 'Strong flavored Ethiopian garlic.',
                stock: '40 Quintals'
            },
            {
                name: 'Potatoes',
                price: 1800,
                image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800&auto=format&fit=crop',
                provenance: 'Shashemene',
                seller: 'Rift Potato',
                desc: 'Large starchy potatoes.',
                stock: '150 Quintals'
            },
            {
                name: 'Tomatoes',
                price: 2100,
                image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=800&auto=format&fit=crop',
                provenance: 'Zway',
                seller: 'Zway Horti',
                desc: 'Fresh red tomatoes, greenhouse grown.',
                stock: '60 Quintals'
            },
            {
                name: 'Cabbage',
                price: 1200,
                image: 'https://images.unsplash.com/photo-1550171249-16599b794f3a?q=80&w=800&auto=format&fit=crop',
                provenance: 'Holeta',
                seller: 'Holeta Gardens',
                desc: 'Fresh green cabbage heads.',
                stock: '90 Quintals'
            }
        ],
        FRUITS: [
            {
                name: 'Hass Avocado',
                price: 15000,
                image: 'https://images.unsplash.com/photo-1519162808019-7de13780d223?q=80&w=800&auto=format&fit=crop',
                provenance: 'Wondo Genet',
                seller: 'Jimma Fruits',
                desc: 'Export grade creamy Hass avocados.',
                stock: '25 Quintals'
            },
            {
                name: 'Cavendish Banana',
                price: 2200,
                image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=800&auto=format&fit=crop',
                provenance: 'Arba Minch',
                seller: 'Gamo Fruits',
                desc: 'Sweet yellow Cavendish bananas.',
                stock: '100 Quintals'
            },
            {
                name: 'Mangoes',
                price: 2800,
                image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800&auto=format&fit=crop',
                provenance: 'Assosa',
                seller: 'Benishangul Fruits',
                desc: 'Juicy, fiber-free mangoes.',
                stock: '50 Quintals'
            },
            {
                name: 'Papaya',
                price: 1900,
                image: 'https://images.unsplash.com/photo-1617112848923-cc5c3ac353ce?q=80&w=800&auto=format&fit=crop',
                provenance: 'Awash',
                seller: 'Awash Agro',
                desc: 'Large sweet papayas.',
                stock: '45 Quintals'
            },
            {
                name: 'Oranges',
                price: 3100,
                image: 'https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=800&auto=format&fit=crop',
                provenance: 'Upper Awash',
                seller: 'Horti Share',
                desc: 'Sweet juice oranges.',
                stock: '70 Quintals'
            }
        ],
        HERBS: [
            {
                name: 'Ethiopian Cardamom (Korerima)',
                price: 25000,
                image: 'https://images.unsplash.com/photo-1599909586337-28d5d4d38c64?q=80&w=800&auto=format&fit=crop',
                provenance: 'Kaffa',
                seller: 'Kaffa Spices',
                desc: 'Large black cardamom pods, smoky.',
                stock: '15 Quintals'
            },
            {
                name: 'Dried Ginger',
                price: 3500,
                image: 'https://images.unsplash.com/photo-1615485500704-8e99099928b3?q=80&w=800&auto=format&fit=crop',
                provenance: 'Kembata',
                seller: 'Southern Roots',
                desc: 'Sun dried ginger slices.',
                stock: '40 Quintals'
            },
            {
                name: 'Rosemary (Fresh)',
                price: 1200,
                image: 'https://images.unsplash.com/photo-1596484552993-9c595085e683?q=80&w=800&auto=format&fit=crop',
                provenance: 'Debre Zeit',
                seller: 'Green House',
                desc: 'Fresh aromatic rosemary bundles.',
                stock: '10 Quintals'
            },
            {
                name: 'Rue (Tena Adam)',
                price: 1500,
                image: 'https://images.unsplash.com/photo-1628151015690-33633d7104f7?q=80&w=800&auto=format&fit=crop',
                provenance: 'Addis Ababa',
                seller: 'Urban Farmers',
                desc: 'Traditional medicinal and flavoring herb.',
                stock: '5 Quintals'
            },
            {
                name: 'Black Cumin (Tikur Azmud)',
                price: 6800,
                image: 'https://images.unsplash.com/photo-1635352660144-8846c4f9011d?q=80&w=800&auto=format&fit=crop',
                provenance: 'Bale',
                seller: 'Bale Spices',
                desc: 'Intense black cumin seeds.',
                stock: '20 Quintals'
            }
        ],
        FLOUR: [
            {
                name: 'White Teff Flour',
                price: 9000,
                image: 'https://images.unsplash.com/photo-1621257406323-2895f5773171?q=80&w=800&auto=format&fit=crop',
                provenance: 'Addis Ababa',
                seller: 'Mama Flour',
                desc: 'Stone ground premium white teff flour.',
                stock: '50 Quintals'
            },
            {
                name: 'Wheat Flour (Furno)',
                price: 5200,
                image: 'https://images.unsplash.com/photo-1627463563721-a3c3067340d8?q=80&w=800&auto=format&fit=crop',
                provenance: 'Debre Markos',
                seller: 'Gojjam Mill',
                desc: 'Fine white wheat flour for baking.',
                stock: '100 Quintals'
            },
            {
                name: 'Barley Flour (Besso)',
                price: 5500,
                image: 'https://images.unsplash.com/photo-1552526848-3563f0d57183?q=80&w=800&auto=format&fit=crop',
                provenance: 'Fiche',
                seller: 'Salale Grains',
                desc: 'Roasted barley flour ready for Besso.',
                stock: '30 Quintals'
            },
            {
                name: 'Maize Flour',
                price: 4000,
                image: 'https://images.unsplash.com/photo-1614548489721-08eb01036323?q=80&w=800&auto=format&fit=crop',
                provenance: 'Hawassa',
                seller: 'Sidama Mill',
                desc: 'Fine yellow maize flour.',
                stock: '80 Quintals'
            },
            {
                name: 'Chickpea Flour (Shiro)',
                price: 7500,
                image: 'https://images.unsplash.com/photo-1626082927389-d31c3d1d4d8c?q=80&w=800&auto=format&fit=crop',
                provenance: 'Gondar',
                seller: 'Gondar Mill',
                desc: 'Spiced chickpea flour for shiro wot.',
                stock: '60 Quintals'
            }
        ]
    };

    let globalId = 1000;
    Object.entries(categoriesData).forEach(([catName, items]) => {
        items.forEach((item) => {
            products.push({
                id: `PROD-${globalId++}`,
                name: item.name,
                price: item.price,
                image: item.image,
                provenance: item.provenance,
                seller: item.seller,
                weight: '100 kg',
                quantityAvailable: item.stock,
                harvestDate: 'Oct 2025',
                readyToShip: true,
                category: catName,
                description: item.desc
            });
        });
    });

    return products;
};

// --- MAIN PAGE COMPONENT ---
export default function BuyProductPage() {
    // State from Main Page
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    // Page Specific State
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeCategory, setActiveCategory] = useState<string>('ALL'); // Default to ALL

    // Basket Logic State
    const [basketStep, setBasketStep] = useState<'idle' | 'input'>('idle');
    const [basketQuantity, setBasketQuantity] = useState(1);
    const [basketUnit, setBasketUnit] = useState('Quintal');
    const [basketItem, setBasketItem] = useState<{
        name: string;
        category: string;
        price: number;
        qty: number;
        total: number;
    } | null>(null);

    // Categories
    const categories = ['COFFEE', 'OILSEEDS', 'PULSES', 'GRAINS', 'VEGETABLES', 'FRUITS', 'HERBS', 'FLOUR'];

    // Filter Logic for Real-Time Search & Category
    const filteredProducts = products.filter((p) => {
        const matchesSearch =
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.seller.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'ALL' || p.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    // Effects
    useEffect(() => {
        setProducts(generateProducts());
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleAddToBasket = () => {
        if (!selectedProduct) return;
        const total = selectedProduct.price * basketQuantity;
        setBasketItem({
            name: selectedProduct.name,
            category: selectedProduct.category.toUpperCase(),
            price: selectedProduct.price,
            qty: basketQuantity,
            total: total
        });
        setSelectedProduct(null); // Close modal
        setBasketStep('idle');
        setBasketQuantity(1);
    };

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* --- TOP BAR --- */}
            <TopBar lang={lang} setLang={setLang} t={t} />

            {/* --- HEADER --- */}
            <MainHeader t={t} />

            {/* PAGE TITLE BANNER - BUY A PRODUCT (Reduced content) */}
            <div className='border-t border-white/10 bg-[#1a2e21] px-8 py-12 text-white shadow-lg'>
                <div className='mx-auto max-w-7xl'>
                    <div className='mb-2 flex items-center gap-3'>
                        <Truck className='text-[#4CAF50]' />
                        <h1 className='text-3xl font-black tracking-tighter uppercase'>BUY A PRODUCT</h1>
                    </div>
                    <p className='pl-9 text-green-100 opacity-80'>
                        Directly from Ethiopian farmers to your location. Verified stocks.
                    </p>
                </div>
            </div>

            {/* --- NEW CATEGORY STRIP (White background, Pill buttons) --- */}
            <div className='sticky top-0 z-40 border-b border-gray-200 bg-white py-4 shadow-sm'>
                <div className='scrollbar-hide mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-6 pb-2 sm:pb-0'>
                    {/* Button for ALL PRODUCTS */}
                    <button
                        onClick={() => setActiveCategory('ALL')}
                        className={`rounded-full px-6 py-3 text-xs font-black tracking-widest whitespace-nowrap uppercase transition-colors ${
                            activeCategory === 'ALL'
                                ? 'bg-[#152018] text-white shadow-md' // Active Style (Dark)
                                : 'bg-gray-100 text-slate-600 hover:bg-gray-200' // Inactive Style (Light)
                        }`}>
                        ALL PRODUCTS
                    </button>

                    {/* Buttons for each category */}
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`rounded-full px-6 py-3 text-xs font-black tracking-widest whitespace-nowrap uppercase transition-colors ${
                                activeCategory === cat
                                    ? 'bg-[#152018] text-white shadow-md' // Active Style (Dark)
                                    : 'bg-gray-100 text-slate-600 hover:bg-gray-200' // Inactive Style (Light)
                            }`}>
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* MAIN GRID CONTENT */}
            <div className='mx-auto max-w-7xl px-6 py-10'>
                {/* Search Result Counter */}
                <div className='mb-6 flex items-center justify-between'>
                    <div className='text-sm font-bold text-gray-500'>
                        Showing {filteredProducts.length} results in{' '}
                        <span className='text-[#4CAF50]'>
                            {activeCategory === 'ALL' ? 'All Products' : activeCategory}
                        </span>
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'>
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            onClick={() => setSelectedProduct(product)}
                            className='group relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]'>
                            <div className='relative h-48 w-full bg-gray-200'>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className='object-cover transition-transform group-hover:scale-110'
                                    unoptimized={true}
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/40 to-transparent' />
                                <div className='absolute top-2 right-2 flex items-center gap-1 rounded-full bg-[#4CAF50] px-2 py-1 text-[10px] font-bold text-white shadow-md'>
                                    <CheckCircle2 size={10} /> READY
                                </div>
                            </div>
                            <div className='p-4'>
                                <h3 className='line-clamp-2 text-sm font-bold text-gray-800 transition-colors group-hover:text-[#4CAF50]'>
                                    {product.name}
                                </h3>
                                <div className='mt-2 flex items-baseline justify-between'>
                                    <p className='font-black text-[#1a2e21]'>{product.price.toLocaleString()} ETB</p>
                                    <p className='rounded bg-gray-100 px-1 text-[10px] font-bold text-gray-500'>
                                        / Quintal
                                    </p>
                                </div>
                                <div className='mt-2 flex items-center gap-1 text-[10px] tracking-wider text-gray-400 uppercase'>
                                    <MapPin size={10} />
                                    {product.provenance}
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className='col-span-full py-20 text-center text-gray-400'>
                            <Search size={48} className='mx-auto mb-4 opacity-20' />
                            <p className='text-xl font-bold'>No products found for "{searchQuery}"</p>
                            <p className='text-sm'>Try searching for a different category or region.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL VIEW */}
            {selectedProduct && (
                <div className='fixed inset-0 z-[200] flex items-center justify-center p-4'>
                    <div
                        className='absolute inset-0 bg-black/70 backdrop-blur-sm'
                        onClick={() => {
                            setSelectedProduct(null);
                            setBasketStep('idle');
                        }}
                    />
                    <div className='relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:flex-row'>
                        <button
                            onClick={() => {
                                setSelectedProduct(null);
                                setBasketStep('idle');
                            }}
                            className='absolute top-4 right-4 z-10 rounded-full bg-white/50 p-2 text-gray-800 transition hover:bg-white'>
                            <X size={20} />
                        </button>
                        <div className='relative h-64 w-full md:h-auto md:w-1/2'>
                            <Image
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                fill
                                unoptimized={true}
                                className='object-cover'
                            />
                        </div>
                        <div className='flex flex-col justify-between p-8 md:w-1/2'>
                            <div>
                                <span className='text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                    {selectedProduct.category}
                                </span>
                                <h2 className='mt-2 text-3xl font-bold text-gray-900'>{selectedProduct.name}</h2>
                                <p className='mt-2 text-2xl font-black text-[#1a2e21]'>
                                    {selectedProduct.price.toLocaleString()} ETB
                                </p>

                                <p className='mt-4 text-sm leading-relaxed text-gray-600'>
                                    {selectedProduct.description}
                                </p>

                                <div className='mt-6 grid grid-cols-2 gap-4'>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.provenance}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedProduct.provenance}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.seller}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedProduct.seller}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.harvest}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedProduct.harvestDate}</p>
                                    </div>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>{t.modal.stock}</p>
                                        <p className='text-sm font-bold text-gray-800'>
                                            {selectedProduct.quantityAvailable}
                                        </p>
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
                                                <option value='Quintal'>Quintal</option>
                                                <option value='Kg'>Kg</option>
                                                <option value='Unit'>Unit</option>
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
                                    {basketItem.qty}
                                </span>
                                <span className='text-sm font-black text-[#1a2e21]'>
                                    ETB {basketItem.total.toLocaleString()}
                                </span>
                            </div>

                            <button
                                onClick={() => setBasketItem(null)}
                                className='w-full rounded bg-red-50 py-1.5 text-[10px] font-black tracking-widest text-red-600 uppercase transition hover:bg-red-100'>
                                REMOVE
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FOOTER --- */}
            <Footer t={t} />

            {/* FLOATING ACTION BUTTONS */}
            <div className='fixed right-10 bottom-10 z-[200] flex flex-col gap-4'>
                <div className='relative'>
                    {showBubbleHelp && (
                        <div className='animate-in slide-in-from-right-4 absolute top-4 right-20 w-48 rounded-lg bg-white p-3 text-xs font-bold shadow-xl'>
                            How can we assist your harvest today?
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
                            Report an urgent sanitary or price alert immediately.
                        </div>
                    )}
                    <button
                        onClick={() => setShowBubbleAlert(!showBubbleAlert)}
                        className='group flex h-16 w-16 items-center justify-center rounded-4xl border border-white/10 bg-[#1a2e21] text-white shadow-2xl shadow-black/20 transition-all hover:scale-110 active:scale-95'>
                        <AlertTriangle size={32} className='animate-pulse text-red-500' />
                    </button>
                </div>
            </div>
        </div>
    );
}
