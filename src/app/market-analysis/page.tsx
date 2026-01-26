'use client';

import React, { useEffect, useMemo, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    Activity,
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    BarChart4,
    Calendar,
    CheckCircle2,
    ChevronDown,
    Cloud,
    CloudLightning,
    CloudRain,
    Database,
    DollarSign,
    Droplets,
    Factory,
    FileText,
    Globe,
    GraduationCap,
    LayoutDashboard,
    LineChart,
    Linkedin,
    Lock,
    Mail,
    Map as MapIcon,
    Menu,
    MessageCircle,
    Mic,
    MoreHorizontal,
    Navigation,
    Phone,
    PhoneCall,
    PieChart,
    RefreshCw,
    Search,
    Share2,
    Smartphone,
    Sun,
    Tablet,
    TrendingUp,
    Truck,
    Twitter,
    Wifi,
    Wind,
    X,
    Zap
} from 'lucide-react';

// --- CONSTANTS & IMAGES ---

const HERO_IMAGE = 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=2000&auto=format&fit=crop'; // Abstract Data Field
const MAP_TEXTURE = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop'; // Satellite Texture

// --- MOCK DATA: MARKET INTELLIGENCE ---

// 1. Commodity Prices (Simulating Bloomberg Terminal Data)
const COMMODITY_DATA = {
    coffee: {
        name: 'Coffee (Yirgacheffe G1)',
        current: 5200, // ETB per Quintal
        change: +12.5,
        trend: [4800, 4950, 4820, 5100, 5050, 5200, 5350, 5200], // Historic trend
        volatility: 'High'
    },
    teff: {
        name: 'Teff (Magna White)',
        current: 3800,
        change: -2.4,
        trend: [4000, 3950, 3900, 3850, 3880, 3820, 3800, 3750],
        volatility: 'Stable'
    },
    sesame: {
        name: 'Sesame (Humera)',
        current: 6100,
        change: +5.8,
        trend: [5500, 5600, 5800, 5900, 5950, 6000, 6100, 6150],
        volatility: 'Medium'
    },
    maize: {
        name: 'Maize (Yellow)',
        current: 1200,
        change: +0.5,
        trend: [1150, 1160, 1180, 1190, 1200, 1200, 1210, 1200],
        volatility: 'Low'
    }
};

// 2. Regional Yields (FAOSTAT Style)
const REGIONAL_YIELD_DATA = [
    { region: 'Oromia', crop: 'Coffee', yield: 8.2, target: 9.0 },
    { region: 'Sidama', crop: 'Coffee', yield: 9.5, target: 10.0 },
    { region: 'Amhara', crop: 'Teff', yield: 14.2, target: 16.0 },
    { region: 'Tigray', crop: 'Sesame', yield: 6.8, target: 7.5 },
    { region: 'SNNPR', crop: 'Maize', yield: 22.1, target: 24.0 }
];

// 3. Digital Readiness (Custom Survey Data)
const DIGITAL_READINESS = [
    { region: 'Addis Zuria', score: 85, label: 'High' },
    { region: 'Adama Belt', score: 72, label: 'Med-High' },
    { region: 'Jimma Zone', score: 45, label: 'Low' },
    { region: 'Gonder', score: 58, label: 'Medium' }
];

// 4. Climate Resilience Radar Data
const CLIMATE_RISK_DATA = {
    labels: ['Drought', 'Flood', 'Pest', 'Soil Acid', 'Frost'],
    regions: {
        highlands: [80, 20, 60, 90, 70], // High values = High Risk
        lowlands: [95, 80, 90, 30, 10]
    }
};

// --- TRANSLATION ENGINE (KEPT FROM ORIGINAL) ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Market Analysis' // Renamed for this view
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
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበያ ትንተና'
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
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '...' },
        nav: { help: 'Market Analysis' },
        footer: { vision: '...' }
    },
    ti: { top: { text: 'ትግርኛ', cur: 'ETB', phone: '...' }, nav: { help: 'Market Analysis' }, footer: { vision: '...' } }
};

// --- CHART COMPONENTS (CUSTOM SVG IMPLEMENTATIONS) ---

