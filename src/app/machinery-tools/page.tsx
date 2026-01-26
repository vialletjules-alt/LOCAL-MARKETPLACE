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

// --- CONSTANTS & DATA ---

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

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for tractors, pumps, tools...', btn: 'Search', all: 'All' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Farmer Help Line'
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
        modal: {
            provenance: 'Manufacturer',
            seller: 'Distributor',
            harvest: 'Model Year',
            stock: 'In Stock',
            contact: 'CONTACT DISTRIBUTOR',
            offer: 'REQUEST QUOTE'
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
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ መስመር'
        },
        hero: {
            shortcuts: 'የገበያ አማራጮች',
            items: {
                analysis: 'የገበያ ትንተና',
                logistics: 'ሎጅስቲክስ',
                verify: 'የጥራት ማረጋገጫ',
                discover: 'አዳዲስ ማሽኖችን ያግኙ',
                seed: 'የዘር ገበያ'
            }
        },
        modal: {
            provenance: 'አምራች',
            seller: 'አከፋፋይ',
            harvest: 'የሞዴል ዓመት',
            stock: 'ክምችት',
            contact: 'አከፋፋዩን ያነጋግሩ',
            offer: 'ዋጋ ይጠይቁ'
        },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            sub_vision: 'በከፍተኛ የKYC፣ የቀጥታ የዋጋ መረጃ እና የሎጂስቲክስ አውቶሜሽን የእሴት ሰንሰለቱን ማረጋገጥ።',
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
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota',
            seed: 'Sanyii',
            biz: 'Daldala',
            help: 'Gargaarsa'
        },
        hero: {
            shortcuts: 'Karaa Gabaa',
            items: {
                analysis: 'Xiinxala',
                logistics: 'Lojistikii',
                verify: 'Qulqullina',
                discover: 'Maashinoota',
                seed: 'Sanyii'
            }
        },
        modal: {
            provenance: 'Oomishtuu',
            seller: 'Raabsaa',
            harvest: 'Bara Moodelaa',
            stock: 'Kuusaa',
            contact: 'RAABSAA QUNNAMAA',
            offer: 'GATII GAFADHAA'
        },
        footer: {
            vision: "BU'UURAALEE DIJITAALAA INDAASTIRII QONNA ITOOPHIYAA.",
            sub_vision: 'Lojistikii ammayyaa fi odeeffannoo gatii yeroo qabatamaa fayyadamuun.',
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
        nav: { browse: 'ምድባት ዞር', ship: 'ንሰደድ ድሉw', mach: 'ማሽናት', seed: 'ዘርኢ', biz: 'ንግዲ', help: 'ሓገዝ' },
        hero: {
            shortcuts: 'ናይ ዕዳጋ አማራጺ',
            items: { analysis: 'ትንተና', logistics: 'ሎጂስቲክስ', verify: 'ጽሬት', discover: 'ማሽናት', seed: 'ዘርኢ' }
        },
        modal: {
            provenance: 'ፍርያት',
            seller: 'መከፋፈሊ',
            harvest: 'ዓመተ ምህረት',
            stock: 'ክምችት',
            contact: 'መከፋፈሊ ተወከስ',
            offer: 'ዋጋ ሕተት'
        },
        footer: {
            vision: 'መርሓይ ኢንዱስትሪ ዲጂታል መሰረተ ልማት ንሕርሻ ኢትዮጵያ።',
            sub_vision: 'ብዘመናዊ KYCን ሎጂስቲክስን ዋጋ ምህርቲ ምክትታል።',
            stay: 'ሓበሬታ ርኸብ',
            sub_text: '50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል'
        }
    }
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

