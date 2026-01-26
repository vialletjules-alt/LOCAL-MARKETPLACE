'use client';

import React, { useEffect, useState } from 'react';

import {
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    Box,
    CheckCircle2,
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
    Linkedin,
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
    Star,
    ThermometerSun,
    Truck,
    Twitter,
    User,
    Zap
} from 'lucide-react';

/**
 * AGRI-GEBEYA GLOBAL MARKETPLACE PRO
 * Version: 2.2.4 - TypeScript & ESLint Critical Fixes
 */

// --- TRANSLATION ENGINE ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search', all: 'All' },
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
        },
        cat: {
            title: 'Browse Popular Categories',
            sub: 'FOCUS ON YOUR SOURCING',
            view: 'View All Categories'
        },
        market: {
            pulse: 'Live Market Pulse',
            title: 'Real-Time Market',
            title_2: 'Intelligence & Analysis',
            desc: '',
            download: 'Download Full Report',
            prices: 'ECX Prices',
            vol: 'Volume 24/25',
            volatility: 'Volatility',
            source: 'Observation Source',
            currency: 'Currency Stability',
            stable: 'Stable',
            change: '1 Year Change'
        },
        prod: {
            title: 'Featured Products',
            verif: 'Verified Local Harvests',
            view: 'View All Products',
            quick: 'QUICK VIEW',
            stock: 'In Stock',
            min: 'Min Order'
        },
        logistics: {
            title: 'Logistics & Fret',
            title_2: 'Command Hub',
            farm: 'Farm Collection Address',
            vol: 'Volume / Weight (Tons)',
            req: 'Specific Requirements',
            search: 'Search Available Carriers',
            est: 'Estimated Response Time: 45 Minutes',
            move: 'Moving Your',
            move_2: 'Harvest,',
            move_3: 'Faster.',
            desc: 'Automated logistics matching between producers and verified transporters.',
            verify_c: 'Verified Carriers',
            load: 'Load Protection'
        },
        tech: {
            scale: 'Scale Your Production',
            title: 'Technology &',
            title_2: 'Innovation Marketplace',
            sub: 'Bridging the gap between raw harvest and processed value',
            explore: 'Explore Catalogue'
        },
        rent: {
            title: 'Heavy Equipment',
            title_2: 'Rental & Sales',
            desc: 'Find used tractors, harvesters, and specialized agri-tools near you.',
            btn: 'Start Searching',
            cond_1: 'Verified Condition',
            cond_2: 'Hour-based Rental',
            cond_3: 'Mobile Maintenance'
        },
        alert: {
            title: 'National Crop Surveillance',
            sub: 'Critical Pathogen & Pest Alerts',
            bulletin: 'Emergency Field Bulletins',
            live: 'Live Updates',
            report: 'Report New Outbreak',
            map: 'Crisis Heatmap',
            remediation: 'Remédiation Protocol',
            download: 'Download Handbook'
        },
        footer: {
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'Subscribe Pulse',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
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
            promo_title: 'SMART SOURCING',
            promo_title_2: 'TRANSPARENT TRADE',
            explore: 'ምርቶችን ያስሱ',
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
        },
        cat: { title: 'ታዋቂ ምድቦችን ያስሱ', sub: 'ለቢዝነስ የሚሆን ዘርፍ ተኮር አቅርቦት', view: 'ሁሉንም ምድቦች ይመልከቱ' },
        market: {
            pulse: 'የቀጥታ ገበያ',
            title: 'የእውነተኛ ጊዜ',
            title_2: 'የገበያ መረጃ እና ትንታኔ',
            desc: '',
            download: 'ሙሉ ሪፖርት',
            prices: 'ዋጋዎች',
            vol: 'መጠን',
            volatility: 'ተለዋዋጭነት',
            source: 'የመረጃ ምንጭ',
            currency: 'የምንዛሬ ሁኔታ',
            stable: 'የተረጋጋ',
            change: '24ሰ ለውጥ'
        },
        prod: {
            title: 'ተለይተው የቀረቡ ምርቶች',
            verif: 'የተረጋገጡ ምርቶች',
            view: 'ሁሉንም ምርቶች ይመልከቱ',
            quick: 'በፍጥነት ይመልከቱ',
            stock: 'በመጋዘን አለ',
            min: 'ዝቅተኛ ትዕዛዝ'
        },
        logistics: {
            title: 'ሎጅስቲክስ እና',
            title_2: 'የጭነት መቆጣጠሪያ',
            farm: 'የእርሻ መሰብሰቢያ አድራሻ',
            vol: 'መጠን / ክብደት (ቶን)',
            req: 'ልዩ መስፈርቶች',
            search: 'ተሽከርካሪዎችን ይፈልጉ',
            est: 'ግምታዊ ምላሽ ጊዜ: 45 ደቂቃዎች',
            move: 'ምርትዎን እያጓጓዙ ነው፣',
            move_2: 'በፍጥነት።',
            move_3: '',
            desc: 'በአምራቾች እና በተረጋገጡ አጓጓዦች መካከል አውቶማቲክ የሎጅስቲክስ ትስስር።',
            verify_c: 'የተረጋገጡ አጓጓዦች',
            load: 'የጭነት ጥበቃ'
        },
        tech: {
            scale: 'ምርትዎን ያሳድጉ',
            title: 'የቴክኖሎጂ እና',
            title_2: 'ፈጠራ ገበያ',
            sub: 'በጥሬ ምርት እና እሴት በተጨመረበት መካከል ያለውን ክፍተት መድፈን',
            explore: 'ካታሎግ ያስሱ'
        },
        rent: {
            title: 'ከባድ መሳሪያዎች',
            title_2: 'ኪራይ እና ሽያጭ',
            desc: 'ያገለገሉ ትራክተሮች፣ እና ልዩ የግብርና መሳሪያዎችን በአቅራቢያዎ ያግኙ።',
            btn: 'ፍለጋ ይጀምሩ',
            cond_1: 'የተረጋገጠ ሁኔታ',
            cond_2: 'በሰዓት ኪራይ',
            cond_3: 'የጥገና አገልግሎት'
        },
        alert: {
            title: 'ብሔራዊ የሰብል ቁጥጥር',
            sub: 'ወሳኝ የተባይ ማስጠንቀቂያዎች',
            bulletin: 'የአስቸኳይ ጊዜ መግለጫዎች',
            live: 'የቀጥታ መረጃ',
            report: 'አዲስ ወረርሽኝ ያሳውቁ',
            map: 'የአደጋ ካርታ',
            remediation: 'የመፍትሄ ፕሮቶኮል',
            download: 'መመሪያ አውርድ'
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
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota & Meeshaalee',
            seed: "Sanyii & Xaa'oo",
            biz: 'Daldala & Oduu',
            help: 'Sarara Gargaarsaa'
        },
        hero: {
            shortcuts: 'Karaa Gabaa',
            promo_title: 'SMART SOURCING',
            promo_title_2: 'TRANSPARENT TRADE',
            explore: "Omisha Sakatta'aa",
            items: {
                analysis: 'Xiinxala Gabaa',
                logistics: 'Lojistikii',
                verify: 'Qulqullina Mirkaneessuu',
                discover: 'Maashinoota Haaraa',
                seed: 'Gabaa Sanyii'
            }
        },
        dash: {
            kyc: "Daldala Mirkanaa'e",
            trust: 'Qabxii Amanamummaa',
            docs: 'Sanadoota',
            pending: 'Eeyyama Eegaa Jira',
            storage: 'Kuusaa Tilmaamame',
            listings: 'Tarreeffama',
            loc: 'Bakka Guddaa',
            manage: 'Daldala Bulchuu',
            logout: "Ba'i",
            tonnes: 'Toonii',
            prods: 'Omisha'
        },
        cat: {
            title: 'Kutaalee Beekamoo',
            sub: 'Maddisiisa daldalaa sekteera irratti xiyyeeffate',
            view: 'Kutaalee Hunda'
        },
        market: {
            pulse: 'Haala Gabaa',
            title: 'Odeeffannoo Gabaa &',
            title_2: 'Xiinxala Yeroo',
            desc: '',
            download: 'Gabaasa Buufadhaa',
            prices: 'Gatiiyyummaa',
            vol: "Baay'ina",
            volatility: 'Jijjiirama',
            source: 'Madda',
            currency: 'Dhaabbachuu Sharafaa',
            stable: 'Dhaabbataa',
            change: 'Jijjiirama 24s'
        },
        prod: {
            title: 'Omishaalee Filataman',
            verif: "Omisha Mirkanaa'e",
            view: 'Omisha Hunda',
            quick: 'ILAALCHA ARIIFATA',
            stock: 'Kuusaa Keessa',
            min: 'Ajaja Xiqqaa'
        },
        logistics: {
            title: "Wiirtuu To'annoo",
            title_2: "Lojistikii & Fe'umsaa",
            farm: 'Teessoo Walitti Qabamaa',
            vol: "Baay'ina / Ulfaatina",
            req: 'Ulaagaalee Addaa',
            search: 'Geejjibaa Barbaadi',
            est: 'Deebii: Daqiiqaa 45',
            move: 'Omisha Keessan',
            move_2: 'Geessaa Jira,',
            move_3: 'Dafnee.',
            desc: 'Walsimsiisa lojistikii oomishuu fi geejjibsiistota gidduutti.',
            verify_c: 'Geejjibsiistota',
            load: "Eegumsa Fe'umsaa"
        },
        tech: {
            scale: 'Omisha Guddisaa',
            title: 'Gabaa Teeknooloojii',
            title_2: '& Kalaqaa',
            sub: 'Adda addummaa oomisha dheedhii fi gatii daballame gidduu jiru dhiphisuu',
            explore: 'Kaataalogii Ilaalaa'
        },
        rent: {
            title: 'Meeshaalee Gurguddaa',
            title_2: 'Kireessuu & Gurgurtaa',
            desc: 'Tiraaktara fi meeshaalee qonnaa naannoo keessanitti argadhaa.',
            btn: 'Barbaaduu Jalqabaa',
            cond_1: "Haala Mirkanaa'e",
            cond_2: "Kireessuu Sa'aatiin",
            cond_3: "Suphaa Socho'aa"
        },
        alert: {
            title: "To'annoo Midhaan",
            sub: 'Akeekkachiisa Dhibee',
            bulletin: 'Beeksisa Hatattamaa',
            live: 'Odeeffannoo Haaraa',
            report: 'Dhibee Gabaasaa',
            map: 'Kaartaa Balaa',
            remediation: 'Pirootokoolii',
            download: 'Qajeelfama Buufadhaa'
        },
        footer: {
            stay: 'Odeeffannoo Argadhaa',
            sub_text: 'Ogeeyyii qonnaa 50,000+ odeeffannoo gabaa torbanii argatanitti makamaa.',
            btn: "Mallattoo Galmaa'aa",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡን፣ እኽሊ፣ ቅባእ እኽሊ ድለይ...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: {
            browse: 'ምድባት ዞር',
            ship: 'ንሰደድ ድሉw',
            mach: 'ማሽናትን መሳርሒን',
            seed: 'ዘርእን ድኽዒን',
            biz: 'ንግድን ዜናን',
            help: 'ናይ ሓረስቶት ሓገዝ'
        },
        hero: {
            shortcuts: 'ናይ ዕዳጋ አማራጺ',
            promo_title: 'SMART SOURCING',
            promo_title_2: 'TRANSPARENT TRADE',
            explore: 'ምህርቲ ዞር',
            items: {
                analysis: 'ናይ ዕዳጋ ትንተና',
                logistics: 'ሎጂስቲክስ',
                verify: 'ጽሬት ምክትታል',
                discover: 'ሓዳስ ማሽናት ርከብ',
                seed: 'ናይ ዘርኢ ዕዳጋ'
            }
        },
        dash: {
            kyc: 'ዝተረጋገጸ ንግዲ',
            trust: 'ናይ እምነት ነጥቢ',
            docs: 'ሰነዶች',
            pending: '2 ምጽዳቅ ይጽበ',
            storage: 'ግምታዊ መኽዘን',
            listings: 'ንጡፍ ዝርዝር',
            loc: 'ዋና ቦታ',
            manage: 'ንግዲ ኣመሓድር',
            logout: 'ወጻኢ',
            tonnes: 'ቶን',
            prods: 'ምርቶች'
        },
        cat: { title: 'ብምድብ ድለይ', sub: 'ንግዲ ተኮር ቀረብ ንቢዝነስ', view: 'ኩሉ ምድባት ርአ' },
        market: {
            pulse: 'ናይ ቀጥታ ዕዳጋ',
            title: 'ናይ ዕዳጋ ሓበሬታ',
            title_2: 'ን ትንታነን',
            desc: '',
            download: 'ሪፖርት ኣውርድ',
            prices: 'ዋጋታት',
            vol: 'መጠን',
            volatility: 'ተለዋዋጥነት',
            source: 'ምንጪ',
            currency: 'ረጋእ ሸርፊ',
            stable: 'ረጋእ',
            change: '24ሰ ለውጢ'
        },
        prod: {
            title: 'ዝተመርጹ ፍርያት',
            verif: 'ዝተረጋገጸ ምህርቲ',
            view: 'ኩሉ ፍርያት ርአ',
            quick: 'ብቅልጡፍ ርአ',
            stock: 'ኣብ መኽዘን ኣሎ',
            min: 'ዝተሓተ ትእዛዝ'
        },
        logistics: {
            title: 'ሎጂስቲክስ ማእከል',
            title_2: 'ን መጓዓዝያን',
            farm: 'ናይ ምእካብ አድራሻ',
            vol: 'መጠን / ክብደት (ቶን)',
            req: 'ፍሉይ ጠለብ',
            search: 'መጓዓዝያ ድለይ',
            est: 'ግምታዊ ግዜ: 45 ደቃይቅ',
            move: 'ምህርትኻ',
            move_2: 'ነጓዓዓዝ,',
            move_3: 'ብቅልጡፍ።',
            desc: 'ኣብ መንጎ ኣፍረይቲን መጓዓዝቲን ዘሎ ሎጂስቲክስ ምትእስሳር።',
            verify_c: 'ዝተረጋገጹ',
            load: 'ድሕንነት ጽዕነት'
        },
        tech: {
            scale: 'ምህርቲ ኣዕቢ',
            title: 'ቴክኖሎጂ ን',
            title_2: 'ምዕባለን ዕዳጋ',
            sub: 'ጥረ ምህርቲ ናብ ተሰናዲኡ ምቅይያር',
            explore: 'ካታሎግ ርአ'
        },
        rent: {
            title: 'መካይን ኪራይ',
            title_2: 'ን መሸጣን',
            desc: 'ትራክተራት፣ መውቃዕቲን ካልኦት ማሽናትን ድለይ። ወጪ ንምቅናስ።',
            btn: 'ድለይ',
            cond_1: 'ዝተረጋገጸ',
            cond_2: 'ኪራይ ብሰዓት',
            cond_3: 'ጽገና'
        },
        alert: {
            title: 'ቁጽጽር ዘርኢ',
            sub: 'ናይ ሕማም መጠንቀቕታ',
            bulletin: 'ህጹጽ ዜና',
            live: 'ቀጥታ',
            report: 'ሓድሽ ለበዳ',
            map: 'ናይ ሓደጋ ካርታ',
            remediation: 'ፕሮቶኮል',
            download: 'መምርሒ ኣውርድ'
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: 'ሳምንታዊ ዜና ንዝረኽቡ 50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል ኣገልግሎት'
        }
    }
};

