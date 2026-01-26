'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    Activity,
    AlertCircle,
    Award,
    BarChart3,
    Beaker,
    Box,
    Check,
    CheckCircle2,
    ChevronDown,
    ClipboardCheck,
    Database,
    Factory,
    FileCheck,
    FileText,
    Fingerprint,
    Globe,
    History,
    Layers,
    LayoutDashboard,
    Link as LinkIcon,
    Linkedin,
    Lock,
    Mail,
    MapPin,
    Menu,
    Microscope,
    Phone,
    QrCode,
    Scale,
    Search,
    Shield,
    ShieldCheck,
    Smartphone,
    Thermometer,
    Twitter,
    UserCheck,
    X
} from 'lucide-react';

// --- CONSTANTS & IMAGES ---

const HERO_IMAGE = 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop';
const CERT_TEXTURE = 'https://www.transparenttextures.com/patterns/cubes.png';

// --- MOCK DATA: BATCH QA ---

const BATCH_DATA = {
    id: 'ETH-YRG-2025-BATCH-892',
    product: 'Washed Arabica Coffee',
    origin: 'Gedeo Zone, Yirgacheffe',
    producer: 'Alemu Washing Station #4',
    harvest_date: 'Nov 2025',
    process: 'Fully Washed',
    grade: 'ECX Q1 (Specialty)',
    blockchain_hash: '0x8f2d...3a91',
    validator: 'Bureau Veritas Eth.',
    status: 'VERIFIED'
};

const SENSORY_PROFILE = {
    labels: ['Acidity', 'Body', 'Flavor', 'Aftertaste', 'Balance', 'Sweetness'],
    scores: [9.2, 8.5, 9.4, 8.8, 9.0, 9.1]
};

const LAB_RESULTS = {
    moisture: 10.8,
    screen_size: '17/18 (Bold)',
    defects: 0,
    density: 0.72
};

const QUALITY_HISTORY = [
    { year: '2023', score: 86.5 },
    { year: '2024', score: 87.2 },
    { year: '2025', score: 89.4 }
];

const COMPLIANCE_CHECKLIST = [
    { id: 1, test: 'Pesticide Residue Analysis', status: 'pass', date: '2025-12-10' },
    { id: 2, test: 'Ochratoxin A (OTA)', status: 'pass', date: '2025-12-11' },
    { id: 3, test: 'Phytosanitary Cert.', status: 'pass', date: '2025-12-12' },
    { id: 4, test: 'Radiation Level', status: 'pending', date: '-' }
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
            help: 'Quality Verification'
        },
        hero: {
            title: 'Quality Verification Portal',
            subtitle: 'Secure Traceability & Grade Certification',
            search_ph: 'Enter Batch ID (e.g., ETH-YRG-2025...)',
            scan: 'Scan QR Code'
        },
        status: {
            verified: 'AUTHENTICATED BATCH',
            hash: 'Blockchain Ledger Hash',
            validator: 'Digital Signature'
        },
        sections: {
            identity: 'Batch Identity',
            sensory: 'Sensory Profile (Cupping)',
            lab: 'Laboratory Analysis',
            compliance: 'Compliance & Safety',
            certs: 'Active Certifications',
            history: 'Quality Evolution'
        },
        labels: {
            grade: 'ECX Grade',
            moisture: 'Moisture Content',
            defects: 'Primary Defects',
            score: 'SCAA Score'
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
            help: 'የጥራት ማረጋገጫ'
        },
        hero: {
            title: 'የጥራት ማረጋገጫ ፖርታል',
            subtitle: 'ደህንነቱ የተጠበቀ ዱካ እና ደረጃ ማረጋገጫ',
            search_ph: 'የባች መለያ ያስገቡ...',
            scan: 'QR ኮድ ይቃኙ'
        },
        status: {
            verified: 'የተረጋገጠ ምርት',
            hash: 'ብሎክቼይን ሀሽ',
            validator: 'ዲጂታል ፊርማ'
        },
        sections: {
            identity: 'የምርት መታወቂያ',
            sensory: 'የጣዕም መገለጫ (Cupping)',
            lab: 'የላቦራቶሪ ምርመራ',
            compliance: 'ተገዢነት እና ደህንነት',
            certs: 'የምስክር ወረቀቶች',
            history: 'የጥራት ዝግመተ ለውጥ'
        },
        labels: {
            grade: 'ECX ደረጃ',
            moisture: 'የእርጥበት መጠን',
            defects: 'ጉድለቶች',
            score: 'SCAA ውጤት'
        },
        footer: {
            vision: 'ለኢትዮጵያ ግብርና ስነ-ምህዳር መሪ የኢንዱስትሪ ዲጂታል መሰረተ ልማት።',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        }
    },
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB', phone: '...' },
        nav: { help: 'Mirkaneessa Qulqullinaa' },
        hero: { title: 'Mirkaneessa Qulqullinaa' },
        status: { verified: "MIRKANAA'AA" },
        sections: { identity: 'Eenyummaa' },
        labels: { grade: 'Sadarkaa' },
        footer: { vision: '...' }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB', phone: '...' },
        nav: { help: 'ምርግጋጽ ፅሬት' },
        hero: { title: 'ምርግጋጽ ፅሬት' },
        status: { verified: 'ዝተረጋገፀ' },
        sections: { identity: 'መንነት' },
        labels: { grade: 'ደረጃ' },
        footer: { vision: '...' }
    }
};

