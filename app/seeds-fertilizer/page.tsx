'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    AlertTriangle,
    BarChart3,
    Bell,
    Briefcase,
    Building2,
    Calendar,
    CheckCircle2,
    ChevronRight,
    CreditCard,
    Droplets,
    Facebook,
    Factory,
    Filter,
    Globe,
    GraduationCap,
    HelpCircle,
    Instagram,
    Linkedin,
    Lock,
    LogIn,
    Mail,
    MapPin,
    Menu,
    Microchip,
    Newspaper,
    Phone,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    TrendingUp,
    Truck,
    Twitter,
    Users,
    X
} from 'lucide-react';

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search directory (e.g. Processing, Bank)...', btn: 'Find', all: 'All' },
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
            title: 'BUSINESS & NEWS',
            subtitle: 'Strategic insights and a comprehensive directory of agribusiness services in Ethiopia.',
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistic Hub',
                verify: 'Quality Verification'
            }
        },
        tabs: {
            news: 'NEWS FEED',
            biz: 'BUSINESS DIRECTORY'
        },
        news: {
            header: 'Latest Market Insights & Updates',
            read: 'Read Article'
        },
        biz: {
            header: 'Service Providers Directory',
            sub: 'Find trusted partners, suppliers, and experts across Ethiopia.',
            filter: 'Filter by company name or tag...',
            contact: 'Contact Profile',
            empty: 'No companies found matching',
            retry: 'Try a different keyword.'
        },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            sub_vision:
                'Securing the value chain through advanced KYC, real-time price intelligence, and logistic automation.',
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'SUBSCRIBE PULSE',
            priv: 'Privacy Policy',
            terms: 'Terms of Service',
            browse_title: 'Browse Categories',
            trade_title: 'Trade Services'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'አገልግሎት ይፈልጉ (ለምሳሌ፡ ባንክ፣ ማቀነባበሪያ)...', btn: 'ፈልግ', all: 'ሁሉም' },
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
            title: 'ቢዝነስ እና ዜና',
            subtitle: 'ስትራቴጂካዊ መረጃዎች እና የኢትዮጵያ ግብርና አገልግሎቶች አጠቃላይ ማውጫ።',
            items: {
                analysis: 'የገበያ ትንተና',
                logistics: 'የሎጂስቲክስ ማዕከል',
                verify: 'የጥራት ማረጋገጫ'
            }
        },
        tabs: {
            news: 'ዜና እና መረጃ',
            biz: 'የአገልግሎት ማውጫ'
        },
        news: {
            header: 'ወቅታዊ የገበያ መረጃዎች እና ዝመናዎች',
            read: 'ሙሉውን ያንብቡ'
        },
        biz: {
            header: 'የአገልግሎት ሰጪዎች ማውጫ',
            sub: 'በመላው ኢትዮጵያ ታማኝ አጋሮችን፣ አቅራቢዎችን እና ባለሙያዎችን ያግኙ።',
            filter: 'በኩባንያ ስም ወይም በአገልግሎት ያጣሩ...',
            contact: 'አግኙን',
            empty: 'ምንም ውጤት አልተገኘም',
            retry: 'እባክዎ እንደገና ይሞክሩ።'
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
    // Adding minimal fallbacks for other languages to avoid crashes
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
        }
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
        }
    }
};

// Fill missing nested objects for safety
['am', 'or', 'ti'].forEach((lang) => {
    TRANSLATIONS[lang] = { ...TRANSLATIONS.en, ...TRANSLATIONS[lang] };
    TRANSLATIONS[lang].nav = { ...TRANSLATIONS.en.nav, ...TRANSLATIONS[lang].nav };
    TRANSLATIONS[lang].hero = { ...TRANSLATIONS.en.hero, ...TRANSLATIONS[lang].hero };
    TRANSLATIONS[lang].footer = { ...TRANSLATIONS.en.footer, ...TRANSLATIONS[lang].footer };
    TRANSLATIONS[lang].tabs = { ...TRANSLATIONS.en.tabs, ...TRANSLATIONS[lang].tabs };
    TRANSLATIONS[lang].news = { ...TRANSLATIONS.en.news, ...TRANSLATIONS[lang].news };
    TRANSLATIONS[lang].biz = { ...TRANSLATIONS.en.biz, ...TRANSLATIONS[lang].biz };
});