// --- DATA GENERATION (MACHINERY) ---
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
    const brands = ['John Deere', 'Massey Ferguson', 'Kubota', 'New Holland', 'Mahindra', 'Case IH', 'Yanmar'];
    const locations = ['Addis Ababa', 'Adama', 'Bahir Dar', 'Hawassa', 'Jimma', 'Dire Dawa'];
    const sellers = [
        'Ethio-Agri Mech',
        'Nile Machinery',
        'Green Field Equipment',
        'Abyssinia Motors',
        'Farmers Choice'
    ];

    const machines: Machine[] = [];

    const getCatergoryImage = (cat: string, index: number) => {
        const maps: Record<string, string[]> = {
            Tractors: [
                'https://images.unsplash.com/photo-1592869688463-54907a3dfc58?q=80&w=800',
                'https://images.unsplash.com/photo-1536630440338-780695027588?q=80&w=800',
                'https://images.unsplash.com/photo-1517429828481-9f939886241b?q=80&w=800'
            ],
            Harvesters: [
                'https://images.unsplash.com/photo-1628178652011-396558489377?q=80&w=800',
                'https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?q=80&w=800'
            ],
            'Irrigation Pumps': [
                'https://images.unsplash.com/photo-1622359281696-6e216834d88e?q=80&w=800',
                'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800'
            ],
            'Tillers & Cultivators': [
                'https://images.unsplash.com/photo-1591276081519-c70977053535?q=80&w=800',
                'https://images.unsplash.com/photo-1598460591461-1e96a405908f?q=80&w=800'
            ],
            'Planters & Seeders': [
                'https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=800',
                'https://images.unsplash.com/photo-1593368225576-921d7b370601?q=80&w=800'
            ],
            Sprayers: ['https://images.unsplash.com/photo-1599505526012-a169b8280f35?q=80&w=800'],
            'Farm Drones': [
                'https://images.unsplash.com/photo-1506947411487-a5673826e6e0?q=80&w=800',
                'https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=800'
            ],
            'Hand Tools': [
                'https://images.unsplash.com/photo-1416879745582-7f55b65222e5?q=80&w=800',
                'https://images.unsplash.com/photo-1589139268710-b962776c95a0?q=80&w=800'
            ]
        };
        const list = maps[cat] || maps['Tractors'];

        return list[index % list.length];
    };

    for (let i = 0; i < 105; i++) {
        const category = CATEGORIES[i % CATEGORIES.length];
        const brand = brands[i % brands.length];
        const year = 2018 + Math.floor(Math.random() * 8); // 2018-2025
        const hp = 25 + Math.floor(Math.random() * 150);

        let name = `${brand} `;
        let desc = '';

        switch (category) {
            case 'Tractors':
                name += `${hp}HP Series ${String.fromCharCode(65 + (i % 5))}${i}`;
                desc = `Heavy duty ${brand} tractor suitable for large scale farming. ${hp} Horsepower, 4WD options available. Maintained by certified mechanics.`;
                break;
            case 'Harvesters':
                name += `Combine harvester X${i}`;
                desc = `High efficiency combine harvester for wheat and teff. Low grain loss ratio.`;
                break;
            case 'Irrigation Pumps':
                name += `Diesel Pump Type-${i}`;
                desc = `Industrial grade irrigation pump. Capable of pumping 500L/min. Reliable for dry seasons.`;
                break;
            case 'Farm Drones':
                name += `Agri-Drone Pro ${i}`;
                desc = `Precision agriculture drone for spraying and crop monitoring. GPS enabled with 20L tank.`;
                break;
            default:
                name += `${category.split(' ')[0]} Master ${i}`;
                desc = `Standard ${category.toLowerCase()} designed for Ethiopian soil conditions. Durable and easy to repair.`;
        }

        machines.push({
            id: `MACH-${2000 + i}`,
            name: name,
            category: category,
            price: Math.floor(Math.random() * 1000000) + 15000,
            description: desc,
            image_url: getCatergoryImage(category, i),
            brand: brand,
            condition: Math.random() > 0.3 ? 'New' : 'Used',
            power: `${hp} HP`,
            seller: sellers[i % sellers.length],
            location: locations[i % locations.length],
            year: year
        });
    }

    return machines;
};

// --- SUB-COMPONENTS ---

interface TopBarProps {
    lang: string;
    setLang: (lang: string) => void;
    t: any;
}