// --- CUSTOM SVG VISUALIZATION COMPONENTS ---

const SensoryRadar = ({ data }: { data: typeof SENSORY_PROFILE }) => {
    const count = data.labels.length;
    const scale = 90;
    const center = 100;
    const maxScore = 10;
    const getPoint = (value: number, index: number) => {
        const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
        const r = (value / maxScore) * scale;

        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
    };
    const points = data.scores.map((v, i) => getPoint(v, i)).join(' ');

    return (
        <svg viewBox='0 0 200 200' className='h-full w-full font-mono text-[8px]'>
            {[0.2, 0.4, 0.6, 0.8, 1].map((r, i) => (
                <circle key={i} cx={center} cy={center} r={scale * r} fill='none' stroke='#e2e8f0' strokeWidth='1' />
            ))}
            {data.labels.map((label, i) => {
                const p = getPoint(11, i);
                const lineEnd = getPoint(10, i);

                return (
                    <g key={i}>
                        <line
                            x1={center}
                            y1={center}
                            x2={lineEnd.split(',')[0]}
                            y2={lineEnd.split(',')[1]}
                            stroke='#e2e8f0'
                        />
                        <text
                            x={p.split(',')[0]}
                            y={p.split(',')[1]}
                            textAnchor='middle'
                            fill='#475569'
                            fontWeight='bold'
                            alignmentBaseline='middle'>
                            {label.toUpperCase()}
                        </text>
                    </g>
                );
            })}
            <polygon points={points} fill='rgba(16, 185, 129, 0.2)' stroke='#10b981' strokeWidth='2' />
            {data.scores.map((v, i) => {
                const p = getPoint(v, i);

                return (
                    <circle
                        key={i}
                        cx={p.split(',')[0]}
                        cy={p.split(',')[1]}
                        r='3'
                        fill='#10b981'
                        className='animate-pulse'
                    />
                );
            })}
        </svg>
    );
};

const MoistureGauge = ({ value }: { value: number }) => {
    const min = 8;
    const max = 14;
    const percent = ((value - min) / (max - min)) * 100;

    return (
        <div className='w-full'>
            <div className='mb-1 flex justify-between text-[10px] font-bold text-slate-500'>
                <span>DRY (8%)</span>
                <span>TARGET (10-12%)</span>
                <span>WET (14%)</span>
            </div>
            <div className='relative h-4 overflow-hidden rounded-full border border-slate-200 bg-slate-100'>
                <div className='absolute left-0 h-full w-[33%] bg-red-100'></div>
                <div className='absolute left-[33%] h-full w-[33%] bg-green-100'></div>
                <div className='absolute left-[66%] h-full w-[34%] bg-red-100'></div>
                <div
                    className='absolute top-0 h-full w-1 bg-slate-900 transition-all duration-1000'
                    style={{ left: `${Math.min(Math.max(percent, 0), 100)}%` }}></div>
            </div>
            <div className='mt-1 text-center font-mono font-bold text-slate-900'>{value}%</div>
        </div>
    );
};

