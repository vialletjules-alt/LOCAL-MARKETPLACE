'use client';

import React, { useEffect, useRef, useState } from 'react';

import {
    BadgeCheck,
    BarChart3,
    Bell,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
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
    Star,
    Truck,
    Twitter,
    X,
    Zap
} from 'lucide-react';

// --- 1. CONFIGURATION & IMAGES ---

// Images Alimentaires Réalistes (Huiles corrigées)
const PRODUCT_IMAGES: Record<string, string> = {
    OILS_FATS: 'https://images.unsplash.com/photo-1474979266404-7cadd259d366?q=80&w=800&auto=format&fit=crop', // Bouteilles d'huile jaune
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

// Liens de navigation pour la recherche intelligente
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

// Génération des produits
const generateProducts = () => {
    const products: any[] = [];
    let idCounter = 1000;

    // 1. Top Products (Images spécifiques corrigées)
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
            // Image spécifique bouteille foncée/huile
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
            // Image spécifique huile dorée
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
        OILS_FATS: ['Sesame Oil', 'Linseed Oil', 'Tahini Paste', 'Sunflower Oil', 'Peanut Oil', 'Corn Oil'],
        HONEY: ['Liquid Honey', 'Amber Honey', 'Beeswax', 'Comb Honey', 'Royal Jelly', 'Propolis'],
        DAIRY: ['Ayib Cheese', 'Table Butter', 'Yoghurt', 'Gouda Cheese', 'Milk Powder', 'Ghee'],
        FLOURS: ['Brown Teff Flour', 'White Teff Flour', 'Wheat Flour', 'Maize Flour', 'Sorghum Flour', 'Barley Flour'],
        BEVERAGES_NON_ALC: [
            'Mango Juice',
            'Mineral Water',
            'Roasted Coffee',
            'Ground Coffee',
            'Tea Bags',
            'Papaya Nectar'
        ],
        BEVERAGES_ALC: ['Lager Beer', 'Tej (Honey Wine)', 'Dry Gin', 'Red Wine', 'Stout', 'Local Araki'],
        PROCESSED_FRUIT_VEG: [
            'Tomato Paste',
            'Dried Mango',
            'Berbere Mix',
            'Hot Pepper Paste',
            'Orange Jam',
            'Canned Peas'
        ],
        NUTS_PULSES_PROC: [
            'Roasted Sesame',
            'Shiro Powder',
            'Red Lentils',
            'Chickpea Flour',
            'Roasted Peanuts',
            'Soya Chunks'
        ],
        MEAT: ['Dried Beef', 'Beef Sausages', 'Chicken Frankfurters', 'Mortadella', 'Bouillon Cubes', 'Smoked Ham'],
        FISH: ['Dried Fish', 'Smoked Catfish', 'Fish Fillet', 'Canned Sardines', 'Fish Powder', 'Salted Fish']
    };

    for (let i = 0; i < 3; i++) {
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
                    img: PRODUCT_IMAGES[cat], // Utilise les nouvelles images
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

// --- 2. COMPOSANTS DE BASE ---

const TopBar = ({ lang, setLang }: { lang: string; setLang: any }) => {
    const getLangClass = (target: string) =>
        lang === target ? 'text-[#4CAF50] font-black underline' : 'text-white/80 hover:text-white';

    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[10px] font-bold tracking-wider text-white'>
            <div className='mx-auto flex max-w-[1400px] items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='flex cursor-pointer items-center gap-4'>
                        <Globe size={12} className='text-[#4CAF50]' />
                        <div className='flex gap-3'>
                            <span onClick={() => setLang('en')} className={getLangClass('en')}>
                                English
                            </span>
                            <span onClick={() => setLang('am')} className={getLangClass('am')}>
                                አማርኛ
                            </span>
                            <span onClick={() => setLang('or')} className={getLangClass('or')}>
                                Oromoo
                            </span>
                            <span onClick={() => setLang('ti')} className={getLangClass('ti')}>
                                ትግርኛ
                            </span>
                        </div>
                    </div>
                    <div className='h-3 w-px bg-white/20'></div>
                    <span className='text-[#4CAF50]'>ETB (Ethiopian Birr)</span>
                </div>
                <div className='flex items-center gap-2'>
                    <Phone size={12} className='text-[#4CAF50]' />
                    <span>+251 09 0400 3068</span>
                </div>
            </div>
        </div>
    );
};

// --- 3. PAGE PRINCIPALE ---

export default function ProcessedProductsPage() {
    const [lang, setLang] = useState('en');
    const [isScrolled, setIsScrolled] = useState(false);

    // Filtres & Tri
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL PROCESSED');
    const [sortOption, setSortOption] = useState('relevance');

    // Suggestions de recherche
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    // Modal
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        // Fermer suggestions au clic extérieur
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

    // Logique de suggestions Catégories
    const suggestedPages = NAV_LINKS.filter(
        (link) => link.name.toLowerCase().includes(searchQuery.toLowerCase()) && searchQuery.length > 1
    );

    // Logique de tri
    if (sortOption === 'low') filtered.sort((a, b) => a.price - b.price);
    if (sortOption === 'high') filtered.sort((a, b) => b.price - a.price);

    return (
        <div className='min-h-screen bg-gray-50 font-sans text-[#1a2e21]'>
            {/* HEADER COMPLET */}
            <TopBar lang={lang} setLang={setLang} />

            <header
                className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white py-2 shadow-xl' : 'bg-[#1a2e21] py-5'}`}>
                <div className='mx-auto max-w-[1400px] px-6'>
                    {/* LIGNE DU HAUT : LOGO + SEARCH + ACTIONS */}
                    <div className='flex items-center gap-8'>
                        {/* Logo ACTIF (Retour Accueil) */}
                        <a href='/' className='group flex min-w-fit items-center gap-3'>
                            <div
                                className={`rounded-xl p-2 transition-colors ${isScrolled ? 'bg-[#1a2e21] text-white' : 'bg-white text-[#1a2e21]'}`}>
                                <Factory size={24} />
                            </div>
                            <div className='flex flex-col leading-none'>
                                <span
                                    className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-[#1a2e21]' : 'text-white'}`}>
                                    AGROSPACE
                                </span>
                                <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                    ETHIOPIAN MARKETPLACE
                                </span>
                            </div>
                        </a>

                        {/* Search Bar INTELLIGENTE */}
                        <div ref={searchRef} className='relative flex-1'>
                            <div className='flex h-12 items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-inner ring-[#4CAF50] focus-within:ring-2'>
                                <button
                                    onClick={() => {
                                        setSelectedCategory('ALL PROCESSED');
                                        setSearchQuery('');
                                    }}
                                    className='flex h-full items-center gap-2 border-r bg-gray-50 px-6 text-xs font-black text-gray-500 uppercase hover:bg-gray-100'>
                                    <Menu size={14} /> ALL
                                </button>
                                <input
                                    type='text'
                                    placeholder='Search products or categories...'
                                    className='flex-1 px-4 text-sm font-bold text-[#1a2e21] outline-none placeholder:text-gray-300'
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setShowSuggestions(true);
                                    }}
                                    onFocus={() => setShowSuggestions(true)}
                                />
                                <button className='h-full bg-[#4CAF50] px-8 text-xs font-black text-white uppercase transition hover:bg-[#3e8e41]'>
                                    SEARCH
                                </button>
                            </div>

                            {/* Dropdown Suggestions */}
                            {showSuggestions && searchQuery.length > 1 && (
                                <div className='absolute top-full right-0 left-0 z-[60] mt-2 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-2xl'>
                                    {suggestedPages.length > 0 && (
                                        <div className='border-b border-gray-100 p-2'>
                                            <div className='px-3 py-2 text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                                Quick Navigate
                                            </div>
                                            {suggestedPages.map((page, idx) => (
                                                <a
                                                    key={idx}
                                                    href={page.url}
                                                    className='group flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-green-50'>
                                                    <ChevronRight size={14} className='text-[#4CAF50]' />
                                                    <span className='text-xs font-black text-[#1a2e21] group-hover:text-[#4CAF50]'>
                                                        {page.name}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                    <div className='p-2'>
                                        <div className='px-3 py-2 text-[9px] font-black tracking-widest text-gray-400 uppercase'>
                                            Product Results
                                        </div>
                                        {filtered.slice(0, 3).map((prod) => (
                                            <div
                                                key={prod.id}
                                                onClick={() => {
                                                    setSelectedProduct(prod);
                                                    setShowSuggestions(false);
                                                }}
                                                className='flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50'>
                                                <img src={prod.img} className='h-8 w-8 rounded object-cover' alt='' />
                                                <div>
                                                    <div className='text-xs font-bold text-[#1a2e21]'>{prod.name}</div>
                                                    <div className='text-[9px] text-gray-500'>{prod.price} ETB</div>
                                                </div>
                                            </div>
                                        ))}
                                        {filtered.length === 0 && (
                                            <div className='px-3 py-2 text-xs text-gray-400 italic'>
                                                No products found for "{searchQuery}"
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div
                            className={`flex items-center gap-6 text-xs font-black tracking-widest ${isScrolled ? 'text-[#1a2e21]' : 'text-white'}`}>
                            <a href='/login' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
                                <LogIn size={16} /> LOGIN
                            </a>
                            <div className='flex gap-4 border-l border-white/20 pl-6'>
                                <div className='relative cursor-pointer hover:text-[#4CAF50]'>
                                    <Bell size={20} />
                                    <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] text-white'>
                                        !
                                    </span>
                                </div>
                                {/* LIEN SHOPPING BASKET ACTIF */}
                                <a href='/shopping-basket' className='relative cursor-pointer hover:text-[#4CAF50]'>
                                    <ShoppingCart size={20} />
                                    <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#4CAF50] text-[8px] text-white'>
                                        12
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* LIGNE DU BAS : NAVIGATION */}
                    <div
                        className={`mt-4 flex items-center justify-between border-t border-white/10 pt-4 ${isScrolled ? 'hidden' : 'flex'}`}>
                        <a
                            href='/browse-categories'
                            className='flex items-center gap-2 rounded bg-[#4CAF50] px-6 py-2 text-[10px] font-black tracking-widest text-white uppercase transition hover:bg-[#3e8e41]'>
                            <Menu size={14} /> BROWSE CATEGORIES
                        </a>

                        <nav className='flex items-center gap-8 text-[10px] font-black tracking-[0.15em] text-white/80 uppercase'>
                            <a href='/buy-a-product' className='transition hover:text-white hover:underline'>
                                BUY A PRODUCT
                            </a>
                            <a href='/machinery-tools' className='transition hover:text-white hover:underline'>
                                MACHINERY & TOOLS
                            </a>
                            <a href='/seeds-fertilizer' className='transition hover:text-white hover:underline'>
                                SEEDS & FERTILIZER
                            </a>
                            <a
                                href='/processed-products'
                                className='text-white underline decoration-[#4CAF50] decoration-2 underline-offset-4'>
                                PROCESSED PRODUCTS
                            </a>
                            <a href='/logistic' className='transition hover:text-white hover:underline'>
                                LOGISTIC
                            </a>
                            <a href='/business-news' className='transition hover:text-white hover:underline'>
                                BUSINESS & NEWS
                            </a>
                        </nav>

                        <div className='flex items-center gap-2 text-[10px] font-black tracking-widest uppercase'>
                            <span className='text-gray-400'>Market Shortcuts</span>
                            <a
                                href='/farmer-help-line'
                                className='flex cursor-pointer items-center gap-1 text-[#4CAF50] transition hover:text-white'>
                                <Phone size={12} /> FARMER HELP LINE
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* CONTENU PRINCIPAL */}
            <main className='mx-auto max-w-[1400px] px-6 py-8'>
                {/* Titre & Contrôles */}
                <div className='mb-8 flex flex-col items-end justify-between border-b pb-4 md:flex-row'>
                    <div>
                        <h1 className='mb-2 text-3xl font-black tracking-tighter text-[#1a2e21]'>PROCESSED PRODUCTS</h1>
                        <p className='text-xs font-bold tracking-wider text-gray-500 uppercase'>
                            Boost your value chain with certified processed goods.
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
                                            setSearchQuery(''); // Reset search on category change
                                        }}
                                        className={`cursor-pointer rounded px-2 py-2 text-[10px] font-black tracking-wider uppercase transition-colors ${selectedCategory === cat ? 'bg-[#1a2e21] text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-[#1a2e21]'} `}>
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
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-110'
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
                            <img
                                src={selectedProduct.img}
                                alt={selectedProduct.name}
                                className='h-full w-full object-cover'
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

                            <div className='flex gap-4'>
                                <button className='flex-1 rounded-xl bg-[#1a2e21] py-4 text-xs font-black tracking-widest text-white uppercase shadow-lg transition hover:bg-[#2d4635]'>
                                    CONTACT SELLER
                                </button>
                                <button className='flex-1 rounded-xl border-2 border-[#1a2e21] py-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase transition hover:bg-gray-50'>
                                    REQUEST QUOTE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* FOOTER */}
            <footer className='border-t-[12px] border-[#1a2e21] bg-[#0f172a] pt-24 pb-12 text-white'>
                <div className='mx-auto max-w-[1400px] px-6'>
                    <div className='mb-20 grid grid-cols-1 gap-12 md:grid-cols-4'>
                        {/* Brand & Desc */}
                        <div className='space-y-6'>
                            <a href='/' className='flex items-center gap-3 transition hover:opacity-80'>
                                <div className='rounded-lg bg-white p-2 text-[#0f172a]'>
                                    <Factory size={28} />
                                </div>
                                <div>
                                    <h3 className='text-2xl leading-none font-black tracking-tighter'>AGROSPACE</h3>
                                    <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                        ETHIOPIAN MARKETPLACE
                                    </span>
                                </div>
                            </a>
                            <p className='border-l-2 border-[#4CAF50] pl-4 text-justify text-[10px] leading-loose font-bold tracking-widest text-gray-500 uppercase'>
                                LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL
                                ECOSYSTEM. SECURING THE VALUE CHAIN THROUGH ADVANCED KYC, REAL-TIME PRICE INTELLIGENCE,
                                AND LOCAL LOGISTIC AUTOMATION.
                            </p>
                        </div>

                        {/* Categories */}
                        <div>
                            <h4 className='mb-6 border-b border-gray-800 pb-4 text-xs font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                CATEGORIES
                            </h4>
                            <ul className='space-y-3 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                {['COFFEE', 'OILSEEDS', 'GRAINS', 'VEGETABLES', 'FRUITS', 'HERBS'].map((c) => (
                                    <li
                                        key={c}
                                        className='flex cursor-pointer items-center gap-2 transition hover:text-white'>
                                        <ChevronRight size={10} className='text-[#4CAF50]' /> {c}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Trade Services */}
                        <div>
                            <h4 className='mb-6 border-b border-gray-800 pb-4 text-xs font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                TRADE SERVICES
                            </h4>
                            <ul className='space-y-4 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                {[
                                    { n: 'MARKET ANALYSIS', i: <BarChart3 size={14} /> },
                                    { n: 'COMMAND HUB', i: <Zap size={14} /> },
                                    { n: 'QUALITY VERIFICATION', i: <ShieldCheck size={14} /> },
                                    { n: 'TECHNOLOGY HUB', i: <Microchip size={14} /> },
                                    { n: 'FARMER HELP LINE', i: <Phone size={14} /> },
                                    { n: 'TRADE ASSURANCE', i: <Lock size={14} /> }
                                ].map((s, idx) => (
                                    <li
                                        key={idx}
                                        className='group flex cursor-pointer items-center gap-3 transition hover:text-white'>
                                        <span className='rounded bg-gray-900 p-1.5 text-[#4CAF50] transition group-hover:scale-110'>
                                            {s.i}
                                        </span>{' '}
                                        {s.n}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className='relative overflow-hidden rounded-3xl border border-white/5 bg-[#1a2e21] p-8 shadow-2xl'>
                            <Mail size={120} className='absolute -top-4 -right-4 text-white/5' />
                            <h4 className='relative z-10 mb-4 text-xs font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                STAY INFORMED
                            </h4>
                            <p className='relative z-10 mb-6 text-[10px] leading-relaxed font-bold text-gray-400'>
                                Join 50,000+ agribusiness professionals receiving weekly market pulses.
                            </p>
                            <button className='relative z-10 w-full rounded-lg bg-[#4CAF50] py-3 text-[10px] font-black tracking-[0.3em] text-white uppercase shadow-lg transition hover:bg-[#3d8b40]'>
                                SUBSCRIBE PULSE
                            </button>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className='flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 text-[9px] font-black tracking-[0.2em] text-gray-600 uppercase md:flex-row'>
                        <span>© 2026 AGROSPACE • ETHIOPIAN MARKETPLACE</span>
                        <div className='flex gap-8'>
                            <a href='#' className='transition hover:text-white'>
                                PRIVACY POLICY
                            </a>
                            <a href='#' className='transition hover:text-white'>
                                TERMS OF SERVICE
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
