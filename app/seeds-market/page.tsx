'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    Activity,
    ArrowUpRight,
    BarChart3,
    Calendar,
    Check,
    CheckCircle2,
    ChevronRight,
    CloudRain,
    Droplets,
    Factory,
    Filter,
    FlaskConical,
    Globe,
    Info,
    Leaf,
    MapPin,
    Menu,
    Microscope,
    Phone,
    Search,
    ShoppingCart,
    Sprout,
    Sun,
    ThermometerSun,
    TrendingUp,
    Truck,
    Wind,
    X
} from 'lucide-react';

// --- CONSTANTS & IMAGES ---

const HERO_IMAGE = 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2000&auto=format&fit=crop'; // Hands holding seeds
const SOIL_TEXTURE = 'https://www.transparenttextures.com/patterns/dust.png';

// --- MOCK DATA: CERTIFIED SEEDS ---

const AGRO_ZONES = ['All Zones', 'Dega (Highland)', 'Weyna Dega (Mid)', 'Kolla (Lowland)'];

const SEED_DB = [
    {
        id: 'SD-TEFF-QUNCHO',
        name: 'Teff - Quncho (DZ-Cr-387)',
        type: 'Cereal',
        zone: 'Weyna Dega',
        price: 4500, // ETB per Quintal
        image: 'https://images.unsplash.com/photo-1486328228599-85db4443971f?q=80&w=800&auto=format&fit=crop', // Grain field generic
        desc: 'The gold standard for white Teff. High yielding variety with excellent straw quality for livestock.',
        cert_level: 'C1 (Certified 1)',
        lab_data: {
            germination: 96,
            purity: 99.5,
            moisture: 10.2
        },
        performance: {
            yield_trad: 12, // Qt/Ha
            yield_imp: 26 // Qt/Ha
        },
        radar: { growth: 80, water: 60, disease: 85, nutrition: 95, yield: 90 },
        calendar: { start: 6, end: 7 }, // June-July (Meher)
        stock: 1200 // Quintals available
    },
    {
        id: 'SD-WHEAT-KINGBIRD',
        name: 'Bread Wheat - Kingbird',
        type: 'Cereal',
        zone: 'Dega (Highland)',
        price: 3800,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop',
        desc: 'Stem rust resistant variety optimized for the cool highlands of Arsi and Bale zones.',
        cert_level: 'Basic Seed',
        lab_data: {
            germination: 94,
            purity: 99.0,
            moisture: 11.5
        },
        performance: {
            yield_trad: 25,
            yield_imp: 55
        },
        radar: { growth: 70, water: 50, disease: 98, nutrition: 80, yield: 95 },
        calendar: { start: 5, end: 6 }, // May-June
        stock: 850
    },
    {
        id: 'SD-MAIZE-BH540',
        name: 'Hybrid Maize - BH-540',
        type: 'Cereal',
        zone: 'Weyna Dega',
        price: 5200,
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=800&auto=format&fit=crop',
        desc: 'Late maturing hybrid. High biomass and tolerant to grey leaf spot. Widely adapted.',
        cert_level: 'C1 (Certified 1)',
        lab_data: {
            germination: 98,
            purity: 99.8,
            moisture: 12.0
        },
        performance: {
            yield_trad: 35,
            yield_imp: 85
        },
        radar: { growth: 90, water: 80, disease: 75, nutrition: 85, yield: 100 },
        calendar: { start: 4, end: 5 }, // April-May
        stock: 200
    },
    {
        id: 'SD-CHICKPEA-ARERTI',
        name: 'Chickpea - Arerti (Kabuli)',
        type: 'Legume',
        zone: 'Dega (Highland)',
        price: 6100,
        image: 'https://images.unsplash.com/photo-1585942468453-487627440409?q=80&w=800&auto=format&fit=crop',
        desc: 'Export quality Kabuli type. Ascochyta blight resistant. Improves soil nitrogen.',
        cert_level: 'C2',
        lab_data: {
            germination: 92,
            purity: 98.5,
            moisture: 9.5
        },
        performance: {
            yield_trad: 15,
            yield_imp: 32
        },
        radar: { growth: 60, water: 30, disease: 90, nutrition: 100, yield: 75 },
        calendar: { start: 8, end: 9 }, // Aug-Sept (Late planting)
        stock: 450
    }
];

