'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    Activity,
    ArrowRight,
    Battery,
    BatteryCharging,
    ChevronRight,
    Cpu,
    Droplets,
    Factory,
    Filter,
    Gauge,
    Globe,
    Leaf,
    Menu,
    Phone,
    Play,
    Search,
    Settings,
    Signal,
    Smartphone,
    Sun,
    Timer,
    Wind,
    X,
    Zap
} from 'lucide-react';

// --- CONSTANTS & IMAGES ---

const HERO_IMAGE = 'https://images.unsplash.com/photo-1615811361269-6c8a9143927e?q=80&w=2000&auto=format&fit=crop'; // Agricultural Drone
const TECH_PATTERN = 'https://www.transparenttextures.com/patterns/diagmonds-light.png';

// --- MOCK DATA: INNOVATIVE MACHINES ---

const MACHINES = [
    {
        id: 'M-101',
        name: 'SkyGuardian X1 Agri-Drone',
        category: 'Robotics',
        energy: 'Battery',
        price: 450000,
        image: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=800&auto=format&fit=crop', // Drone
        desc: 'Autonomous multispectral mapping and precision spraying drone optimized for Ethiopian highland topography.',
        roi_months: 14,
        eco_score: 98,
        specs: {
            power: '12000 mAh',
            coverage: '40 Ha/Day',
            weight: '12kg'
        },
        efficiency: { manual: 10, machine: 95 }, // Efficiency vs Traditional
        radar: { versatility: 80, cost: 60, ease: 70, durability: 85, tech: 100 }
    },
    {
        id: 'M-102',
        name: 'SunFlow Pro Irrigation',
        category: 'Solar Tools',
        energy: 'Solar',
        price: 85000,
        image: 'https://images.unsplash.com/photo-1622268884964-b81605c44426?q=80&w=800&auto=format&fit=crop', // Solar Panel/Pump
        desc: 'Off-grid solar submersible pump system. Zero fuel costs. Ideal for remote zones in Somali and Afar regions.',
        roi_months: 8,
        eco_score: 100,
        specs: {
            power: '2.5 kW',
            flow: '15k L/hr',
            lifespan: '15 Years'
        },
        efficiency: { manual: 25, machine: 90 },
        radar: { versatility: 60, cost: 90, ease: 95, durability: 90, tech: 75 }
    },
    {
        id: 'M-103',
        name: 'Highland Mule 2WD',
        category: 'Micro-Mech',
        energy: 'Hybrid',
        price: 120000,
        image: 'https://images.unsplash.com/photo-1592983794353-839352e89793?q=80&w=800&auto=format&fit=crop', // Small Tractor
        desc: 'Two-wheel walk-behind tractor designed for teff and wheat farming on steep slopes. Attachments included.',
        roi_months: 18,
        eco_score: 75,
        specs: {
            power: '18 HP',
            fuel: 'Diesel/Elec',
            load: '800kg'
        },
        efficiency: { manual: 15, machine: 85 },
        radar: { versatility: 95, cost: 70, ease: 60, durability: 95, tech: 50 }
    },
    {
        id: 'M-104',
        name: 'SoilSense AI Station',
        category: 'IoT & Sensors',
        energy: 'Solar',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop', // Sensor
        desc: 'Connected weather and soil probe station. Sends NPK and moisture alerts via SMS/App to farmers.',
        roi_months: 6,
        eco_score: 100,
        specs: {
            conn: 'GSM/LoRa',
            sensors: '5 Types',
            autonomy: 'Infinite'
        },
        efficiency: { manual: 5, machine: 99 },
        radar: { versatility: 40, cost: 95, ease: 90, durability: 70, tech: 100 }
    }
];

