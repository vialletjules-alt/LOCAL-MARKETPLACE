'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import {
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    Box,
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
    LayoutGrid,
    Linkedin,
    List,
    Lock,
    LogIn,
    Mail,
    MapPin,
    Menu,
    Microchip,
    Phone,
    Search,
    Share2,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    ThermometerSun,
    Trash2,
    Truck,
    Twitter,
    Upload,
    User,
    X
} from 'lucide-react';

// --- 1. CONFIGURATION & TRANSLATIONS ---

const PROFILE_TRANSLATIONS = {
    en: {
        profile: {
            title: 'User Profile',
            buyer: 'Buyer',
            seller: 'Seller',
            fname: 'First Name',
            lname: 'Last Name',
            company: 'Company Name',
            phone: 'Phone',
            email: 'Email (Optional)',
            activity: 'Activity Type',
            region: 'Region',
            city: 'City',
            tin: 'TIN (Tax ID Number)',
            fayda_f: 'Fayda / ID Card (Front)',
            fayda_b: 'Fayda / ID Card (Back)',
            warning: 'Mandatory Verification for Sellers',
            register: 'Register Profile',
            upload: 'Upload'
        },
        ads: {
            title: 'Post New Ad',
            tabs: {
                buy: 'Buy a Product',
                machinery: 'Machinery & Tools',
                seeds: 'Seeds & Fertilizer',
                processed: 'Processed Products'
            },
            fields: {
                prod_name: 'Product Name',
                price: 'Price (ETB)',
                desc: 'Description',
                provenance: 'Provenance',
                seller: 'Seller Name',
                harvest: 'Harvest Date',
                stock_quintals: 'Stock (Quintals)',
                manufacturer: 'Manufacturer',
                distributor: 'Distributor',
                model_year: 'Model Year',
                in_stock: 'In Stock',
                available: 'Available',
                unavailable: 'Unavailable',
                brand_origin: 'Brand / Origin',
                expiry: 'Expiry Date',
                price_unit: 'Price per Unit',
                min_order: 'Min Order (KG)',
                origin_loc: 'Origin / Location',
                availability_count: 'Availability Count',
                category: 'Category'
            },
            actions: {
                publish: 'Publish Ad',
                upload_photo: 'Upload Photos (Max 2)'
            }
        },
        cart: {
            title: 'Shopping Basket',
            summary: 'Order Summary',
            subtotal: 'Subtotal',
            shipping: 'Shipping (Flat Rate)',
            secure: 'Secure Trade: Payment is held in escrow until product verification.',
            total: 'Total',
            checkout: 'Proceed to Checkout',
            empty: 'Your basket is empty.',
            view_full: 'View Full Basket'
        }
    },
    am: {
        profile: {
            title: 'የተጠቃሚ መገለጫ',
            buyer: 'ገዢ',
            seller: 'ሻጭ',
            fname: 'ስም',
            lname: 'የአባት ስም',
            company: 'የድርጅት ስም',
            phone: 'ስልክ',
            email: 'ኢሜይል (አማራጭ)',
            activity: 'የስራ ዘርፍ',
            region: 'ክልል',
            city: 'ከተማ',
            tin: 'የግብር መለያ ቁጥር (TIN)',
            fayda_f: 'ፋይዳ / መታወቂያ (ፊት)',
            fayda_b: 'ፋይዳ / መታወቂያ (ጀርባ)',
            warning: 'ለሻጮች አስገዳጅ ማረጋገጫ',
            register: 'መዝግብ',
            upload: 'ስቀል'
        },
        ads: {
            title: 'አዲስ ማስታወቂያ ይለጥፉ',
            tabs: {
                buy: 'ምርት ይግዙ',
                machinery: 'ማሽኖች እና መሳሪያዎች',
                seeds: 'ዘሮች እና ማዳበሪያ',
                processed: 'የተቀነባበሩ ምርቶች'
            },
            fields: {
                prod_name: 'የምርት ስም',
                price: 'ዋጋ (ETB)',
                desc: 'መግለጫ',
                stock_quintals: 'ክምችት (ኩንታል)',
                category: 'ምድብ'
            },
            actions: {
                publish: 'ማስታወቂያ ይለጥፉ',
                upload_photo: 'ፎቶዎችን ይስቀሉ'
            }
        },
        cart: {
            title: 'የገበያ ቅርጫት',
            summary: 'የትዕዛዝ ማጠቃለያ',
            subtotal: 'ድምር',
            shipping: 'ማጓጓዣ',
            secure: 'ክፍያ ምርቱ እስኪረጋገጥ ድረስ በታማኝነት ይያዛል።',
            total: 'ጠቅላላ',
            checkout: 'ወደ ክፍያ ይቀጥሉ',
            empty: 'ቅርጫትዎ ባዶ ነው።',
            view_full: 'ሙሉ ቅርጫቱን ይመልከቱ'
        }
    },
    or: { profile: {}, ads: {}, cart: {} },
    ti: { profile: {}, ads: {}, cart: {} }
};