const QualityTrend = () => {
    const data = QUALITY_HISTORY;
    const width = 200;
    const height = 100;
    const minScore = 80;
    const maxScore = 95;
    const getX = (i: number) => (i / (data.length - 1)) * width;
    const getY = (score: number) => height - ((score - minScore) / (maxScore - minScore)) * height;
    const points = data.map((d, i) => `${getX(i)},${getY(d.score)}`).join(' ');

    return (
        <svg viewBox={`0 0 ${width} ${height + 20}`} className='h-full w-full overflow-visible'>
            <line x1='0' y1={height} x2={width} y2={height} stroke='#e2e8f0' strokeWidth='1' />
            <line x1='0' y1='0' x2='0' y2={height} stroke='#e2e8f0' strokeWidth='1' />
            <polyline points={points} fill='none' stroke='#3b82f6' strokeWidth='2' />
            {data.map((d, i) => (
                <g key={i}>
                    <circle cx={getX(i)} cy={getY(d.score)} r='4' fill='#3b82f6' stroke='white' strokeWidth='2' />
                    <text x={getX(i)} y={height + 15} textAnchor='middle' fontSize='10' fill='#64748b'>
                        {d.year}
                    </text>
                    <text
                        x={getX(i)}
                        y={getY(d.score) - 10}
                        textAnchor='middle'
                        fontSize='10'
                        fontWeight='bold'
                        fill='#3b82f6'>
                        {d.score}
                    </text>
                </g>
            ))}
        </svg>
    );
};

const CertBadge = ({ type, active }: { type: 'organic' | 'fairtrade' | 'rfa'; active: boolean }) => {
    const colors = {
        organic: { bg: '#ecfdf5', text: '#059669', label: 'ORGANIC' },
        fairtrade: { bg: '#eff6ff', text: '#2563eb', label: 'FAIRTRADE' },
        rfa: { bg: '#fff7ed', text: '#d97706', label: 'R.F. ALLIANCE' }
    };
    const c = colors[type];

    return (
        <div
            className={`flex items-center gap-3 rounded-lg border p-3 ${active ? 'border-opacity-50 opacity-100' : 'border-transparent opacity-40 grayscale'} transition-all`}
            style={{ backgroundColor: active ? c.bg : '#f1f5f9', borderColor: c.text }}>
            <div
                className='flex h-10 w-10 items-center justify-center rounded-full border-2'
                style={{ borderColor: c.text, color: c.text }}>
                <Award size={20} />
            </div>
            <div>
                <div className='text-[10px] font-black uppercase' style={{ color: c.text }}>
                    {c.label}
                </div>
                <div className='font-mono text-[9px] text-slate-500'>ID: 8829-21</div>
            </div>
            {active && <CheckCircle2 size={16} className='ml-auto' style={{ color: c.text }} />}
        </div>
    );
};

// --- LAYOUT COMPONENTS ---