const PRICE_HISTORY = [
    { month: 'Jan', price: 4200 },
    { month: 'Feb', price: 4250 },
    { month: 'Mar', price: 4400 }, // Planting prep
    { month: 'Apr', price: 4600 },
    { month: 'May', price: 4500 },
    { month: 'Jun', price: 4300 }
];

// --- TRANSLATION ENGINE ---

const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Seed Market'
        },
        hero: {
            title: 'Certified Seed Marketplace',
            subtitle: 'Genetically pure, lab-tested varieties for Ethiopian Agro-Ecological Zones.',
            search_ph: 'Find seeds (e.g. Teff, Drought Resistant)...',
            filter: 'Zone Filter'
        },
        labels: {
            germ: 'Germination',
            pure: 'Purity',
            yield: 'Yield Potential',
            qt: 'Qt/Ha',
            stock: 'In Stock',
            season: 'Sowing Window'
        },
        footer: {
            vision: 'LEADING INDUSTRIAL-SCALE DIGITAL INFRASTRUCTURE FOR THE ETHIOPIAN AGRICULTURAL ECOSYSTEM.',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የዘር ገበያ'
        },
        hero: {
            title: 'የተረጋገጠ የዘር ገበያ',
            subtitle: 'በቤተ-ሙከራ የተፈተኑ እና ለኢትዮጵያ ስነ-ምህዳር ተስማሚ የሆኑ ምርጥ ዘሮች።',
            search_ph: 'ዘር ይፈልጉ (ለምሳሌ፡ ጤፍ፣ ድርቅ የሚቋቋም)...',
            filter: 'የአየር ንብረት ክልል'
        },
        labels: {
            germ: 'የመብቀል አቅም',
            pure: 'ጥራት/ንፅህና',
            yield: 'የምርት አቅም',
            qt: 'ኩንታል/ሄክታር',
            stock: 'በመጋዘን አለ',
            season: 'የመዝሪያ ጊዜ'
        },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '...' },
        nav: { help: 'Gabaa Sanyii' },
        hero: { title: 'Gabaa Sanyii' },
        labels: { germ: 'Biqiluu' },
        footer: { vision: '...' }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '...' },
        nav: { help: 'ዕዳጋ ዘርኢ' },
        hero: { title: 'ዕዳጋ ዘርኢ' },
        labels: { germ: 'ምብቋል' },
        footer: { vision: '...' }
    }
};

// --- CUSTOM BIOTECH CHARTS ---

// 1. Bio-Radar Chart (Seed Characteristics)
const BioRadar = ({ data }: { data: any }) => {
    const keys = ['growth', 'water', 'disease', 'nutrition', 'yield'];
    const labels = ['Speed', 'Drought Res.', 'Immunity', 'Nutrition', 'Yield'];
    const count = keys.length;
    const scale = 80;
    const center = 100;

    const getPoint = (value: number, index: number) => {
        const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
        const r = (value / 100) * scale;

        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
    };

    const points = keys.map((k, i) => getPoint(data[k], i)).join(' ');

    return (
        <svg viewBox='0 0 200 200' className='h-full w-full font-mono text-[8px]'>
            {/* Organic Background Shape */}
            <circle cx={center} cy={center} r={scale} fill='#ecfccb' opacity='0.2' />

            {[20, 40, 60, 80].map((r, i) => (
                <circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={r}
                    fill='none'
                    stroke='#65a30d'
                    strokeWidth='0.5'
                    strokeDasharray='3 3'
                />
            ))}

            {labels.map((label, i) => {
                const p = getPoint(110, i);

                return (
                    <text
                        key={i}
                        x={p.split(',')[0]}
                        y={p.split(',')[1]}
                        textAnchor='middle'
                        fill='#365314'
                        fontWeight='bold'
                        alignmentBaseline='middle'>
                        {label}
                    </text>
                );
            })}

            <polygon points={points} fill='rgba(101, 163, 13, 0.5)' stroke='#3f6212' strokeWidth='2' />
            {keys.map((k, i) => {
                const p = getPoint(data[k], i);

                return <circle key={i} cx={p.split(',')[0]} cy={p.split(',')[1]} r='3' fill='#3f6212' />;
            })}
        </svg>
    );
};