// 1. Sparkline / Line Chart
const CustomLineChart = ({ data, color, height = 60 }: { data: number[]; color: string; height?: number }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 100; // Viewbox width

    // Generate Path
    const points = data
        .map((val, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((val - min) / range) * height; // Invert Y for SVG

            return `${x},${y}`;
        })
        .join(' ');

    return (
        <svg viewBox={`0 0 ${width} ${height + 10}`} className='preserve-3d h-full w-full overflow-visible'>
            <defs>
                <linearGradient id={`grad-${color}`} x1='0' x2='0' y1='0' y2='1'>
                    <stop offset='0%' stopColor={color} stopOpacity='0.4' />
                    <stop offset='100%' stopColor={color} stopOpacity='0' />
                </linearGradient>
            </defs>
            {/* Area Fill */}
            <path d={`M0,${height} ${points} L${width},${height} Z`} fill={`url(#grad-${color})`} />
            {/* Line Stroke */}
            <path
                d={`M${points}`}
                fill='none'
                stroke={color}
                strokeWidth='3'
                vectorEffect='non-scaling-stroke'
                strokeLinecap='round'
            />
            {/* Dots */}
            {data.map((val, i) => {
                const x = (i / (data.length - 1)) * width;
                const y = height - ((val - min) / range) * height;

                return (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r='2'
                        fill='white'
                        className='opacity-0 transition-opacity duration-300 hover:opacity-100'
                    />
                );
            })}
        </svg>
    );
};

// 2. Circular Gauge (Digital Readiness)
const GaugeChart = ({ value, label, subLabel }: { value: number; label: string; subLabel: string }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    // Color determination
    const color = value > 75 ? '#4CAF50' : value > 50 ? '#F59E0B' : '#EF4444';

    return (
        <div className='relative flex flex-col items-center justify-center'>
            <div className='relative h-32 w-32'>
                <svg className='h-full w-full -rotate-90 transform' viewBox='0 0 100 100'>
                    {/* Background Circle */}
                    <circle cx='50' cy='50' r={radius} stroke='#1f2937' strokeWidth='8' fill='none' />
                    {/* Progress Circle */}
                    <circle
                        cx='50'
                        cy='50'
                        r={radius}
                        stroke={color}
                        strokeWidth='8'
                        fill='none'
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap='round'
                        className='transition-all duration-1000 ease-out'
                    />
                </svg>
                <div className='absolute inset-0 flex flex-col items-center justify-center'>
                    <span className='text-2xl font-black text-white'>{value}%</span>
                    <span className='text-[9px] tracking-widest text-gray-400 uppercase'>Connect</span>
                </div>
            </div>
            <div className='mt-2 text-center'>
                <h4 className='text-sm font-bold text-white'>{label}</h4>
                <p className='text-[10px] text-gray-500 uppercase'>{subLabel}</p>
            </div>
        </div>
    );
};

// 3. Radar Chart (Climate Resilience)
const RadarChart = () => {
    const stats = CLIMATE_RISK_DATA;
    const count = stats.labels.length;
    const scale = 100;
    const center = 110;

    // Helper to calculate points
    const getPoint = (value: number, index: number) => {
        const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
        const r = (value / 100) * scale;

        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
    };

    const highlandsPoints = stats.regions.highlands.map((v, i) => getPoint(v, i)).join(' ');
    const lowlandsPoints = stats.regions.lowlands.map((v, i) => getPoint(v, i)).join(' ');

    return (
        <svg viewBox='0 0 220 220' className='h-full w-full font-mono text-[8px]'>
            {/* Grid Web */}
            {[25, 50, 75, 100].map((r, i) => (
                <circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={r}
                    fill='none'
                    stroke='#333'
                    strokeWidth='1'
                    strokeDasharray='4 4'
                />
            ))}

            {/* Axis Lines & Labels */}
            {stats.labels.map((label, i) => {
                const p = getPoint(110, i); // Label position
                const lineEnd = getPoint(100, i);

                return (
                    <g key={i}>
                        <line
                            x1={center}
                            y1={center}
                            x2={lineEnd.split(',')[0]}
                            y2={lineEnd.split(',')[1]}
                            stroke='#333'
                        />
                        <text
                            x={p.split(',')[0]}
                            y={p.split(',')[1]}
                            textAnchor='middle'
                            fill='#9ca3af'
                            alignmentBaseline='middle'>
                            {label.toUpperCase()}
                        </text>
                    </g>
                );
            })}

            {/* Data Paths */}
            <polygon
                points={highlandsPoints}
                fill='rgba(76, 175, 80, 0.2)'
                stroke='#4CAF50'
                strokeWidth='2'
                className='transition-all hover:fill-green-500/40'
            />
            <polygon
                points={lowlandsPoints}
                fill='rgba(245, 158, 11, 0.2)'
                stroke='#F59E0B'
                strokeWidth='2'
                className='transition-all hover:fill-orange-500/40'
            />

            {/* Legend within SVG for portability */}
            <g transform='translate(10, 200)'>
                <circle cx='0' cy='0' r='4' fill='#4CAF50' />
                <text x='10' y='3' fill='white' fontSize='10'>
                    Highlands
                </text>
                <circle cx='80' cy='0' r='4' fill='#F59E0B' />
                <text x='90' y='3' fill='white' fontSize='10'>
                    Lowlands
                </text>
            </g>
        </svg>
    );
};

