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
    Leaf,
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
    Wheat,
    // Nouvelle icône pour les céréales
    X
} from 'lucide-react';

// --- CONSTANTS & IMAGES (AGRI-INPUTS) ---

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

// --- TRANSLATION ENGINE (UI) ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search seeds, fertilizer (e.g. Teff, Urea)...', btn: 'Search', all: 'All' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Farmer Help Line'
        },
        hero: {
            title: 'SEEDS & FERTILIZER',
            subtitle: 'Boost your yield with certified seeds and balanced fertilizers. Direct from suppliers.',
            items: {
                analysis: 'Market Analysis',
                logistics: 'Logistic Hub',
                verify: 'Quality Verification'
            }
        },
        modal: {
            provenance: 'Brand/Origin',
            seller: 'Distributor',
            harvest: 'Expiry Date',
            stock: 'In Stock',
            contact: 'CONTACT SELLER',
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
        search: { placeholder: 'ዘር ወይም ማዳበሪያ ይፈልጉ (ለምሳሌ፡ ጤፍ፣ ዩሪያ)...', btn: 'ፈልግ', all: 'ሁሉም' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ መስመር'
        },
        hero: {
            title: 'ዘሮች እና ማዳበሪያ',
            subtitle: 'ምርታማነትዎን በተረጋገጡ ዘሮች እና ማዳበሪያዎች ያሳድጉ። በቀጥታ ከአቅራቢዎች።',
            items: {
                analysis: 'የገበያ ትንተና',
                logistics: 'የሎጂስቲክስ ማዕከል',
                verify: 'የጥራት ማረጋገጫ'
            }
        },
        modal: {
            provenance: 'ብራንድ/ምንጭ',
            seller: 'አከፋፋይ',
            harvest: 'የሚያበቃበት ቀን',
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
        search: {
            placeholder: "Sanyii ykn Xaa'oo barbaadaa (fkn: Xaafii, Yuuriyaa)...",
            btn: 'Barbaadi',
            all: 'Hunda'
        },
        nav: {
            browse: 'Kutaalee Gabaa',
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota',
            seed: "Sanyii & Xaa'oo",
            biz: 'Daldala',
            help: 'Gargaarsa'
        },
        hero: {
            title: "SANYII & XAA'OO",
            subtitle: "Oomisha keessan sanyii filatamaa fi xaa'oon guddisaa. Dhiyeessitoota irraa.",
            items: {
                analysis: 'Xiinxala Gabaa',
                logistics: 'Giddugala Lojistikii',
                verify: 'Mirkaneessa Qulqullinaa'
            }
        },
        modal: {
            provenance: 'Madda',
            seller: 'Raabsaa',
            harvest: 'Guyyaa Itti Darbu',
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
        search: { placeholder: 'ዘርኢ ወይ ድማ ማዳበሪያ ድለይ (ንኣብነት፡ ጣፍ፣ ዩሪያ)...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: { browse: 'ምድባት ዞር', ship: 'ንሰደድ ድሉw', mach: 'ማሽናት', seed: 'ዘርኢን ማዳበሪያን', biz: 'ንግዲ', help: 'ሓገዝ' },
        hero: {
            title: 'ዘርኢን ማዳበሪያን',
            subtitle: 'ምህርትኹም ብዝተመረጸ ዘርኢን ማዳበሪያን ኣዕብዩ። ካብ መከፋፈልቲ።',
            items: {
                analysis: 'ትንተና ዕዳጋ',
                logistics: 'ማእከል ሎጂስቲክስ',
                verify: 'መረጋገጺ ፅሬት'
            }
        },
        modal: {
            provenance: 'መቦቆል',
            seller: 'መከፋፈሊ',
            harvest: 'ዝውዳኣሉ ዕለት',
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
interface AgriProduct {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    image_url: string;
    brand: string;
    certification: 'Certified' | 'Organic' | 'Standard';
    weight: string; // e.g. "50kg Bag"
    seller: string;
    location: string;
    expiry_year: number; // Used for "Freshness" logic
}

// --- PRODUCT DATA GENERATION (SEEDS & FERTILIZER) ---

const PROD_VOCAB: Record<string, Record<string, string>> = {
    // Categories
    'Teff Seeds': { en: 'Teff Seeds', am: 'የጤፍ ዘር', or: 'Sanyii Xaafii', ti: 'ዘርኢ ጣፍ' },
    'Wheat Seeds': { en: 'Wheat Seeds', am: 'የስንዴ ዘር', or: 'Sanyii Qamadii', ti: 'ዘርኢ ስርናይ' },
    'Maize Seeds': { en: 'Hybrid Maize', am: 'ምርጥ የቦቆሎ ዘር', or: 'Boqqolloo', ti: 'ዘርኢ ዕፋን' },
    'Coffee Seedlings': { en: 'Coffee Seedlings', am: 'የቡና ችግኝ', or: 'Biqiltuu Bunaa', ti: 'ተክል ቡን' },
    Fertilizer_Urea: { en: 'Urea Fertilizer', am: 'ዩሪያ ማዳበሪያ', or: "Xaa'oo Yuuriyaa", ti: 'ዩሪያ ማዳበሪያ' },
    Fertilizer_DAP: { en: 'DAP Fertilizer', am: 'DAP ማዳበሪያ', or: "Xaa'oo DAP", ti: 'DAP ማዳበሪያ' },
    Fertilizer_NPS: { en: 'NPS Fertilizer', am: 'NPS ማዳበሪያ', or: "Xaa'oo NPS", ti: 'NPS ማዳበሪያ' },
    'Organic Compost': { en: 'Organic Compost', am: 'የተፈጥሮ ማዳበሪያ', or: "Xaa'oo Uumamaa", ti: 'ባዮ ማዳበሪያ' },

    // Descriptions
    Desc_Seed: {
        en: 'High germination rate certified seeds. Disease resistant and high yield potential.',
        am: 'ከፍተኛ የመብቀል አቅም ያለው የተረጋገጠ ምርጥ ዘር። በሽታን የሚቋቋም እና ከፍተኛ ምርት የሚሰጥ።',
        or: 'Sanyii filatamaa oomisha guddaa kennuu fi dhibee dandamatu.',
        ti: 'ልዑል ምህርቲ ዝህብን ሕማም ዝከላከልን ዝተረጋገጸ ዘርኢ።'
    },
    Desc_Fertilizer: {
        en: 'Balanced granular fertilizer for enhanced crop growth and soil health.',
        am: 'ለሰብል እድገት እና ለአፈር ጤንነት የሚረዳ የተመጣጠነ ማዳበሪያ።',
        or: "Xaa'oo guddina midhaanii fi fayyaa biyyootiif tajaajilu.",
        ti: 'ንዕብየት ዝርኢን ጥዕና ሓመድን ዝሕግዝ ማዳበሪያ።'
    }
};

const CATEGORIES_EN = [
    'Teff Seeds',
    'Wheat Seeds',
    'Maize Seeds',
    'Coffee Seedlings',
    'Fertilizer_Urea',
    'Fertilizer_DAP',
    'Fertilizer_NPS',
    'Organic Compost'
];

const generateProducts = (lang: string): AgriProduct[] => {
    const brands = [
        'Ethio-Seed Ent.',
        'Pioneer',
        'Corteva',
        'Yara International',
        'OCP Group',
        'Ethiopian Soil Corp',
        'Oromia Seed'
    ];
    const locations = ['Addis Ababa', 'Adama', 'Bahir Dar', 'Hawassa', 'Jimma', 'Nekemte', 'Mekelle'];
    const sellers = [
        'Farmers Union',
        'Agro-Dealer Assoc',
        'Green Growth Inputs',
        'Horn of Africa Fert',
        'Rift Valley Seeds'
    ];

    const products: AgriProduct[] = [];

    // Helper to get image based on category
    const getCatergoryImage = (cat: string, index: number) => {
        const maps: Record<string, string[]> = {
            'Teff Seeds': [
                'https://images.unsplash.com/photo-1486328228599-85db4443971f?q=80&w=800&auto=format&fit=crop', // Grain texture
                'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop' // Grains
            ],
            'Wheat Seeds': [
                'https://images.unsplash.com/photo-1501430654243-c934cec2e1c0?q=80&w=800&auto=format&fit=crop', // Wheat field/seeds
                'https://images.unsplash.com/photo-1535241749838-299277b6305f?q=80&w=800&auto=format&fit=crop'
            ],
            'Maize Seeds': [
                'https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=800&auto=format&fit=crop', // Corn
                'https://images.unsplash.com/photo-1613728913344-245318d6e958?q=80&w=800&auto=format&fit=crop' // Corn seeds
            ],
            'Coffee Seedlings': [
                'https://images.unsplash.com/photo-1524350876685-2740593328f3?q=80&w=800&auto=format&fit=crop', // Plant seedling
                'https://images.unsplash.com/photo-1605218427368-35b861217e43?q=80&w=800&auto=format&fit=crop' // Coffee plant
            ],
            Fertilizer_Urea: [
                'https://images.unsplash.com/photo-1627920769842-68770a39d892?q=80&w=800&auto=format&fit=crop', // White granules
                'https://images.unsplash.com/photo-1585664811087-47f65f68a8ce?q=80&w=800&auto=format&fit=crop' // Sack
            ],
            Fertilizer_DAP: [
                'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=800&auto=format&fit=crop', // Brown granules
                'https://images.unsplash.com/photo-1595855709940-fa6eb66487e3?q=80&w=800&auto=format&fit=crop'
            ],
            Fertilizer_NPS: [
                'https://images.unsplash.com/photo-1615485925694-a03971939504?q=80&w=800&auto=format&fit=crop' // Mixed Fertilizer
            ],
            'Organic Compost': [
                'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=800&auto=format&fit=crop', // Soil
                'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop' // Hands with soil
            ]
        };

        // Fallback logic
        let list = maps[cat];
        if (!list) {
            list = maps['Fertilizer_Urea'];
        }

        return list[index % list.length];
    };

    // Generate 100+ products
    for (let i = 0; i < 105; i++) {
        const catKey = CATEGORIES_EN[i % CATEGORIES_EN.length]; // English Key
        const brand = brands[i % brands.length];

        // --- TRANSLATION LOGIC ---
        const translatedCat = PROD_VOCAB[catKey]?.[lang] || PROD_VOCAB[catKey]?.['en'] || catKey;

        // Construct Name based on Language
        let weightLabel = '';
        const weightVal = Math.random() > 0.5 ? 50 : 100;

        if (lang === 'en') weightLabel = `${weightVal}kg Bag`;
        else if (lang === 'am') weightLabel = `${weightVal} ኪ.ግ`;
        else weightLabel = `${weightVal}kg`;

        const name = `${brand} ${translatedCat}`;

        // Select Description Template
        let descTemplate = PROD_VOCAB['Desc_Seed'][lang];
        if (catKey.includes('Fertilizer') || catKey.includes('Compost')) {
            descTemplate = PROD_VOCAB['Desc_Fertilizer'][lang];
        }

        products.push({
            id: `SEED-${4000 + i}`,
            name: name,
            category: translatedCat,
            price: Math.floor(Math.random() * 5000) + 1500, // Price range 1500 - 6500 ETB
            description: descTemplate,
            image_url: getCatergoryImage(catKey, i),
            brand: brand,
            certification: Math.random() > 0.2 ? 'Certified' : 'Standard',
            weight: weightLabel,
            seller: sellers[i % sellers.length],
            location: locations[i % locations.length],
            expiry_year: 2026 + Math.floor(Math.random() * 2)
        });
    }

    return products;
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
export default function SeedsFertilizerPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCatOpen, setCatOpen] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    // State for Products and Tabs
    const [products, setProducts] = useState<AgriProduct[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<AgriProduct | null>(null);
    const [activeTab, setActiveTab] = useState('All');

    // Regenerate products when language changes
    useEffect(() => {
        setProducts(generateProducts(lang));
        setActiveTab('All'); // Reset tab on lang change to avoid mismatch
    }, [lang]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Unique Categories for Tabs (Dynamic based on Lang)
    const currentCategories = Array.from(new Set(products.map((m) => m.category)));

    const filteredProducts = products.filter((m) => {
        const lowerQuery = searchQuery.toLowerCase();

        // Search matches name, category, or brand in the current language
        const matchesSearch =
            m.name.toLowerCase().includes(lowerQuery) ||
            m.category.toLowerCase().includes(lowerQuery) ||
            m.brand.toLowerCase().includes(lowerQuery);

        const matchesTab = activeTab === 'All' || m.category === activeTab;

        return matchesSearch && matchesTab;
    });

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
                            <Link href='/machinery-tools' className='transition hover:text-white'>
                                {t.nav.mach}
                            </Link>
                            <Link
                                href='/seeds-fertilizer'
                                className='border-b-2 border-[#4CAF50] pb-1 text-white hover:text-[#4CAF50]'>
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
                        <Sprout className='text-[#4CAF50]' size={32} />
                        <h1 className='text-3xl font-black tracking-tighter uppercase'>{t.hero.title}</h1>
                    </div>
                    <p className='pl-10 text-green-100 opacity-80'>{t.hero.subtitle}</p>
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
                            {t.search.all}
                        </button>
                        {currentCategories.sort().map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`shrink-0 rounded-full px-6 py-2 text-xs font-bold whitespace-nowrap uppercase transition-all ${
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
                        Showing {filteredProducts.length} items for "{searchQuery || t.search.all}" in{' '}
                        <span className='text-[#4CAF50]'>{activeTab === 'All' ? t.search.all : activeTab}</span>
                    </div>
                    <div className='text-xs font-black tracking-widest text-gray-400 uppercase'>Sort by: Relevance</div>
                </div>

                <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'>
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            onClick={() => setSelectedProduct(product)}
                            className='group relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(26,46,33,0.2)]'>
                            <div className='relative h-48 w-full bg-gray-200'>
                                <Image
                                    src={product.image_url}
                                    alt={product.name}
                                    fill
                                    className='object-cover transition-transform group-hover:scale-110'
                                    unoptimized={true}
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/40 to-transparent' />
                                <div
                                    className={`absolute top-2 right-2 flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold text-white shadow-md ${product.certification === 'Certified' ? 'bg-[#4CAF50]' : 'bg-blue-500'}`}>
                                    {product.certification === 'Certified' ? (
                                        <CheckCircle2 size={10} />
                                    ) : (
                                        <ShieldCheck size={10} />
                                    )}
                                    {product.certification.toUpperCase()}
                                </div>
                            </div>
                            <div className='p-4'>
                                <div className='mb-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                    {product.brand}
                                </div>
                                <h3 className='line-clamp-2 min-h-[40px] text-sm font-bold text-gray-800 transition-colors group-hover:text-[#4CAF50]'>
                                    {product.name}
                                </h3>
                                <div className='mt-3 flex items-baseline justify-between'>
                                    <p className='font-black text-[#1a2e21]'>{product.price.toLocaleString()} ETB</p>
                                </div>
                                <div className='mt-2 flex items-center justify-between border-t border-gray-100 pt-2 text-[10px] tracking-wider text-gray-400 uppercase'>
                                    <div className='flex items-center gap-1'>
                                        <MapPin size={10} />
                                        {product.location}
                                    </div>
                                    <div className='flex items-center gap-1 font-bold text-gray-500'>
                                        <Leaf size={10} />
                                        {product.weight}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className='col-span-full py-20 text-center text-gray-400'>
                            <Sprout size={48} className='mx-auto mb-4 opacity-20' />
                            <p className='text-xl font-bold'>No seeds or fertilizer found for "{searchQuery}"</p>
                            <p className='text-sm'>Try adjusting the filters.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL VIEW */}
            {selectedProduct && (
                <div className='fixed inset-0 z-[200] flex items-center justify-center p-4'>
                    <div
                        className='absolute inset-0 bg-black/70 backdrop-blur-sm'
                        onClick={() => setSelectedProduct(null)}
                    />
                    <div className='relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:flex-row'>
                        <button
                            onClick={() => setSelectedProduct(null)}
                            className='absolute top-4 right-4 z-10 rounded-full bg-white/50 p-2 text-gray-800 transition hover:bg-white'>
                            <X size={20} />
                        </button>
                        <div className='relative h-64 w-full md:h-auto md:w-1/2'>
                            <Image
                                src={selectedProduct.image_url}
                                alt={selectedProduct.name}
                                fill
                                unoptimized={true}
                                className='object-cover'
                            />
                        </div>
                        <div className='flex flex-col justify-between p-8 md:w-1/2'>
                            <div>
                                <div className='flex items-center gap-2'>
                                    <span className='rounded bg-gray-100 px-2 py-1 text-xs font-black tracking-widest text-[#4CAF50] uppercase'>
                                        {selectedProduct.category}
                                    </span>
                                    <span className='text-[10px] font-bold text-gray-400 uppercase'>
                                        ID: {selectedProduct.id}
                                    </span>
                                </div>

                                <h2 className='mt-2 text-3xl font-bold text-gray-900'>{selectedProduct.name}</h2>
                                <p className='mt-2 text-2xl font-black text-[#1a2e21]'>
                                    {selectedProduct.price.toLocaleString()} ETB
                                    <span className='ml-2 text-xs text-gray-400'>/ {selectedProduct.weight}</span>
                                </p>

                                <p className='mt-4 text-sm leading-relaxed text-gray-600'>
                                    {selectedProduct.description}
                                </p>

                                <div className='mt-6 grid grid-cols-2 gap-4'>
                                    <div className='rounded-lg bg-gray-50 p-3'>
                                        <p className='text-[10px] font-bold text-gray-400 uppercase'>
                                            {t.modal.provenance}
                                        </p>
                                        <p className='text-sm font-bold text-gray-800'>{selectedProduct.brand}</p>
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
                                        <p className='text-sm font-bold text-gray-800'>{selectedProduct.expiry_year}</p>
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
                            Need advice on seed variety?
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
                            Report quality issues.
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