// --- CONSTANTS & IMAGES ---

const BROWSE_IMAGES = {
    coffee: 'https://images.unsplash.com/photo-1552346989-e069318e2035?q=80&w=600&auto=format&fit=crop',
    oilseeds: 'https://images.unsplash.com/photo-1473973266708-87413f423630?q=80&w=600&auto=format&fit=crop',
    pulses: 'https://images.unsplash.com/photo-1594314418659-197e4293f417?q=80&w=600&auto=format&fit=crop',
    grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600&auto=format&fit=crop',
    veg: 'https://images.unsplash.com/photo-1518977822534-7049a61e0c16?q=80&w=600&auto=format&fit=crop',
    fruit: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=600&auto=format&fit=crop',
    herbs: 'https://images.unsplash.com/photo-1532336414038-5178619df336?q=80&w=600&auto=format&fit=crop',
    flour: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop'
};

// --- DATA GENERATORS ---

const getNewsData = (lang: string) => {
    const content: Record<string, any[]> = {
        en: [
            {
                title: 'Coffee Price 2026: Robusta & Arabica Surge Analysis',
                category: 'Market Intelligence',
                desc: 'Climate disruptions in Brazil and Vietnam are reshaping price maps. Ethiopian Arabica could see an 18% valuation increase in Q3 2026.',
                readTime: '4 min read'
            },
            {
                title: 'Agri-Policy: New Subsidies for Regenerative Farming',
                category: 'Regulation',
                desc: 'The Ministry announces a 5 billion ETB fund to support farms adopting zero-tillage and soil cover. Check eligibility criteria.',
                readTime: '3 min read'
            },
            {
                title: 'Water Economy: Top 5 Smart Irrigation Tech',
                category: 'Technology',
                desc: 'Facing water stress, IoT drip systems reduce consumption by 30% while boosting yields. Comparison of Israeli and local solutions.',
                readTime: '5 min read'
            },
            {
                title: 'Training: Precision Agriculture Certification',
                category: 'Education',
                desc: 'Official 2026 schedule for sessions in Addis Ababa and Bahir Dar. Master agricultural drones and soil sensors.',
                readTime: '2 min read'
            }
        ],
        am: [
            {
                title: 'የቡና ዋጋ 2026፡ የሮቡስታ እና አረቢካ ዋጋ ንረት ትንተና',
                category: 'የገበያ መረጃ',
                desc: 'በብራዚል እና በቬትናም የአየር ንብረት መዛባት የዋጋ ሁኔታውን እየቀየረው ነው። የኢትዮጵያ አረቢካ ቡና በ2026 ሦስተኛው ሩብ ዓመት የ18% ጭማሪ ሊያሳይ ይችላል።',
                readTime: '4 ደቂቃ ንባብ'
            },
            {
                title: 'የግብርና ፖሊሲ፡ ለአካባቢ ጥበቃ ግብርና አዲስ ድጎማዎች',
                category: 'ደንብ እና መመሪያ',
                desc: 'ሚኒስቴሩ የአፈርን ደህንነት ለሚጠብቁ አርሶ አደሮች የ5 ቢሊዮን ብር ድጋፍ ይፋ አደረገ። መስፈርቶቹን እዚህ ይመልከቱ።',
                readTime: '3 ደቂቃ ንባብ'
            },
            {
                title: 'የውሃ ኢኮኖሚ፡ ምርጥ 5 ዘመናዊ የመስኖ ቴክኖሎጂዎች',
                category: 'ቴክኖሎጂ',
                desc: 'የውሃ እጥረትን ለመቋቋም፣ የIoT ጠብታ መስኖ ሲስተሞች ፍጆታን በ30% ይቀንሳሉ። የእስራኤል እና የአገር ውስጥ መፍትሄዎች ንጽጽር።',
                readTime: '5 ደቂቃ ንባብ'
            },
            {
                title: 'ስልጠና፡ ትክክለኛ የግብርና (Precision Ag) ሰርተፊኬት',
                category: 'ትምህርት',
                desc: 'የ2018 ዓ.ም ኦፊሴላዊ የሥልጠና መርሃ ግብር በአዲስ አበባ እና ባህር ዳር። የግብርና ድሮኖች እና የአፈር ሴንሰሮች አጠቃቀም።',
                readTime: '2 ደቂቃ ንባብ'
            }
        ]
    };

    const staticImages = [
        {
            img: 'https://images.unsplash.com/photo-1611162458324-a228646b6078?q=80&w=800&auto=format&fit=crop',
            icon: TrendingUp
        },
        {
            img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop',
            icon: Newspaper
        },
        {
            img: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=800&auto=format&fit=crop',
            icon: Droplets
        },
        {
            img: 'https://images.unsplash.com/photo-1599583758830-22c5e533c3a4?q=80&w=800&auto=format&fit=crop',
            icon: GraduationCap
        }
    ];

    const selectedLang = content[lang] || content['en'];

    return selectedLang.map((item, index) => ({
        id: index + 1,
        ...item,
        image: staticImages[index].img,
        icon: staticImages[index].icon
    }));
};