// 2. Yield Comparison Bar Chart
const YieldChart = ({ imp, trad }: { imp: number; trad: number }) => {
    const max = Math.max(imp, trad) * 1.2;

    return (
        <div className='flex h-32 w-full items-end gap-6 px-4'>
            <div className='group flex flex-1 flex-col items-center justify-end'>
                <div className='mb-1 text-[10px] font-bold text-stone-500 opacity-0 transition-opacity group-hover:opacity-100'>
                    {trad} Qt/Ha
                </div>
                <div style={{ height: `${(trad / max) * 100}%` }} className='relative w-full rounded-t-lg bg-stone-300'>
                    <div className='absolute inset-x-0 bottom-2 text-center text-[9px] font-bold text-stone-600 uppercase'>
                        Traditional
                    </div>
                </div>
            </div>
            <div className='group flex flex-1 flex-col items-center justify-end'>
                <div className='mb-1 text-[10px] font-bold text-emerald-700 opacity-0 transition-opacity group-hover:opacity-100'>
                    {imp} Qt/Ha
                </div>
                <div
                    style={{ height: `${(imp / max) * 100}%` }}
                    className='relative flex w-full items-end justify-center rounded-t-lg bg-emerald-600'>
                    <div className='absolute -top-6 rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800'>
                        +{Math.round(((imp - trad) / trad) * 100)}%
                    </div>
                    <div className='absolute inset-x-0 bottom-2 text-center text-[9px] font-bold text-emerald-50 uppercase'>
                        Certified
                    </div>
                </div>
            </div>
        </div>
    );
};

// 3. Purity Circular Gauge
const PurityGauge = ({ value }: { value: number }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className='relative flex flex-col items-center'>
            <svg className='h-20 w-20 -rotate-90'>
                <circle cx='40' cy='40' r={radius} stroke='#e7e5e4' strokeWidth='6' fill='none' />
                <circle
                    cx='40'
                    cy='40'
                    r={radius}
                    stroke='#65a30d'
                    strokeWidth='6'
                    fill='none'
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap='round'
                />
            </svg>
            <div className='absolute inset-0 flex flex-col items-center justify-center'>
                <span className='text-lg font-black text-stone-800'>{value}%</span>
                <span className='text-[8px] font-bold text-stone-500 uppercase'>Genetic</span>
            </div>
        </div>
    );
};

// 4. Sowing Calendar
const SowingCalendar = ({ start, end }: { start: number; end: number }) => {
    const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

    return (
        <div className='w-full'>
            <div className='mb-1 grid grid-cols-12 gap-1'>
                {months.map((m, i) => (
                    <div
                        key={i}
                        className={`text-center text-[8px] font-bold ${i + 1 >= start && i + 1 <= end ? 'text-emerald-700' : 'text-stone-400'}`}>
                        {m}
                    </div>
                ))}
            </div>
            <div className='grid h-3 grid-cols-12 gap-1'>
                {months.map((m, i) => (
                    <div
                        key={i}
                        className={`h-full rounded-sm ${i + 1 >= start && i + 1 <= end ? 'bg-emerald-500' : 'bg-stone-200'}`}></div>
                ))}
            </div>
            <div className='mt-1 flex justify-between font-mono text-[8px] text-stone-500'>
                <span>Belg</span>
                <span>Meher Season</span>
                <span>Bega</span>
            </div>
        </div>
    );
};

// 5. Price History Sparkline
const PriceTrend = () => {
    const data = PRICE_HISTORY;
    const width = 100;
    const height = 40;
    const min = Math.min(...data.map((d) => d.price));
    const max = Math.max(...data.map((d) => d.price));

    const points = data
        .map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((d.price - min) / (max - min)) * height;

            return `${x},${y}`;
        })
        .join(' ');

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className='h-full w-full overflow-visible'>
            <polyline
                points={points}
                fill='none'
                stroke='#d97706'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            {data.map((d, i) => (
                <circle
                    key={i}
                    cx={(i / (data.length - 1)) * width}
                    cy={height - ((d.price - min) / (max - min)) * height}
                    r='2'
                    fill='#d97706'
                />
            ))}
        </svg>
    );
};

