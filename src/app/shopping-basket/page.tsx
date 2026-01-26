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
    // Icônes du Header/Footer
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
    // Icônes spécifiques au Panier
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
    forest: '#2D5A27', // Vert forêt
    earth: '#F5E6D3', // Terre brute
    gold: '#EAB308', // Or céréale
    dark: '#1a2e21', // Dark Green/Black from provided header
    slate: '#1e293b'
};

// Données de traduction minimales pour le Header/Footer (Extraits du contexte fourni)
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
            help: 'Farmer Help Line'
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
            help: 'የገበሬ እርዳታ መስመር'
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
            help: 'Sarara Gargaarsaa'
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
            help: 'ናይ ሓረስቶት ሓገዝ'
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

// Données initiales demandées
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
            <div className='mx-auto flex max-w-[1440px] items-center justify-between'>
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

// --- COMPOSANT PRINCIPAL ---

export default function ShoppingBasketPage() {
    // State UI Globale
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [isScrolled, setIsScrolled] = useState(false);

    // State Panier
    const [items, setItems] = useState<Product[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Scroll Listener
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Persistance LocalStorage
    useEffect(() => {
        const saved = localStorage.getItem('agrospace_basket');
        if (saved) {
            setItems(JSON.parse(saved));
        } else {
            setItems(INITIAL_PRODUCTS); // Charge les 10 produits demandés par défaut pour la démo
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
            {/* 1. HEADER INTEGRÉ */}
            <TopBar lang={lang} setLang={setLang} t={t} />

            <header
                className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white py-2 shadow-xl' : 'bg-[#1a2e21] py-5'}`}>
                <div className='mx-auto flex max-w-[1440px] items-center gap-10 px-6'>
                    {/* Logo */}
                    <Link href='/' className='flex items-center gap-3 decoration-0'>
                        <div
                            className={`rounded-xl p-2 transition-all ${isScrolled ? 'bg-[#1a2e21] text-white' : 'bg-white text-[#1a2e21]'}`}>
                            <Factory size={28} />
                        </div>
                        <div className='flex flex-col'>
                            <span
                                className={`text-2xl leading-none font-black tracking-tighter transition-colors ${isScrolled ? 'text-[#1a2e21]' : 'text-white'}`}>
                                AGROSPACE
                            </span>
                            <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Ethiopian Marketplace
                            </span>
                        </div>
                    </Link>

                    {/* Search Bar (Static for UI consistency) */}
                    <div className='group flex hidden flex-1 items-center overflow-hidden rounded-xl border border-white/10 bg-white shadow-inner ring-[#4CAF50]/20 transition-all focus-within:ring-4 md:flex'>
                        <button className='flex items-center gap-2 border-r border-gray-100 px-6 text-xs font-black text-gray-500 uppercase hover:bg-gray-50'>
                            <Menu size={16} /> {t.search.all}
                        </button>
                        <input
                            type='text'
                            placeholder={t.search.placeholder}
                            className='flex-1 px-6 py-3.5 text-sm font-semibold outline-none placeholder:text-gray-300'
                        />
                        <button className='bg-[#4CAF50] px-8 py-3.5 text-white hover:bg-[#3d8b40]'>
                            <Search size={18} />
                        </button>
                    </div>

                    {/* Icons */}
                    <div className='flex items-center gap-6'>
                        <div className='flex h-10 items-center gap-4 border-l border-white/10 pl-6'>
                            <div className={`relative ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <Bell size={24} strokeWidth={2.5} />
                                <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-red-500 text-[9px] font-bold text-white'>
                                    !
                                </span>
                            </div>
                            <div className={`relative ${isScrolled ? 'text-[#2D5A27]' : 'text-white'}`}>
                                <ShoppingCart size={24} strokeWidth={2.5} />
                                <span className='absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#EAB308] text-[10px] font-bold text-white shadow-sm'>
                                    {items.length}
                                </span>
                            </div>
                            <div className={`${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <User size={24} strokeWidth={2.5} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Strip */}
                <div className={`mt-4 border-t border-white/10 transition-all ${isScrolled ? 'hidden' : 'block'}`}>
                    <div className='mx-auto flex max-w-[1440px] items-center gap-8 px-6 py-3 text-xs font-black tracking-widest text-white/70 uppercase'>
                        <Link href='/' className='text-white transition hover:text-[#4CAF50]'>
                            {t.nav.browse}
                        </Link>
                        <Link href='/' className='text-[#4CAF50]'>
                            {t.nav.ship}
                        </Link>
                        <Link href='/' className='transition hover:text-white'>
                            {t.nav.mach}
                        </Link>
                        <Link href='/' className='transition hover:text-white'>
                            {t.nav.seed}
                        </Link>
                        <Link href='/' className='transition hover:text-white'>
                            {t.nav.help}
                        </Link>
                    </div>
                </div>
            </header>

            {/* 2. CONTENU PANIER (Shopping Basket Logic) */}
            <main className='flex-grow bg-[#f8fafc] px-4 py-12 md:px-8'>
                <div className='mx-auto max-w-[1440px]'>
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

            {/* 3. FOOTER INTEGRÉ (Adapté du code source) */}
            <footer className='border-t-[16px] border-[#1a2e21] bg-[#1e293b] pt-24 pb-12 text-white'>
                <div className='mx-auto max-w-[1440px] px-6'>
                    <div className='grid grid-cols-1 gap-12 pb-16 md:grid-cols-4'>
                        {/* Brand */}
                        <div className='space-y-8'>
                            <div className='flex items-center gap-4'>
                                <div className='rounded-2xl bg-white p-3 text-[#1e293b]'>
                                    <Factory size={28} />
                                </div>
                                <div>
                                    <h3 className='text-2xl leading-none font-[1000] tracking-tighter'>AGROSPACE</h3>
                                    <p className='mt-1 text-[9px] font-black tracking-[0.4em] text-[#4CAF50] uppercase'>
                                        Ethiopian Marketplace
                                    </p>
                                </div>
                            </div>
                            <p className='max-w-xs text-xs leading-relaxed font-medium text-slate-400'>
                                Leading industrial-scale digital infrastructure for the Ethiopian agricultural
                                ecosystem.
                            </p>
                            <div className='flex gap-4'>
                                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                    <a
                                        key={i}
                                        href='#'
                                        className='flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-[#4CAF50] hover:text-white'>
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h5 className='mb-6 border-b border-slate-700 pb-4 text-xs font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Navigation
                            </h5>
                            <ul className='space-y-4 text-xs font-bold tracking-wider text-slate-400 uppercase'>
                                <li>
                                    <a href='#' className='transition hover:text-white'>
                                        Marketplace
                                    </a>
                                </li>
                                <li>
                                    <a href='#' className='transition hover:text-white'>
                                        Logistics Hub
                                    </a>
                                </li>
                                <li>
                                    <a href='#' className='transition hover:text-white'>
                                        Market Intelligence
                                    </a>
                                </li>
                                <li>
                                    <a href='#' className='transition hover:text-white'>
                                        Contact Support
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h5 className='mb-6 border-b border-slate-700 pb-4 text-xs font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Services
                            </h5>
                            <ul className='space-y-4 text-xs font-bold tracking-wider text-slate-400 uppercase'>
                                <li className='flex items-center gap-2'>
                                    <Truck size={14} /> Fret & Transport
                                </li>
                                <li className='flex items-center gap-2'>
                                    <BarChart3 size={14} /> Data Analysis
                                </li>
                                <li className='flex items-center gap-2'>
                                    <ShieldCheck size={14} /> Verification
                                </li>
                                <li className='flex items-center gap-2'>
                                    <HelpCircle size={14} /> Help Line
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className='rounded-3xl border border-white/5 bg-[#1a2e21] p-8 shadow-2xl'>
                            <h5 className='mb-4 text-xs font-black tracking-[0.2em] text-[#4CAF50] uppercase'>
                                {t.footer.stay}
                            </h5>
                            <p className='mb-4 text-[10px] text-slate-400'>{t.footer.sub_text}</p>
                            <div className='mb-4 flex gap-2'>
                                <input
                                    type='email'
                                    placeholder='Email'
                                    className='w-full rounded-lg border-none bg-slate-800 px-3 py-2 text-xs text-white outline-none placeholder:text-slate-600 focus:ring-1 focus:ring-[#4CAF50]'
                                />
                                <button className='rounded-lg bg-[#4CAF50] px-3 text-white'>
                                    <Mail size={14} />
                                </button>
                            </div>
                            <div className='flex gap-3 opacity-50 grayscale'>
                                <CreditCard size={24} /> <Lock size={24} /> <CheckCircle2 size={24} />
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row'>
                        <p className='text-[9px] font-black tracking-[0.2em] text-slate-600 uppercase'>
                            © 2026 AGROSPACE • ETHIOPIA
                        </p>
                        <div className='flex gap-8 text-[9px] font-black tracking-[0.2em] text-slate-500 uppercase'>
                            <a href='#'>{t.footer.priv}</a>
                            <a href='#'>{t.footer.terms}</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