const SUCCESS_STORIES = [
    {
        name: 'Oromia Coffee Union',
        machine: 'SkyGuardian X1',
        quote: 'We reduced pesticide use by 40% and mapped 500 hectares in two days.'
    },
    {
        name: 'Adama Fruit Coop',
        machine: 'SunFlow Pro',
        quote: 'Our fuel costs dropped to zero. The solar pump saved our harvest during the drought.'
    }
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
            help: 'Discover Machines'
        },
        hero: {
            title: 'Future Farming',
            subtitle: 'Showcase of Robotics, AI & Renewable Energy',
            search_ph: 'Search machines (e.g. Drone, Solar)...',
            filter: 'Filter'
        },
        labels: {
            roi: 'ROI Speed',
            eco: 'Eco Score',
            eff: 'Efficiency Gain',
            perf: 'Performance Matrix',
            months: 'Months'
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
            help: 'አዳዲስ ማሽኖችን ያግኙ'
        },
        hero: {
            title: 'የወደፊት ግብርና',
            subtitle: 'የሮቦቲክስ፣ AI እና ታዳሽ ኃይል ማሳያ',
            search_ph: 'ማሽኖችን ይፈልጉ...',
            filter: 'አጣራ'
        },
        labels: {
            roi: 'የኢንቨስትመንት መመለሻ',
            eco: 'የአካባቢ ተጽዕኖ',
            eff: 'የብቃት ጭማሪ',
            perf: 'የአፈጻጸም መለኪያ',
            months: 'ወራት'
        },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '...' },
        nav: { help: 'Maashinii Haaraa' },
        hero: { title: 'Qonna Boruu' },
        labels: { roi: 'ROI' },
        footer: { vision: '...' }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '...' },
        nav: { help: 'ሓድሽ ማሽን' },
        hero: { title: 'ሕርሻ መጻኢ' },
        labels: { roi: 'ROI' },
        footer: { vision: '...' }
    }
};

// --- CUSTOM TECH CHARTS ---

// 1. ROI Circular Gauge
const ROIGauge = ({ months }: { months: number }) => {
    const max = 24; // 2 years baseline
    const percentage = Math.max(0, Math.min(100, ((max - months) / max) * 100));
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    const color = months <= 12 ? '#4ade80' : months <= 18 ? '#facc15' : '#f87171';

    return (
        <div className='relative flex flex-col items-center'>
            <svg className='h-20 w-20 -rotate-90'>
                <circle cx='40' cy='40' r={radius} stroke='#1e293b' strokeWidth='6' fill='none' />
                <circle
                    cx='40'
                    cy='40'
                    r={radius}
                    stroke={color}
                    strokeWidth='6'
                    fill='none'
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap='round'
                    className='transition-all duration-1000 ease-out'
                />
            </svg>
            <div className='absolute inset-0 flex flex-col items-center justify-center'>
                <span className='text-xl font-black text-white'>{months}</span>
                <span className='text-[8px] text-gray-400 uppercase'>Months</span>
            </div>
        </div>
    );
};

// 2. Performance Radar
const TechRadar = ({ data }: { data: any }) => {
    const labels = ['Versatility', 'Cost', 'Ease', 'Durability', 'Tech Level'];
    const keys = ['versatility', 'cost', 'ease', 'durability', 'tech'];
    const count = labels.length;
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
            {[20, 40, 60, 80].map((r, i) => (
                <circle key={i} cx={center} cy={center} r={r} fill='none' stroke='#334155' strokeWidth='1' />
            ))}
            {labels.map((label, i) => {
                const p = getPoint(105, i);

                return (
                    <text
                        key={i}
                        x={p.split(',')[0]}
                        y={p.split(',')[1]}
                        textAnchor='middle'
                        fill='#94a3b8'
                        alignmentBaseline='middle'>
                        {label.toUpperCase()}
                    </text>
                );
            })}
            <polygon points={points} fill='rgba(6, 182, 212, 0.3)' stroke='#06b6d4' strokeWidth='2' />
            {keys.map((k, i) => {
                const p = getPoint(data[k], i);

                return (
                    <circle
                        key={i}
                        cx={p.split(',')[0]}
                        cy={p.split(',')[1]}
                        r='3'
                        fill='#22d3ee'
                        className='animate-pulse'
                    />
                );
            })}
        </svg>
    );
};

