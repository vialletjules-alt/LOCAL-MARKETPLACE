'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
    Activity,
    AlertTriangle,
    ArrowUpRight,
    Bell,
    Camera,
    Check,
    ChevronRight,
    Cpu,
    Crosshair,
    Database,
    Factory,
    FileText,
    Globe,
    Hexagon,
    Layers,
    Lock,
    LogOut,
    MapPin,
    Menu,
    Navigation,
    Radio,
    Search,
    Shield,
    Signal,
    Target,
    Truck,
    User,
    X,
    Zap
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                0. ASSETS & DATA                            */
/* -------------------------------------------------------------------------- */

// Texture satellite haute définition avec traitement sombre pour le style "Command Center"
const MAP_TEXTURE_URL = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop';
// Texture de bruit pour l'effet film grain (Base64 optimisé)
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`;

const THEME = {
    primary: '#10b981', // Émeraude Néon
    secondary: '#059669', // Vert Forêt Profond
    bg: '#020403', // Noir Organique
    panel: 'rgba(26, 46, 33, 0.85)', // Glassmorphism Base
    text: '#ecfdf5', // Blanc Craie
    warning: '#f59e0b',
    danger: '#ef4444'
};

const TRANSLATIONS: any = {
    en: {
        sys: { status: 'SYSTEM ONLINE', net: 'AGRO-NET SECURE', lat: '9.145° N', lng: '40.489° E' },
        portal: { shipper: 'SHIPPER', shipper_sub: 'Request Transport', driver: 'DRIVER', driver_sub: 'Fleet Manager' },
        form: {
            title: 'NEW REQUEST',
            prod: 'Commodity',
            vol: 'Volume (T)',
            route: 'Route Vector',
            calc: 'Computing Relief...'
        },
        driver: { trust: 'TRUST INDEX', vehicle: 'FLEET UNIT', docs: 'CLEARANCE', connect: 'LINK DRIVER' },
        alert: { title: 'INCOMING CARGO', sub: 'High Priority Stream' }
    },
    am: {
        sys: { status: 'ስርዓት ይሰራል', net: 'አግሮ-ኔት ደህንነት', lat: '9.145° N', lng: '40.489° E' },
        portal: {
            shipper: 'ላኪ (Shipper)',
            shipper_sub: 'የጭነት ጥያቄ',
            driver: 'አሽከርካሪ (Driver)',
            driver_sub: 'የጉዞ አስተዳደር'
        },
        form: { title: 'አዲስ ጥያቄ', prod: 'ምርት', vol: 'መጠን (ቶን)', route: 'የጉዞ መስመር', calc: 'ርቀት በመለካት ላይ...' },
        driver: { trust: 'የእምነት ደረጃ', vehicle: 'ተሽከርካሪ', docs: 'ማረጋገጫ', connect: 'አግኙ' },
        alert: { title: 'አዲስ ጭነት', sub: 'አስቸኳይ መልእክት' }
    }
};

/* -------------------------------------------------------------------------- */
/*                            1. UI ATOMS (DESIGN SYSTEM)                     */
/* -------------------------------------------------------------------------- */

// Bouton Holographique
const HoloButton = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`group relative overflow-hidden rounded-lg border px-6 py-4 text-xs font-black tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-y-1 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
            variant === 'primary'
                ? 'border-[#10b981] bg-[#10b981]/10 text-[#10b981] hover:bg-[#10b981] hover:text-black hover:shadow-[0_0_30px_#10b981]'
                : 'border-white/20 bg-white/5 text-white hover:border-white hover:bg-white/10'
        } ${className}`}>
        <span className='relative z-10 flex items-center justify-center gap-3'>{children}</span>
        {/* Scanline effect on hover (Correction gradient v4) */}
        <div className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full'></div>
    </button>
);

// Jauge Trust Hexagonale
const TrustHexagon = ({ score = 98 }: { score: number }) => {
    const color = score > 90 ? '#10b981' : score > 70 ? '#f59e0b' : '#ef4444';

    return (
        <div className='relative flex h-20 w-20 items-center justify-center'>
            {/* Fond Hexagonal animé */}
            <div className='absolute inset-0 animate-pulse opacity-20'>
                <Hexagon size={80} fill={color} stroke='none' />
            </div>
            {/* Contour SVG progressif (Correction rotate) */}
            <svg viewBox='0 0 100 100' className='absolute inset-0 h-full w-full -rotate-90'>
                <path
                    d='M50 5 L93 25 L93 75 L50 95 L7 75 L7 25 Z'
                    fill='none'
                    stroke={color}
                    strokeWidth='2'
                    strokeDasharray='300'
                    strokeDashoffset={300 - (300 * score) / 100}
                    className='transition-all duration-1000 ease-out'
                />
            </svg>
            {/* Data */}
            <div className='z-10 flex flex-col items-center justify-center'>
                <span className='text-2xl leading-none font-black text-white'>{score}</span>
                <span className='text-[6px] font-bold tracking-widest text-white/60 uppercase'>TRUST</span>
            </div>
            {/* Particules de validation */}
            <div className='absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-[#10b981]'></div>
        </div>
    );
};

// Input Tactique
const TacInput = ({ label, value, icon: Icon, readOnly = false, placeholder = '' }: any) => (
    <div className='group relative'>
        <label className='absolute -top-2 left-3 bg-[#0f1d14] px-1 text-[8px] font-bold tracking-widest text-[#10b981] uppercase transition-all group-focus-within:text-white'>
            {label}
        </label>
        <div
            className={`flex items-center gap-3 rounded border border-white/10 bg-black/40 px-4 py-3 transition-all group-focus-within:border-[#10b981] group-focus-within:shadow-[0_0_15px_rgba(16,185,129,0.1)] group-hover:border-[#10b981]/50`}>
            <Icon size={14} className='text-white/50 group-focus-within:text-[#10b981]' />
            <input
                type='text'
                value={value}
                readOnly={readOnly}
                placeholder={placeholder}
                className='w-full bg-transparent text-xs font-bold text-white outline-none placeholder:text-white/10'
            />
            {readOnly && <Lock size={10} className='text-white/20' />}
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/*                            2. MAP ENGINE (3D CSS)                          */
/* -------------------------------------------------------------------------- */

const WarRoomMap = ({ viewState, flowStep, ripple }: any) => {
    return (
        // Correction: perspective-distant (v4/custom) au lieu de perspective-[1200px]
        <div className='absolute inset-0 z-0 overflow-hidden bg-[#020403] perspective-[1200px]'>
            {/* Container 3D Incliné (Correction: duration-2000, rotate-x-45/60/20) */}
            <div
                className={`absolute inset-[-50%] h-[200%] w-[200%] origin-center transition-transform duration-2000 ease-in-out [transform-style:preserve-3d] ${
                    viewState === 'portal'
                        ? 'translate-y-0 scale-100 rotate-x-45'
                        : viewState === 'shipper'
                          ? 'translate-y-[10%] scale-125 rotate-x-60'
                          : 'translate-x-[-10%] scale-150 rotate-x-20'
                }`}>
                {/* Couche 1: Texture Sol & Relief simulé */}
                <div
                    className='absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity brightness-75 contrast-125'
                    style={{ backgroundImage: `url(${MAP_TEXTURE_URL})` }}></div>

                {/* Couche 2: Grille Tactique (Correction: bg-size-[80px_80px]) */}
                <div className='absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:80px_80px] opacity-50'></div>

                {/* Couche 3: Brouillard Volumétrique (Fog) */}
                <div className='bg-gradient-radial absolute inset-0 from-transparent via-transparent to-[#020403] opacity-90'></div>

                {/* ENTITÉS DYNAMIQUES */}

                {/* Ville: Addis Ababa */}
                <div className='absolute top-[48%] left-[52%] [transform-style:preserve-3d]'>
                    <div className='absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-white shadow-[0_0_30px_white]'></div>
                    <div className='absolute mt-4 -translate-x-1/2 rounded border border-white/10 bg-black/50 px-2 py-0.5 text-[8px] font-black tracking-[0.2em] whitespace-nowrap text-white/80 backdrop-blur-sm'>
                        ADDIS ABABA <span className='text-[#10b981]'>HQ</span>
                    </div>
                    {/* Onde de choc (Ripple) */}
                    {ripple.active && (
                        <>
                            <div className='absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 animate-[ping_1s_ease-out_infinite] rounded-full border border-[#10b981]'></div>
                            <div className='absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-[ping_2.5s_ease-out_infinite] rounded-full border border-[#10b981]/30 opacity-50 delay-100'></div>
                        </>
                    )}
                </div>

                {/* Ville: Bahir Dar (Destination) */}
                <div
                    className={`absolute top-[35%] left-[45%] transition-opacity duration-1000 [transform-style:preserve-3d] ${flowStep >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                    <div className='h-1.5 w-1.5 rounded-full bg-[#10b981]'></div>
                    <span className='absolute mt-2 bg-black/80 px-1 text-[6px] font-bold tracking-widest text-[#10b981]'>
                        BAHIR DAR
                    </span>
                </div>

                {/* Trajet: Arc Link */}
                {flowStep >= 1 && (
                    <svg className='pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible'>
                        <defs>
                            <linearGradient id='grad1' x1='0%' y1='0%' x2='100%' y2='0%'>
                                <stop offset='0%' style={{ stopColor: '#10b981', stopOpacity: 0 }} />
                                <stop offset='50%' style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                                <stop offset='100%' style={{ stopColor: '#10b981', stopOpacity: 0 }} />
                            </linearGradient>
                        </defs>
                        <path
                            d='M 52% 48% Q 50% 40% 45% 35%'
                            fill='none'
                            stroke='url(#grad1)'
                            strokeWidth='2'
                            strokeLinecap='round'
                            className='animate-[dash_2s_linear_infinite] drop-shadow-[0_0_10px_#10b981]'
                            strokeDasharray='10 20'
                        />
                    </svg>
                )}

                {/* Drivers (Flotte) - (Correction: duration-3000) */}
                {flowStep >= 2 && (
                    <div className='absolute top-[38%] left-[48%] translate-x-[-2%] translate-y-[-2%] transition-all duration-3000 ease-out'>
                        <div className='group relative cursor-pointer'>
                            {/* Camion Icone 3D Hack */}
                            <div className='relative z-20 flex h-6 w-6 items-center justify-center rounded border border-[#10b981] bg-[#0f1d14] shadow-[0_0_20px_#10b981] transition-transform group-hover:scale-125'>
                                <Truck size={12} className='text-[#10b981]' />
                            </div>
                            {/* Badge Info Hover */}
                            <div className='pointer-events-none absolute bottom-8 left-1/2 w-24 -translate-x-1/2 rounded border border-[#10b981] bg-black/90 p-2 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100'>
                                <div className='text-[8px] font-bold text-white'>KEBEDE T.</div>
                                <div className='text-[6px] text-[#10b981]'>FUSO FIGHTER</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/*                            3. HUD OVERLAYS (COMMAND CENTER)                */
/* -------------------------------------------------------------------------- */

const HUD = ({ t }: any) => (
    <div className='pointer-events-none absolute inset-0 z-50'>
        {/* Scanlines (Correction: bg-size-[100%_4px]) */}
        <div className='absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,black_50%)] bg-[size:100%_4px] opacity-[0.02]'></div>
        {/* Noise */}
        <div className='absolute inset-0 opacity-[0.04]' style={{ backgroundImage: NOISE_SVG }}></div>
        {/* Vignette */}
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]'></div>

        {/* Data Corners (Correction: bg-linear-to-b) */}
        <div className='absolute top-6 left-6 flex items-center gap-4 font-mono text-[9px] text-[#10b981]/60'>
            <div className='flex items-center gap-2'>
                <Signal size={12} className='animate-pulse' /> {t.sys.net}
            </div>
            <div className='h-3 w-px bg-white/10'></div>
            <div>{t.sys.lat}</div>
        </div>

        {/* Compass (Correction: bg-linear-to-b) */}
        <div className='absolute right-6 bottom-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 opacity-50'>
            <div className='h-full w-0.5 bg-gradient-to-b from-[#10b981] to-transparent'></div>
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/*                            4. MAIN CONTROLLER                              */
/* -------------------------------------------------------------------------- */

const AgroSpaceWarRoom = () => {
    // State Machine
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [viewState, setViewState] = useState<'portal' | 'shipper' | 'driver'>('portal');
    const [flowStep, setFlowStep] = useState(0);
    const [ripple, setRipple] = useState({ active: false });
    const [scanning, setScanning] = useState(false);
    const [driverAlert, setDriverAlert] = useState(false);

    // Sound Effect Hook
    const playSfx = () => {
        /* Audio logic would go here */
    };

    // Handlers
    const handleShipperFlow = () => {
        playSfx();
        setRipple({ active: true });
        setScanning(true);
        setFlowStep(1);

        // Simulation Matching Async
        setTimeout(() => {
            setRipple({ active: false });
            setScanning(false);
            setFlowStep(2); // Match found
        }, 3500);
    };

    const handleDriverLogin = () => {
        playSfx();
        setTimeout(() => {
            setFlowStep(1); // Dashboard
            setTimeout(() => setDriverAlert(true), 2000);
        }, 1000);
    };

    return (
        <div className='relative h-screen w-screen overflow-hidden bg-[#020403] font-mono text-white selection:bg-[#10b981] selection:text-black'>
            {/* BACKGROUND LAYERS */}
            <WarRoomMap viewState={viewState} flowStep={flowStep} ripple={ripple} />
            <HUD t={t} />

            {/* HEADER */}
            <header className='absolute top-0 right-0 left-0 z-50 flex items-center justify-between border-b border-white/5 bg-[#020403]/80 px-8 py-4 backdrop-blur-md'>
                <div
                    className='flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-80'
                    onClick={() => {
                        setViewState('portal');
                        setFlowStep(0);
                    }}>
                    <div className='rounded border border-[#10b981] bg-[#10b981]/20 p-1.5'>
                        <Factory size={16} className='text-[#10b981]' />
                    </div>
                    <div>
                        <h1 className='text-sm font-black tracking-[0.2em] text-white'>
                            AGROSPACE <span className='text-[#10b981]'>LOGISTICS</span>
                        </h1>
                        <div className='flex gap-2 text-[8px] font-bold text-white/40 uppercase'>
                            <span>ETHIOPIA</span>
                            <span className='text-[#10b981]'>•</span>
                            <span>{t.sys.status}</span>
                        </div>
                    </div>
                </div>

                <div className='flex items-center gap-6'>
                    <div className='flex gap-2 text-[10px] font-bold tracking-widest text-white/50 uppercase'>
                        <button
                            onClick={() => setLang('en')}
                            className={`hover:text-white ${lang === 'en' ? 'text-[#10b981] underline decoration-2 underline-offset-4' : ''}`}>
                            ENG
                        </button>
                        <span>/</span>
                        <button
                            onClick={() => setLang('am')}
                            className={`font-sans hover:text-white ${lang === 'am' ? 'text-[#10b981] underline decoration-2 underline-offset-4' : ''}`}>
                            አማርኛ
                        </button>
                    </div>
                    <button className='relative rounded-full border border-white/10 bg-white/5 p-2 hover:bg-white/10'>
                        <Bell size={16} />
                        <span className='absolute top-0 right-0 h-2 w-2 rounded-full bg-[#ef4444]'></span>
                    </button>
                </div>
            </header>

            {/* CONTENT AREA */}
            <main className='relative z-40 h-full w-full pt-20'>
                {/* 1. PORTAL */}
                {viewState === 'portal' && (
                    <div className='animate-in fade-in zoom-in flex h-full w-full items-center justify-center gap-12 duration-700'>
                        {[
                            {
                                id: 'shipper',
                                icon: Database,
                                label: t.portal.shipper,
                                sub: t.portal.shipper_sub,
                                color: 'emerald'
                            },
                            {
                                id: 'driver',
                                icon: Truck,
                                label: t.portal.driver,
                                sub: t.portal.driver_sub,
                                color: 'blue'
                            }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setViewState(item.id as any)}
                                // Correction: bg-linear-to-b (v4)
                                className='group relative h-96 w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#0f1d14]/60 backdrop-blur-xl transition-all duration-500 hover:-translate-y-4 hover:border-[#10b981] hover:shadow-[0_0_50px_rgba(16,185,129,0.2)]'>
                                {/* Hover Gradient */}
                                <div className='absolute inset-0 bg-gradient-to-b from-transparent via-[#10b981]/5 to-[#10b981]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100'></div>

                                <div className='relative z-10 flex h-full flex-col items-center justify-center gap-8 p-8'>
                                    <div className='rounded-full border border-white/10 bg-white/5 p-6 shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:border-[#10b981] group-hover:text-[#10b981]'>
                                        <item.icon size={48} strokeWidth={1} />
                                    </div>
                                    <div className='text-center'>
                                        <h2 className='text-3xl font-black tracking-tighter text-white'>
                                            {item.label}
                                        </h2>
                                        <p className='mt-2 text-xs font-bold tracking-[0.2em] text-white/50 uppercase'>
                                            {item.sub}
                                        </p>
                                    </div>
                                    <div className='mt-8 flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#10b981] uppercase opacity-0 transition-all duration-300 group-hover:opacity-100'>
                                        <span>Access</span> <ArrowUpRight size={12} />
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {/* 2. SHIPPER INTERFACE */}
                {viewState === 'shipper' && (
                    <div className='absolute top-24 left-10 z-50 flex h-[calc(100%-8rem)] flex-col gap-4'>
                        {/* PANEL: FORMULAIRE */}
                        <div className='animate-in slide-in-from-left w-96 rounded-xl border border-white/10 bg-[#0f1d14]/90 p-1 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl duration-500'>
                            <div className='rounded-lg border border-white/5 bg-black/20 p-6'>
                                <div className='mb-8 flex items-center justify-between'>
                                    <h3 className='flex items-center gap-3 text-lg font-black tracking-widest text-white'>
                                        <Zap size={18} className='fill-[#10b981] text-[#10b981]' /> {t.form.title}
                                    </h3>
                                    <div className='flex gap-1.5'>
                                        <div className='h-1.5 w-1.5 animate-pulse rounded-full bg-[#10b981]'></div>
                                        <div className='h-1.5 w-1.5 rounded-full bg-[#10b981]/20'></div>
                                    </div>
                                </div>

                                <div className='space-y-6'>
                                    <TacInput label={t.form.prod} value='PREMIUM TEFF (WHITE)' icon={Database} />

                                    <div className='space-y-2'>
                                        <div className='flex justify-between text-[8px] font-bold tracking-widest text-[#10b981] uppercase'>
                                            <span>{t.form.vol}</span>
                                            <span className='text-white'>15.00 TONS</span>
                                        </div>
                                        <input
                                            type='range'
                                            className='h-1 w-full appearance-none rounded-full bg-white/10 accent-[#10b981]'
                                        />
                                    </div>

                                    <TacInput label='ORIGIN' value='ADDIS ABABA' icon={MapPin} readOnly />
                                    <TacInput
                                        label='DESTINATION'
                                        value='BAHIR DAR'
                                        icon={Target}
                                        placeholder='Search City...'
                                    />

                                    {/* Distance Calculator (Correction: w-0.5) */}
                                    <div className='relative overflow-hidden rounded border border-[#10b981]/30 bg-[#10b981]/5 p-4'>
                                        <div className='flex justify-between font-mono text-[9px] text-white/60'>
                                            <span>DISTANCE (ISO)</span>
                                            <span className='font-bold text-white'>560 KM</span>
                                        </div>
                                        <div className='mt-2 flex justify-between font-mono text-[9px] text-white/60'>
                                            <span>TERRAIN FACTOR</span>
                                            <span className='font-bold text-[#10b981]'>+18% (MOUNTAIN)</span>
                                        </div>
                                        {/* Scanline deco */}
                                        <div className='absolute top-0 left-0 h-full w-0.5 bg-[#10b981]/50 shadow-[0_0_10px_#10b981]'></div>
                                    </div>

                                    <HoloButton onClick={handleShipperFlow} disabled={scanning}>
                                        {scanning ? t.form.calc : 'INITIATE SCAN'}
                                    </HoloButton>
                                </div>
                            </div>
                        </div>

                        {/* PANEL: MATCH RESULT (Correction: shrink-0) */}
                        {flowStep >= 2 && (
                            <div className='animate-in slide-in-from-bottom w-96 duration-700'>
                                <div className='relative overflow-hidden rounded-xl border border-[#10b981] bg-[#020403]/95 shadow-[0_0_40px_rgba(16,185,129,0.15)] backdrop-blur-xl'>
                                    <div className='absolute top-0 right-0 rounded-bl bg-[#10b981] px-2 py-1 text-[8px] font-black text-black'>
                                        MATCH 98%
                                    </div>

                                    <div className='flex gap-5 p-5'>
                                        <div className='relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-white/20'>
                                            <img
                                                src='https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=200'
                                                className='h-full w-full object-cover grayscale transition-all hover:grayscale-0'
                                            />
                                            <div className='absolute right-0 bottom-0 left-0 bg-black/60 p-1 text-center text-[8px] font-bold text-white backdrop-blur-sm'>
                                                ID VERIFIED
                                            </div>
                                        </div>

                                        <div className='flex-1 space-y-1'>
                                            <h3 className='text-xl font-black text-white'>KEBEDE T.</h3>
                                            <div className='flex items-center gap-2 text-[9px] font-bold text-white/50'>
                                                <Truck size={10} /> FUSO FIGHTER '21
                                            </div>
                                            <div className='pt-2'>
                                                <TrustHexagon score={98} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='grid grid-cols-2 gap-px bg-white/10'>
                                        <button className='bg-[#0f1d14] p-3 text-[9px] font-bold text-white uppercase hover:bg-white/5'>
                                            Profile
                                        </button>
                                        <button className='animate-pulse bg-[#10b981] p-3 text-[9px] font-bold text-black uppercase hover:bg-[#059669]'>
                                            {t.driver.connect}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* SCANNING OVERLAY (Correction: z-100) */}
                {scanning && (
                    <div className='absolute inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm'>
                        <div className='flex flex-col items-center gap-6'>
                            <div className='relative h-32 w-32'>
                                <div className='absolute inset-0 rounded-full border-2 border-[#10b981]/30'></div>
                                <div className='absolute inset-0 animate-spin rounded-full border-t-2 border-[#10b981]'></div>
                                <Crosshair
                                    className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse text-[#10b981]'
                                    size={32}
                                />
                            </div>
                            <div className='rounded border border-[#10b981]/30 bg-black/80 px-4 py-2 text-xs font-black tracking-[0.3em] text-[#10b981]'>
                                SCANNING TOPOLOGY...
                            </div>
                        </div>
                    </div>
                )}

                {/* 3. DRIVER DASHBOARD (Correction: w-125) */}
                {viewState === 'driver' && (
                    <div className='absolute inset-0 z-50 flex items-center justify-center'>
                        {flowStep === 0 ? (
                            // DEEP SIGN IN
                            <div className='animate-in zoom-in w-[500px] rounded-2xl border border-white/10 bg-[#0f1d14]/95 p-10 shadow-2xl backdrop-blur-xl duration-300'>
                                <div className='mb-8 text-center'>
                                    <h2 className='text-2xl font-black tracking-tighter text-white'>
                                        {t.driver.trust} <span className='text-[#10b981]'>LOGIN</span>
                                    </h2>
                                    <p className='mt-2 text-[10px] tracking-widest text-white/40 uppercase'>
                                        Biometric Gov. API Connected
                                    </p>
                                </div>

                                <div className='space-y-4'>
                                    <TacInput label='LICENSE ID' placeholder='ET-...' icon={FileText} />
                                    <TacInput label='PHONE' placeholder='+251...' icon={User} />

                                    <div className='flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded border border-dashed border-white/20 bg-black/20 transition-colors hover:border-[#10b981] hover:bg-[#10b981]/5'>
                                        <Camera size={24} className='mb-2 text-white/30' />
                                        <span className='text-[8px] font-bold text-white/40 uppercase'>
                                            Scan Face / ID
                                        </span>
                                    </div>

                                    <HoloButton onClick={handleDriverLogin}>SECURE AUTH</HoloButton>
                                </div>
                            </div>
                        ) : (
                            // COMMAND DASHBOARD
                            <div className='animate-in fade-in absolute inset-4 flex gap-4 duration-500'>
                                {/* Sidebar */}
                                <div className='flex w-64 flex-col gap-2 rounded-xl border border-white/10 bg-[#0f1d14]/90 p-4 backdrop-blur-xl'>
                                    <div className='mb-6 flex items-center gap-3 px-2'>
                                        <div className='flex h-8 w-8 items-center justify-center rounded bg-[#10b981] font-black text-black'>
                                            K
                                        </div>
                                        <div className='text-xs font-bold text-white'>
                                            KEBEDE T.
                                            <br />
                                            <span className='text-[8px] font-normal text-[#10b981]'>ONLINE</span>
                                        </div>
                                    </div>

                                    {['DASHBOARD', 'MY FLEET', 'FINANCE', 'SETTINGS'].map((item) => (
                                        <button
                                            key={item}
                                            className='flex items-center gap-3 rounded border border-transparent px-4 py-3 text-[10px] font-bold text-white/60 uppercase hover:border-white/10 hover:bg-white/5 hover:text-white'>
                                            <Layers size={14} /> {item}
                                        </button>
                                    ))}

                                    <div className='mt-auto'>
                                        <button className='flex w-full items-center gap-2 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-[10px] font-bold text-red-500 uppercase hover:bg-red-500/20'>
                                            <LogOut size={14} /> Disconnect
                                        </button>
                                    </div>
                                </div>

                                {/* Main Area */}
                                <div className='relative flex-1 rounded-xl border border-white/5 bg-black/20 p-6 backdrop-blur-sm'>
                                    <div className='absolute top-4 left-4 flex gap-2'>
                                        <div className='flex items-center gap-2 rounded border border-[#10b981]/30 bg-[#10b981]/20 px-3 py-1 text-[9px] font-bold text-[#10b981]'>
                                            <Activity size={10} /> LIVE FEED
                                        </div>
                                    </div>

                                    {/* ALERTE DE CHARGE */}
                                    {driverAlert && (
                                        <div className='animate-in slide-in-from-right absolute top-4 right-4 z-50 w-96 overflow-hidden rounded-xl border border-[#10b981] bg-[#020403]/95 shadow-[0_0_40px_rgba(16,185,129,0.3)] backdrop-blur-xl duration-500'>
                                            <div className='border-b border-[#10b981]/30 bg-[#10b981]/10 p-4'>
                                                <div className='flex items-center gap-3'>
                                                    <AlertTriangle size={20} className='text-[#10b981]' />
                                                    <div>
                                                        <h4 className='text-sm font-black tracking-widest text-white'>
                                                            {t.alert.title}
                                                        </h4>
                                                        <p className='text-[10px] text-white/60'>{t.alert.sub}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='p-4'>
                                                <div className='space-y-3'>
                                                    <div className='flex justify-between text-[10px]'>
                                                        <span className='text-white/60'>Commodity:</span>
                                                        <span className='font-bold text-white'>
                                                            PREMIUM TEFF (WHITE)
                                                        </span>
                                                    </div>
                                                    <div className='flex justify-between text-[10px]'>
                                                        <span className='text-white/60'>Volume:</span>
                                                        <span className='font-bold text-[#10b981]'>15.00 TONS</span>
                                                    </div>
                                                    <div className='flex justify-between text-[10px]'>
                                                        <span className='text-white/60'>Route:</span>
                                                        <span className='font-bold text-white'>ADDIS → BAHIR DAR</span>
                                                    </div>
                                                    <div className='mt-4 flex gap-2'>
                                                        <button className='flex-1 rounded border border-[#10b981] bg-[#10b981]/20 px-4 py-2 text-[10px] font-bold text-[#10b981] hover:bg-[#10b981] hover:text-black'>
                                                            ACCEPT
                                                        </button>
                                                        <button className='flex-1 rounded border border-white/20 bg-white/5 px-4 py-2 text-[10px] font-bold text-white/60 hover:bg-white/10 hover:text-white'>
                                                            DECLINE
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Dashboard Content */}
                                    <div className='mt-12 grid grid-cols-2 gap-4'>
                                        {/* Stats Card */}
                                        <div className='rounded-lg border border-white/10 bg-black/40 p-4'>
                                            <div className='text-[10px] font-bold tracking-widest text-white/60 uppercase'>
                                                ACTIVE MISSIONS
                                            </div>
                                            <div className='mt-2 text-3xl font-black text-white'>3</div>
                                        </div>
                                        <div className='rounded-lg border border-white/10 bg-black/40 p-4'>
                                            <div className='text-[10px] font-bold tracking-widest text-white/60 uppercase'>
                                                TRUST SCORE
                                            </div>
                                            <div className='mt-2 text-3xl font-black text-[#10b981]'>98%</div>
                                        </div>
                                    </div>

                                    {/* Fleet Status */}
                                    <div className='mt-8'>
                                        <h3 className='mb-4 text-sm font-black tracking-widest text-white'>
                                            FLEET STATUS
                                        </h3>
                                        <div className='space-y-2'>
                                            {[
                                                {
                                                    name: 'FUSO FIGHTER',
                                                    status: 'ON ROUTE',
                                                    location: 'ADDIS → BAHIR DAR'
                                                },
                                                { name: 'ISUZU TROOPER', status: 'IDLE', location: 'ADDIS DEPOT' },
                                                { name: 'HINO HAWK', status: 'MAINTENANCE', location: 'SERVICE CENTER' }
                                            ].map((truck, index) => (
                                                <div
                                                    key={index}
                                                    className='flex items-center justify-between rounded border border-white/10 bg-black/40 p-3'>
                                                    <div className='flex items-center gap-3'>
                                                        <Truck size={16} className='text-[#10b981]' />
                                                        <div>
                                                            <div className='text-xs font-bold text-white'>
                                                                {truck.name}
                                                            </div>
                                                            <div className='text-[10px] text-white/60'>
                                                                {truck.location}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={`rounded px-2 py-1 text-[10px] font-bold ${truck.status === 'ON ROUTE' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-white/10 text-white/60'}`}>
                                                        {truck.status}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* FOOTER */}
            <footer className='absolute right-0 bottom-0 left-0 z-50 border-t border-white/5 bg-[#020403]/80 px-8 py-3 backdrop-blur-md'>
                <div className='flex items-center justify-between font-mono text-[8px]'>
                    <div className='flex gap-6 text-white/40'>
                        <span>© 2024 AGROSPACE ETHIOPIA</span>
                        <span>•</span>
                        <span>VERSION 2.1.4</span>
                    </div>
                    <div className='flex items-center gap-4'>
                        <div className='flex items-center gap-2'>
                            <div className='h-1.5 w-1.5 animate-pulse rounded-full bg-[#10b981]'></div>
                            <span className='text-[#10b981]'>SYSTEM STABLE</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default AgroSpaceWarRoom;
