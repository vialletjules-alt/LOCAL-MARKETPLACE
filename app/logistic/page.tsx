'use client';

/*
=========================================================================
PROJET : AGROSPACE ETHIOPIAN MARKETPLACE - MODULE LOGISTIQUE V6 (CORRIGÉ)
CORRECTIONS :
- Ajout des clés de traduction manquantes (hero.items, logistics.title_2).
- Résolution du crash "undefined is not an object".
- Maintien de toutes les fonctionnalités (Map, Calc, Auth, Panier).
=========================================================================
*/
import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import {
    AlertTriangle,
    BarChart3,
    Bell,
    Calendar,
    CheckCircle,
    CheckCircle2,
    ChevronRight,
    Clock,
    CreditCard,
    Facebook,
    Factory,
    Filter,
    Globe,
    HelpCircle,
    Instagram,
    LayoutDashboard,
    Linkedin,
    Lock,
    LogIn,
    LogOut,
    Mail,
    Map as MapIcon,
    MapPin,
    Menu,
    MessageSquare,
    Microchip,
    Package,
    Phone,
    Save,
    Search,
    Settings,
    ShieldCheck,
    ShoppingCart,
    Star,
    Truck,
    Twitter,
    Upload,
    User,
    X
} from 'lucide-react';
import { useForm } from 'react-hook-form';

// ==================================================================================
// 1. DICTIONNAIRE DE TRADUCTION (CORRIGÉ & COMPLET)
// ==================================================================================

const TRANSLATIONS: any = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for trucks, routes, drivers...', all: 'All' },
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
            req_title: 'REQUEST TRANSPORTATION',
            req_sub: 'Connect with verified drivers across Ethiopia. Instant quotes & tracking.',
            enter: 'ENTER',
            driver_title: 'I AM A DRIVER',
            driver_sub: 'Find loads, optimize routes and get paid faster.',
            driver_login: 'LOGIN',
            // CLÉS AJOUTÉES POUR LE FOOTER
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistic Hub',
                verify: 'Quality Verification'
            }
        },
        // CLÉ AJOUTÉE POUR LE FOOTER
        logistics: { title_2: 'Logistic Hub' },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            sub_vision:
                'Securing the value chain through advanced KYC, real-time price intelligence, and logistic automation.',
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'SUBSCRIBE PULSE',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        },
        dash: {
            profile: 'Edit Profile',
            fleet: 'My Fleet',
            add_veh: '+ Add Vehicle',
            trips: 'COMPLETED TRIPS',
            rating: 'RATING',
            history: 'Recent Trip History',
            see_all: 'See All History',
            avail: 'Available',
            active: 'Active Now'
        },
        form: {
            fname: 'FIRST NAME',
            lname: 'LAST NAME',
            comp: 'COMPANY',
            phone: 'PHONE NUMBER',
            email: 'EMAIL ADDRESS',
            pass: 'PASSWORD',
            veh_model: 'VEHICLE MODEL',
            year: 'YEAR',
            plate: 'PLATE',
            photos: 'UPLOAD PHOTOS',
            save: 'SAVE CHANGES',
            cancel: 'CANCEL'
        },
        req: {
            new: 'New Request',
            ship_info: 'Shipper Info',
            cargo: 'Cargo',
            route: 'Route',
            find: 'Find Available Drivers',
            from: 'Departure City',
            to: 'Delivery City',
            weight: 'Weight',
            date: 'Required Date'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ትራክተሮች፣ መንገዶች፣ አሽከርካሪዎችን ይፈልጉ...', all: 'ሁሉም' },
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
        hero: {
            req_title: 'የትራንስፖርት ጥያቄ',
            req_sub: 'በመላው ኢትዮጵያ ከተረጋገጡ አሽከርካሪዎች ጋር ይገናኙ።',
            enter: 'ግባ',
            driver_title: 'እኔ አሽከርካሪ ነኝ',
            driver_sub: 'የስራ ጭነት ያግኙ፣ መንገዶችን ያቅዱ።',
            driver_login: 'ግባ',
            items: {
                analysis: 'የገበያ ትንተና',
                logistics: 'የሎጂስቲክስ ማዕከል',
                verify: 'የጥራት ማረጋገጫ'
            }
        },
        logistics: { title_2: 'የሎጂስቲክስ ማዕከል' },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታር መሰረተ ልማት።',
            sub_vision: 'በከፍተኛ የKYC፣ የቀጥታ የዋጋ መረጃ እና የሎጂስቲክስ አውቶሜሽን የእሴት ሰንሰለቱን ማረጋገጥ።',
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        },
        dash: {
            profile: 'መገለጫ አርትዕ',
            fleet: 'የእኔ ተሽከርካሪዎች',
            add_veh: 'ተሽከርካሪ ጨምር',
            trips: 'ጉዞዎች',
            rating: 'ደረጃ',
            history: 'ታሪክ',
            see_all: 'ሁሉንም እይ',
            avail: 'ይገኛል',
            active: 'ንቁ'
        },
        form: {
            fname: 'ስም',
            lname: 'የአባት ስም',
            comp: 'ድርጅት',
            phone: 'ስልክ',
            email: 'ኢሜይል',
            pass: 'የይለፍ ቃል',
            veh_model: 'ሞዴል',
            year: 'ዓመት',
            plate: 'ታርጋ',
            photos: 'ፎቶ',
            save: 'ሴቭ',
            cancel: 'ሰርዝ'
        },
        req: {
            new: 'አዲስ ጥያቄ',
            ship_info: 'መረጃ',
            cargo: 'ጭነት',
            route: 'መንገድ',
            find: 'ፈልግ',
            from: 'መነሻ',
            to: 'መድረሻ',
            weight: 'ክብደት',
            date: 'ቀን'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Barbaadi...', all: 'Hunda' },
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
        hero: {
            items: { analysis: 'Xiinxala', logistics: 'Lojistikii', verify: 'Qulqullina' }
        },
        logistics: { title_2: 'Wiirtuu Lojistikii' }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ድለይ...', all: 'ኩሉ' },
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
        hero: {
            items: { analysis: 'ትንተና', logistics: 'ሎጂስቲክስ', verify: 'ጽሬት' }
        },
        logistics: { title_2: 'ማእከል ሎጂስቲክስ' }
    }
};