// 4. Bar Chart (Yield Comparison)
const BarChartComp = () => {
    return (
        <div className='flex h-full w-full items-end justify-between gap-4 pt-6'>
            {REGIONAL_YIELD_DATA.map((item, idx) => (
                <div key={idx} className='group relative flex h-full flex-1 flex-col items-center justify-end'>
                    {/* Tooltip */}
                    <div className='pointer-events-none absolute -top-12 z-50 rounded border border-white/20 bg-black/80 px-2 py-1 opacity-0 transition-opacity group-hover:opacity-100'>
                        <span className='text-xs whitespace-nowrap text-white'>
                            {item.yield}q/ha (Target: {item.target})
                        </span>
                    </div>
                    {/* Target Line */}
                    <div
                        className='absolute w-full border-t border-dashed border-white/30'
                        style={{ height: `${(item.target / 30) * 100}%` }}></div>

                    {/* Bar */}
                    <div
                        className='relative w-full max-w-[40px] rounded-t-sm bg-gradient-to-t from-[#4CAF50]/20 to-[#4CAF50] transition-all duration-500 hover:from-[#4CAF50] hover:to-white'
                        style={{ height: `${(item.yield / 30) * 100}%` }}>
                        <div className='absolute bottom-2 left-1/2 origin-bottom -translate-x-1/2 -rotate-90 text-[9px] font-black whitespace-nowrap text-[#0f1712]'>
                            {item.crop}
                        </div>
                    </div>

                    <span className='mt-2 w-full truncate text-center text-[9px] font-bold tracking-tighter text-gray-400 uppercase'>
                        {item.region}
                    </span>
                </div>
            ))}
        </div>
    );
};

// --- SUB-COMPONENTS (Layout) ---