// --- TYPES & INTERFACES ---
interface Product {
    id: string;
    name: string;
    grade: string;
    price: number;
    unit: string;
    stock: number;
    origin: string;
    category: string;
    verified: boolean;
    image?: string;
}

interface Category {
    id: string;
    name: string;
    icon: React.ReactNode;
    count: number;
    img: string;
}

interface MarketAlert {
    id: string;
    type: string;
    severity: 'Low' | 'Medium' | 'Critical';
    area: string[];
    message: string;
    date: string;
}

// --- CONSTANTS ---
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

const HERO_TEA_IMG =
    'https://images.unsplash.com/photo-1576487239274-1234909c061e?q=80&w=2000&auto=format&fit=crop&alt=Hyper%20Realistic%20Ethiopian%20Tea%20Field';

// --- SUB-COMPONENTS ---

interface TopBarProps {
    lang: string;
    setLang: (lang: string) => void;
    t: any;
}

const TopBar = ({ lang, setLang, t }: TopBarProps) => {
    // FIX: Déclaration explicite des variables pour éviter les erreurs "Cannot find name"
    const getLangClass = (targetLang: string) => {
        const baseClass = 'transition hover:opacity-100';
        const activeClass = 'font-black text-[#4CAF50] underline';
        const inactiveClass = 'opacity-70';

        // FIX: Utilisation de Template Literals standard (backticks) au lieu de jQuery ou syntaxe incorrecte
        return lang === targetLang ? `${activeClass} ${baseClass}` : `${inactiveClass} ${baseClass}`;
    };

    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
            <div className='mx-auto flex max-w-[1440px] items-center justify-between'>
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
                    <a href='#' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
                        <Phone size={12} className='text-[#4CAF50]' /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

const CategoryCard = ({
    name,
    count,
    unitText,
    img
}: {
    name: string;
    count: number;
    unitText: string;
    img: string;
}) => (
    <div className='group relative flex h-64 transform cursor-pointer flex-col items-center justify-end overflow-hidden rounded-xl border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'>
        <img
            src={img}
            alt={name}
            className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent'></div>
        <div className='relative z-10 text-center'>
            <h4 className='text-xl font-black tracking-tight text-white uppercase'>{name}</h4>
            <p className='mt-1 text-[10px] font-bold text-[#4CAF50] uppercase'>
                {count} {unitText}
            </p>
        </div>
    </div>
);

const ProductItem = ({ product, t }: { product: Product; t: any }) => (
    <div className='group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-500 hover:shadow-2xl'>
        <div className='relative flex h-56 items-center justify-center overflow-hidden border-b bg-gray-100'>
            <div className='relative flex h-full w-full items-center justify-center'>
                <div className='flex h-40 w-40 rotate-12 items-center justify-center border-2 border-dashed border-gray-300 transition-transform duration-700 group-hover:rotate-0'>
                    <span className='text-4xl font-black text-gray-300'>X</span>
                </div>
            </div>
            <div className='absolute top-4 left-4 flex flex-col gap-2'>
                <span className='rounded-md bg-white/90 px-2 py-1 text-[9px] font-black tracking-widest text-gray-800 uppercase shadow-sm backdrop-blur'>
                    {product.category}
                </span>
                {product.verified && (
                    <span className='flex items-center gap-1 rounded-md bg-[#4CAF50] px-2 py-1 text-[9px] font-black tracking-widest text-white uppercase shadow-lg'>
                        <ShieldCheck size={10} /> {t.prod.verif}
                    </span>
                )}
            </div>
            <div className='absolute top-4 right-4 flex translate-x-12 flex-col gap-2 transition-transform duration-300 group-hover:translate-x-0'>
                <button className='rounded-full bg-white p-2 text-gray-400 shadow-lg transition-colors hover:text-red-500'>
                    <Heart size={16} />
                </button>
                <button className='rounded-full bg-white p-2 text-gray-400 shadow-lg transition-colors hover:text-blue-500'>
                    <Share2 size={16} />
                </button>
            </div>
            <div className='absolute right-0 bottom-0 left-0 translate-y-full bg-gradient-to-t from-black/20 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0'>
                <button className='w-full rounded-lg bg-white py-2 text-xs font-black text-gray-900 shadow-xl transition hover:bg-[#4CAF50] hover:text-white'>
                    {t.prod.quick}
                </button>
            </div>
        </div>
        <div className='space-y-3 p-5'>
            <div className='flex items-start justify-between'>
                <h4 className='text-lg leading-tight font-black text-gray-800 transition-colors group-hover:text-[#4CAF50]'>
                    {product.name}
                </h4>
                <div className='flex items-center gap-0.5 text-yellow-500'>
                    <Star size={12} fill='currentColor' />
                    <span className='text-[10px] font-bold text-gray-600'>4.9</span>
                </div>
            </div>
            <p className='flex items-center gap-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase'>
                <MapPin size={12} /> {product.origin}
            </p>
            <div className='flex items-end justify-between border-t border-dashed border-gray-200 pt-3'>
                <div className='space-y-0.5'>
                    <p className='text-[10px] leading-none font-black text-gray-400 uppercase'>
                        Price / {product.unit}
                    </p>
                    <div className='flex items-baseline gap-1'>
                        <p className='text-2xl leading-none font-black text-gray-900'>${product.price}</p>
                        <span className='text-xs font-bold text-gray-400'>{product.unit === 'kg' ? '/kg' : ''}</span>
                    </div>
                </div>
                <button className='transform rounded-xl bg-[#1a2e21] p-3 text-white shadow-lg shadow-black/10 transition-all hover:bg-[#4CAF50] active:scale-95'>
                    <ShoppingCart size={20} />
                </button>
            </div>
            <div className='flex items-center justify-between pt-2'>
                <div className='flex items-center gap-2'>
                    <div className='h-1.5 w-1.5 animate-pulse rounded-full bg-green-500'></div>
                    <span className='text-[9px] font-black tracking-tighter text-gray-400 uppercase'>
                        {t.prod.stock}: {product.stock} Units
                    </span>
                </div>
                <span className='text-[9px] font-black tracking-tighter text-[#4CAF50] uppercase'>
                    {t.prod.min}: 50kg
                </span>
            </div>
        </div>
    </div>
);

// --- MAIN MARKETPLACE COMPONENT ---

const AgroMarketplace = () => {
    // State Management
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];

    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCatOpen, setCatOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showDashLogin, setShowDashLogin] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    // New State for Market Intelligence Tab
    const [marketTab, setMarketTab] = useState<'prices' | 'volume'>('prices');

    // Sticky Header Effect
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Function to handle report download
    const handleDownloadReport = () => {
        alert('Generating Full Market Intelligence Report PDF (All Data Compiled)...');
    };

    // Data Mockups
    const categories: Category[] = [
        { id: '1', name: 'Coffee', icon: <Sprout />, count: 450, img: BROWSE_IMAGES.coffee },
        { id: '2', name: 'Oilseeds', icon: <Sprout />, count: 230, img: BROWSE_IMAGES.oilseeds },
        { id: '3', name: 'Pulses', icon: <Sprout />, count: 180, img: BROWSE_IMAGES.pulses },
        { id: '4', name: 'Grains', icon: <Sprout />, count: 890, img: BROWSE_IMAGES.grains },
        { id: '5', name: 'Fresh Vegetables', icon: <Sprout />, count: 1200, img: BROWSE_IMAGES.veg },
        { id: '6', name: 'Fruits, Berries & Nuts', icon: <Sprout />, count: 540, img: BROWSE_IMAGES.fruit },
        { id: '7', name: 'Herbs & Spices', icon: <Sprout />, count: 320, img: BROWSE_IMAGES.herbs },
        { id: '8', name: 'Flour & Baking', icon: <Sprout />, count: 210, img: BROWSE_IMAGES.flour }
    ];

    const products: Product[] = [
        {
            id: 'p1',
            name: 'Organic Coffee Beans',
            grade: 'Grade 1',
            price: 15.99,
            unit: 'bag',
            stock: 120,
            origin: 'Yirgacheffe',
            category: 'Coffee',
            verified: true
        },
        {
            id: 'p2',
            name: 'Extra Virgin Olive Oil',
            grade: 'Cold Pressed',
            price: 22.5,
            unit: 'bottle',
            stock: 85,
            origin: 'Oromia',
            category: 'Oilseeds',
            verified: true
        },
        {
            id: 'p3',
            name: 'Lentils (5kg)',
            grade: 'Premium',
            price: 8.75,
            unit: 'bag',
            stock: 240,
            origin: 'Gojjam',
            category: 'Pulses',
            verified: false
        },
        {
            id: 'p4',
            name: 'Fresh Organic Apples',
            grade: 'Fuji',
            price: 4.2,
            unit: 'kg',
            stock: 500,
            origin: 'Addis Ouest',
            category: 'Fruits',
            verified: true
        }
    ];

    const marketAlerts: MarketAlert[] = [
        {
            id: 'a1',
            type: 'Pest Control',
            severity: 'Critical',
            area: ['Jimma', 'Kaffa'],
            message: 'Coffee Rust detected in the South-Western zones.',
            date: '2026-01-02'
        },
        {
            id: 'a2',
            type: 'Price Surge',
            severity: 'Medium',
            area: ['Addis Market'],
            message: 'Teff prices increased by 5.2% this morning.',
            date: '2026-01-02'
        }
    ];

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* 1. HEADER & NAVIGATION */}
            <TopBar lang={lang} setLang={setLang} t={t} />
            {/* FIX: Correction des template literals dans className */}
            <header
                className={`sticky top-0 z-[100] transition-all duration-500 ${isScrolled ? 'bg-white py-2 shadow-2xl' : 'bg-[#1a2e21] py-5'}`}>
                <div className='mx-auto flex max-w-[1440px] items-center gap-10 px-6'>
                    <div className='flex items-center gap-3'>
                        <div
                            // FIX: Suppression des $ et utilisation de ${}
                            className={`rounded-xl p-2 transition-all ${isScrolled ? 'bg-[#1a2e21] text-white' : 'bg-white text-[#1a2e21]'}`}>
                            <Factory size={28} />
                        </div>
                        <div className='flex flex-col'>
                            <span
                                // FIX: Nettoyage des erreurs de ponctuation dans className
                                className={`text-2xl leading-none font-[900] tracking-tighter transition-colors ${isScrolled ? 'text-[#1a2e21]' : 'text-white'}`}>
                                AGROSPACE
                            </span>
                            <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Ethiopian Marketplace
                            </span>
                        </div>
                    </div>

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
                            <button
                                onClick={() => setShowLogin(!showLogin)}
                                // FIX: Correction syntaxe complexe du bouton Login
                                className={`group relative flex items-center gap-2 overflow-hidden rounded-xl bg-white p-3 px-6 text-xs font-black tracking-widest text-[#1a2e21] uppercase shadow-[0_0_20px_#4CAF50] transition-all hover:scale-105 hover:shadow-[0_0_40px_#4CAF50] active:scale-95`}>
                                <LogIn size={18} className='transition group-hover:translate-x-1' />
                                LOGIN
                                {showLogin && (
                                    <div className='animate-in fade-in slide-in-from-top-2 absolute top-full right-0 left-0 mt-2 rounded-xl border border-green-100 bg-white p-4 shadow-2xl'>
                                        <p className='mb-2 text-[10px] tracking-normal text-gray-500 normal-case'>
                                            Select Account Type:
                                        </p>
                                        <a
                                            href='#login'
                                            className='mb-2 block rounded-lg bg-[#1a2e21] p-2 text-center text-white hover:bg-[#4CAF50]'>
                                            Producer
                                        </a>
                                        <a
                                            href='#login'
                                            className='block rounded-lg bg-gray-100 p-2 text-center text-gray-900 hover:bg-[#4CAF50] hover:text-white'>
                                            Buyer
                                        </a>
                                    </div>
                                )}
                            </button>
                        </div>

                        <div className='flex h-10 items-center gap-4 border-l border-white/10 pl-6'>
                            <a
                                href='#alert'
                                // FIX: Correction interpolation conditionnelle
                                className={`relative transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <Bell size={24} strokeWidth={2.5} />
                                <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-red-500 text-[9px] font-bold text-white'>
                                    !
                                </span>
                            </a>
                            <a
                                href='#cart'
                                className={`relative transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                                <ShoppingCart size={24} strokeWidth={2.5} />
                                <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1a2e21] bg-[#4CAF50] text-[9px] font-bold text-white'>
                                    12
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Navigation Categories Strip */}
                <div className={`mt-4 border-t border-white/10 transition-all ${isScrolled ? 'hidden' : 'block'}`}>
                    <div className='mx-auto flex max-w-[1440px] items-start gap-10 px-6 py-3'>
                        <div
                            className='relative'
                            onMouseEnter={() => setCatOpen(true)}
                            onMouseLeave={() => setCatOpen(false)}>
                            <button className='flex items-center gap-3 rounded-lg bg-[#4CAF50] px-6 py-2 text-xs font-black text-white uppercase'>
                                <Menu size={16} /> {t.nav.browse}
                            </button>

                            {/* Dropdown Menu */}
                            {isCatOpen && (
                                <div className='animate-in fade-in slide-in-from-top-2 absolute top-full left-0 z-[200] mt-2 grid w-[600px] grid-cols-2 gap-4 rounded-2xl border border-green-100 bg-white p-6 shadow-2xl'>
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
                            <a
                                href='#logistics-future'
                                className='border-b-2 border-[#4CAF50] pb-1 text-white hover:text-[#4CAF50]'>
                                {t.nav.ship}
                            </a>
                            <a href='#machinery-future' className='transition hover:text-white'>
                                {t.nav.mach}
                            </a>
                            <a href='#seeds-future' className='transition hover:text-white'>
                                {t.nav.seed}
                            </a>
                            <a href='#news-future' className='transition hover:text-white'>
                                {t.nav.biz}
                            </a>
                            <a href='#help-future' className='text-[#4CAF50] transition hover:text-white'>
                                {t.nav.help}
                            </a>
                        </nav>
                    </div>
                </div>
            </header>

            {/* HERO SECTION / PROMOTIONS */}
            <section className='relative overflow-hidden border-b bg-white'>
                <div className='mx-auto grid h-[500px] max-w-[1440px] grid-cols-12'>
                    <div className='col-span-3 border-r bg-slate-50 p-6'>
                        <div className='space-y-4'>
                            <h3 className='mb-6 text-sm font-black tracking-widest text-gray-400 uppercase'>
                                {t.hero.shortcuts}
                            </h3>
                            {[
                                {
                                    label: t.hero.items.analysis,
                                    icon: <BarChart3 size={18} />,
                                    link: '#market-analysis'
                                },
                                { label: t.hero.items.logistics, icon: <Truck size={18} />, link: '#logistics-help' },
                                {
                                    label: t.hero.items.verify,
                                    icon: <ShieldCheck size={18} />,
                                    link: '#quality-verify'
                                },
                                { label: t.hero.items.discover, icon: <Factory size={18} />, link: '#machinery' },
                                { label: t.hero.items.seed, icon: <Sprout size={18} />, link: '#seeds-sales' }
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.link}
                                    className='group flex cursor-pointer items-center justify-between rounded-xl p-2 transition hover:bg-white hover:shadow-sm'>
                                    <div className='flex items-center gap-3 text-sm font-bold text-slate-700'>
                                        <span className='text-[#4CAF50]'>{item.icon}</span>
                                        {item.label}
                                    </div>
                                    <ChevronRight
                                        size={14}
                                        className='translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100'
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className='group relative col-span-9'>
                        <div className='absolute inset-0 flex items-center justify-center bg-[#d1d5db]'>
                            <div className='relative z-10 w-full space-y-4 px-20 text-center'>
                                <h2 className='text-center text-5xl leading-tight font-[1000] tracking-tighter text-white uppercase drop-shadow-md'>
                                    SMART SOURCING <br />
                                    TRANSPARENT TRADE <br />
                                    THE FUTURE OF FARMING
                                </h2>
                                <div className='mx-auto h-2 w-20 rounded-full bg-[#4CAF50]'></div>
                                <img
                                    src={HERO_TEA_IMG}
                                    className='mx-auto mt-8 h-64 w-[80%] rounded-xl object-cover shadow-2xl transition-transform duration-700 hover:scale-105'
                                    alt='Ethiopian Agriculture Field'
                                />
                            </div>
                            <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-10'></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SYSTÈME DE PROFILS SÉCURISÉS (KYC) - Overlay Dashboard Mode */}
            <section className='border-b bg-[#f1f5f9] py-12'>
                <div className='mx-auto max-w-[1440px] px-6'>
                    <div className='flex items-center gap-12 rounded-[2.5rem] border border-white bg-white p-10 shadow-2xl shadow-slate-200'>
                        <div className='w-1/3 space-y-6'>
                            <div className='flex items-center gap-4'>
                                <div className='h-20 w-20 rounded-full bg-gradient-to-tr from-[#4CAF50] to-[#81C784] p-1 shadow-xl'>
                                    <div className='flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white'>
                                        <User size={40} className='text-slate-300' />
                                    </div>
                                </div>
                                <div>
                                    <h3 className='text-2xl font-black tracking-tighter text-slate-800'>
                                        Holata Farmers Coop
                                    </h3>
                                    <p className='flex items-center gap-1 text-xs font-bold tracking-widest text-blue-600 uppercase'>
                                        <CheckCircle2 size={14} /> {t.dash.kyc}
                                    </p>
                                </div>
                            </div>
                            <div className='space-y-4'>
                                <div className='flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4'>
                                    <div className='flex flex-col'>
                                        <div className='flex items-center gap-3'>
                                            <ShieldCheck className='text-[#4CAF50]' />
                                            <span className='text-sm font-black text-slate-700 uppercase'>
                                                {t.dash.trust}
                                            </span>
                                        </div>
                                        <span className='mt-1 text-[10px] font-bold text-gray-400 italic'>
                                            (calculer en fonction du remplissage du profile)
                                        </span>
                                    </div>
                                    <span className='rounded-full bg-[#4CAF50] px-3 py-1 text-xs font-black text-white shadow-lg shadow-[#4CAF50]/20'>
                                        98%
                                    </span>
                                </div>
                                <div className='flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4'>
                                    <div className='flex flex-col'>
                                        <div className='flex items-center gap-3 text-sm font-black tracking-tighter text-slate-700 uppercase'>
                                            <FileText className='text-blue-500' /> {t.dash.docs}
                                        </div>
                                        <span className='mt-1 text-[10px] font-bold text-gray-400 italic'>
                                            (fournir pour un meilleur Trust Score)
                                        </span>
                                    </div>
                                    <span className='text-[10px] font-bold text-slate-400'>{t.dash.pending}</span>
                                </div>
                            </div>
                        </div>

                        <div className='grid flex-1 grid-cols-3 gap-6'>
                            {[
                                {
                                    label: t.dash.storage,
                                    value: '150/200',
                                    unit: t.dash.tonnes,
                                    icon: <Box className='text-orange-500' />,
                                    color: 'orange'
                                },
                                {
                                    label: t.dash.listings,
                                    value: '24',
                                    unit: t.dash.prods,
                                    icon: <ShoppingCart className='text-blue-500' />,
                                    color: 'blue'
                                },
                                {
                                    label: t.dash.loc,
                                    value: 'Addis Oromia',
                                    unit: '',
                                    icon: <MapPin className='text-red-500' />,
                                    color: 'red'
                                }
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className='group rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl'>
                                    <div
                                        className={`bg-opacity-10 mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${stat.color === 'orange' ? 'bg-orange-500' : stat.color === 'blue' ? 'bg-blue-500' : 'bg-red-500'}`}>
                                        {stat.icon}
                                    </div>
                                    <p className='mb-1 text-[10px] font-black tracking-widest text-slate-400 uppercase'>
                                        {stat.label}
                                    </p>
                                    <p className='text-xl font-[1000] tracking-tighter text-slate-800'>
                                        {stat.value} {stat.unit}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className='flex w-1/4 flex-col justify-center'>
                            <button
                                onClick={() => setShowDashLogin(!showDashLogin)}
                                className='group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-white py-4 text-xs font-black tracking-widest text-[#1a2e21] uppercase shadow-[0_0_20px_#4CAF50] transition-all hover:scale-105 hover:shadow-[0_0_40px_#4CAF50] active:scale-95'>
                                <LogIn size={18} className='transition group-hover:translate-x-1' />
                                ACCOUNT LOGIN
                                {showDashLogin && (
                                    <div className='animate-in fade-in slide-in-from-top-2 absolute top-full right-0 left-0 z-50 mt-2 rounded-xl border border-green-100 bg-white p-4 shadow-2xl'>
                                        <p className='mb-2 text-[10px] tracking-normal text-gray-500 normal-case'>
                                            Select Account Type:
                                        </p>
                                        <a
                                            href='#login'
                                            className='mb-2 block rounded-lg bg-[#1a2e21] p-2 text-center text-white hover:bg-[#4CAF50]'>
                                            Producer
                                        </a>
                                        <a
                                            href='#login'
                                            className='block rounded-lg bg-gray-100 p-2 text-center text-gray-900 hover:bg-[#4CAF50] hover:text-white'>
                                            Buyer
                                        </a>
                                    </div>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* BROWSE POPULAR CATEGORIES */}
            <section className='bg-white py-20' id='browse-section'>
                <div className='mx-auto max-w-[1440px] px-6'>
                    <div className='mb-12 flex items-end justify-between'>
                        <div>
                            <h2 className='text-4xl leading-none font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                                {t.cat.title}
                            </h2>
                            <p className='mt-2 text-xs font-bold tracking-[0.3em] text-gray-400 uppercase'>
                                {t.cat.sub}
                            </p>
                        </div>
                        <a
                            href='#browse-section'
                            className='border-b-2 border-[#4CAF50] pb-1 text-xs font-black text-[#4CAF50] uppercase transition-transform hover:translate-x-2'>
                            {t.cat.view}
                        </a>
                    </div>

                    <div className='grid grid-cols-4 gap-8'>
                        {categories.map((cat) => (
                            <CategoryCard
                                key={cat.id}
                                name={cat.name}
                                count={cat.count}
                                unitText={t.dash.prods}
                                img={cat.img}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. ANALYSEUR DE PRIX & MARKET INTELLIGENCE - REFONTE COMPLÈTE */}
            <section className='relative overflow-hidden bg-[#1a2e21] py-20 text-white'>
                <div className='absolute top-0 right-0 h-full w-1/2 translate-x-32 skew-x-12 bg-[#4CAF50] opacity-10'></div>
                <div className='relative z-10 mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-16 px-6'>
                    <div className='col-span-5 space-y-8'>
                        <div className='inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 text-[10px] font-black tracking-widest uppercase shadow-xl shadow-[#4CAF50]/20'>
                            <Zap size={14} fill='white' /> {t.market.pulse}
                        </div>
                        <h2 className='text-5xl leading-[0.9] font-[1000] tracking-tighter uppercase'>
                            {t.market.title} <br />
                            {t.market.title_2}
                        </h2>

                        <div className='space-y-4'>
                            {[
                                {
                                    label: 'Local Average Sale Price',
                                    value: '1,300 ETB',
                                    change: '+3.5%',
                                    source: 'Addis Market'
                                },
                                {
                                    label: 'Oromia Bureau Benchmark',
                                    value: '800 ETB',
                                    change: '+62.5%',
                                    source: 'State Bureau'
                                }
                            ].map((price, i) => (
                                <div
                                    key={i}
                                    className='group flex items-center justify-between rounded-[2rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10'>
                                    <div>
                                        <p className='mb-1 text-[10px] font-black tracking-[0.2em] uppercase opacity-40'>
                                            {price.label}
                                        </p>
                                        <h5 className='text-3xl font-[1000] tracking-tighter'>{price.value}</h5>
                                        <p className='mt-1 text-[10px] font-bold text-white/30 uppercase'>
                                            Source: {price.source}
                                        </p>
                                    </div>
                                    <div
                                        className={`flex flex-col items-end ${price.change.startsWith('+') ? 'text-[#4CAF50]' : 'text-red-400'}`}>
                                        <div className='flex items-center gap-1 text-xl font-black'>
                                            {price.change.startsWith('+') ? (
                                                <ArrowUpRight strokeWidth={3} />
                                            ) : (
                                                <ArrowDownRight strokeWidth={3} />
                                            )}
                                            {price.change}
                                        </div>
                                        <span className='text-[10px] font-black tracking-widest uppercase opacity-40'>
                                            {t.market.change}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={handleDownloadReport}
                            className='w-full rounded-2xl bg-white py-5 text-sm font-black tracking-widest text-[#1a2e21] uppercase shadow-2xl transition hover:scale-[1.02] active:scale-95'>
                            {t.market.download}
                        </button>
                    </div>

                    <div className='col-span-7 space-y-8'>
                        <div className='group relative flex h-[600px] flex-col rounded-[3rem] border border-white/10 bg-white/5 p-10 backdrop-blur'>
                            <div className='mb-10 flex items-center justify-between'>
                                <div className='flex gap-4'>
                                    <button
                                        onClick={() => setMarketTab('prices')}
                                        className={`rounded-full px-5 py-2 text-xs font-black uppercase transition ${marketTab === 'prices' ? 'bg-[#4CAF50]' : 'bg-white/10 hover:bg-white/20'}`}>
                                        {t.market.prices}
                                    </button>
                                    <button
                                        onClick={() => setMarketTab('volume')}
                                        className={`rounded-full px-5 py-2 text-xs font-black uppercase transition ${marketTab === 'volume' ? 'bg-[#4CAF50]' : 'bg-white/10 hover:bg-white/20'}`}>
                                        {t.market.vol}
                                    </button>
                                </div>
                                <div className='flex gap-2'>
                                    <div className='h-3 w-3 rounded-full bg-red-500'></div>
                                    <div className='h-3 w-3 rounded-full bg-yellow-500'></div>
                                    <div className='h-3 w-3 rounded-full bg-green-500'></div>
                                </div>
                            </div>

                            <div className='relative flex flex-1 flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-white/10 p-6'>
                                <div className='absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]'></div>

                                {marketTab === 'prices' ? (
                                    <div className='z-10 w-full overflow-hidden'>
                                        <table className='w-full text-left text-sm text-white'>
                                            <thead className='border-b border-white/20'>
                                                <tr>
                                                    <th className='py-2 font-black uppercase opacity-60'>Commodity</th>
                                                    <th className='py-2 font-black uppercase opacity-60'>Grade</th>
                                                    <th className='py-2 text-right font-black uppercase opacity-60'>
                                                        ECX Price (ETB/Q)
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { name: 'Coffee', grade: 'Grade 1', price: '12,500' },
                                                    { name: 'Sesame', grade: 'Whitish', price: '9,200' },
                                                    { name: 'Teff', grade: 'Magna', price: '8,500' },
                                                    { name: 'Wheat', grade: 'Grade 2', price: '5,400' },
                                                    { name: 'Maize', grade: 'White', price: '3,800' },
                                                    { name: 'Kidney Beans', grade: 'Red', price: '4,100' },
                                                    { name: 'Soybean', grade: 'Grade 3', price: '3,500' },
                                                    { name: 'Chickpeas', grade: 'Desi', price: '6,200' },
                                                    { name: 'Sorghum', grade: 'Yellow', price: '4,600' },
                                                    { name: 'Barley', grade: 'Malt', price: '5,100' }
                                                ].map((item, idx) => (
                                                    <tr
                                                        key={idx}
                                                        className='border-b border-white/5 transition hover:bg-white/5'>
                                                        <td className='py-3 font-bold'>{item.name}</td>
                                                        <td className='py-3 font-medium opacity-70'>{item.grade}</td>
                                                        <td className='py-3 text-right font-black text-[#4CAF50]'>
                                                            {item.price}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className='z-10 flex w-full flex-1 items-end justify-between gap-2 px-4 pb-4'>
                                        {[450, 320, 890, 600, 750, 400, 300, 520, 610, 480].map((vol, i) => (
                                            <div
                                                key={i}
                                                className='group relative flex h-full w-full flex-col justify-end'>
                                                <div
                                                    className='w-full rounded-t-lg bg-[#4CAF50] opacity-80 shadow-[0_0_20px_#4CAF50] transition-all duration-500 group-hover:opacity-100'
                                                    style={{ height: `${(vol / 1000) * 100}%` }}></div>
                                                <span className='mt-2 text-center text-[9px] font-bold text-white/50'>
                                                    {
                                                        [
                                                            'Cof',
                                                            'Ses',
                                                            'Tef',
                                                            'Wht',
                                                            'Mai',
                                                            'Bea',
                                                            'Soy',
                                                            'Chi',
                                                            'Sor',
                                                            'Bar'
                                                        ][i]
                                                    }
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className='mt-8 h-10 w-full'></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. FEATURED PRODUCTS (Marketplace Section) */}
            <section className='bg-white py-24'>
                <div className='mx-auto max-w-[1440px] px-6'>
                    <div className='mb-16 flex items-end justify-between'>
                        <div className='space-y-2'>
                            <h2 className='text-5xl font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                                {t.prod.title}
                            </h2>
                            <div className='flex items-center gap-4'>
                                <div className='h-1 w-20 bg-[#4CAF50]'></div>
                                <p className='text-[10px] font-bold tracking-[0.5em] text-gray-400 uppercase'>
                                    {t.prod.verif}
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <button className='group flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 transition hover:bg-[#4CAF50] hover:text-white'>
                                <ArrowDownRight className='rotate-45 transition-transform group-hover:rotate-0' />
                            </button>
                            <button className='rounded-2xl bg-slate-900 px-8 py-4 text-xs font-black tracking-widest text-white uppercase shadow-xl transition hover:bg-[#4CAF50]'>
                                {t.prod.view}
                            </button>
                        </div>
                    </div>

                    <div className='grid grid-cols-4 gap-10'>
                        {products.map((product) => (
                            <ProductItem key={product.id} product={product} t={t} />
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. HUB LOGISTIQUE & FRET */}
            <section className='relative overflow-hidden border-y bg-[#f8fafc] py-32'>
                <div className='absolute top-0 left-0 h-20 w-full bg-gradient-to-b from-white to-transparent'></div>
                <div className='mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-16 px-6'>
                    <div className='relative col-span-6'>
                        <div className='absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/5 blur-[100px]'></div>
                        <div className='relative z-10 space-y-10 rounded-[3rem] border border-white bg-white p-12 shadow-2xl shadow-blue-900/10'>
                            <div className='flex items-center justify-between'>
                                <h3 className='text-3xl leading-none font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                                    {t.logistics.title} <br />
                                    {t.logistics.title_2}
                                </h3>
                                <div className='rounded-2xl bg-blue-50 p-4 text-blue-600 shadow-inner'>
                                    <Truck size={32} />
                                </div>
                            </div>

                            <div className='space-y-6'>
                                <div className='grid grid-cols-2 gap-6'>
                                    <div className='space-y-2'>
                                        <label className='ml-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                            {t.logistics.farm}
                                        </label>
                                        <div className='group flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 ring-blue-500/20 transition focus-within:ring-2'>
                                            <MapPin size={20} className='text-red-500' />
                                            <input
                                                type='text'
                                                placeholder='GPS Point or Village'
                                                className='w-full bg-transparent text-sm font-bold outline-none placeholder:text-gray-300'
                                            />
                                        </div>
                                    </div>
                                    <div className='space-y-2'>
                                        <label className='ml-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                            {t.logistics.vol}
                                        </label>
                                        <div className='flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 ring-blue-500/20 transition focus-within:ring-2'>
                                            <ShoppingCart size={20} className='text-gray-400' />
                                            <input
                                                type='number'
                                                placeholder='Estimated Tonnage'
                                                className='w-full bg-transparent text-sm font-bold outline-none placeholder:text-gray-300'
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className='space-y-2'>
                                    <label className='ml-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                        {t.logistics.req}
                                    </label>
                                    <div className='grid grid-cols-3 gap-4'>
                                        {['Refrigerated', 'Bulk Bagging', 'Manual Loading'].map((req, i) => (
                                            <label
                                                key={i}
                                                className='group flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-500 hover:bg-white'>
                                                <input
                                                    type='checkbox'
                                                    className='h-4 w-4 rounded-md border-gray-300 accent-blue-600 focus:ring-blue-500'
                                                />
                                                <span className='text-[10px] font-black text-gray-600 uppercase group-hover:text-blue-600'>
                                                    {req}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className='flex flex-col gap-4 border-t border-dashed pt-6'>
                                <button className='w-full rounded-2xl bg-blue-600 py-5 text-sm font-black tracking-widest text-white uppercase shadow-2xl shadow-blue-600/30 transition hover:bg-blue-700 active:scale-95'>
                                    {t.logistics.search}
                                </button>
                                <div className='flex items-center justify-center gap-2'>
                                    <div className='h-2 w-2 animate-pulse rounded-full bg-green-500'></div>
                                    <p className='text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase'>
                                        {t.logistics.est}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-span-6 space-y-10'>
                        <h2 className='text-6xl leading-[0.85] font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                            {t.logistics.move} <br />
                            {t.logistics.move_2} <span className='text-blue-600'>{t.logistics.move_3}</span>
                        </h2>
                        <p className='max-w-lg text-lg leading-relaxed font-medium text-gray-500'>{t.logistics.desc}</p>
                        <div className='grid grid-cols-2 gap-8 pt-6'>
                            <div className='space-y-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm'>
                                <div className='w-fit rounded-xl bg-blue-50 p-3 text-blue-600'>
                                    <CheckCircle2 />
                                </div>
                                <h5 className='text-sm font-black tracking-widest text-slate-800 uppercase'>
                                    {t.logistics.verify_c}
                                </h5>
                                <p className='text-xs font-medium text-gray-400'>
                                    All drivers undergo strict KYC and background checks before joining.
                                </p>
                            </div>
                            <div className='space-y-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm'>
                                <div className='w-fit rounded-xl bg-[#4CAF50]/10 p-3 text-[#4CAF50]'>
                                    <ShieldCheck />
                                </div>
                                <h5 className='text-sm font-black tracking-widest text-slate-800 uppercase'>
                                    {t.logistics.load}
                                </h5>
                                <p className='text-xs font-medium text-gray-400'>
                                    Every shipment is backed by the Agri-Gebeya Trade Assurance program.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. MARCHÉ DES TECHNOLOGIES & TRANSFORMATION */}
            <section className='relative overflow-hidden bg-white py-32'>
                <div className='mx-auto flex max-w-[1440px] flex-col items-center px-6'>
                    <div className='mb-20 max-w-2xl space-y-4 text-center'>
                        <span className='rounded-full bg-blue-100 px-6 py-2 text-[10px] font-black tracking-[0.5em] text-blue-600 uppercase shadow-sm'>
                            {t.tech.scale}
                        </span>
                        <h2 className='text-6xl font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                            {t.tech.title} <br />
                            {t.tech.title_2}
                        </h2>
                        <p className='text-xs font-bold tracking-widest text-gray-400 uppercase'>{t.tech.sub}</p>
                    </div>

                    <div className='grid w-full grid-cols-3 gap-10'>
                        {[
                            {
                                title: 'Processing Machines',
                                desc: 'Dépulpeuses de café, Grain Mills, Cold Storage Units.',
                                icon: <Factory size={40} />
                            },
                            {
                                title: 'Technical Resources',
                                desc: 'Solar Drying Methods, Soil Analysis protocols.',
                                icon: <Microchip size={40} />
                            },
                            {
                                title: 'Advisory Services',
                                icon: <User size={40} />,
                                desc: 'On-demand local agronomists for field auditing.'
                            }
                        ].map((tech, i) => (
                            <div
                                key={i}
                                className='group rounded-[3rem] border border-slate-100 bg-slate-50 p-12 transition-all duration-500 hover:bg-[#1a2e21] hover:text-white'>
                                <div className='mb-8 w-fit rounded-[2rem] bg-white p-6 text-blue-600 shadow-xl transition-colors group-hover:text-blue-400'>
                                    {tech.icon}
                                </div>
                                <h4 className='mb-4 text-3xl font-[1000] tracking-tighter uppercase'>{tech.title}</h4>
                                <p className='mb-10 leading-relaxed font-medium text-slate-500 group-hover:text-white/60'>
                                    {tech.desc}
                                </p>
                                <div className='mb-12 space-y-4'>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-blue-500'></div>
                                        <span className='text-[10px] font-black tracking-widest uppercase opacity-60'>
                                            Hourly Capacity: 500kg+
                                        </span>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-orange-500'></div>
                                        <span className='text-[10px] font-black tracking-widest uppercase opacity-60'>
                                            Energy: Solar / Hybrid
                                        </span>
                                    </div>
                                </div>
                                <button className='w-full rounded-2xl bg-white py-4 text-xs font-[1000] tracking-[0.2em] text-[#1a2e21] uppercase shadow-xl transition-all group-hover:bg-[#4CAF50] group-hover:text-white'>
                                    {t.tech.explore}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. ANNONCES DE MACHINERIE AGRICOLE (Occasion & Location) */}
            <section className='bg-[#1e293b] py-24 text-white'>
                <div className='mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-20 px-6'>
                    <div className='col-span-4 space-y-10'>
                        <h2 className='text-5xl leading-none font-[1000] tracking-tighter uppercase'>
                            {t.rent.title} <br />
                            {t.rent.title_2}
                        </h2>
                        <p className='text-sm leading-relaxed font-medium text-white/50'>{t.rent.desc}</p>
                        <div className='space-y-6'>
                            {[
                                { label: t.rent.cond_1, icon: <CheckCircle2 className='text-[#4CAF50]' /> },
                                { label: t.rent.cond_2, icon: <CheckCircle2 className='text-[#4CAF50]' /> },
                                { label: t.rent.cond_3, icon: <CheckCircle2 className='text-[#4CAF50]' /> }
                            ].map((feature, i) => (
                                <div
                                    key={i}
                                    className='flex items-center gap-4 text-sm font-black tracking-widest uppercase'>
                                    {feature.icon} {feature.label}
                                </div>
                            ))}
                        </div>
                        <button className='rounded-2xl bg-white px-10 py-4 text-xs font-black tracking-[0.3em] text-slate-900 uppercase shadow-2xl transition hover:bg-[#4CAF50] hover:text-white'>
                            {t.rent.btn}
                        </button>
                    </div>

                    <div className='col-span-8 grid grid-cols-2 gap-8'>
                        {[
                            {
                                name: 'Massey Ferguson 385',
                                price: '1,200 ETB / Hr',
                                condition: '90% New',
                                loc: 'Addis Ababa'
                            },
                            {
                                name: 'Power Tiller 12HP',
                                price: '45,000 ETB',
                                condition: 'Grade A Used',
                                loc: 'Bahir Dar'
                            }
                        ].map((machine, i) => (
                            <div
                                key={i}
                                className='group relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-8 transition hover:bg-white/10'>
                                <div className='mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 text-4xl font-black text-white/10 transition-all group-hover:rotate-12'>
                                    X
                                </div>
                                <div className='mb-4 flex items-start justify-between'>
                                    <div>
                                        <h4 className='text-2xl font-black tracking-tighter'>{machine.name}</h4>
                                        <p className='mt-1 text-[10px] font-black tracking-widest text-[#4CAF50] uppercase'>
                                            {machine.loc}
                                        </p>
                                    </div>
                                    <div className='rounded-lg bg-white/10 p-2 text-[10px] font-black tracking-tighter uppercase'>
                                        {machine.condition}
                                    </div>
                                </div>
                                <div className='mt-6 flex items-center justify-between border-t border-white/10 pt-4'>
                                    <p className='text-2xl font-black tracking-tighter text-[#4CAF50]'>
                                        {machine.price}
                                    </p>
                                    <button className='rounded-xl bg-white p-3 text-slate-900 transition hover:bg-[#4CAF50] hover:text-white'>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. VEILLE SANITAIRE & ALERTES (Risk Management) */}
            <section className='relative overflow-hidden border-t bg-white py-32'>
                <div className='mx-auto flex max-w-[1440px] flex-col items-center px-6'>
                    <div className='mb-20 flex flex-col items-center gap-6 text-center'>
                        <div className='animate-bounce rounded-3xl bg-red-500 p-6 text-white shadow-2xl shadow-red-200'>
                            <AlertTriangle size={48} strokeWidth={3} />
                        </div>
                        <div>
                            <h2 className='text-6xl font-[1000] tracking-tighter text-red-900 uppercase'>
                                {t.alert.title}
                            </h2>
                            <p className='mt-2 text-xs font-black tracking-[0.5em] text-red-600 uppercase'>
                                {t.alert.sub}
                            </p>
                        </div>
                    </div>

                    <div className='grid w-full grid-cols-12 gap-10'>
                        <div className='col-span-8'>
                            <div className='space-y-12 rounded-[4rem] border-2 border-red-100 bg-red-50 p-12'>
                                <div className='flex items-start justify-between'>
                                    <h3 className='text-3xl font-[1000] tracking-tighter text-red-900 uppercase'>
                                        {t.alert.bulletin}
                                    </h3>
                                    <div className='flex gap-2'>
                                        <span className='h-3 w-3 animate-ping rounded-full bg-red-500'></span>
                                        <span className='text-[10px] font-black tracking-widest text-red-600 uppercase'>
                                            {t.alert.live}
                                        </span>
                                    </div>
                                </div>

                                <div className='space-y-6'>
                                    {marketAlerts.map((alert) => (
                                        <div
                                            key={alert.id}
                                            // FIX: Correction de la syntaxe de classe conditionnelle
                                            className={`group cursor-pointer rounded-3xl border border-red-100 bg-white p-8 shadow-xl shadow-red-900/5 transition-transform duration-500 hover:-translate-x-2`}>
                                            <div className='mb-6 flex items-start justify-between'>
                                                <div className='flex items-center gap-4'>
                                                    <div
                                                        // FIX: Correction de l'interpolation
                                                        className={`rounded-xl p-3 ${alert.severity === 'Critical' ? 'bg-red-600 text-white' : 'bg-orange-100 text-orange-600'}`}>
                                                        <ThermometerSun size={24} />
                                                    </div>
                                                    <div>
                                                        <h5 className='text-xl font-black tracking-tighter text-slate-800 uppercase'>
                                                            {alert.type}
                                                        </h5>
                                                        <p className='text-[10px] font-black tracking-widest text-red-500 uppercase italic'>
                                                            {alert.severity} Severity Level
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className='text-xs font-bold text-slate-400'>{alert.date}</span>
                                            </div>
                                            <p className='mb-6 leading-relaxed font-semibold text-slate-600 transition-colors group-hover:text-red-900'>
                                                {alert.message}
                                            </p>
                                            <div className='flex gap-2'>
                                                {alert.area.map((a, i) => (
                                                    <span
                                                        key={i}
                                                        className='rounded-lg bg-red-50 px-3 py-1 text-[9px] font-black tracking-tighter text-red-700 uppercase'>
                                                        Zone: {a}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className='w-full rounded-2xl bg-red-600 py-5 text-sm font-black tracking-widest text-white uppercase shadow-2xl shadow-red-600/20 transition hover:bg-red-700 active:scale-95'>
                                    {t.alert.report}
                                </button>
                            </div>
                        </div>

                        <div className='col-span-4 flex flex-col gap-8'>
                            <div className='group relative flex-1 overflow-hidden rounded-[3rem] bg-slate-900 p-10 text-white'>
                                <div className='absolute top-0 right-0 h-32 w-32 bg-red-500 opacity-20 blur-[80px] transition-opacity group-hover:opacity-40'></div>
                                <h4 className='mb-10 flex items-center gap-3 text-xl font-[1000] tracking-tighter uppercase'>
                                    <MapPin className='text-red-500' /> {t.alert.map}
                                </h4>
                                <div className='flex h-64 w-full items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-3xl font-black text-white/5 uppercase italic'>
                                    [Map View]
                                </div>
                                <div className='mt-8 space-y-4'>
                                    <div className='flex items-center justify-between text-xs font-bold'>
                                        <span className='tracking-widest uppercase opacity-50'>Active Threats</span>
                                        <span className='text-red-500'>12 Primary Zones</span>
                                    </div>
                                    <div className='h-1.5 w-full rounded-full bg-white/5'>
                                        <div className='h-full w-2/3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]'></div>
                                    </div>
                                </div>
                            </div>

                            <div className='space-y-6 rounded-[3rem] bg-[#1a2e21] p-10 text-white'>
                                <h4 className='flex items-center gap-3 text-xl font-[1000] tracking-tighter uppercase'>
                                    <HelpCircle className='text-[#4CAF50]' /> {t.alert.remediation}
                                </h4>
                                <p className='text-xs leading-relaxed font-medium text-white/60'>
                                    Immediate technical measures to save crops from target pathogens.
                                </p>
                                <div className='space-y-4 border-t border-white/10 pt-4'>
                                    <div className='flex items-center gap-3 text-[10px] font-black tracking-widest uppercase'>
                                        <div className='h-2 w-2 rounded-full bg-[#4CAF50]'></div> Quarantine Affected
                                        Lots
                                    </div>
                                    <div className='flex items-center gap-3 text-[10px] font-black tracking-widest uppercase'>
                                        <div className='h-2 w-2 rounded-full bg-[#4CAF50]'></div> Apply Fungicide
                                        Protocol
                                    </div>
                                </div>
                                <button className='w-full text-[10px] font-black tracking-[0.3em] text-[#4CAF50] uppercase hover:underline'>
                                    {t.alert.download}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER - HIGH DENSITY NAVIGATION */}
            <footer className='border-t-[16px] border-[#1a2e21] bg-slate-900 pt-32 pb-12 text-white'>
                <div className='mx-auto max-w-[1440px] px-6'>
                    <div className='grid grid-cols-12 gap-20 pb-24'>
                        <div className='col-span-4 space-y-10'>
                            <div className='flex items-center gap-4'>
                                <div className='rounded-2xl bg-white p-3 text-slate-900'>
                                    <Factory size={32} />
                                </div>
                                <div>
                                    <h3 className='text-3xl leading-none font-[1000] tracking-tighter'>AGRI-GEBEYA</h3>
                                    <p className='mt-1 text-[10px] font-black tracking-[0.4em] text-[#4CAF50] uppercase'>
                                        Ethio Global Trade
                                    </p>
                                </div>
                            </div>
                            <p className='max-w-sm text-justify text-xs leading-relaxed font-medium tracking-tighter text-slate-500 uppercase'>
                                Leading industrial-scale digital infrastructure for the Ethiopian agricultural
                                ecosystem. Securing the value chain through advanced KYC, real-time price intelligence,
                                and local logistic automation.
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
                                Categories
                            </h5>
                            <nav className='flex flex-col gap-4 text-xs font-black tracking-widest text-slate-500 uppercase'>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Coffee <ChevronRight size={12} />
                                </a>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Oilseeds <ChevronRight size={12} />
                                </a>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Grains <ChevronRight size={12} />
                                </a>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Vegetables <ChevronRight size={12} />
                                </a>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Fruits <ChevronRight size={12} />
                                </a>
                                <a href='#' className='flex items-center justify-between transition hover:text-white'>
                                    Herbs <ChevronRight size={12} />
                                </a>
                            </nav>
                        </div>

                        <div className='col-span-3 space-y-8'>
                            <h5 className='border-b border-slate-800 pb-4 text-sm font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                                Trade Services
                            </h5>
                            <div className='grid grid-cols-1 gap-4'>
                                {[
                                    { label: t.hero.items.analysis, icon: <BarChart3 size={16} /> },
                                    { label: t.logistics.title_2, icon: <Truck size={16} /> },
                                    { label: t.hero.items.verify, icon: <ShieldCheck size={16} /> },
                                    { label: 'Technology Hub', icon: <Microchip size={16} /> },
                                    { label: t.nav.help, icon: <HelpCircle size={16} /> },
                                    { label: 'Trade Assurance', icon: <Lock size={16} /> }
                                ].map((s, i) => (
                                    <div
                                        key={i}
                                        className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                        <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                            {s.icon}
                                        </span>{' '}
                                        {s.label}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className='col-span-3 space-y-10'>
                            <div className='rounded-[2rem] border border-white/5 bg-[#1a2e21] p-8 shadow-2xl'>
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
                                    <button className='rounded-xl bg-[#4CAF50] py-4 text-[10px] font-black tracking-[0.3em] text-white uppercase shadow-xl shadow-[#4CAF50]/20 transition hover:bg-[#45a049] active:scale-95'>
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
                            © 2026 AGRI-GEBEYA PRO • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                        </p>
                    </div>
                </div>
            </footer>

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
                        className='group flex h-16 w-16 items-center justify-center rounded-[2rem] bg-[#4CAF50] text-white shadow-2xl shadow-[#4CAF50]/40 transition-all hover:scale-110 active:scale-95'>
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
                        className='group flex h-16 w-16 items-center justify-center rounded-[2rem] border border-white/10 bg-[#1a2e21] text-white shadow-2xl shadow-black/20 transition-all hover:scale-110 active:scale-95'>
                        <AlertTriangle size={32} className='animate-pulse text-red-500' />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AgroMarketplace;