// Fusion des langues manquantes avec l'anglais pour éviter les crashs
['am', 'or', 'ti'].forEach((lang) => {
    TRANSLATIONS[lang] = { ...TRANSLATIONS.en, ...TRANSLATIONS[lang] };
    TRANSLATIONS[lang].nav = { ...TRANSLATIONS.en.nav, ...TRANSLATIONS[lang].nav };
    TRANSLATIONS[lang].hero = { ...TRANSLATIONS.en.hero, ...TRANSLATIONS[lang].hero };
    TRANSLATIONS[lang].footer = { ...TRANSLATIONS.en.footer, ...TRANSLATIONS[lang].footer };
    TRANSLATIONS[lang].dash = { ...TRANSLATIONS.en.dash, ...TRANSLATIONS[lang].dash };
    TRANSLATIONS[lang].form = { ...TRANSLATIONS.en.form, ...TRANSLATIONS[lang].form };
    TRANSLATIONS[lang].req = { ...TRANSLATIONS.en.req, ...TRANSLATIONS[lang].req };
    // Assurer que items existe
    if (!TRANSLATIONS[lang].hero.items) TRANSLATIONS[lang].hero.items = TRANSLATIONS.en.hero.items;
});

// ==================================================================================
// 2. DONNÉES ET CONSTANTES
// ==================================================================================