// Fallback helper
const getTrans = (lang: string, section: string, key: string) => {
    const trans: any = PROFILE_TRANSLATIONS;

    return trans[lang]?.[section]?.[key] || trans['en'][section][key];
};

const HEADER_TRANSLATIONS = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search', all: 'All' },
        nav: {
            browse: 'Browse\nCategories',
            ship: 'Buy a Product',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            processed: 'Processed Products',
            logistic: 'Logistics Hub',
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
        dash: {
            kyc: 'Verified Business',
            trust: 'Trust Score',
            docs: 'Documents',
            pending: '2 Pending Approval',
            storage: 'Estimated Storage',
            listings: 'Active Listings',
            loc: 'Main Location',
            manage: 'Manage Business',
            logout: 'Logout Account',
            tonnes: 'Tonnes',
            prods: 'Products'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
        nav: {
            browse: 'ምድቦችን\nያስሱ',
            ship: 'ምርት ይግዙ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            processed: 'የተቀነባበሩ ምርቶች',
            logistic: 'ሎጂስቲክስ ማዕከል',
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
        dash: {
            kyc: 'የተረጋገጠ ንግድ',
            trust: 'የታማኝነት ውጤት',
            docs: 'ሰነዶች',
            pending: '2 ማረጋገጫ የሚጠብቁ',
            storage: 'ግምታዊ ማከማቻ',
            listings: 'ንቁ ምርቶች',
            loc: 'ዋና ቦታ',
            manage: 'ንግድን ያስተዳድሩ',
            logout: 'ውጣ',
            tonnes: 'ቶን',
            prods: 'ምርቶች'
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
            processed: '...',
            logistic: '...',
            biz: '...',
            shortcuts: '...',
            help: '...',
            login: 'LOGIN'
        },
        hero: { items: {} },
        dash: {}
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '+251...' },
        search: { placeholder: '...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: {
            browse: '...',
            ship: '...',
            mach: '...',
            seed: '...',
            processed: '...',
            logistic: '...',
            biz: '...',
            shortcuts: '...',
            help: '...',
            login: 'LOGIN'
        },
        hero: { items: {} },
        dash: {}
    }
};