const TopBar = ({ lang, setLang, t }: TopBarProps) => {
    const getLangClass = (targetLang: string) => {
        const baseClass = 'transition hover:opacity-100';
        const activeClass = 'font-black text-[#4CAF50] underline';
        const inactiveClass = 'opacity-70';

        return lang === targetLang ? `${activeClass} ${baseClass}` : `${inactiveClass} ${baseClass}`;
    };

    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
            <div className='mx-auto flex max-w-7xl items-center justify-between'>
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

// --- MAIN PAGE COMPONENT ---
export default function MachineryToolsPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCatOpen, setCatOpen] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    const [machinery, setMachinery] = useState<Machine[]>([]);
    const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
    const [activeTab, setActiveTab] = useState('All');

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

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* --- HEADER SECTION START --- */}
            <TopBar lang={lang} setLang={setLang} t={t} />
            <header
                className={`sticky top-0 z-[100] transition-all duration-500 ${isScrolled ? 'bg-white py-2 shadow-2xl' : 'bg-[#1a2e21] py-5'}`}>
                <div className='mx-auto flex max-w-7xl items-center gap-10 px-6'>
                    <Link href='/' className='group flex items-center gap-3'>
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

                    <div className='group flex flex-1 items-center overflow-hidden rounded-xl border border-white/10 bg-white shadow-inner ring-[#4CAF50]/20 transition-all focus-within:ring-4'>
                        <button className='flex items-center gap-2 border-r border-gray-100 px-6 text-xs font-black text-gray-500 uppercase hover:bg-gray-50'>
                            <Menu size={16} /> {t.search.all}
                        </button>
                        <input
                            type='text'
                            placeholder={t.search.placeholder}
                            className='flex-1 px-6 py-3.5 text-sm font-semibold outline-none placeholder:text-gray-300'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className='flex items-center gap-4 bg-gray-50 px-4'>
                            <button className='text-gray-400 transition hover:text-[#4CAF50]'>
                                <Microchip size={20} />
                            </button>
                            <button className='text-gray-400 transition hover:text-[#4CAF50]'>
                                <Filter size={20} />
                            </button>
                        </div>
                        <button className='flex items-center gap-3 bg-[#4CAF50] px-10 py-3.5 text-xs font-black text-white uppercase shadow-xl shadow-[#4CAF50]/20 transition-all hover:bg-[#45a049] active:scale-95'>
                            <Search size={18} strokeWidth={3} /> {t.search.btn}
                        </button>
                    </div>

                    <div className='flex items-center gap-6'>
                        <div className='flex h-10 items-center gap-3 border-l border-white/10 pl-6'>
                            <Link
                                href='/login'
                                className={`group relative flex items-center gap-2 overflow-hidden rounded-xl bg-white p-3 px-6 text-xs font-black tracking-widest text-[#1a2e21] uppercase shadow-[0_0_20px_#4CAF50] transition-all hover:scale-105 hover:shadow-[0_0_40px_#4CAF50] active:scale-95`}>
                                <LogIn size={18} className='transition group-hover:translate-x-1' />
                                LOGIN
                            </Link>
                        </div>

                        <div className='flex h-10 items-center gap-4 border-l border-white/10 pl-6'>
                            <button
                                onClick={() => setShowBubbleAlert(!showBubbleAlert)}
                                className={`relative transition-colors hover:text-[#4CAF50] ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <Bell size={24} strokeWidth={2.5} />
                                <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-red-500 text-[9px] font-bold text-white'>
                                    !
                                </span>
                            </button>
                            <Link
                                href='/shopping-basket'
                                className={`relative transition-colors hover:text-[#4CAF50] ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <ShoppingCart size={24} strokeWidth={2.5} />
                                <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold text-white'>
                                    0
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className={`mt-4 border-t border-white/10 transition-all ${isScrolled ? 'hidden' : 'block'}`}>
                    <div className='mx-auto flex max-w-7xl items-start gap-10 px-6 py-3'>
                        <div
                            className='relative'
                            onMouseEnter={() => setCatOpen(true)}
                            onMouseLeave={() => setCatOpen(false)}>
                            <button className='flex items-center gap-3 rounded-lg bg-[#4CAF50] px-6 py-2 text-xs font-black text-white uppercase'>
                                <Menu size={16} /> {t.nav.browse}
                            </button>

                            {isCatOpen && (
                                <div className='animate-in fade-in slide-in-from-top-2 absolute top-full left-0 z-[200] mt-2 grid w-[400px] grid-cols-2 gap-4 rounded-2xl border border-green-100 bg-white p-6 shadow-2xl'>
                                    {[
                                        { name: 'Coffee', img: BROWSE_IMAGES.coffee },
                                        { name: 'Oilseeds', img: BROWSE_IMAGES.oilseeds },
                                        { name: 'Pulses', img: BROWSE_IMAGES.pulses },
                                        { name: 'Grains', img: BROWSE_IMAGES.grains },
                                        { name: 'Fresh Vegetables', img: BROWSE_IMAGES.veg },
                                        { name: 'Fruits, Berries & Nuts', img: BROWSE_IMAGES.fruit },
                                        { name: 'Herbs & Spices', img: BROWSE_IMAGES.herbs },
                                        { name: 'Flour & Baking', img: BROWSE_IMAGES.flour }
                                    ].map((cat, i) => (
                                        <a
                                            key={i}
                                            href='#'
                                            className='group flex items-center gap-4 rounded-xl p-2 transition hover:bg-gray-50'>
                                            <img
                                                src={cat.img}
                                                alt={cat.name}
                                                className='h-12 w-12 rounded-lg object-cover shadow-sm transition group-hover:scale-110'
                                            />
                                            <span className='text-sm font-bold text-gray-700 group-hover:text-[#4CAF50]'>
                                                {cat.name}
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <nav className='flex items-center gap-8 pt-2 text-xs font-black tracking-widest text-white/70 uppercase'>
                            <Link href='/ready-to-ship' className='transition hover:text-white'>
                                {t.nav.ship}
                            </Link>
                            <Link
                                href='/machinery-tools'
                                className='border-b-2 border-[#4CAF50] pb-1 text-white hover:text-[#4CAF50]'>
                                {t.nav.mach}
                            </Link>
                            <Link href='/seeds-fertilizer' className='transition hover:text-white'>
                                {t.nav.seed}
                            </Link>
                            <Link href='/business-&-news' className='transition hover:text-white'>
                                {t.nav.biz}
                            </Link>
                            <Link href='/farmer-help-line' className='text-[#4CAF50] transition hover:text-white'>
                                {t.nav.help}
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>
            {/* --- HEADER SECTION END --- */}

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
            <div className='sticky top-[80px] z-[90] border-b border-gray-200 bg-white shadow-sm'>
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
                        onClick={() => setSelectedMachine(null)}
                    />
                    <div className='relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:flex-row'>
                        <button
                            onClick={() => setSelectedMachine(null)}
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
                            <div className='mt-8 flex gap-4'>
                                <button className='flex-1 rounded-xl bg-[#1a2e21] py-4 text-xs font-black tracking-widest text-white uppercase shadow-lg transition-colors hover:bg-[#4CAF50]'>
                                    {t.modal.contact}
                                </button>
                                <button className='flex-1 rounded-xl border-2 border-[#1a2e21] py-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase transition-colors hover:bg-gray-50'>
                                    {t.modal.offer}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FOOTER SECTION START --- */}
            <footer className='border-t-16 border-[#1a2e21] bg-slate-900 pt-32 pb-12 text-white'>
                <div className='mx-auto max-w-7xl px-6'>
                    <div className='grid grid-cols-12 gap-20 pb-24'>
                        <div className='col-span-4 space-y-10'>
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
                                {t.footer.vision} {t.footer.sub_vision}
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

                        <div className='col-span-2 space-y-8'>
                            <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                {t.nav.browse}
                            </h5>
                            <nav className='flex flex-col gap-4 text-xs font-black tracking-widest text-slate-500 uppercase'>
                                <Link
                                    href='/ready-to-ship'
                                    className='flex items-center justify-between transition hover:text-white'>
                                    Coffee <ChevronRight size={12} />
                                </Link>
                                <Link
                                    href='/ready-to-ship'
                                    className='flex items-center justify-between transition hover:text-white'>
                                    Oilseeds <ChevronRight size={12} />
                                </Link>
                                <Link
                                    href='/ready-to-ship'
                                    className='flex items-center justify-between transition hover:text-white'>
                                    Grains <ChevronRight size={12} />
                                </Link>
                                <Link
                                    href='/ready-to-ship'
                                    className='flex items-center justify-between transition hover:text-white'>
                                    Vegetables <ChevronRight size={12} />
                                </Link>
                                <Link
                                    href='/ready-to-ship'
                                    className='flex items-center justify-between transition hover:text-white'>
                                    Fruits <ChevronRight size={12} />
                                </Link>
                            </nav>
                        </div>

                        <div className='col-span-3 space-y-8'>
                            <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Trade Services
                            </h5>
                            <div className='grid grid-cols-1 gap-4'>
                                <Link
                                    href='/market-analysis'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <BarChart3 size={16} />
                                    </span>
                                    {t.hero.items.analysis}
                                </Link>
                                <Link
                                    href='/logistic-hub'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <Truck size={16} />
                                    </span>
                                    {t.hero.items.logistics}
                                </Link>
                                <Link
                                    href='/quality-verification'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <ShieldCheck size={16} />
                                    </span>
                                    {t.hero.items.verify}
                                </Link>
                                <Link
                                    href='/farmer-help-line'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <HelpCircle size={16} />
                                    </span>
                                    {t.nav.help}
                                </Link>
                            </div>
                        </div>

                        <div className='col-span-3 space-y-10'>
                            <div className='rounded-4xl border border-white/5 bg-[#1a2e21] p-8 shadow-2xl'>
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
                                            className='w-full bg-transparent text-xs font-bold outline-none'
                                        />
                                    </div>
                                    <button
                                        onClick={() => alert('Subscribed to Pulse!')}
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
            {/* --- FOOTER SECTION END --- */}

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