const ETHIOPIAN_CITIES = [
    { id: 'ADD', name: 'Addis Ababa', lat: 9.03, lng: 38.74, elevation: 2355 },
    { id: 'DIR', name: 'Dire Dawa', lat: 9.59, lng: 41.87, elevation: 1276 },
    { id: 'MEK', name: "Mek'ele", lat: 13.49, lng: 39.47, elevation: 2084 },
    { id: 'GON', name: 'Gondar', lat: 12.6, lng: 37.46, elevation: 2133 },
    { id: 'ADA', name: 'Adama', lat: 8.54, lng: 39.27, elevation: 1712 },
    { id: 'BAH', name: 'Bahir Dar', lat: 11.57, lng: 37.39, elevation: 1800 },
    { id: 'HAW', name: 'Awasa', lat: 7.05, lng: 38.47, elevation: 1708 },
    { id: 'JIM', name: 'Jimma', lat: 7.67, lng: 36.83, elevation: 1780 },
    { id: 'DES', name: 'Dessie', lat: 11.12, lng: 39.61, elevation: 2470 },
    { id: 'JIJ', name: 'Jijiga', lat: 9.35, lng: 42.8, elevation: 1609 }
];

const AGRO_PRODUCTS = [
    { id: 'c1', name: 'Teff (White)' },
    { id: 'c2', name: 'Maize (Yellow)' },
    { id: 'c4', name: 'Wheat (Durum)' },
    { id: 's1', name: 'Coffee (Arabica)' },
    { id: 'f1', name: 'Avocado (Hass)' }
];

const DETAILED_DRIVERS = [
    {
        id: 1,
        firstName: 'ABEBE',
        lastName: 'KEBEDE',
        rating: 4.8,
        vehicle: { model: 'Isuzu NPR 5T', year: 2021, plate: '3-ET-4921' },
        company: 'BLUE NILE TRANSPORT',
        trips: 142,
        phone: '+251 91 234 5678',
        location: { lat: 9.032, lng: 38.746 },
        specialties: ['Coffee', 'Grains']
    },
    {
        id: 2,
        firstName: 'DAWIT',
        lastName: 'YOHANNES',
        rating: 4.5,
        vehicle: { model: 'Fuso Canter', year: 2020, plate: '3-ET-5678' },
        company: 'ETHIO LOGISTICS',
        trips: 89,
        phone: '+251 92 345 6789',
        location: { lat: 9.015, lng: 38.755 },
        specialties: ['Fruits']
    }
];

const TRIP_HISTORY = [
    { date: 'JAN 15, 2026', route: 'Addis Ababa → Dire Dawa', product: 'Coffee', rating: 5 },
    { date: 'JAN 12, 2026', route: 'Adama → Addis Ababa', product: 'Teff', rating: 4.8 }
];

const MESSAGES_DATA = [
    {
        id: 1,
        sender: 'AgroSpace Support',
        time: '2 hours ago',
        content: 'Your profile verification is complete.',
        type: 'system'
    },
    { id: 2, sender: 'Payment Notification', time: '1 day ago', content: 'Payment received.', type: 'payment' }
];

// ==================================================================================
// 3. ALGORITHMES DE CALCUL
// ==================================================================================

const calculateFuelEstimate = (distance: number, vehicleType: string, fuelPrice: number) => {
    let consumptionPer100km = 10;
    if (vehicleType === 'pickup_light') consumptionPer100km = 8.5;
    if (vehicleType === 'isuzu_dmax') consumptionPer100km = 9.0;
    if (vehicleType === 'sinotruk_full') consumptionPer100km = 37;

    const fuelNeeded = (distance / 100) * consumptionPer100km;
    const totalCost = fuelNeeded * fuelPrice;

    return {
        distance,
        fuelNeeded: Math.round(fuelNeeded * 10) / 10,
        totalCost: Math.round(totalCost),
        calculation: `${distance}km × (${consumptionPer100km}L/100km) × ${fuelPrice}ETB/L = ${Math.round(totalCost).toLocaleString()} ETB`
    };
};