const FOOTER_TRANSLATIONS = {
    en: {
        hero: { items: { analysis: 'Market Analysis', verify: 'Quality Verification' } },
        logistics: { title_2: 'Command Hub' },
        nav: { help: 'Farmer Help Line' },
        footer: {
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals.',
            btn: 'Subscribe Pulse',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    am: {
        hero: { items: { analysis: 'የገበያ ትንተና', verify: 'የጥራት ማረጋገጫ' } },
        logistics: { title_2: 'የጭነት መቆጣጠሪያ' },
        nav: { help: 'የገበሬ እርዳታ መስመር' },
        footer: {
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        hero: { items: {} },
        logistics: {},
        nav: {},
        footer: {
            stay: 'Odeeffannoo Argadhaa',
            sub_text: '...',
            btn: "Mallattoo Galmaa'aa",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        }
    },
    ti: {
        hero: { items: {} },
        logistics: {},
        nav: {},
        footer: { stay: 'ሓበሬታ ርኸብ', sub_text: '...', btn: 'ምዝገባ', priv: 'ግላዊ ፖሊሲ', terms: 'ውዕል ኣገልግሎት' }
    }
};

// --- 2. COMPONENTS UI (HEADER & FOOTER) ---

// TopBar Component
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

// MainHeader Component
const MainHeader = ({ t, cartCount, onCartClick }: { t: any; cartCount: number; onCartClick: () => void }) => {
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

                        {/* Removed Farmer Help Line */}
                    </nav>
                </div>
            </div>
        </header>
    );
};

// Header Wrapper Component
interface HeaderProps {
    lang: string;
    setLang: (lang: string) => void;
    cartCount: number;
    onCartClick: () => void;
}

const Header = ({ lang, setLang, cartCount, onCartClick }: HeaderProps) => {
    const t = (HEADER_TRANSLATIONS as any)[lang] || HEADER_TRANSLATIONS['en'];

    return (
        <>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} cartCount={cartCount} onCartClick={onCartClick} />
        </>
    );
};

// Footer Component
interface FooterProps {
    lang: string;
}

const Footer = ({ lang }: FooterProps) => {
    const t = (FOOTER_TRANSLATIONS as any)[lang] || FOOTER_TRANSLATIONS['en'];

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

// --- 3. PAGE COMPONENTS ---

interface UserProfileSectionProps {
    userType: string;
    setUserType: (type: string) => void;
    lang: string;
}

const UserProfileSection = ({ userType, setUserType, lang }: UserProfileSectionProps) => {
    const t = (k: string) => getTrans(lang, 'profile', k);

    return (
        <div className='rounded-3xl border border-gray-100 bg-white p-8 shadow-xl'>
            <h2 className='mb-6 flex items-center gap-3 text-xl font-black tracking-tight text-[#1a2e21] uppercase'>
                <User className='text-[#4CAF50]' /> {t('title')}
            </h2>

            {/* Toggle Switch */}
            <div className='mb-8 flex w-full max-w-md gap-4 rounded-xl bg-gray-50 p-2'>
                <button
                    onClick={() => setUserType('buyer')}
                    className={`flex-1 rounded-lg py-3 text-xs font-black tracking-widest uppercase transition-all ${userType === 'buyer' ? 'bg-[#1a2e21] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-200'}`}>
                    [ {userType === 'buyer' ? 'X' : ' '} ] {t('buyer')}
                </button>
                <button
                    onClick={() => setUserType('seller')}
                    className={`flex-1 rounded-lg py-3 text-xs font-black tracking-widest uppercase transition-all ${userType === 'seller' ? 'bg-[#4CAF50] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-200'}`}>
                    [ {userType === 'seller' ? 'X' : ' '} ] {t('seller')}
                </button>
            </div>

            <form className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('fname')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>
                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('lname')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>

                <div className='col-span-2 space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('company')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>

                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('phone')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>
                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('email')}</label>
                    <input
                        type='email'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>

                <div className='col-span-2 space-y-1 md:col-span-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('activity')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>

                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('region')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>
                <div className='space-y-1'>
                    <label className='text-[10px] font-black text-gray-400 uppercase'>{t('city')}</label>
                    <input
                        type='text'
                        className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]'
                    />
                </div>

                {userType === 'seller' && (
                    <div className='animate-in fade-in slide-in-from-top-4 col-span-2 space-y-6 rounded-2xl border border-orange-100 bg-orange-50/50 p-6'>
                        <div className='flex items-center gap-2 text-orange-600'>
                            <AlertTriangle size={18} />
                            <span className='text-xs font-black uppercase'>{t('warning')}</span>
                        </div>

                        <div className='space-y-1'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>{t('tin')} *</label>
                            <input
                                type='text'
                                className='w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                            />
                        </div>

                        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {t('fayda_f')} *
                                </label>
                                <button
                                    type='button'
                                    className='flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white py-4 text-xs font-bold text-gray-500 hover:border-[#4CAF50] hover:text-[#4CAF50]'>
                                    <Upload size={16} /> {t('upload')}
                                </button>
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {t('fayda_b')} *
                                </label>
                                <button
                                    type='button'
                                    className='flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white py-4 text-xs font-bold text-gray-500 hover:border-[#4CAF50] hover:text-[#4CAF50]'>
                                    <Upload size={16} /> {t('upload')}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className='col-span-2 mt-4'>
                    <button
                        type='button'
                        className='w-full rounded-xl bg-[#1a2e21] py-4 text-xs font-black tracking-[0.2em] text-white uppercase shadow-xl transition hover:bg-[#2a4533] active:scale-95'>
                        {t('register')}
                    </button>
                </div>
            </form>
        </div>
    );
};

interface PostAdSectionProps {
    lang: string;
}

const PostAdSection = ({ lang }: PostAdSectionProps) => {
    const [activeTab, setActiveTab] = useState('buy');
    const t = (k: string) => getTrans(lang, 'ads', k);
    const tf = (k: string) => (getTrans(lang, 'ads', 'fields') as any)[k] || k;

    const tabs = [
        { id: 'buy', icon: Box, label: (t('tabs') as any).buy },
        { id: 'machinery', icon: Truck, label: (t('tabs') as any).machinery },
        { id: 'seeds', icon: Sprout, label: (t('tabs') as any).seeds },
        { id: 'processed', icon: Factory, label: (t('tabs') as any).processed }
    ];

    return (
        <div className='mt-12 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl'>
            <div className='bg-[#1a2e21] p-6 text-white'>
                <h2 className='flex items-center gap-3 text-xl font-black tracking-tight uppercase'>
                    <LayoutGrid className='text-[#4CAF50]' /> {t('title')}
                </h2>
            </div>

            <div className='flex overflow-x-auto border-b border-gray-100'>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex min-w-max items-center gap-2 px-6 py-4 text-xs font-black tracking-wider uppercase transition-all ${activeTab === tab.id ? 'border-b-2 border-[#4CAF50] bg-gray-50 text-[#4CAF50]' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}`}>
                        <tab.icon size={16} /> {tab.label}
                    </button>
                ))}
            </div>

            <div className='p-8'>
                <form className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                    {/* Common Fields */}
                    <div className='col-span-2 grid grid-cols-1 gap-6 md:grid-cols-2'>
                        <div className='space-y-1'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('category')}</label>
                            <select className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'>
                                {activeTab === 'machinery' && (
                                    <>
                                        <option>Tractors</option>
                                        <option>Harvesters</option>
                                        <option>Irrigation Pumps</option>
                                    </>
                                )}
                                {activeTab === 'seeds' && (
                                    <>
                                        <option>Coffee Seedlings</option>
                                        <option>DAP Fertilizer</option>
                                        <option>Teff Seeds</option>
                                    </>
                                )}
                                {activeTab === 'processed' && (
                                    <>
                                        <option>Oils & Fats</option>
                                        <option>Honey</option>
                                        <option>Flours</option>
                                    </>
                                )}
                                {activeTab === 'buy' && <option>Select Category...</option>}
                            </select>
                        </div>
                        <div className='space-y-1'>
                            <label className='text-[10px] font-black text-gray-400 uppercase'>
                                {tf('upload_photo')}
                            </label>
                            <div className='flex gap-2'>
                                <button
                                    type='button'
                                    className='flex-1 rounded-lg border border-dashed border-gray-300 p-2 text-center text-xs hover:border-[#4CAF50]'>
                                    +
                                </button>
                                <button
                                    type='button'
                                    className='flex-1 rounded-lg border border-dashed border-gray-300 p-2 text-center text-xs hover:border-[#4CAF50]'>
                                    +
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className='col-span-2 space-y-1'>
                        <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('prod_name')}</label>
                        <input
                            type='text'
                            className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                        />
                    </div>

                    <div className='space-y-1'>
                        <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('price')}</label>
                        <input
                            type='number'
                            className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                        />
                    </div>

                    {/* Dynamic Fields */}
                    {activeTab === 'buy' && (
                        <>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('provenance')}
                                </label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('seller')}</label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('harvest')}
                                </label>
                                <input
                                    type='date'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('stock_quintals')}
                                </label>
                                <input
                                    type='number'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                        </>
                    )}

                    {activeTab === 'machinery' && (
                        <>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('manufacturer')}
                                </label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('distributor')}
                                </label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('model_year')}
                                </label>
                                <input
                                    type='number'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('in_stock')}
                                </label>
                                <div className='flex gap-4 pt-2'>
                                    <label className='flex items-center gap-2 text-xs font-bold'>
                                        <input type='radio' name='stock' /> {tf('available')}
                                    </label>
                                    <label className='flex items-center gap-2 text-xs font-bold'>
                                        <input type='radio' name='stock' /> {tf('unavailable')}
                                    </label>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'seeds' && (
                        <>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('brand_origin')}
                                </label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('expiry')}</label>
                                <input
                                    type='date'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('in_stock')}
                                </label>
                                <div className='flex gap-4 pt-2'>
                                    <label className='flex items-center gap-2 text-xs font-bold'>
                                        <input type='radio' name='stock' /> {tf('available')}
                                    </label>
                                    <label className='flex items-center gap-2 text-xs font-bold'>
                                        <input type='radio' name='stock' /> {tf('unavailable')}
                                    </label>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'processed' && (
                        <>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('min_order')}
                                </label>
                                <input
                                    type='number'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('origin_loc')}
                                </label>
                                <input
                                    type='text'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                            <div className='space-y-1'>
                                <label className='text-[10px] font-black text-gray-400 uppercase'>
                                    {tf('availability_count')}
                                </label>
                                <input
                                    type='number'
                                    className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'
                                />
                            </div>
                        </>
                    )}

                    <div className='col-span-2 space-y-1'>
                        <label className='text-[10px] font-black text-gray-400 uppercase'>{tf('desc')}</label>
                        <textarea
                            rows={3}
                            className='w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none focus:border-[#4CAF50]'></textarea>
                    </div>

                    <div className='col-span-2 mt-4'>
                        <button
                            type='button'
                            className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-[0.2em] text-white uppercase shadow-xl shadow-[#4CAF50]/30 transition hover:bg-[#45a049] active:scale-95'>
                            {(getTrans(lang, 'ads', 'actions') as any).publish}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

interface CartWidgetProps {
    count: number;
    onClick: () => void;
}

const CartWidget = ({ count, onClick }: CartWidgetProps) => {
    if (count === 0) return null;

    return (
        <button
            onClick={onClick}
            className='fixed right-6 bottom-6 z-50 flex items-center gap-4 rounded-full bg-[#1a2e21] p-4 text-white shadow-2xl transition-all hover:scale-105 active:scale-95'>
            <div className='relative'>
                <ShoppingCart size={24} />
                <span className='absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#4CAF50] text-[10px] font-bold'>
                    {count}
                </span>
            </div>
            <span className='hidden pr-2 text-xs font-black tracking-widest uppercase md:block'>Basket</span>
        </button>
    );
};

interface ShoppingBasketPageProps {
    items: any[];
    lang: string;
    onRemove: (id: number) => void;
}

const ShoppingBasketPage = ({ items, lang, onRemove }: ShoppingBasketPageProps) => {
    const t = (k: string) => getTrans(lang, 'cart', k);
    const subtotal = items.reduce((acc: number, item: any) => acc + item.price * item.qty, 0);
    const shipping = 500;
    const total = subtotal + shipping;

    return (
        <div className='animate-in fade-in slide-in-from-bottom-4'>
            <h1 className='mb-8 text-2xl font-black tracking-tighter text-[#1a2e21] uppercase'>{t('title')}</h1>

            <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
                <div className='col-span-2 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl'>
                    <div className='mb-4 flex items-center gap-2 text-xs font-bold tracking-wider text-gray-400 uppercase'>
                        <List size={14} /> {items.length} Items • AGROSPACE MARKETPLACE
                    </div>
                    {items.length === 0 ? (
                        <div className='py-12 text-center text-gray-400'>{t('empty')}</div>
                    ) : (
                        <div className='space-y-4'>
                            {items.map((item: any) => (
                                <div
                                    key={item.id}
                                    className='flex items-center gap-6 rounded-2xl border border-gray-50 bg-gray-50/50 p-4 transition hover:bg-white hover:shadow-md'>
                                    <div className='h-16 w-16 rounded-xl bg-gray-200'></div> {/* Placeholder img */}
                                    <div className='flex-1'>
                                        <h4 className='text-sm font-black text-[#1a2e21]'>{item.name}</h4>
                                        <span className='rounded bg-[#4CAF50]/10 px-2 py-0.5 text-[10px] font-bold text-[#4CAF50] uppercase'>
                                            {item.cat}
                                        </span>
                                    </div>
                                    <div className='text-right'>
                                        <div className='text-sm font-bold'>ETB {item.price.toLocaleString()}</div>
                                        <div className='text-[10px] text-gray-400'>Qty: {item.qty}</div>
                                    </div>
                                    <button
                                        onClick={() => onRemove(item.id)}
                                        className='text-red-400 hover:text-red-600'>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className='h-fit rounded-4xl border border-[#1a2e21] bg-[#1a2e21] p-8 text-white shadow-2xl'>
                    <h3 className='mb-6 border-b border-white/10 pb-4 text-sm font-black tracking-[0.2em] text-[#4CAF50] uppercase'>
                        {t('summary')}
                    </h3>
                    <div className='space-y-4 text-xs font-bold tracking-widest uppercase'>
                        <div className='flex justify-between text-white/70'>
                            <span>{t('subtotal')}</span>
                            <span>ETB {subtotal.toLocaleString()}</span>
                        </div>
                        <div className='flex justify-between text-white/70'>
                            <span>{t('shipping')}</span>
                            <span>ETB {shipping}</span>
                        </div>
                    </div>
                    <div className='my-6 rounded-xl bg-white/5 p-4 text-[10px] leading-relaxed text-gray-400'>
                        <ShieldCheck size={16} className='mb-2 text-[#4CAF50]' />
                        {t('secure')}
                    </div>
                    <div className='mb-8 flex justify-between text-lg font-black tracking-tighter'>
                        <span>{t('total')}</span>
                        <span>ETB {total.toLocaleString()}</span>
                    </div>
                    <button className='w-full rounded-xl bg-[#4CAF50] py-4 text-xs font-black tracking-[0.2em] text-white uppercase shadow-[0_0_20px_#4CAF50] transition hover:scale-105 active:scale-95'>
                        {t('checkout')}
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- 4. MAIN PAGE CONTROLLER ---

const ProfilePage = () => {
    const [lang, setLang] = useState('en');
    const [userType, setUserType] = useState('buyer'); // 'buyer' | 'seller'
    const [view, setView] = useState('profile'); // 'profile' | 'cart'

    // Mock Data
    const [cartItems, setCartItems] = useState([
        { id: 1, name: 'Teff Seeds (White)', cat: 'SEEDS', price: 850, qty: 1 },
        { id: 2, name: 'Coffee Plantlings', cat: 'SEEDLINGS', price: 2500, qty: 10 },
        { id: 3, name: 'Urea Fertilizer', cat: 'FERTILIZER', price: 4200, qty: 2 }
    ]);

    const handleRemoveItem = (id: number) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    return (
        <div className='flex min-h-screen flex-col bg-gray-50/30 font-sans text-slate-800'>
            {/* Header with Cart Count Prop */}
            <Header lang={lang} setLang={setLang} cartCount={cartItems.length} onCartClick={() => setView('cart')} />

            <main className='mx-auto w-full max-w-7xl flex-1 p-6 py-12'>
                {view === 'profile' ? (
                    <div className='animate-in fade-in slide-in-from-bottom-4'>
                        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
                            {/* Left Column: User Profile */}
                            <div className='lg:col-span-7'>
                                <UserProfileSection userType={userType} setUserType={setUserType} lang={lang} />
                            </div>

                            {/* Right Column: Context/Stats */}
                            <div className='hidden space-y-6 lg:col-span-5 lg:block'>
                                <div className='rounded-3xl bg-[#1a2e21] p-8 text-white shadow-xl'>
                                    <h3 className='mb-2 text-xl font-black uppercase'>AgroID Identity</h3>
                                    <p className='text-xs text-white/60'>
                                        Your digital passport for agricultural trade.
                                    </p>
                                    <div className='mt-8 flex gap-4'>
                                        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-[#4CAF50] font-bold'>
                                            85%
                                        </div>
                                        <div className='flex flex-col justify-center'>
                                            <span className='text-xs font-bold uppercase'>Trust Score</span>
                                            <span className='text-[10px] text-white/50'>Verified Business</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Full Width: Ad Tool */}
                            <div className='lg:col-span-12'>
                                <PostAdSection lang={lang} />
                            </div>
                        </div>
                    </div>
                ) : (
                    <ShoppingBasketPage items={cartItems} lang={lang} onRemove={handleRemoveItem} />
                )}

                {/* Floating Cart Widget (only on profile view) */}
                {view === 'profile' && <CartWidget count={cartItems.length} onClick={() => setView('cart')} />}

                {/* Back to Profile Button (only on cart view) */}
                {view === 'cart' && (
                    <button
                        onClick={() => setView('profile')}
                        className='mt-8 flex items-center gap-2 text-xs font-black text-gray-500 uppercase hover:text-[#4CAF50]'>
                        <ArrowUpRight size={16} /> Back to Profile
                    </button>
                )}
            </main>

            <Footer lang={lang} />
        </div>
    );
};

export default ProfilePage;