const getBusinessDirectory = (lang: string) => {
    // Helper to select text based on lang with fallback to EN
    const txt = (en: string, am: string) => (lang === 'am' ? am : en);

    return [
        {
            id: 'CAT-A',
            title: txt('Food Processing Companies', 'የምግብ ማቀነባበሪያ ኩባንያዎች'),
            icon: Factory,
            companies: [
                {
                    name: 'Highland Dairy Processors Ltd.',
                    location: 'Sululta, Oromia',
                    description: txt('National leader in UHT pasteurization.', 'በUHT ፓስተራይዜሽን እና አይብ ምርት መሪ።'),
                    tags: ['Dairy', 'UHT', 'Certified'],
                    logo: 'https://images.unsplash.com/photo-1596627632610-c95690b2496d?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Ethio-Juice & Pulp Industries',
                    location: 'Awash Valley',
                    description: txt('Industrial processing of tropical fruits.', 'የሐሩር ክልል ፍራፍሬዎችን ማቀነባበር።'),
                    tags: ['Fruits', 'Export-Ready', 'Organic'],
                    logo: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-B',
            title: txt('Wholesale Buyers', 'የጅምላ ገዢዎች'),
            icon: Truck,
            companies: [
                {
                    name: 'Red Sea Global Trading',
                    location: 'Djibouti Corridor',
                    description: txt('Giant sesame and soy exporter.', 'ወደ እስያ ሰሊጥ እና አኩሪ አተር የሚልክ።'),
                    tags: ['Oilseeds', 'Export', 'Logistics'],
                    logo: 'https://images.unsplash.com/photo-1494412574643-35d324698428?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-C',
            title: txt('Agronomists & Consulting', 'የግብርና ባለሙያዎች'),
            icon: Sprout,
            companies: [
                {
                    name: 'SoilTech Solutions',
                    location: 'National Coverage',
                    description: txt('Mobile soil audit lab.', 'ተንቀሳቃሽ የአፈር ምርመራ ላብራቶሪ።'),
                    tags: ['Soil Analysis', 'Tech', 'Consulting'],
                    logo: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-D',
            title: txt('Banks & Insurance', 'ባንኮች እና ኢንሹራንስ'),
            icon: Briefcase,
            companies: [
                {
                    name: 'Coop Bank of Oromia',
                    location: 'National',
                    description: txt('Agri-financing leader.', 'በግብርና ፋይናንስ መሪ።'),
                    tags: ['Banking', 'Loans', 'Warrantage'],
                    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-E',
            title: txt('Training & Research', 'ስልጠና እና ምርምር'),
            icon: GraduationCap,
            companies: [
                {
                    name: 'Haramaya Ag-Extension',
                    location: 'Harar',
                    description: txt('Center of excellence in agronomy.', 'የልህቀት ማዕከል በግብርና።'),
                    tags: ['Training', 'Research', 'Extension'],
                    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=200&auto=format&fit=crop'
                }
            ]
        }
    ];
};

// --- TOP BAR COMPONENT ---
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
                        <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

// --- HEADER COMPONENT (UPDATED) ---
const MainHeader = ({ t }: { t: any }) => {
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
                        {/* ACTIVE PAGE: BUSINESS */}
                        <Link
                            href='/business-&-news'
                            className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50] transition hover:text-[#4CAF50]'>
                            {t.nav.biz}
                        </Link>
                        {/* Removed Farmer Help Line */}
                    </nav>
                </div>
            </div>
        </header>
    );
};

// --- FOOTER COMPONENT ---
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

// --- MAIN PAGE COMPONENT ---
export default function BusinessNewsPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [searchQuery, setSearchQuery] = useState('');
    const [directorySearch, setDirectorySearch] = useState('');
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    // TAB STATE
    const [activeMainTab, setActiveMainTab] = useState<'NEWS' | 'BUSINESS'>('NEWS');

    // DYNAMIC DATA
    const currentNews = getNewsData(lang);
    const currentDirectory = getBusinessDirectory(lang);

    // Helper to filter business directory
    const getFilteredDirectory = () => {
        if (!directorySearch) return currentDirectory;
        const lowerSearch = directorySearch.toLowerCase();

        return currentDirectory
            .map((cat) => ({
                ...cat,
                companies: cat.companies.filter(
                    (c) =>
                        c.name.toLowerCase().includes(lowerSearch) ||
                        c.tags.some((tag) => tag.toLowerCase().includes(lowerSearch))
                )
            }))
            .filter((cat) => cat.companies.length > 0);
    };

    const filteredDirectory = getFilteredDirectory();

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* --- HEADER --- */}
            <TopBar lang={lang} setLang={setLang} t={t} />
            <MainHeader t={t} />

            {/* PAGE TITLE BANNER */}
            <div className='border-t border-white/10 bg-[#1a2e21] px-8 py-10 text-white shadow-lg'>
                <div className='mx-auto max-w-7xl'>
                    <div className='mb-2 flex items-center gap-3'>
                        <Briefcase className='text-[#4CAF50]' size={32} />
                        <h1 className='text-3xl font-black tracking-tighter uppercase'>{t.hero.title}</h1>
                    </div>
                    <p className='pl-10 text-green-100 opacity-80'>{t.hero.subtitle}</p>
                </div>
            </div>

            {/* TAB SYSTEM */}
            <div className='sticky top-[0px] z-[90] border-b border-gray-200 bg-white shadow-sm'>
                <div className='mx-auto flex max-w-7xl gap-8 px-6'>
                    <button
                        onClick={() => setActiveMainTab('NEWS')}
                        className={`group relative flex items-center gap-2 py-6 text-sm font-black tracking-widest uppercase transition-colors ${
                            activeMainTab === 'NEWS' ? 'text-[#1a2e21]' : 'text-gray-400 hover:text-[#1a2e21]'
                        }`}>
                        <Newspaper size={18} className={activeMainTab === 'NEWS' ? 'text-[#4CAF50]' : ''} />
                        {t.tabs.news}
                        {activeMainTab === 'NEWS' && (
                            <div className='absolute bottom-0 left-0 h-1 w-full bg-[#4CAF50]'></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveMainTab('BUSINESS')}
                        className={`group relative flex items-center gap-2 py-6 text-sm font-black tracking-widest uppercase transition-colors ${
                            activeMainTab === 'BUSINESS' ? 'text-[#1a2e21]' : 'text-gray-400 hover:text-[#1a2e21]'
                        }`}>
                        <Building2 size={18} className={activeMainTab === 'BUSINESS' ? 'text-[#4CAF50]' : ''} />
                        {t.tabs.biz}
                        {activeMainTab === 'BUSINESS' && (
                            <div className='absolute bottom-0 left-0 h-1 w-full bg-[#4CAF50]'></div>
                        )}
                    </button>
                </div>
            </div>

            {/* CONTENT AREA */}
            <div className='mx-auto min-h-[60vh] max-w-7xl px-6 py-10'>
                {/* --- SECTION 1: NEWS --- */}
                {activeMainTab === 'NEWS' && (
                    <div className='animate-in fade-in slide-in-from-bottom-4 duration-500'>
                        <h2 className='mb-8 flex items-center gap-3 text-xl font-black tracking-tight text-[#1a2e21] uppercase'>
                            <TrendingUp className='text-[#4CAF50]' /> {t.news.header}
                        </h2>

                        <div className='grid grid-cols-1 gap-8 lg:grid-cols-2'>
                            {currentNews.map((item) => (
                                <div
                                    key={item.id}
                                    className='group relative h-[300px] cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-2xl hover:shadow-green-900/20'>
                                    {/* Background Image */}
                                    <div className='absolute inset-0'>
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className='object-cover transition-transform duration-700 group-hover:scale-110'
                                            unoptimized={true}
                                        />
                                        <div className='absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-90 transition-opacity group-hover:opacity-80'></div>
                                    </div>

                                    {/* Content */}
                                    <div className='relative flex h-full flex-col justify-end p-8 text-white'>
                                        <div className='mb-3 flex items-center gap-3'>
                                            <span className='rounded bg-[#4CAF50] px-2 py-1 text-[10px] font-bold tracking-widest text-white uppercase'>
                                                {item.category}
                                            </span>
                                            <span className='flex items-center gap-1 text-[10px] font-bold text-gray-300 uppercase'>
                                                <Calendar size={12} /> {item.readTime}
                                            </span>
                                        </div>
                                        <h3 className='mb-2 text-2xl leading-tight font-black tracking-tight transition-colors group-hover:text-[#4CAF50]'>
                                            {item.title}
                                        </h3>
                                        <p className='line-clamp-2 text-xs leading-relaxed font-medium text-gray-300'>
                                            {item.desc}
                                        </p>
                                        <div className='mt-4 flex items-center gap-2 text-xs font-bold tracking-widest text-[#4CAF50] uppercase opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100'>
                                            {t.news.read} <ChevronRight size={14} />
                                        </div>
                                    </div>

                                    {/* Interactive Icon Overlay */}
                                    <div className='absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-all group-hover:bg-[#4CAF50] group-hover:text-white'>
                                        <item.icon size={18} className='text-white' />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- SECTION 2: BUSINESS DIRECTORY --- */}
                {activeMainTab === 'BUSINESS' && (
                    <div className='animate-in fade-in slide-in-from-bottom-4 duration-500'>
                        <div className='mb-10 flex flex-col justify-between gap-4 border-b border-gray-200 pb-8 md:flex-row md:items-end'>
                            <div>
                                <h2 className='flex items-center gap-3 text-xl font-black tracking-tight text-[#1a2e21] uppercase'>
                                    <Users className='text-[#4CAF50]' /> {t.biz.header}
                                </h2>
                                <p className='mt-2 text-sm text-gray-500'>{t.biz.sub}</p>
                            </div>

                            {/* Directory Search */}
                            <div className='relative w-full md:w-96'>
                                <input
                                    type='text'
                                    placeholder={t.biz.filter}
                                    className='w-full rounded-xl border border-gray-200 bg-white py-3 pr-4 pl-12 text-sm font-semibold shadow-sm ring-[#4CAF50]/20 transition-all outline-none focus:border-[#4CAF50] focus:ring-4'
                                    value={directorySearch}
                                    onChange={(e) => setDirectorySearch(e.target.value)}
                                />
                                <Search size={18} className='absolute top-3.5 left-4 text-gray-400' />
                            </div>
                        </div>

                        <div className='flex flex-col gap-12'>
                            {filteredDirectory.map((category) => (
                                <div
                                    key={category.id}
                                    className='rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8'>
                                    <div className='mb-6 flex items-center gap-4 border-b border-dashed border-gray-200 pb-4'>
                                        <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a2e21] text-[#4CAF50]'>
                                            <category.icon size={24} />
                                        </div>
                                        <h3 className='text-lg font-black tracking-tight text-gray-800 uppercase'>
                                            {category.title}
                                        </h3>
                                    </div>

                                    <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                                        {category.companies.map((company, idx) => (
                                            <div
                                                key={idx}
                                                className='group flex flex-col justify-between rounded-xl border border-gray-100 bg-gray-50 p-5 transition-all hover:-translate-y-1 hover:border-[#4CAF50]/30 hover:bg-white hover:shadow-xl'>
                                                <div>
                                                    <div className='mb-4 flex items-center gap-4'>
                                                        <div className='relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-200 shadow-sm transition-transform group-hover:scale-105'>
                                                            <Image
                                                                src={company.logo}
                                                                alt={`${company.name} logo`}
                                                                fill
                                                                className='object-cover'
                                                                unoptimized={true}
                                                            />
                                                        </div>

                                                        <div className='flex-1'>
                                                            <h4 className='text-sm leading-tight font-bold text-[#1a2e21]'>
                                                                {company.name}
                                                            </h4>
                                                            <div className='mt-1 flex items-center gap-1 text-[9px] font-bold text-gray-400 uppercase'>
                                                                <MapPin size={9} /> {company.location}
                                                            </div>
                                                        </div>
                                                        <div className='self-start rounded-full bg-white p-1 text-gray-400 shadow-sm'>
                                                            <CheckCircle2 size={14} className='text-[#4CAF50]' />
                                                        </div>
                                                    </div>

                                                    <p className='text-justify text-[11px] leading-relaxed font-medium text-gray-600'>
                                                        {company.description}
                                                    </p>
                                                </div>

                                                <div className='mt-4 border-t border-gray-200/50 pt-4'>
                                                    <div className='flex flex-wrap gap-2'>
                                                        {company.tags.map((tag) => (
                                                            <span
                                                                key={tag}
                                                                className='rounded border border-gray-100 bg-white px-2 py-1 text-[9px] font-bold tracking-wider text-[#1a2e21] uppercase'>
                                                                #{tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <button className='mt-4 w-full rounded-lg bg-[#1a2e21] py-2 text-[10px] font-black tracking-widest text-white uppercase opacity-0 transition-all group-hover:opacity-100 hover:bg-[#4CAF50]'>
                                                        {t.biz.contact}
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {filteredDirectory.length === 0 && (
                                <div className='py-20 text-center text-gray-400'>
                                    <Filter size={48} className='mx-auto mb-4 opacity-20' />
                                    <p className='text-xl font-bold'>
                                        {t.biz.empty} "{directorySearch}"
                                    </p>
                                    <p className='text-sm'>{t.biz.retry}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* --- FOOTER --- */}
            <Footer t={t} />

            {/* FLOATING ACTION BUTTONS */}
            <div className='fixed right-10 bottom-10 z-[200] flex flex-col gap-4'>
                <div className='relative'>
                    {showBubbleHelp && (
                        <div className='animate-in slide-in-from-right-4 absolute top-4 right-20 w-48 rounded-lg bg-white p-3 text-xs font-bold shadow-xl'>
                            Need business advice?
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
                            Report market fraud.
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