const calculateRoute = (
    fromId: string,
    toId: string,
    vehicleType: string = 'pickup_light',
    fuelPrice: number = 130
) => {
    const from = ETHIOPIAN_CITIES.find((c) => c.id === fromId);
    const to = ETHIOPIAN_CITIES.find((c) => c.id === toId);
    if (!from || !to) return null;

    const R = 6371;
    const dLat = ((to.lat - from.lat) * Math.PI) / 180;
    const dLng = ((to.lng - from.lng) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((from.lat * Math.PI) / 180) *
            Math.cos((to.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = Math.round(R * c * 1.35);

    const hours = Math.floor(distance / 75);
    const minutes = Math.round((distance / 75 - hours) * 60);

    const fuelData = calculateFuelEstimate(distance, vehicleType, fuelPrice);

    return {
        distance,
        duration: `${hours}h ${minutes}min`,
        fuelData,
        difficulty: { score: 2, level: 'Moderate' }
    };
};

// ==================================================================================
// 4. COMPOSANTS HEADER & FOOTER CORRIGÉS
// ==================================================================================

const TopBar = ({ lang, setLang, t }: { lang: string; setLang: (l: string) => void; t: any }) => {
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
                        <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone || '+251 09 0400 3068'}
                    </a>
                </div>
            </div>
        </div>
    );
};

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
                            <Search size={16} strokeWidth={3} /> {t.nav.search_btn || 'SEARCH'}
                        </button>
                    </div>

                    {/* ACTIONS: LOGIN, BELL, CART */}
                    <div className='flex items-center gap-6'>
                        {/* BOUTON LOGIN ACTIF - OUVRE LA PAGE /login */}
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

                {/* BOTTOM ROW: NAVIGATION STRIP */}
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
                        {/* ACTIVE PAGE: LOGISTIC */}
                        <Link
                            href='/logistic'
                            className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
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

// ==================================================================================
// 5. MAP COMPONENT (CALIBRÉ)
// ==================================================================================

const MapComponent = ({ route, drivers, onDriverClick }: any) => {
    const BOUNDS = { minLon: 33.0, maxLon: 48.0, minLat: 3.0, maxLat: 15.0 };

    const getPosition = (lat: number, lng: number) => {
        const y = 100 - ((lat - BOUNDS.minLat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
        const x = ((lng - BOUNDS.minLon) / (BOUNDS.maxLon - BOUNDS.minLon)) * 100;

        return { top: `${y}%`, left: `${x}%` };
    };

    return (
        <div className='relative h-full w-full overflow-hidden bg-[#050505]'>
            <div className='absolute inset-0'>
                <img
                    src={`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=${BOUNDS.minLon},${BOUNDS.minLat},${BOUNDS.maxLon},${BOUNDS.maxLat}&bboxSR=4326&size=2048,1600&f=image`}
                    alt='Satellite Map Ethiopia'
                    className='h-full w-full object-fill opacity-80 brightness-75 contrast-[1.2] grayscale-[20%]'
                />
                <div
                    className='absolute inset-0 opacity-20'
                    style={{
                        backgroundImage: 'radial-gradient(#4CAF50 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}></div>
            </div>

            <div className='absolute inset-0'>
                {ETHIOPIAN_CITIES.map((city) => {
                    const pos = getPosition(city.lat, city.lng);
                    const isSelected = route?.from === city.id || route?.to === city.id;

                    return (
                        <div
                            key={city.id}
                            className='absolute z-10 flex -translate-x-1/2 -translate-y-1/2 transform flex-col items-center'
                            style={{ top: pos.top, left: pos.left }}>
                            <div
                                className={`h-2.5 w-2.5 rounded-full border shadow-[0_0_15px_rgba(76,175,80,1)] transition-all duration-300 ${isSelected ? 'z-30 scale-150 border-white bg-[#4CAF50]' : 'border-[#4CAF50] bg-black hover:scale-125'}`}></div>
                            <span
                                className={`mt-2 rounded px-1.5 py-0.5 text-[9px] font-black tracking-widest whitespace-nowrap uppercase transition-all duration-300 ${isSelected ? 'z-30 translate-y-0 bg-[#4CAF50] text-white opacity-100 shadow-lg' : 'text-gray-400 opacity-70 hover:bg-black/80 hover:text-white hover:opacity-100'}`}>
                                {city.name}
                            </span>
                        </div>
                    );
                })}
                {drivers.map((driver: any) => {
                    const pos = getPosition(driver.location.lat, driver.location.lng);

                    return (
                        <button
                            key={driver.id}
                            onClick={() => onDriverClick(driver)}
                            className='absolute z-20 -translate-x-1/2 -translate-y-1/2 transform transition-all hover:z-40 hover:scale-125'
                            style={{ top: pos.top, left: pos.left }}>
                            <div className='relative'>
                                <div className='absolute -inset-2 animate-ping rounded-full bg-[#4CAF50] opacity-50'></div>
                                <div className='relative rounded-full border border-white bg-[#1a2e21] p-1 text-[#4CAF50] shadow-xl'>
                                    <Truck size={12} />
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
            <div className='absolute bottom-4 left-4 z-40 flex items-center gap-2 rounded border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-black text-white/90 backdrop-blur-md'>
                <Globe size={10} className='text-[#4CAF50]' /> SATELLITE LIVE • ETHIOPIA SECTOR
            </div>
        </div>
    );
};

// ==================================================================================
// 6. LOGIN / SIGNUP DRIVER
// ==================================================================================

const DriverAuth = ({ onLogin, lang }: any) => {
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
    const t = TRANSLATIONS[lang];

    if (authMode === 'login') {
        return (
            <div className='flex min-h-screen items-center justify-center bg-gray-50 p-4'>
                <div className='w-full max-w-md rounded-2xl bg-white p-8 shadow-xl'>
                    <div className='mb-8 text-center'>
                        <div className='mb-4 flex items-center justify-center'>
                            <Factory className='h-12 w-12 text-green-600' />
                        </div>
                        <h1 className='text-3xl font-bold'>AGROSPACE LOGISTICS</h1>
                        <p className='mt-2 text-gray-600'>Driver Portal</p>
                    </div>
                    <button
                        onClick={onLogin}
                        className='w-full rounded-lg bg-green-600 py-3 font-bold text-white transition hover:bg-green-700'>
                        LOG IN
                    </button>
                    <button
                        onClick={() => setAuthMode('signup')}
                        className='mt-4 w-full text-sm font-bold text-green-600'>
                        CREATE ACCOUNT
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='flex min-h-screen items-center justify-center bg-gray-50 p-4'>
            <div className='w-full max-w-md rounded-2xl bg-white p-8 shadow-xl'>
                <h2 className='mb-6 text-2xl font-bold'>Sign Up</h2>
                <button
                    onClick={onLogin}
                    className='w-full rounded-lg bg-green-600 py-3 font-bold text-white transition hover:bg-green-700'>
                    COMPLETE REGISTRATION
                </button>
            </div>
        </div>
    );
};

// ==================================================================================
// 7. MODULES LOGISTIQUES (Dashboard & Request)
// ==================================================================================

const DriverDashboard = ({ lang }: any) => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const t = TRANSLATIONS[lang];

    return (
        <div className='min-h-screen bg-slate-50 py-8'>
            <div className='mx-auto grid max-w-[1600px] grid-cols-12 gap-8 px-6'>
                <div className='col-span-12 space-y-6 md:col-span-3'>
                    <div className='rounded-xl bg-white p-6 text-center shadow-lg'>
                        <div className='mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#1a2e21] text-3xl font-bold text-white shadow-lg'>
                            AK
                        </div>
                        <h2 className='text-xl font-bold text-[#1a2e21]'>ABEBE KEBEDE</h2>
                        <div className='my-2 flex items-center justify-center gap-2'>
                            <Star className='h-5 w-5 fill-yellow-500 text-yellow-500' />
                            <span className='font-bold'>4.8</span>
                        </div>
                    </div>
                    <nav className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'>
                        <button
                            onClick={() => setActiveTab('dashboard')}
                            className={`flex w-full items-center gap-3 p-4 text-xs font-black uppercase transition ${activeTab === 'dashboard' ? 'bg-[#1a2e21] text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                            <LayoutDashboard size={16} /> Dashboard
                        </button>
                    </nav>
                </div>
                <div className='col-span-12 space-y-6 md:col-span-9'>
                    <div className='overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-sm'>
                        <h3 className='mb-4 text-lg font-bold text-[#1a2e21]'>{t.dash.history}</h3>
                        {TRIP_HISTORY.map((trip, i) => (
                            <div key={i} className='flex justify-between border-b py-3 last:border-0'>
                                <div>
                                    <div className='font-bold'>{trip.route}</div>
                                    <div className='text-xs text-gray-500'>{trip.date}</div>
                                </div>
                                <div className='text-xs font-bold text-[#4CAF50]'>{trip.product}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const LogisticsRequestPage = ({ lang }: any) => {
    const [step, setStep] = useState(1);
    const [routeStats, setRouteStats] = useState<any>(null);
    const [drivers, setDrivers] = useState<any[]>([]);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);
    const t = TRANSLATIONS[lang];
    const { register, handleSubmit, watch } = useForm();
    const cities = watch(['from', 'to']);

    const onSubmit = (data: any) => {
        const stats = calculateRoute(data.from, data.to, 'pickup_light', 130);
        setRouteStats(stats);
        setDrivers(DETAILED_DRIVERS);
        setStep(2);
    };

    return (
        <div className='flex min-h-[calc(100vh-140px)] flex-col lg:flex-row'>
            <div className='z-10 w-full overflow-y-auto border-r border-gray-200 bg-white p-8 shadow-2xl lg:w-120'>
                <h1 className='mb-8 flex items-center gap-3 text-2xl font-black text-[#1a2e21] uppercase'>
                    <Truck className='text-[#4CAF50]' /> {t.req.new}
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-8'>
                    <div className='space-y-3'>
                        <label className='text-[10px] font-black text-gray-500'>{t.req.from}*</label>
                        <select
                            {...register('from', { required: true })}
                            className='w-full rounded-lg border-2 border-gray-100 bg-white p-3 text-sm font-bold outline-none'>
                            <option value=''>Select Origin...</option>
                            {ETHIOPIAN_CITIES.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className='space-y-3'>
                        <label className='text-[10px] font-black text-gray-500'>{t.req.to}*</label>
                        <select
                            {...register('to', { required: true })}
                            className='w-full rounded-lg border-2 border-gray-100 bg-white p-3 text-sm font-bold outline-none'>
                            <option value=''>Select Destination...</option>
                            {ETHIOPIAN_CITIES.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button className='flex w-full items-center justify-center gap-2 rounded-xl bg-[#4CAF50] py-4 text-sm font-black text-white uppercase shadow-xl transition-all hover:bg-[#45a049]'>
                        <Search size={18} strokeWidth={3} /> {t.req.find}
                    </button>
                </form>
            </div>
            <div className='relative flex-1 bg-slate-100'>
                <MapComponent
                    route={cities[0] && cities[1] ? { from: cities[0], to: cities[1] } : null}
                    drivers={drivers}
                    onDriverClick={setSelectedDriver}
                />
                {step === 2 && routeStats && (
                    <div className='absolute right-0 bottom-0 left-0 z-50 border-t border-gray-200 bg-white/95 p-6 backdrop-blur'>
                        <div className='mx-auto grid max-w-4xl grid-cols-4 gap-4'>
                            <div className='rounded-lg border bg-slate-50 p-3'>
                                <div className='text-[10px] font-black text-gray-400 uppercase'>Distance</div>
                                <div className='text-lg font-black text-[#1a2e21]'>{routeStats.distance} km</div>
                            </div>
                            <div className='rounded-lg border bg-slate-50 p-3'>
                                <div className='text-[10px] font-black text-gray-400 uppercase'>Est. Time</div>
                                <div className='text-lg font-black text-[#1a2e21]'>{routeStats.duration}</div>
                            </div>
                            <div className='rounded-lg border bg-slate-50 p-3'>
                                <div className='text-[10px] font-black text-gray-400 uppercase'>Fuel Est.</div>
                                <div className='text-lg font-black text-[#1a2e21]'>
                                    {routeStats.fuelData.totalCost} ETB
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {selectedDriver && (
                    <div className='absolute inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-sm'>
                        <div className='w-full bg-white p-6 md:w-96'>
                            <div className='mb-6 flex items-center justify-between'>
                                <h2 className='text-xl font-bold'>
                                    {selectedDriver.firstName} {selectedDriver.lastName}
                                </h2>
                                <button onClick={() => setSelectedDriver(null)}>
                                    <X />
                                </button>
                            </div>
                            <div className='space-y-4 text-sm'>
                                <p>
                                    <strong>Vehicle:</strong> {selectedDriver.vehicle.model}
                                </p>
                                <p>
                                    <strong>Phone:</strong> {selectedDriver.phone}
                                </p>
                                <button className='mt-4 w-full rounded bg-[#1a2e21] py-3 font-bold text-white'>
                                    CONTACT DRIVER
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// ==================================================================================
// 8. PAGE PRINCIPALE (LANDING & ROUTING VIEW)
// ==================================================================================

export default function LogisticsPage() {
    const [view, setView] = useState('landing');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];

    const renderContent = () => {
        if (view === 'request') return <LogisticsRequestPage lang={lang} />;
        if (view === 'driver') {
            if (!isLoggedIn) return <DriverAuth onLogin={() => setIsLoggedIn(true)} lang={lang} />;

            return <DriverDashboard lang={lang} />;
        }

        return (
            <div className='relative flex h-[85vh] flex-col bg-white md:flex-row'>
                <div className='relative z-10 flex h-full w-full flex-col items-center justify-center gap-8 p-8 md:flex-row'>
                    <div
                        className='flex h-[400px] max-w-lg flex-1 cursor-pointer flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-2xl transition-all hover:scale-105 hover:border-[#4CAF50] hover:shadow-xl'
                        onClick={() => setView('request')}>
                        <div className='mb-6 rounded-full bg-[#1a2e21] p-6 shadow-xl'>
                            <Truck size={48} className='text-[#4CAF50]' />
                        </div>
                        <h2 className='mb-4 text-3xl font-black tracking-tighter text-[#1a2e21] uppercase'>
                            {t.hero.req_title}
                        </h2>
                        <button className='rounded-xl bg-[#4CAF50] px-10 py-4 text-sm font-black tracking-widest text-white uppercase shadow-lg'>
                            {t.hero.enter}
                        </button>
                    </div>
                    <div
                        className='flex h-[400px] max-w-lg flex-1 cursor-pointer flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-2xl transition-all hover:scale-105 hover:border-[#1e3a8a] hover:shadow-xl'
                        onClick={() => setView('driver')}>
                        <div className='mb-6 rounded-full border border-gray-100 bg-gray-50 p-6 shadow-xl'>
                            <User size={48} className='text-[#1e3a8a]' />
                        </div>
                        <h2 className='mb-4 text-3xl font-black tracking-tighter text-[#1a2e21] uppercase'>
                            {t.hero.driver_title}
                        </h2>
                        <button className='rounded-xl bg-[#1e3a8a] px-10 py-4 text-sm font-black tracking-widest text-white uppercase shadow-lg'>
                            {t.hero.driver_login}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className='min-h-screen bg-white font-sans text-[#1f2937]'>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} />
            <main>{renderContent()}</main>
            <Footer t={t} />
        </div>
    );
}