// --- SUB-COMPONENTS (LAYOUT) ---

const TopBar = ({ lang, setLang, t }: any) => (
    <div className='border-b border-stone-200 bg-[#fbfaf0] px-6 py-2 text-[11px] text-stone-600'>
        <div className='mx-auto flex max-w-7xl items-center justify-between'>
            <div className='flex items-center gap-6'>
                <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                    <Globe size={14} className='text-stone-400 transition group-hover:text-emerald-700' />
                    <div className='flex gap-3'>
                        {['en', 'am', 'or', 'ti'].map((l) => (
                            <button
                                key={l}
                                onClick={() => setLang(l)}
                                className={
                                    lang === l
                                        ? 'font-black text-emerald-800 uppercase underline'
                                        : 'uppercase opacity-70 hover:text-emerald-800'
                                }>
                                {l === 'en' ? 'ENG' : l}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div className='flex items-center gap-6 font-semibold tracking-tighter uppercase opacity-80'>
                <a href='tel:+2510904003068' className='flex items-center gap-2 transition hover:text-emerald-700'>
                    <Phone size={12} className='text-emerald-700' /> {t.top.phone}
                </a>
            </div>
        </div>
    </div>
);

const Header = ({ isScrolled, t }: any) => (
    <header
        className={`sticky top-0 z-[100] transition-all duration-500 ${isScrolled ? 'border-b border-stone-200 bg-[#fbfaf0]/95 py-2 shadow-sm backdrop-blur-md' : 'border-b border-transparent bg-[#fbfaf0] py-5'}`}>
        <div className='mx-auto flex max-w-7xl items-center gap-10 px-6'>
            <Link href='/' className='group flex items-center gap-3'>
                <div className={`rounded-xl bg-emerald-900 p-2 text-[#fbfaf0]`}>
                    <Sprout size={28} />
                </div>
                <div className='flex flex-col'>
                    <span className={`text-2xl leading-none font-black tracking-tighter text-emerald-950`}>
                        AGROSPACE
                    </span>
                    <span className='text-[9px] font-black tracking-[0.3em] text-emerald-600 uppercase'>
                        Ethiopian Marketplace
                    </span>
                </div>
            </Link>
            <div className='flex flex-1 justify-end'>
                <div className={`flex items-center gap-8 text-xs font-black tracking-widest text-stone-500 uppercase`}>
                    {['ship', 'mach'].map((k) => (
                        <Link key={k} href='#' className='transition hover:text-emerald-700'>
                            {t.nav[k]}
                        </Link>
                    ))}
                    <Link href='#' className='border-b-2 border-emerald-600 pb-1 text-emerald-800'>
                        {t.nav.seed}
                    </Link>
                    <Link href='#' className='transition hover:text-emerald-700'>
                        {t.nav.biz}
                    </Link>
                </div>
            </div>
        </div>
    </header>
);

// --- MAIN PAGE ---

export default function SeedMarketPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);

    // State
    const [selectedSeed, setSelectedSeed] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [zoneFilter, setZoneFilter] = useState('All Zones');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const filteredSeeds = SEED_DB.filter((s) => {
        const matchSearch =
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.type.toLowerCase().includes(searchQuery.toLowerCase());
        const matchZone = zoneFilter === 'All Zones' || s.zone.includes(zoneFilter.split(' ')[0]);

        return matchSearch && matchZone;
    });

    return (
        <div className='flex min-h-screen flex-col bg-[#fcfbea] font-sans text-stone-800 selection:bg-emerald-200 selection:text-emerald-900'>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <Header isScrolled={isScrolled} t={t} />

            {/* --- HERO: ORGANIC FEEL --- */}
            <div className='relative flex min-h-[400px] items-center overflow-hidden border-b border-stone-200'>
                <Image src={HERO_IMAGE} alt='Seeds' fill className='object-cover opacity-90' unoptimized />
                <div className='absolute inset-0 bg-gradient-to-r from-[#fcfbea] via-[#fcfbea]/80 to-transparent'></div>
                <div
                    className='absolute inset-0 opacity-10 mix-blend-multiply'
                    style={{ backgroundImage: `url(${SOIL_TEXTURE})` }}></div>

                <div className='relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 md:flex-row'>
                    <div className='max-w-2xl'>
                        <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/50 px-4 py-1 text-[10px] font-black tracking-widest text-emerald-800 uppercase shadow-sm backdrop-blur-sm'>
                            <FlaskConical size={14} className='text-emerald-600' /> Bio-Certified Origins
                        </div>
                        <h1 className='mb-6 text-4xl font-black tracking-tight text-emerald-950 md:text-6xl'>
                            {t.hero.title}
                        </h1>
                        <p className='mb-8 max-w-lg text-lg leading-relaxed font-medium text-emerald-800/80'>
                            {t.hero.subtitle}
                        </p>

                        {/* Smart Search Bar */}
                        <div className='flex max-w-xl flex-col gap-2 rounded-xl border border-stone-100 bg-white p-2 shadow-xl shadow-stone-200/50 md:flex-row'>
                            <div className='relative flex-1'>
                                <Search className='absolute top-1/2 left-4 -translate-y-1/2 text-stone-400' size={20} />
                                <input
                                    type='text'
                                    placeholder={t.hero.search_ph}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className='h-12 w-full bg-transparent pr-4 pl-12 text-sm font-bold text-stone-700 placeholder:text-stone-400 focus:outline-none'
                                />
                            </div>
                            <div className='relative'>
                                <select
                                    value={zoneFilter}
                                    onChange={(e) => setZoneFilter(e.target.value)}
                                    className='h-12 cursor-pointer appearance-none rounded-lg border border-stone-200 bg-stone-50 pr-10 pl-4 text-xs font-bold text-stone-600 uppercase transition hover:border-emerald-500 focus:outline-none'>
                                    {AGRO_ZONES.map((z) => (
                                        <option key={z} value={z}>
                                            {z}
                                        </option>
                                    ))}
                                </select>
                                <ChevronRight
                                    className='absolute top-1/2 right-3 -translate-y-1/2 rotate-90 text-stone-400'
                                    size={14}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MARKET GRID --- */}
            <main className='mx-auto w-full max-w-7xl px-6 py-16'>
                <div className='mb-8 flex items-end justify-between border-b border-stone-200 pb-4'>
                    <div>
                        <h2 className='flex items-center gap-2 text-2xl font-black tracking-tight text-emerald-950 uppercase'>
                            <Leaf className='text-emerald-600' /> Available Varieties
                        </h2>
                        <p className='mt-1 text-xs font-medium text-stone-500'>
                            Showing {filteredSeeds.length} certified lots ready for dispatch.
                        </p>
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
                    {filteredSeeds.map((seed) => (
                        <div
                            key={seed.id}
                            className='group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/5'>
                            <div className='relative h-48 w-full bg-stone-100'>
                                <Image
                                    src={seed.image}
                                    alt={seed.name}
                                    fill
                                    className='object-cover transition-transform duration-700 group-hover:scale-105'
                                    unoptimized
                                />
                                <div className='absolute top-3 left-3 rounded bg-white/90 px-2 py-1 text-[10px] font-black text-emerald-800 uppercase shadow-sm backdrop-blur'>
                                    {seed.type}
                                </div>
                                <div className='absolute right-3 bottom-3 rounded bg-emerald-900 px-2 py-1 text-[10px] font-bold text-white shadow-md'>
                                    {seed.cert_level}
                                </div>
                            </div>

                            <div className='p-5'>
                                <div className='mb-2 flex items-start justify-between'>
                                    <div className='flex items-center gap-1 text-[9px] font-bold tracking-wider text-stone-400 uppercase'>
                                        <MapPin size={10} /> {seed.zone}
                                    </div>
                                    <div className='flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700'>
                                        <Sprout size={10} /> {seed.lab_data.germination}% Germ.
                                    </div>
                                </div>
                                <h3 className='mb-2 text-lg leading-tight font-bold text-stone-800 transition-colors group-hover:text-emerald-700'>
                                    {seed.name}
                                </h3>
                                <div className='mt-3 flex items-end justify-between border-t border-stone-100 pt-3'>
                                    <div>
                                        <div className='text-[10px] text-stone-400 uppercase'>Price / Qt</div>
                                        <div className='text-base font-black text-stone-800'>
                                            {seed.price.toLocaleString()} ETB
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedSeed(seed)}
                                        className='flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-600 transition-colors hover:bg-emerald-600 hover:text-white'>
                                        <ArrowUpRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* --- DETAILED SCIENCE MODAL --- */}
            {selectedSeed && (
                <div className='animate-in fade-in zoom-in-95 fixed inset-0 z-[200] flex items-center justify-center bg-emerald-950/40 p-4 backdrop-blur-sm duration-200'>
                    <div className='flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl lg:flex-row'>
                        {/* LEFT: VISUALS & CORE INFO */}
                        <div className='w-full overflow-y-auto border-r border-stone-200 bg-[#fbfaf0] p-8 lg:w-1/3'>
                            <button
                                onClick={() => setSelectedSeed(null)}
                                className='absolute top-4 left-4 z-10 rounded-full bg-white p-2 shadow-sm hover:bg-stone-100'>
                                <X size={18} />
                            </button>

                            <div className='relative mb-6 h-56 w-full overflow-hidden rounded-2xl shadow-md'>
                                <Image
                                    src={selectedSeed.image}
                                    alt='Detail'
                                    fill
                                    className='object-cover'
                                    unoptimized
                                />
                            </div>

                            <h2 className='mb-2 text-2xl font-black text-emerald-950'>{selectedSeed.name}</h2>
                            <p className='mb-6 text-sm leading-relaxed text-stone-600'>{selectedSeed.desc}</p>

                            <div className='mb-6 rounded-xl border border-stone-200 bg-white p-4'>
                                <h4 className='mb-3 text-center text-[10px] font-black tracking-widest text-stone-400 uppercase'>
                                    Genetic Purity Certification
                                </h4>
                                <PurityGauge value={selectedSeed.lab_data.purity} />
                                <div className='mt-2 text-center text-[10px] text-stone-500'>
                                    Lot: ET-2025-X82 • Lab: EIAR
                                </div>
                            </div>

                            <button className='flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-4 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-emerald-700/20 transition-all hover:bg-emerald-800'>
                                <ShoppingCart size={16} /> Add to Cart
                            </button>
                        </div>

                        {/* MIDDLE: AGRONOMIC DATA */}
                        <div className='w-full overflow-y-auto border-r border-stone-200 p-8 lg:w-1/3'>
                            <div className='mb-6 flex items-center gap-2'>
                                <Microscope className='text-emerald-600' size={20} />
                                <h3 className='text-sm font-black tracking-widest text-emerald-950 uppercase'>
                                    Lab Performance
                                </h3>
                            </div>

                            <div className='space-y-8'>
                                <div>
                                    <div className='mb-4 text-center text-[10px] font-bold text-stone-400 uppercase'>
                                        Yield Comparison (Qt/Ha)
                                    </div>
                                    <YieldChart
                                        imp={selectedSeed.performance.yield_imp}
                                        trad={selectedSeed.performance.yield_trad}
                                    />
                                </div>

                                <div className='rounded-2xl border border-stone-100 bg-stone-50 p-4'>
                                    <div className='mb-2 text-center text-[10px] font-bold text-stone-400 uppercase'>
                                        Variety Characteristics
                                    </div>
                                    <div className='h-48 w-full'>
                                        <BioRadar data={selectedSeed.radar} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: MARKET & LOGISTICS */}
                        <div className='w-full overflow-y-auto bg-white p-8 lg:w-1/3'>
                            <div className='mb-6 flex items-center gap-2'>
                                <TrendingUp className='text-amber-600' size={20} />
                                <h3 className='text-sm font-black tracking-widest text-emerald-950 uppercase'>
                                    Market & Logistics
                                </h3>
                            </div>

                            <div className='space-y-6'>
                                {/* Calendar */}
                                <div>
                                    <div className='mb-2 flex items-center justify-between'>
                                        <div className='flex items-center gap-1 text-[10px] font-bold text-stone-500 uppercase'>
                                            <Calendar size={12} /> {t.labels.season}
                                        </div>
                                        <div className='text-[10px] font-bold text-emerald-700'>Meher Season Opt.</div>
                                    </div>
                                    <div className='rounded-xl border border-stone-100 bg-stone-50 p-3'>
                                        <SowingCalendar
                                            start={selectedSeed.calendar.start}
                                            end={selectedSeed.calendar.end}
                                        />
                                    </div>
                                </div>

                                {/* Stock & Price */}
                                <div className='grid grid-cols-2 gap-4'>
                                    <div className='rounded-xl border border-stone-100 bg-stone-50 p-3'>
                                        <div className='mb-1 text-[9px] font-bold text-stone-400 uppercase'>
                                            Availability
                                        </div>
                                        <div className='flex items-center gap-1 text-lg font-black text-emerald-800'>
                                            <CheckCircle2 size={14} /> {selectedSeed.stock}
                                        </div>
                                        <div className='text-[9px] text-stone-500'>Quintals in Regional Hub</div>
                                    </div>
                                    <div className='rounded-xl border border-stone-100 bg-stone-50 p-3'>
                                        <div className='mb-1 text-[9px] font-bold text-stone-400 uppercase'>
                                            Price Trend
                                        </div>
                                        <div className='h-8 w-full'>
                                            <PriceTrend />
                                        </div>
                                        <div className='mt-1 flex items-center gap-1 text-[9px] text-amber-600'>
                                            <TrendingUp size={10} /> +2.4% (30 Days)
                                        </div>
                                    </div>
                                </div>

                                {/* Info Box */}
                                <div className='flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4'>
                                    <Info className='mt-0.5 shrink-0 text-blue-500' size={16} />
                                    <div>
                                        <div className='mb-1 text-xs font-bold text-blue-800'>Agronomist Note</div>
                                        <p className='text-[10px] leading-snug text-blue-600'>
                                            This variety requires well-drained soil. Recommended fertilizer rate: NPS
                                            100kg/ha.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FOOTER --- */}
            <footer className='border-t border-stone-200 bg-[#fbfaf0] pt-24 pb-12 text-stone-500'>
                <div className='mx-auto max-w-7xl px-6'>
                    <div className='grid grid-cols-1 gap-20 pb-16 lg:grid-cols-12'>
                        <div className='col-span-1 space-y-8 lg:col-span-4'>
                            <div className='flex items-center gap-4'>
                                <div className='rounded-2xl bg-emerald-900 p-3 text-white'>
                                    <Factory size={24} />
                                </div>
                                <div>
                                    <h3 className='text-2xl leading-none font-[1000] tracking-tighter text-emerald-950'>
                                        AGROSPACE
                                    </h3>
                                    <p className='mt-1 text-[9px] font-black tracking-[0.4em] text-emerald-600 uppercase'>
                                        Ethiopian Marketplace
                                    </p>
                                </div>
                            </div>
                            <p className='max-w-sm text-justify text-xs leading-relaxed font-medium tracking-tighter text-stone-400 uppercase'>
                                {t.footer.vision}
                            </p>
                        </div>
                        <div className='col-span-1 flex justify-end gap-12 text-xs font-bold tracking-widest text-stone-400 uppercase lg:col-span-8'>
                            <div>
                                <h4 className='mb-6 text-emerald-900'>Seed Bank</h4>
                                <ul className='space-y-4'>
                                    <li className='cursor-pointer hover:text-emerald-700'>Cereal Crops</li>
                                    <li className='cursor-pointer hover:text-emerald-700'>Pulses & Oilseeds</li>
                                    <li className='cursor-pointer hover:text-emerald-700'>Quality Standards</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className='mb-6 text-emerald-900'>Legal</h4>
                                <ul className='space-y-4'>
                                    <li>{t.footer.priv}</li>
                                    <li>{t.footer.terms}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-6 border-t border-stone-200 pt-12'>
                        <p className='text-[9px] font-black tracking-[0.6em] text-stone-400 uppercase'>
                            © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