const TopBar = ({ lang, setLang, t }: any) => {
    return (
        <div className='border-b border-slate-200 bg-white px-6 py-2 text-[11px] text-slate-600'>
            <div className='mx-auto flex max-w-7xl items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <div className='group relative z-50 flex cursor-pointer items-center gap-2'>
                        <Globe size={14} className='text-slate-400 transition group-hover:text-slate-900' />
                        <div className='flex gap-3'>
                            {['en', 'am', 'or', 'ti'].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={
                                        lang === l
                                            ? 'font-black text-slate-900 uppercase underline'
                                            : 'uppercase opacity-70 hover:text-slate-900'
                                    }>
                                    {l === 'en' ? 'ENG' : l}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-6 font-semibold tracking-tighter uppercase opacity-80'>
                    <a href='tel:+2510904003068' className='flex items-center gap-2 transition hover:text-[#4CAF50]'>
                        <Phone size={12} className='text-slate-400' /> {t.top.phone}
                    </a>
                </div>
            </div>
        </div>
    );
};

const Header = ({ isScrolled, t }: any) => (
    <header
        className={`sticky top-0 z-[100] transition-all duration-500 ${isScrolled ? 'border-b border-slate-200 bg-white/95 py-2 shadow-sm backdrop-blur-md' : 'border-b border-transparent bg-white py-5'}`}>
        <div className='mx-auto flex max-w-7xl items-center gap-10 px-6'>
            <Link href='/' className='group flex items-center gap-3'>
                <div className={`rounded-xl bg-slate-900 p-2 text-white`}>
                    <Factory size={28} />
                </div>
                <div className='flex flex-col'>
                    <span className={`text-2xl leading-none font-black tracking-tighter text-slate-900`}>
                        AGROSPACE
                    </span>
                    <span className='text-[9px] font-black tracking-[0.3em] text-[#4CAF50] uppercase'>
                        Ethiopian Marketplace
                    </span>
                </div>
            </Link>
            <div className='flex flex-1 justify-end'>
                <div className={`flex items-center gap-8 text-xs font-black tracking-widest text-slate-500 uppercase`}>
                    {['ship', 'mach', 'seed', 'biz'].map((k) => (
                        <Link key={k} href='#' className='transition hover:text-[#4CAF50]'>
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

export default function QualityVerificationPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    const [isScrolled, setIsScrolled] = useState(false);
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className='flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 selection:bg-slate-200 selection:text-slate-900'>
            <TopBar lang={lang} setLang={setLang} t={t} />
            <Header isScrolled={isScrolled} t={t} />

            <div className='relative overflow-hidden border-b border-slate-200 bg-white'>
                <div className='pointer-events-none absolute inset-0 opacity-5'>
                    <div className='absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px]'></div>
                </div>
                <div className='relative z-10 mx-auto max-w-4xl px-6 py-16 text-center'>
                    <div className='mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-[10px] font-black tracking-widest text-slate-500 uppercase shadow-sm'>
                        <ShieldCheck size={14} className='text-green-600' />
                        Trustless Architecture v2.0
                    </div>
                    <h1 className='mb-4 text-4xl font-black tracking-tight text-slate-900 md:text-5xl'>
                        {t.hero.title}
                    </h1>
                    <p className='mx-auto mb-10 max-w-lg font-medium text-slate-500'>{t.hero.subtitle}</p>
                    <div className='relative mx-auto max-w-2xl overflow-hidden rounded-2xl shadow-2xl shadow-slate-200/50'>
                        <div className='flex rounded-2xl border border-slate-200 bg-white p-2'>
                            <div className='relative flex-1'>
                                <Search className='absolute top-1/2 left-4 -translate-y-1/2 text-slate-400' size={20} />
                                <input
                                    type='text'
                                    placeholder={t.hero.search_ph}
                                    className='h-14 w-full bg-transparent pr-4 pl-12 font-mono text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none'
                                />
                            </div>
                            <button
                                onClick={() => setIsScanning(!isScanning)}
                                className='flex items-center gap-2 rounded-xl bg-slate-900 px-8 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-slate-800'>
                                <QrCode size={16} /> {t.hero.scan}
                            </button>
                        </div>
                        {isScanning && (
                            <div className='animate-in slide-in-from-top-2 absolute top-full left-0 mt-2 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-black duration-300'>
                                <div className='absolute bottom-2 font-mono text-xs text-white/50'>CAMERA ACTIVE</div>
                                <div className='relative h-48 w-48 rounded-lg border-2 border-white/20'>
                                    <div className='absolute top-0 left-0 h-0.5 w-full animate-[scan_2s_linear_infinite] bg-green-500 shadow-[0_0_10px_#22c55e]'></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <main className='mx-auto max-w-7xl px-6 py-12'>
                <div className='relative mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm'>
                    <div className='absolute top-0 right-0 p-4 opacity-10'>
                        <Fingerprint size={200} />
                    </div>
                    <div className='relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center'>
                        <div>
                            <div className='mb-2 flex items-center gap-3'>
                                <h2 className='font-mono text-3xl font-black tracking-tighter text-slate-900'>
                                    {BATCH_DATA.id}
                                </h2>
                                <span className='flex items-center gap-1 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-[10px] font-black tracking-wider text-green-700 uppercase'>
                                    <CheckCircle2 size={12} /> {t.status.verified}
                                </span>
                            </div>
                            <p className='flex items-center gap-2 font-mono text-xs text-slate-400'>
                                <LinkIcon size={12} /> {t.status.hash}:{' '}
                                <span className='rounded bg-slate-100 px-1 text-slate-600'>
                                    {BATCH_DATA.blockchain_hash}
                                </span>
                            </p>
                        </div>
                        <div className='text-right'>
                            <div className='mb-1 text-[10px] font-bold tracking-widest text-slate-400 uppercase'>
                                {t.status.validator}
                            </div>
                            <div className='flex items-center justify-end gap-2'>
                                <ShieldCheck size={16} className='text-slate-900' />
                                <span className='font-bold text-slate-900'>{BATCH_DATA.validator}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
                    <div className='space-y-8'>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <h3 className='mb-6 flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                <FileText size={14} /> {t.sections.identity}
                            </h3>
                            <div className='space-y-4'>
                                <div className='flex justify-between border-b border-slate-50 pb-2'>
                                    <span className='text-xs font-bold text-slate-500'>Product</span>
                                    <span className='text-xs font-bold text-slate-900'>{BATCH_DATA.product}</span>
                                </div>
                                <div className='flex justify-between border-b border-slate-50 pb-2'>
                                    <span className='text-xs font-bold text-slate-500'>Origin</span>
                                    <span className='flex items-center gap-1 text-xs font-bold text-slate-900'>
                                        <MapPin size={10} /> {BATCH_DATA.origin}
                                    </span>
                                </div>
                                <div className='flex justify-between border-b border-slate-50 pb-2'>
                                    <span className='text-xs font-bold text-slate-500'>Harvest</span>
                                    <span className='text-xs font-bold text-slate-900'>{BATCH_DATA.harvest_date}</span>
                                </div>
                                <div className='flex justify-between pt-2'>
                                    <span className='text-xs font-bold text-slate-500'>Grade</span>
                                    <span className='rounded bg-slate-100 px-2 text-sm font-black text-slate-900'>
                                        {BATCH_DATA.grade}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <div className='mb-6 flex items-center justify-between'>
                                <h3 className='flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                    <Activity size={14} /> {t.sections.sensory}
                                </h3>
                                <span className='text-2xl font-black text-green-600'>89.4</span>
                            </div>
                            <div className='mx-auto aspect-square w-full max-w-[280px]'>
                                <SensoryRadar data={SENSORY_PROFILE} />
                            </div>
                            <p className='mt-4 text-center font-mono text-[10px] text-slate-400'>
                                Protocol: SCAA Standard Cupping • Roaster: Probat
                            </p>
                        </div>
                    </div>

                    <div className='space-y-8'>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <h3 className='mb-6 flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                <Microscope size={14} /> {t.sections.lab}
                            </h3>
                            <div className='mb-6 grid grid-cols-2 gap-4'>
                                <div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
                                    <div className='mb-2 text-[10px] font-bold text-slate-400 uppercase'>
                                        {t.labels.moisture}
                                    </div>
                                    <MoistureGauge value={LAB_RESULTS.moisture} />
                                </div>
                                <div className='flex flex-col justify-center rounded-xl border border-slate-100 bg-slate-50 p-4'>
                                    <div className='mb-2 text-[10px] font-bold text-slate-400 uppercase'>
                                        {t.labels.defects}
                                    </div>
                                    <div className='text-3xl font-black text-slate-900'>{LAB_RESULTS.defects}</div>
                                    <div className='text-[9px] font-bold text-green-600'>Category 1 (Critical)</div>
                                </div>
                            </div>
                            <div className='space-y-3'>
                                <div className='flex items-center justify-between text-xs'>
                                    <span className='font-bold text-slate-500'>Screen Size</span>
                                    <span className='font-mono font-bold text-slate-900'>
                                        {LAB_RESULTS.screen_size}
                                    </span>
                                </div>
                                <div className='h-1.5 w-full overflow-hidden rounded-full bg-slate-100'>
                                    <div className='h-full w-[85%] rounded-full bg-slate-900'></div>
                                </div>
                                <div className='flex items-center justify-between pt-2 text-xs'>
                                    <span className='font-bold text-slate-500'>Bean Density</span>
                                    <span className='font-mono font-bold text-slate-900'>
                                        {LAB_RESULTS.density} g/ml
                                    </span>
                                </div>
                                <div className='h-1.5 w-full overflow-hidden rounded-full bg-slate-100'>
                                    <div className='h-full w-[92%] rounded-full bg-slate-900'></div>
                                </div>
                            </div>
                        </div>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <h3 className='mb-6 flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                <Award size={14} /> {t.sections.certs}
                            </h3>
                            <div className='space-y-3'>
                                <CertBadge type='organic' active={true} />
                                <CertBadge type='rfa' active={true} />
                                <CertBadge type='fairtrade' active={false} />
                            </div>
                        </div>
                    </div>

                    <div className='space-y-8'>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <h3 className='mb-6 flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                <ClipboardCheck size={14} /> {t.sections.compliance}
                            </h3>
                            <div className='space-y-0 divide-y divide-slate-100'>
                                {COMPLIANCE_CHECKLIST.map((item) => (
                                    <div key={item.id} className='flex items-start gap-3 py-3'>
                                        <div
                                            className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border ${item.status === 'pass' ? 'border-green-200 bg-green-100 text-green-600' : 'border-amber-200 bg-amber-50 text-amber-500'}`}>
                                            {item.status === 'pass' ? (
                                                <Check size={10} strokeWidth={4} />
                                            ) : (
                                                <div className='h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500'></div>
                                            )}
                                        </div>
                                        <div>
                                            <div className='text-xs font-bold text-slate-900'>{item.test}</div>
                                            <div className='font-mono text-[10px] text-slate-400'>{item.date}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
                            <h3 className='mb-6 flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase'>
                                <History size={14} /> {t.sections.history}
                            </h3>
                            <div className='h-32'>
                                <QualityTrend />
                            </div>
                            <div className='mt-4 rounded-lg border border-blue-100 bg-blue-50 p-3 text-[10px] font-medium text-blue-700'>
                                Analysis: Consistent quality improvement observed over 3 harvest cycles.
                            </div>
                        </div>
                        <div className='rounded-2xl bg-slate-900 p-6 text-center text-white'>
                            <FileCheck size={32} className='mx-auto mb-4 text-slate-400' />
                            <h4 className='mb-1 text-sm font-black uppercase'>Download Certificate</h4>
                            <p className='mb-4 text-[10px] text-slate-400'>Digitally Signed PDF (PAdES Standard)</p>
                            <button className='w-full rounded-lg bg-white py-2 text-xs font-bold text-slate-900 uppercase transition hover:bg-slate-200'>
                                Download .PDF
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <footer className='border-t border-slate-200 bg-white pt-24 pb-12 text-slate-600'>
                <div className='mx-auto max-w-7xl px-6'>
                    <div className='grid grid-cols-1 gap-20 pb-16 lg:grid-cols-12'>
                        <div className='col-span-1 space-y-8 lg:col-span-4'>
                            <div className='flex items-center gap-4'>
                                <div className='rounded-2xl bg-slate-900 p-3 text-white'>
                                    <Factory size={24} />
                                </div>
                                <div>
                                    <h3 className='text-2xl leading-none font-[1000] tracking-tighter text-slate-900'>
                                        AGROSPACE
                                    </h3>
                                    <p className='mt-1 text-[9px] font-black tracking-[0.4em] text-[#4CAF50] uppercase'>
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
                                <h4 className='mb-6 text-slate-900'>Verification</h4>
                                <ul className='space-y-4'>
                                    <li>Lab Partners</li>
                                    <li>Standards (ECX)</li>
                                    <li>Blockchain Explorer</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className='mb-6 text-slate-900'>Legal</h4>
                                <ul className='space-y-4'>
                                    <li>{t.footer.priv}</li>
                                    <li>{t.footer.terms}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-6 border-t border-slate-100 pt-12'>
                        <p className='text-[9px] font-black tracking-[0.6em] text-slate-400 uppercase'>
                            © 2026 AGROSPACE • GLOBAL AGRO-INDUSTRIAL INFRASTRUCTURE
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