// 3. Efficiency Bar Comparison
const EfficiencyChart = ({ data }: { data: { manual: number; machine: number } }) => {
    return (
        <div className='w-full space-y-3'>
            <div>
                <div className='mb-1 flex justify-between text-[10px] text-gray-400'>
                    <span>TRADITIONAL METHOD</span>
                    <span>{data.manual}%</span>
                </div>
                <div className='h-2 w-full overflow-hidden rounded-full bg-slate-800'>
                    <div style={{ width: `${data.manual}%` }} className='h-full rounded-full bg-gray-600'></div>
                </div>
            </div>
            <div>
                <div className='mb-1 flex justify-between text-[10px] font-bold text-cyan-400'>
                    <span>NEW TECH</span>
                    <span>{data.machine}%</span>
                </div>
                <div className='h-2 w-full overflow-hidden rounded-full bg-slate-800'>
                    <div
                        style={{ width: `${data.machine}%` }}
                        className='h-full animate-[width_1s_ease-out] rounded-full bg-gradient-to-r from-cyan-500 to-green-500'></div>
                </div>
            </div>
        </div>
    );
};

// 4. Adoption Timeline
const AdoptionTimeline = () => {
    const steps = [
        { year: '2025', title: 'Agri-Drones', desc: 'Mapping & Spraying', active: true },
        { year: '2027', title: 'Auto-Irrigation', desc: 'IoT Sensors Scale', active: false },
        { year: '2030', title: 'Swarm Robotics', desc: 'Auto-Harvesting', active: false },
        { year: '2035', title: 'AI Ecosystem', desc: 'Fully Autonomous', active: false }
    ];

    return (
        <div className='relative pt-8 pb-4'>
            <div className='absolute top-10 left-0 h-0.5 w-full bg-slate-800'></div>
            <div className='grid grid-cols-4 gap-2'>
                {steps.map((step, i) => (
                    <div key={i} className='relative flex flex-col items-center text-center'>
                        <div
                            className={`z-10 mb-3 h-4 w-4 rounded-full border-2 ${step.active ? 'border-cyan-300 bg-cyan-500 shadow-[0_0_10px_#06b6d4]' : 'border-slate-700 bg-slate-900'}`}></div>
                        <span className='text-xs font-black text-white'>{step.year}</span>
                        <span
                            className={`mt-1 text-[10px] font-bold uppercase ${step.active ? 'text-cyan-400' : 'text-gray-600'}`}>
                            {step.title}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- SUB-COMPONENTS (LAYOUT) ---

const TopBar = ({ lang, setLang, t }: any) => {
    return (
        <div className='border-b border-slate-800 bg-[#020617] px-6 py-2 text-[11px] text-gray-400'>
            <div className='mx-auto flex max-w-7xl items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                        <Globe size={14} className='transition group-hover:text-cyan-400' />
                        <div className='flex gap-3'>
                            {['en', 'am', 'or', 'ti'].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={
                                        lang === l
                                            ? 'font-black text-cyan-400 uppercase underline'
                                            : 'uppercase opacity-70 hover:text-white'
                                    }>
                                    {l === 'en' ? 'ENG' : l}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-6 font-semibold tracking-tighter uppercase opacity-80'>
                    <a href='tel:+2510904003068' className='flex items-center gap-2 transition hover:text-cyan-400'>
                        <Phone size={12} className='text-cyan-400' /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

const Header = ({ isScrolled, t }: any) => (
    <header
        className={`sticky top-0 z-[100] transition-all duration-500 ${isScrolled ? 'border-b border-slate-800 bg-[#020617]/95 py-2 shadow-lg backdrop-blur-md' : 'border-b border-transparent bg-[#020617] py-5'}`}>
        <div className='mx-auto flex max-w-7xl items-center gap-10 px-6'>
            <Link href='/' className='group flex items-center gap-3'>
                <div className={`rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2 text-white`}>
                    <Cpu size={28} />
                </div>
                <div className='flex flex-col'>
                    <span className={`text-2xl leading-none font-black tracking-tighter text-white`}>AGROSPACE</span>
                    <span className='text-[9px] font-black tracking-[0.3em] text-cyan-400 uppercase'>
                        Tech Showroom
                    </span>
                </div>
            </Link>
            <div className='flex flex-1 justify-end'>
                <div className={`flex items-center gap-8 text-xs font-black tracking-widest text-gray-400 uppercase`}>
                    {['ship', 'mach', 'seed', 'biz'].map((k) => (
                        <Link key={k} href='#' className='transition hover:text-cyan-400'>
                            {t.nav[k]}
                        </Link>
                    ))}
                    <Link href='#' className='border-b-2 border-cyan-400 pb-1 text-cyan-400'>
                        {t.nav.help}
                    </Link>
                </div>
            </div>
        </div>
    </header>
);

// --- MAIN PAGE ---

export default function DiscoverMachinesPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);

    // Filters
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEnergy, setSelectedEnergy] = useState('All');
    const [selectedMachine, setSelectedMachine] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const filteredMachines = MACHINES.filter((m) => {
        const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesEnergy = selectedEnergy === 'All' || m.energy === selectedEnergy;

        return matchesSearch && matchesEnergy;
    });

    return (
        <div className='flex min-h-screen flex-col bg-[#0B1120] font-sans text-slate-100 selection:bg-cyan-500 selection:text-white'>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <Header isScrolled={isScrolled} t={t} />

            {/* --- HERO: IMMERSIVE 3D FEEL --- */}
            {/* CORRECTION: Increased min-h and added pb-32 to accommodate the timeline */}
            <div className='relative flex min-h-[700px] items-center overflow-hidden border-b border-slate-800 pb-32'>
                <Image src={HERO_IMAGE} alt='Hero' fill className='object-cover opacity-20' unoptimized />
                <div className='absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent'></div>
                <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `url(${TECH_PATTERN})` }}></div>

                <div className='relative z-10 mx-auto w-full max-w-7xl px-6'>
                    <div className='max-w-3xl'>
                        <div className='mb-6 inline-flex animate-pulse items-center gap-2 rounded border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-cyan-400 uppercase backdrop-blur-md'>
                            <Zap size={12} /> Innovation Lab v4.0
                        </div>
                        <h1 className='mb-6 text-5xl font-black tracking-tighter text-white uppercase md:text-7xl'>
                            {t.hero.title} <br />
                            <span className='bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent'>
                                Revolution
                            </span>
                        </h1>
                        <p className='mb-10 max-w-xl text-lg leading-relaxed font-light text-gray-400'>
                            {t.hero.subtitle}. Explore the machines capable of transforming the Ethiopian agricultural
                            landscape.
                        </p>

                        {/* Search & Filter Bar */}
                        <div className='mb-12 flex max-w-2xl flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl md:flex-row'>
                            <div className='relative flex-1'>
                                <Search className='absolute top-1/2 left-4 -translate-y-1/2 text-gray-400' size={20} />
                                <input
                                    type='text'
                                    placeholder={t.hero.search_ph}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className='h-12 w-full bg-transparent pr-4 pl-12 text-sm font-bold text-white placeholder:text-gray-500 focus:outline-none'
                                />
                            </div>
                            <div className='flex gap-2'>
                                <select
                                    value={selectedEnergy}
                                    onChange={(e) => setSelectedEnergy(e.target.value)}
                                    className='h-12 rounded-xl border border-white/10 bg-[#0B1120] px-6 text-xs font-bold text-gray-300 uppercase transition hover:border-cyan-500/50 focus:outline-none'>
                                    <option value='All'>All Energy</option>
                                    <option value='Solar'>Solar</option>
                                    <option value='Battery'>Battery</option>
                                    <option value='Hybrid'>Hybrid</option>
                                </select>
                                <button className='flex h-12 items-center gap-2 rounded-xl bg-cyan-500 px-6 text-xs font-black text-[#0B1120] uppercase transition hover:bg-cyan-400'>
                                    <Filter size={14} /> {t.hero.filter}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tech Timeline (Absolute Bottom) */}
                <div className='absolute bottom-0 left-0 hidden w-full border-t border-slate-800 bg-[#0B1120]/90 px-6 py-4 lg:block'>
                    <div className='mx-auto max-w-7xl'>
                        <div className='mb-2 text-[10px] font-black tracking-widest text-gray-500 uppercase'>
                            Technology Roadmap
                        </div>
                        <AdoptionTimeline />
                    </div>
                </div>
            </div>

            {/* --- SHOWROOM GRID --- */}
            <main className='mx-auto w-full max-w-7xl px-6 py-16'>
                <div className='mb-8 flex items-center justify-between'>
                    <h2 className='flex items-center gap-3 text-2xl font-black tracking-tight text-white uppercase'>
                        <Settings className='text-cyan-500' /> New Arrivals
                    </h2>
                    <div className='font-mono text-xs text-gray-500'>{filteredMachines.length} UNITS DETECTED</div>
                </div>

                <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
                    {filteredMachines.map((machine) => (
                        <div
                            key={machine.id}
                            className='group relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]'>
                            {/* Image Area */}
                            <div className='relative h-64 w-full overflow-hidden bg-[#020617]'>
                                <Image
                                    src={machine.image}
                                    alt={machine.name}
                                    fill
                                    className='object-cover opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100'
                                    unoptimized
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent'></div>

                                {/* Floating Badges */}
                                <div className='absolute top-4 left-4 flex flex-col gap-2'>
                                    <span className='rounded-full border border-cyan-500/30 bg-cyan-500/20 px-3 py-1 text-[9px] font-black tracking-widest text-cyan-400 uppercase backdrop-blur-md'>
                                        {machine.category}
                                    </span>
                                    {machine.energy === 'Solar' && (
                                        <span className='flex w-fit items-center gap-1 rounded-full border border-yellow-500/30 bg-yellow-500/20 px-3 py-1 text-[9px] font-black tracking-widest text-yellow-400 uppercase backdrop-blur-md'>
                                            <Sun size={10} /> Solar
                                        </span>
                                    )}
                                </div>

                                {/* Eco Badge */}
                                <div className='absolute top-4 right-4'>
                                    <div className='relative flex h-12 w-12 items-center justify-center'>
                                        <svg className='h-full w-full -rotate-90'>
                                            <circle
                                                cx='24'
                                                cy='24'
                                                r='20'
                                                stroke='#1e293b'
                                                strokeWidth='3'
                                                fill='none'
                                            />
                                            <circle
                                                cx='24'
                                                cy='24'
                                                r='20'
                                                stroke='#4ade80'
                                                strokeWidth='3'
                                                fill='none'
                                                strokeDasharray='126'
                                                strokeDashoffset={126 - (machine.eco_score / 100) * 126}
                                                strokeLinecap='round'
                                            />
                                        </svg>
                                        <div className='absolute inset-0 flex flex-col items-center justify-center'>
                                            <Leaf size={12} className='text-green-400' />
                                            <span className='text-[8px] font-bold text-green-400'>
                                                {machine.eco_score}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className='p-6'>
                                <h3 className='mb-2 text-xl font-bold text-white transition-colors group-hover:text-cyan-400'>
                                    {machine.name}
                                </h3>
                                <div className='mb-4 flex items-end justify-between border-b border-slate-800 pb-4'>
                                    <div>
                                        <div className='text-[10px] font-bold text-gray-500 uppercase'>
                                            Price Estimate
                                        </div>
                                        <div className='font-mono text-lg text-white'>
                                            {machine.price.toLocaleString()} ETB
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedMachine(machine)}
                                        className='flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-cyan-400 transition-all hover:bg-cyan-500 hover:text-[#0B1120]'>
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                                <div className='grid grid-cols-3 gap-2 text-center'>
                                    <div className='rounded-lg border border-slate-800 bg-slate-900 p-2'>
                                        <div className='mb-1 flex justify-center text-cyan-400'>
                                            <Activity size={14} />
                                        </div>
                                        <div className='text-[9px] font-bold text-gray-400 uppercase'>High Eff.</div>
                                    </div>
                                    <div className='rounded-lg border border-slate-800 bg-slate-900 p-2'>
                                        <div className='mb-1 flex justify-center text-green-400'>
                                            <BatteryCharging size={14} />
                                        </div>
                                        <div className='text-[9px] font-bold text-gray-400 uppercase'>
                                            {machine.energy}
                                        </div>
                                    </div>
                                    <div className='rounded-lg border border-slate-800 bg-slate-900 p-2'>
                                        <div className='mb-1 flex justify-center text-purple-400'>
                                            <Signal size={14} />
                                        </div>
                                        <div className='text-[9px] font-bold text-gray-400 uppercase'>IoT Ready</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* --- SUCCESS STORIES CAROUSEL --- */}
                <div className='mt-20'>
                    <div className='mb-8 flex items-center gap-4'>
                        <div className='h-px flex-1 bg-gradient-to-r from-transparent to-slate-800'></div>
                        <h2 className='text-sm font-black tracking-widest text-gray-500 uppercase'>
                            Pilot Program Success
                        </h2>
                        <div className='h-px flex-1 bg-gradient-to-l from-transparent to-slate-800'></div>
                    </div>
                    <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                        {SUCCESS_STORIES.map((story, i) => (
                            <div key={i} className='rounded-r-xl border-l-4 border-cyan-500 bg-[#0F172A] p-6'>
                                <p className='mb-4 text-sm text-gray-300 italic'>"{story.quote}"</p>
                                <div className='flex items-end justify-between'>
                                    <div>
                                        <div className='text-xs font-bold text-white uppercase'>{story.name}</div>
                                        <div className='text-[10px] text-cyan-500'>Adopted: {story.machine}</div>
                                    </div>
                                    <div className='opacity-20'>
                                        <Factory size={32} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* --- MACHINE DETAIL MODAL (SIMULATED) --- */}
            {selectedMachine && (
                <div className='animate-in fade-in fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md duration-300'>
                    <div className='flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-[#0F172A] shadow-2xl md:flex-row'>
                        {/* Left: Visuals */}
                        <div className='relative flex w-full flex-col bg-black md:w-1/3'>
                            <div className='absolute top-4 left-4 z-10'>
                                <button
                                    onClick={() => setSelectedMachine(null)}
                                    className='text-white hover:text-red-500'>
                                    <X />
                                </button>
                            </div>
                            <div className='relative flex-1'>
                                <Image
                                    src={selectedMachine.image}
                                    alt='Detail'
                                    fill
                                    className='object-cover opacity-80'
                                    unoptimized
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent'></div>
                            </div>
                            <div className='bg-[#0F172A] p-6'>
                                <h2 className='mb-2 text-2xl leading-none font-black text-white uppercase'>
                                    {selectedMachine.name}
                                </h2>
                                <p className='mb-6 text-xs text-gray-400'>{selectedMachine.desc}</p>
                                <div className='flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-3'>
                                    <div className='text-[10px] text-gray-500 uppercase'>Est. ROI</div>
                                    <div className='text-xl font-black text-green-400'>
                                        {selectedMachine.roi_months} Mo.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Data Center */}
                        <div className='w-full overflow-y-auto p-6 md:w-2/3 md:p-8'>
                            <div className='mb-6 flex items-center gap-2'>
                                <Activity className='text-cyan-500' size={18} />
                                <h3 className='text-sm font-black tracking-widest text-white uppercase'>
                                    Technical Specifications
                                </h3>
                            </div>

                            {/* Top Specs Grid */}
                            <div className='mb-8 grid grid-cols-3 gap-4'>
                                {Object.entries(selectedMachine.specs).map(([key, val]: any) => (
                                    <div
                                        key={key}
                                        className='rounded-xl border border-slate-800 bg-slate-900 p-4 text-center'>
                                        <div className='mb-1 text-[10px] font-bold text-gray-500 uppercase'>{key}</div>
                                        <div className='font-mono text-sm text-cyan-400'>{val}</div>
                                    </div>
                                ))}
                            </div>

                            <div className='mb-8 grid grid-cols-1 gap-8 md:grid-cols-2'>
                                {/* Radar Chart */}
                                <div className='rounded-2xl border border-slate-800 bg-slate-900/50 p-4'>
                                    <div className='mb-4 text-center text-[10px] font-bold text-gray-500 uppercase'>
                                        {t.labels.perf}
                                    </div>
                                    <div className='h-40 w-full'>
                                        <TechRadar data={selectedMachine.radar} />
                                    </div>
                                </div>
                                {/* Efficiency & ROI */}
                                <div className='flex flex-col justify-between'>
                                    <div className='mb-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-4'>
                                        <div className='mb-4 text-[10px] font-bold text-gray-500 uppercase'>
                                            {t.labels.eff}
                                        </div>
                                        <EfficiencyChart data={selectedMachine.efficiency} />
                                    </div>
                                    <div className='flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-4'>
                                        <ROIGauge months={selectedMachine.roi_months} />
                                        <div>
                                            <div className='text-xs font-bold text-white uppercase'>Rapid Payback</div>
                                            <div className='text-[10px] text-gray-500'>
                                                Based on avg. crop yield increase.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className='w-full rounded-xl bg-cyan-500 py-4 text-sm font-black tracking-widest text-[#0B1120] uppercase shadow-[0_0_20px_rgba(6,182,212,0.4)] transition hover:bg-cyan-400'>
                                Request Demo / Quote
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FOOTER --- */}
            <footer className='border-t border-slate-800 bg-[#020617] pt-24 pb-12 text-gray-400'>
                <div className='mx-auto max-w-7xl px-6'>
                    <div className='grid grid-cols-1 gap-20 pb-16 lg:grid-cols-12'>
                        <div className='col-span-1 space-y-8 lg:col-span-4'>
                            <div className='flex items-center gap-4'>
                                <div className='rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-700 p-3 text-white'>
                                    <Factory size={24} />
                                </div>
                                <div>
                                    <h3 className='text-2xl leading-none font-[1000] tracking-tighter text-white'>
                                        AGROSPACE
                                    </h3>
                                    <p className='mt-1 text-[9px] font-black tracking-[0.4em] text-cyan-500 uppercase'>
                                        Ethiopian Marketplace
                                    </p>
                                </div>
                            </div>
                            <p className='max-w-sm text-justify text-xs leading-relaxed font-medium tracking-tighter text-slate-500 uppercase'>
                                {t.footer.vision}
                            </p>
                        </div>
                        <div className='col-span-1 flex justify-end gap-12 text-xs font-bold tracking-widest text-slate-500 uppercase lg:col-span-8'>
                            <div>
                                <h4 className='mb-6 text-white'>Innovation</h4>
                                <ul className='space-y-4'>
                                    <li className='cursor-pointer hover:text-cyan-400'>Robotics Lab</li>
                                    <li className='cursor-pointer hover:text-cyan-400'>Solar Solutions</li>
                                    <li className='cursor-pointer hover:text-cyan-400'>Training Center</li>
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
                        <p className='text-[9px] font-black tracking-[0.6em] text-slate-600 uppercase'>
                            © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