const TopBar = ({ lang, setLang, t }: any) => {
    return (
        <div className='border-b border-white/10 bg-[#1a2e21] px-6 py-2 text-[11px] text-white'>
            <div className='mx-auto flex max-w-7xl items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                        <Globe size={14} className='transition group-hover:text-[#4CAF50]' />
                        <div className='flex gap-3'>
                            {['en', 'am', 'or', 'ti'].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={
                                        lang === l
                                            ? 'font-black text-[#4CAF50] uppercase underline'
                                            : 'uppercase opacity-70'
                                    }>
                                    {l === 'en' ? 'ENG' : l}
                                </button>
                            ))}
                        </div>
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

const Header = ({ isScrolled, t }: any) => (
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
            <div className='flex flex-1 justify-end'>
                <div
                    className={`flex items-center gap-8 text-xs font-black tracking-widest uppercase ${isScrolled ? 'text-gray-500' : 'text-white/70'}`}>
                    {['ship', 'mach', 'seed', 'biz'].map((k) => (
                        <Link key={k} href='#' className='hover:text-[#4CAF50]'>
                            {t.nav[k]}
                        </Link>
                    ))}
                    <Link href='#' className='border-b-2 border-[#4CAF50] pb-1 text-[#4CAF50]'>
                        {t.nav.help}
                    </Link>
                </div>
            </div>
        </div>
    </header>
);

// --- MAIN PAGE ---

export default function MarketAnalysisPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeTab, setActiveTab] = useState('COMMODITIES');
    const [selectedCrop, setSelectedCrop] = useState<keyof typeof COMMODITY_DATA>('coffee');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const cropData = COMMODITY_DATA[selectedCrop];

    return (
        <div className='flex min-h-screen flex-col bg-[#0f1712] font-sans text-slate-100 selection:bg-[#4CAF50] selection:text-white'>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <Header isScrolled={isScrolled} t={t} />

            {/* --- HERO: MARKET TICKER & COMMAND CENTER --- */}
            <div className='relative overflow-hidden border-b border-white/10 bg-[#0a100c]'>
                {/* 1. Scrolling Ticker Tape */}
                <div className='flex gap-8 overflow-hidden bg-[#4CAF50] py-1 text-[10px] font-black whitespace-nowrap text-[#0f1712] select-none'>
                    <div className='flex animate-[marquee_20s_linear_infinite] gap-12'>
                        {Object.entries(COMMODITY_DATA).map(([key, data]) => (
                            <span key={key} className='flex items-center gap-2 tracking-widest uppercase'>
                                {data.name}: {data.current} ETB
                                <span className={data.change > 0 ? 'text-white' : 'text-red-900'}>
                                    {data.change > 0 ? '▲' : '▼'} {Math.abs(data.change)}%
                                </span>
                            </span>
                        ))}
                        {Object.entries(COMMODITY_DATA).map(([key, data]) => (
                            <span key={key + 'dup'} className='flex items-center gap-2 tracking-widest uppercase'>
                                {data.name}: {data.current} ETB
                                <span className={data.change > 0 ? 'text-white' : 'text-red-900'}>
                                    {data.change > 0 ? '▲' : '▼'} {Math.abs(data.change)}%
                                </span>
                            </span>
                        ))}
                    </div>
                </div>

                <div className='relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:py-16'>
                    <div className='space-y-6'>
                        <div className='inline-flex items-center gap-2 rounded border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#4CAF50] uppercase backdrop-blur-md'>
                            <Activity size={12} className='animate-pulse' /> Market Intelligence Unit
                        </div>
                        <h1 className='text-5xl font-black tracking-tighter text-white uppercase lg:text-6xl'>
                            Data-Driven <br />
                            <span className='bg-gradient-to-r from-[#4CAF50] to-teal-500 bg-clip-text text-transparent'>
                                Decisions
                            </span>
                        </h1>
                        <p className='max-w-lg text-sm leading-relaxed text-gray-400'>
                            Access industrial-grade market analytics, real-time commodity pricing from ECX simulation,
                            and hyper-local yield forecasting. Optimized for the Ethiopian agricultural ecosystem.
                        </p>
                        <div className='flex gap-4 pt-4'>
                            <button className='flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-xs font-black tracking-widest text-[#0f1712] uppercase transition hover:bg-gray-200'>
                                <FileText size={16} /> Export Report
                            </button>
                            <button className='flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-xs font-black tracking-widest text-white uppercase transition hover:bg-white/10'>
                                <Database size={16} /> API Access
                            </button>
                        </div>
                    </div>

                    {/* Abstract Data Visualization Hero Graphic */}
                    <div className='group relative h-[300px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#141f18] to-black p-6 shadow-2xl'>
                        {/* FIX APPLIED: Added unoptimized prop to bypass host check */}
                        <Image
                            src={HERO_IMAGE}
                            alt='Data'
                            fill
                            className='object-cover opacity-20 mix-blend-overlay'
                            unoptimized
                        />
                        <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(76,175,80,0.1),transparent)]' />

                        {/* Floating Cards Simulation */}
                        <div className='absolute top-1/2 left-1/2 flex h-[60%] w-[80%] -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-xl border border-[#4CAF50]/30 bg-black/40 p-4 backdrop-blur-md transition-transform duration-700 group-hover:scale-105'>
                            <div className='flex items-center justify-between border-b border-white/10 pb-2'>
                                <span className='text-[10px] font-bold text-[#4CAF50] uppercase'>Live Index</span>
                                <div className='flex gap-1'>
                                    <span className='h-2 w-2 rounded-full bg-red-500'></span>
                                    <span className='h-2 w-2 rounded-full bg-yellow-500'></span>
                                    <span className='h-2 w-2 animate-pulse rounded-full bg-green-500'></span>
                                </div>
                            </div>
                            <div className='relative h-20 w-full'>
                                <CustomLineChart data={[10, 25, 18, 40, 35, 60, 55, 80]} color='#4CAF50' height={60} />
                            </div>
                            <div className='flex justify-between font-mono text-[10px] text-gray-400'>
                                <span>09:00 AM</span>
                                <span>04:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- DASHBOARD NAVIGATION --- */}
            <div className='sticky top-[70px] z-[90] border-y border-white/10 bg-[#0f1712]/95 backdrop-blur'>
                <div className='mx-auto max-w-7xl overflow-x-auto px-6'>
                    <div className='flex min-w-max gap-8'>
                        {[
                            { id: 'COMMODITIES', label: 'Price Intelligence', icon: DollarSign },
                            { id: 'YIELDS', label: 'Regional Yields', icon: BarChart3 },
                            { id: 'DIGITAL', label: 'Logistics & Digital', icon: Wifi },
                            { id: 'RISK', label: 'Climate Resilience', icon: AlertTriangle }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 border-b-2 py-4 text-[10px] font-black tracking-[0.15em] uppercase transition-all lg:text-xs ${
                                    activeTab === tab.id
                                        ? 'border-[#4CAF50] text-[#4CAF50]'
                                        : 'border-transparent text-gray-500 hover:text-white'
                                }`}>
                                <tab.icon size={14} /> {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- MAIN DASHBOARD CONTENT --- */}
            <main className='mx-auto min-h-[60vh] max-w-7xl px-6 py-12'>
                {/* === TAB 1: COMMODITIES (BLOOMBERG STYLE) === */}
                {activeTab === 'COMMODITIES' && (
                    <div className='animate-in fade-in slide-in-from-bottom-4 grid grid-cols-1 gap-6 duration-500 lg:grid-cols-12'>
                        {/* Left: Crop Selector List */}
                        <div className='space-y-3 lg:col-span-3'>
                            {Object.entries(COMMODITY_DATA).map(([key, data]) => (
                                <button
                                    key={key}
                                    onClick={() => setSelectedCrop(key as any)}
                                    className={`group w-full rounded-xl border p-4 text-left transition-all ${
                                        selectedCrop === key
                                            ? 'border-[#4CAF50] bg-[#1a2e21] shadow-[0_0_15px_rgba(76,175,80,0.2)]'
                                            : 'border-white/5 bg-[#141f18] hover:bg-[#1a2e21]'
                                    }`}>
                                    <div className='mb-2 flex items-start justify-between'>
                                        <span
                                            className={`text-xs font-black tracking-wider uppercase ${selectedCrop === key ? 'text-white' : 'text-gray-400'}`}>
                                            {data.name}
                                        </span>
                                        {selectedCrop === key && (
                                            <div className='h-1.5 w-1.5 animate-ping rounded-full bg-[#4CAF50]' />
                                        )}
                                    </div>
                                    <div className='flex items-end justify-between'>
                                        <span className='text-xl font-bold text-white'>
                                            {data.current.toLocaleString()}{' '}
                                            <span className='text-[10px] font-normal text-gray-500'>ETB</span>
                                        </span>
                                        <span
                                            className={`text-xs font-bold ${data.change > 0 ? 'text-[#4CAF50]' : 'text-red-500'}`}>
                                            {data.change > 0 ? '+' : ''}
                                            {data.change}%
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Right: Main Chart Area */}
                        <div className='relative rounded-3xl border border-white/10 bg-[#141f18] p-6 lg:col-span-9 lg:p-8'>
                            <div className='mb-8 flex items-center justify-between'>
                                <div>
                                    <h2 className='flex items-center gap-3 text-2xl font-black tracking-tight text-white uppercase'>
                                        {cropData.name} Analysis
                                    </h2>
                                    <p className='mt-1 text-xs tracking-widest text-gray-400 uppercase'>
                                        Market Volatility: <span className='text-white'>{cropData.volatility}</span> •
                                        Source: ECX Simulation
                                    </p>
                                </div>
                                <div className='flex gap-2'>
                                    {['1W', '1M', '3M', '1Y'].map((range) => (
                                        <button
                                            key={range}
                                            className='rounded border border-white/10 bg-black/20 px-3 py-1 text-[10px] font-bold text-gray-400 hover:bg-white/10 hover:text-white'>
                                            {range}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Main Chart Visualization */}
                            <div className='relative h-[300px] w-full'>
                                <div className='absolute inset-0 grid grid-rows-4 border-b border-l border-white/10'>
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className='h-full w-full border-t border-white/5' />
                                    ))}
                                </div>
                                <div className='relative z-10 h-full pt-4 pr-4'>
                                    <CustomLineChart
                                        data={cropData.trend}
                                        color={cropData.change > 0 ? '#4CAF50' : '#EF4444'}
                                        height={100}
                                    />
                                </div>
                            </div>

                            {/* Metric Cards below Chart */}
                            <div className='mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6'>
                                <div className='space-y-1'>
                                    <div className='text-[10px] font-bold text-gray-500 uppercase'>52W High</div>
                                    <div className='text-lg font-bold text-white'>
                                        {(cropData.current * 1.1).toFixed(0)} ETB
                                    </div>
                                </div>
                                <div className='space-y-1'>
                                    <div className='text-[10px] font-bold text-gray-500 uppercase'>52W Low</div>
                                    <div className='text-lg font-bold text-white'>
                                        {(cropData.current * 0.85).toFixed(0)} ETB
                                    </div>
                                </div>
                                <div className='space-y-1'>
                                    <div className='text-[10px] font-bold text-gray-500 uppercase'>Volume (Qt)</div>
                                    <div className='text-lg font-bold text-white'>12,450</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* === TAB 2: REGIONAL YIELDS (BARS & DONUTS) === */}
                {activeTab === 'YIELDS' && (
                    <div className='animate-in fade-in zoom-in-95 grid grid-cols-1 gap-8 duration-500 lg:grid-cols-2'>
                        {/* Card 1: Yield Comparison */}
                        <div className='flex flex-col rounded-3xl border border-white/10 bg-[#141f18] p-8'>
                            <h3 className='mb-2 flex items-center gap-2 text-lg font-black tracking-wider text-white uppercase'>
                                <BarChart3 className='text-[#4CAF50]' size={18} /> Productivity Index
                            </h3>
                            <p className='mb-8 text-xs text-gray-400'>Yield (Quintals/Hectare) vs. Regional Targets</p>

                            <div className='h-64 flex-1'>
                                <BarChartComp />
                            </div>
                        </div>

                        {/* Card 2: Market Share Donut (CSS Conic Gradient simulation) */}
                        <div className='relative overflow-hidden rounded-3xl border border-white/10 bg-[#141f18] p-8'>
                            <h3 className='mb-6 flex items-center gap-2 text-lg font-black tracking-wider text-white uppercase'>
                                <PieChart className='text-blue-500' size={18} /> Distribution Channels
                            </h3>

                            <div className='flex flex-col items-center gap-8 md:flex-row'>
                                <div className='relative h-48 w-48 rounded-full bg-[conic-gradient(#4CAF50_60%,#F59E0B_60%_85%,#3B82F6_85%)] shadow-2xl'>
                                    <div className='absolute inset-4 flex flex-col items-center justify-center rounded-full bg-[#141f18]'>
                                        <span className='text-3xl font-black text-white'>60%</span>
                                        <span className='text-[9px] text-gray-400 uppercase'>Export</span>
                                    </div>
                                </div>

                                <div className='flex-1 space-y-4'>
                                    {[
                                        { label: 'Export (ECX)', val: '60%', color: 'bg-[#4CAF50]' },
                                        { label: 'Local Market', val: '25%', color: 'bg-[#F59E0B]' },
                                        { label: 'Cooperative Process', val: '15%', color: 'bg-[#3B82F6]' }
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            className='group flex cursor-pointer items-center justify-between rounded p-2 transition hover:bg-white/5'>
                                            <div className='flex items-center gap-3'>
                                                <div
                                                    className={`h-3 w-3 rounded-full ${item.color} shadow-[0_0_10px_currentColor]`}></div>
                                                <span className='text-xs font-bold text-gray-300 uppercase'>
                                                    {item.label}
                                                </span>
                                            </div>
                                            <span className='text-sm font-black text-white'>{item.val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* === TAB 3: DIGITAL & LOGISTICS (MAP & GAUGES) === */}
                {activeTab === 'DIGITAL' && (
                    <div className='animate-in fade-in slide-in-from-right-8 duration-500'>
                        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
                            {/* Connectivity Map Simulation */}
                            <div className='relative min-h-[400px] overflow-hidden rounded-3xl border border-white/10 bg-[#141f18] p-0 lg:col-span-2'>
                                {/* FIX APPLIED: Added unoptimized prop */}
                                <Image
                                    src={MAP_TEXTURE}
                                    alt='Map'
                                    fill
                                    className='object-cover opacity-30 grayscale'
                                    unoptimized
                                />
                                <div className='absolute inset-0 bg-[#141f18]/60' />

                                {/* Simulated Interactive Map Points */}
                                <div className='absolute inset-0'>
                                    {[
                                        { top: '30%', left: '45%' },
                                        { top: '50%', left: '50%' },
                                        { top: '60%', left: '35%' }
                                    ].map((pos, i) => (
                                        <div key={i} className='group absolute cursor-pointer' style={pos}>
                                            <div className='absolute h-4 w-4 animate-ping rounded-full bg-[#4CAF50] opacity-75'></div>
                                            <div className='relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-black bg-[#4CAF50] shadow-[0_0_20px_#4CAF50]'>
                                                <Wifi size={8} className='text-black' />
                                            </div>
                                            {/* Tooltip on Map */}
                                            <div className='absolute top-0 left-6 w-32 rounded border border-white/10 bg-black/90 p-2 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100'>
                                                <div className='text-[10px] font-bold text-white uppercase'>
                                                    Network Node {i + 1}
                                                </div>
                                                <div className='text-[9px] text-gray-400'>4G LTE Available</div>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Connection Lines (SVG Overlay) */}
                                    <svg className='pointer-events-none absolute inset-0 h-full w-full opacity-40'>
                                        <path
                                            d='M350 150 Q 400 250 300 300'
                                            stroke='#4CAF50'
                                            strokeWidth='2'
                                            fill='none'
                                            strokeDasharray='5,5'
                                        />
                                        <path d='M400 250 L 500 200' stroke='#4CAF50' strokeWidth='2' fill='none' />
                                    </svg>
                                </div>

                                <div className='absolute bottom-4 left-4'>
                                    <div className='rounded-lg border border-white/10 bg-black/80 px-4 py-2 backdrop-blur'>
                                        <h4 className='flex items-center gap-2 text-xs font-black text-white uppercase'>
                                            <Truck size={12} /> Logistics Corridor
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            {/* Digital Maturity Gauges */}
                            <div className='flex flex-col gap-6'>
                                <div className='flex flex-1 flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#141f18] p-6 text-center'>
                                    <h3 className='mb-6 text-xs font-black tracking-widest text-gray-500 uppercase'>
                                        Regional Digital Penetration
                                    </h3>
                                    <div className='grid grid-cols-2 gap-8'>
                                        <GaugeChart value={85} label='Addis Zuria' subLabel='Fiber/4G' />
                                        <GaugeChart value={45} label='Jimma Zone' subLabel='3G/2G' />
                                    </div>
                                </div>
                                <div className='relative overflow-hidden rounded-3xl bg-[#4CAF50] p-6'>
                                    <div className='absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-white/20 blur-2xl'></div>
                                    <h3 className='relative z-10 mb-2 text-xl font-black text-[#0f1712] uppercase'>
                                        Connect Now
                                    </h3>
                                    <p className='relative z-10 mb-4 text-xs font-bold text-[#0f1712]/70'>
                                        Join the SMS alert network for daily price updates in offline zones.
                                    </p>
                                    <button className='relative z-10 w-full rounded-lg bg-[#0f1712] py-3 text-xs font-black tracking-widest text-white uppercase transition hover:bg-black/80'>
                                        Register Phone
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* === TAB 4: RISK & CLIMATE (RADAR) === */}
                {activeTab === 'RISK' && (
                    <div className='animate-in fade-in zoom-in-95 duration-500'>
                        <div className='relative overflow-hidden rounded-3xl border border-white/10 bg-[#141f18] p-8 lg:p-12'>
                            {/* Background Elements */}
                            <div className='absolute top-0 right-0 rounded-full bg-orange-500/10 p-32 blur-[100px]'></div>

                            <div className='relative z-10 grid grid-cols-1 items-center gap-12 md:grid-cols-2'>
                                <div>
                                    <div className='mb-4 flex items-center gap-3'>
                                        <div className='rounded-lg bg-orange-500/20 p-3 text-orange-500'>
                                            <AlertTriangle size={24} />
                                        </div>
                                        <h2 className='text-3xl font-black text-white uppercase'>Resilience Profile</h2>
                                    </div>
                                    <p className='mb-8 text-sm leading-relaxed text-gray-400'>
                                        Comparative analysis of agricultural zones against climate stressors. Data
                                        aggregated from meteorological stations and historical crop failure reports.
                                    </p>

                                    <div className='space-y-4'>
                                        <div className='flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4'>
                                            <div className='flex items-center gap-3'>
                                                <CloudRain className='text-blue-400' size={20} />
                                                <span className='text-sm font-bold text-white'>
                                                    Precipitation Forecast
                                                </span>
                                            </div>
                                            <span className='rounded bg-[#4CAF50]/10 px-2 py-1 text-xs font-black text-[#4CAF50]'>
                                                NORMAL
                                            </span>
                                        </div>
                                        <div className='flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4'>
                                            <div className='flex items-center gap-3'>
                                                <Sun className='text-orange-400' size={20} />
                                                <span className='text-sm font-bold text-white'>
                                                    Soil Moisture Index
                                                </span>
                                            </div>
                                            <span className='rounded bg-orange-500/10 px-2 py-1 text-xs font-black text-orange-500'>
                                                LOW (-12%)
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* The Radar Chart */}
                                <div className='mx-auto aspect-square w-full max-w-[400px] rounded-full border border-white/5 bg-black/20 p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]'>
                                    <RadarChart />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* --- FOOTER (KEPT AS REQUESTED) --- */}
            <footer className='border-t border-[#1a2e21] bg-[#0a100c] pt-32 pb-12 text-white'>
                <div className='mx-auto max-w-7xl px-6'>
                    <div className='grid grid-cols-1 gap-20 pb-24 lg:grid-cols-12'>
                        <div className='col-span-1 space-y-10 lg:col-span-4'>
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
                                {[Phone, Twitter, Linkedin, Mail].map((Icon, i) => (
                                    <button
                                        key={i}
                                        className='group flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 transition hover:bg-[#4CAF50] hover:text-white'>
                                        <Icon size={20} className='transition group-hover:scale-110' />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className='col-span-1 grid grid-cols-2 gap-12 text-xs font-bold tracking-widest text-gray-600 uppercase lg:col-span-8'>
                            {/* Simulated Footer Links to match structure */}
                            <div>
                                <h4 className='mb-6 text-white'>Platform</h4>
                                <ul className='space-y-4'>
                                    <li>Market Analysis</li>
                                    <li>Expert Network</li>
                                    <li>Academy</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className='mb-6 text-white'>Legal</h4>
                                <ul className='space-y-4'>
                                    <li>{t.footer.priv}</li>
                                    <li>{t.footer.terms}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-6 border-t border-slate-800 pt-12'>
                        <p className='text-[9px] font-black tracking-[0.6em] text-slate-700 uppercase'>
                            © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
