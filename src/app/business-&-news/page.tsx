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
    Leaf,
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

// --- CONSTANTS & IMAGES (NAVIGATION) ---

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

// --- MULTI-LANGUAGE DATA GENERATORS ---

// 1. NEWS DATA GENERATOR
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
        ],
        or: [
            {
                title: 'Gatii Bunaa 2026: Xiinxala Daballii Robusta fi Arabica',
                category: 'Odeeffannoo Gabaa',
                desc: "Jijjiiramni qilleensaa Brazil fi Vietnam keessatti gatii jijjiiraa jira. Bunni Arabica Itoophiyaa Q3 2026 keessa 18% dabaluu danda'a.",
                readTime: 'Dubbisuuf daq 4'
            },
            {
                title: 'Imaammata Qonnaa: Deeggarsa Haaraa Qonna Itti-fufiinsa Qabuuf',
                category: 'Seera',
                desc: 'Ministeerichi qonnaan bultoota qonnaa eegumsa biyyoo fayyadamaniif deeggarsa Birrii biliyoona 5 labse. Ulaagaalee asii ilaalaa.',
                readTime: 'Dubbisuuf daq 3'
            },
            {
                title: 'Qusannaa Bishaan: Teknooloojii Jallisii Ammayyaa 5',
                category: 'Teknooloojii',
                desc: "Hanqina bishaanii dandamachuuf, teeknooloojiin IoT dhangala'aa bishaanii 30%n hir'isa. Wal-bira qabiinsa furmaata biyya keessaa fi alaa.",
                readTime: 'Dubbisuuf daq 5'
            },
            {
                title: 'Leenjii: Sertifikeeshinii Qonna Sirrii (Precision Ag)',
                category: 'Barnoota',
                desc: 'Sagantaa leenjii 2026 Finfinnee fi Baahir Daaritti. Droonii qonnaa fi seensara biyyoo fayyadamuu baradhaa.',
                readTime: 'Dubbisuuf daq 2'
            }
        ],
        ti: [
            {
                title: 'ዋጋ ቡን 2026፡ ትንተና መውስኽ ዋጋ ሮቡስታን ዓረቢካን',
                category: 'ሓበሬታ ዕዳጋ',
                desc: 'መዘበራረቒ ክሌማ ኣብ ብራዚልን ቪየትናምን ካርታ ዋጋ ይቕይሮ ኣሎ። ዋጋ ቡን ዓረቢካ ኢትዮጵያ ብ18% ክውስኽ ይኽእል።',
                readTime: 'ንባብ 4 ደቒቕ'
            },
            {
                title: 'ፖሊሲ ሕርሻ፡ ሓዱሽ ድጎማ ንዘላቒ ሕርሻ',
                category: 'ሕጊ',
                desc: 'እቲ ሚኒስቴር ንዘላቒ ሕርሻ ዝጥቀሙ ሓረስታይ 5 ቢልዮን ብር ድጎማ ኣዊጁ። ረቋሒታት ኣብዚ ተወከሱ።',
                readTime: 'ንባብ 3 ደቒቕ'
            },
            {
                title: 'ቁጠባ ማይ፡ 5 ብሉጻት ቴክኖሎጂ መስኖ',
                category: 'ቴክኖሎጂ',
                desc: 'ሕጽረት ማይ ንምቅላስ፡ IoT ድሪፕ መስኖ ምጥቃም ብ30% ቅነስ ይገብር። ምንጽጻር ቴክኖሎጂ እስራኤልን ውሽጢ ዓድን።',
                readTime: 'ንባብ 5 ደቒቕ'
            },
            {
                title: 'ስልጠና፡ ሰርቲፊኬት ዘመናዊ ሕርሻ',
                category: 'ትምህርቲ',
                desc: 'መደብ ስልጠና 2026 ኣብ ኣዲስ ኣበባን ባሕር ዳርን። ድሮን ሕርሻን መመርመሪ ሓመድን ምጥቃም ተማሃሩ።',
                readTime: 'ንባብ 2 ደቒቕ'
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

// 2. BUSINESS DIRECTORY GENERATOR
const getBusinessDirectory = (lang: string) => {
    // Helper to select text based on lang with fallback to EN
    const txt = (en: string, am: string, or: string, ti: string) => {
        if (lang === 'am') return am;
        if (lang === 'or') return or;
        if (lang === 'ti') return ti;

        return en;
    };

    return [
        {
            id: 'CAT-A',
            title: txt(
                'Food Processing Companies',
                'የምግብ ማቀነባበሪያ ኩባንያዎች',
                'Kaampaanota Nyaata Qopheessan',
                'ኩባንያታት ምምዕራይ መግቢ'
            ),
            icon: Factory,
            companies: [
                {
                    name: 'Highland Dairy Processors Ltd.',
                    location: 'Sululta, Oromia',
                    description: txt(
                        'National leader in UHT pasteurization and aged cheese production. 50,000L/day capacity with refrigerated logistics fleet.',
                        'በUHT ፓስተራይዜሽን እና አይብ ምርት መሪ። በቀን 50,000 ሊትር አቅም ያለው እና የራሱ የማቀዝቀዣ ሎጂስቲክስ ያለው።',
                        'Oomisha aannaniifi ayibii keessatti dursaa. Guyyaatti liitira 50,000 oomisha, lojistikii qabbaneessaa qaba.',
                        'መራሒ ስራሕቲ ጸባን ፎርማጆን። መዓልታዊ 50,000 ሊትሮ ዓቕሚ ዘለዎ ምስ ናይ መዝሓሊ ሎጂስቲክስ።'
                    ),
                    tags: ['Dairy', 'UHT', 'Certified'],
                    logo: 'https://images.unsplash.com/photo-1596627632610-c95690b2496d?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Ethio-Juice & Pulp Industries',
                    location: 'Awash Valley',
                    description: txt(
                        'Industrial processing of tropical fruits (mango, papaya) into concentrates for export. Cold press technology.',
                        'የሐሩር ክልል ፍራፍሬዎችን (ማንጎ፣ ፓፓያ) ለውጭ ገበያ ማቀነባበር። የኮልድ ፕሬስ ቴክኖሎጂ ይጠቀማሉ።',
                        'Oomishama kuduraa (maango, paappaayyaa) gabaa alaatiif qopheessuu. Teknooloojii ammayyaa fayyadamu.',
                        'ፍራፍረታት (ማንጎ፣ ፓፓያ) ንሰደድ ዘዳሉ ኢንዱስትሪ። ዘመናዊ ቴክኖሎጂ ይጥቀሙ።'
                    ),
                    tags: ['Fruits', 'Export-Ready', 'Organic'],
                    logo: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Addis Grain Millers Corp.',
                    location: 'Kality, Addis Ababa',
                    description: txt(
                        'Modern flour mill specializing in fortified wheat and maize flour. Main supplier for WFP.',
                        'በቫይታሚን የበለፀገ ስንዴ እና የበቆሎ ዱቄት ዘመናዊ ወፍጮ። የዓለም የምግብ ፕሮግራም (WFP) ዋና አቅራቢ።',
                        'Warshaa daakuu qamadii fi boqqolloo ammayyaa. Dhiyeessaa guddaa WFP.',
                        'ዘመናዊ መጥሓን ሓርጭ ስርናይን ዕፋንን። ቀንዲ ኣቕራቢ ፕሮግራም መግቢ ዓለም።'
                    ),
                    tags: ['Grains', 'Fortification', 'Bulk'],
                    logo: 'https://images.unsplash.com/photo-1606859191214-25806e8e2423?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Sheba Spices & Oleoresins',
                    location: 'Tepi',
                    description: txt(
                        'Extraction of essential oils (Ginger, Turmeric). Unique CO2 extraction facility in the Horn of Africa.',
                        'የቅመማ ቅመም ዘይቶችን (ዝንጅብል፣ እርድ) ማውጣት። በአፍሪካ ቀንድ ልዩ የሆነ የCO2 ኤክስትራክሽን ተቋም።',
                        'Oomisha zayita urgooftuu (Jinjibila, Hirdii). Gaanfa Afrikaatti teeknooloojii addaa qaba.',
                        'ምፍራይ ዘይቲ ቅመማ ቅመም (ዝንጅብል፣ እርድ)። ኣብ ቀርኒ ኣፍሪካ ፍሉይ ቴክኖሎጂ ዘለዎ።'
                    ),
                    tags: ['Spices', 'Biotech', 'Extraction'],
                    logo: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Abyssinia Tomato Paste Factory',
                    location: 'Ziway',
                    description: txt(
                        'Tomato concentration unit using vacuum evaporation. Annual production of 10,000 tons.',
                        'የቲማቲም ድልህ ማቀነባበሪያ። በዓመት 10,000 ቶን የማምረት አቅም ያለው።',
                        'Warshaa salxaa timaatimaa. Waggaatti toonii 10,000 oomisha.',
                        'ፋብሪካ ቴማቲም ድልኽ። ኣብ ዓመት 10,000 ቶን ናይ ምፍራይ ዓቕሚ ዘለዎ።'
                    ),
                    tags: ['Vegetables', 'Processing', 'Canning'],
                    logo: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-B',
            title: txt(
                'Wholesale Buyers (Import/Export)',
                'የጅምላ ገዢዎች (አስመጪ/ላኪ)',
                'Gurguddoo Bituu fi Gurguruu',
                'ጅምላ ዓደግቲ (ኢምፖርት/ኤክስፖርት)'
            ),
            icon: Truck,
            companies: [
                {
                    name: 'Red Sea Global Trading',
                    location: 'Djibouti Corridor',
                    description: txt(
                        'Giant sesame and soy exporter to Asia. Owns 100,000 sqm bonded warehouse.',
                        'ወደ እስያ ሰሊጥ እና አኩሪ አተር የሚልክ ግዙፍ ድርጅት። 100,000 ካሬ ሜትር መጋዘን አለው።',
                        'Selixaa fi Okuuri-atirii gara Eeshiyaatti erga. Kuusaa guddaa qaba.',
                        'ሰሊጥን ዓተርን ናብ እስያ ዝሰድድ ዓቢ ትካል ንግዲ። ዓቢ መኽዘን ዘለዎ።'
                    ),
                    tags: ['Oilseeds', 'Export', 'Logistics'],
                    logo: 'https://images.unsplash.com/photo-1494412574643-35d324698428?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Afro-Grain Export House',
                    location: 'Adama',
                    description: txt(
                        'Major pulses aggregator. Offers Sortex cleaning services. Active ECX member.',
                        'የጥራጥሬ ሰብሎች ሰብሳቢ። የSortex ማጽዳት አገልግሎት ይሰጣል። ንቁ የECX አባል ነው።',
                        'Oomisha midhaanii walitti qaba. Tajaajila qulqulleessuu ni kenna. Miseensa ECX.',
                        'ትካል ምእላይ ጥራጥሬ። ናይ ምጽራይ ኣገልግሎት ይህብ። ኣባል ECX።'
                    ),
                    tags: ['Pulses', 'Cleaning', 'ECX Member'],
                    logo: 'https://images.unsplash.com/photo-1580252328148-5c4e43049102?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Green Horizon Coffee',
                    location: 'Addis Ababa',
                    description: txt(
                        'Specialty coffee exporter. Direct trade with roasters. Full blockchain traceability.',
                        'ስፔሻሊቲ ቡና ላኪ። ከውጭ ገዢዎች ጋር ቀጥታ ግንኙነት ያለው። በብሎክቼይን የተደገፈ መረጃ።',
                        "Buna qulqullina ol'aanaa qabu erga. Gabaa qulqulluu fi amansiisaa.",
                        'ሰዳዲ ሉዑል ፅሬት ቡን። ብቀጥታ ምስ ዓደግቲ ዝሰርሕ። ብብሎክቼይን ዝተረጋገጸ።'
                    ),
                    tags: ['Coffee', 'Specialty', 'Blockchain'],
                    logo: 'https://images.unsplash.com/photo-1514432324607-b09a63900a6e?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Horn of Africa Fertilizer',
                    location: 'Modjo Dry Port',
                    description: txt(
                        'Strategic fertilizer importer (Urea, DAP). Bulk handling and local bagging.',
                        'ስትራቴጂካዊ የማዳበሪያ (ዩሪያ፣ ዳፕ) አስመጪ። በብዛት በማምጣት እዚሁ ያሽጋሉ።',
                        "Xaa'oo (Yuriyaa, DAP) biyya alaa irraa galcha. Biyya keessatti saamsu.",
                        'ኣምጻኢ ማዳበሪያ (ዩሪያ፣ ዳፕ)። ኣብ ውሽጢ ዓዲ ዝዕሽግ።'
                    ),
                    tags: ['Fertilizer', 'Import', 'B2B'],
                    logo: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Ethio-Livestock Traders',
                    location: 'Borena',
                    description: txt(
                        'Livestock and chilled carcass exporter to Middle East. Halal certified.',
                        'የቀንድ ከብት እና የሥጋ ምርት ወደ መካከለኛው ምስራቅ ላኪ። ሃላል ሰርተፊኬት ያለው።',
                        'Loonii fi foon gara Baha Giddu-galeessaatti erga. Mirkaneessa Halal qaba.',
                        'ሰዳዲ እንስሳን ስጋን ናብ ማእከላይ ምብራቕ። ሃላል ሰርቲፊኬት ዘለዎ።'
                    ),
                    tags: ['Livestock', 'Halal', 'Cold Chain'],
                    logo: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-C',
            title: txt(
                'Agronomists & Consulting',
                'የግብርና ባለሙያዎች እና አማካሪዎች',
                'Ogeeyyii Qonnaa fi Gorsa',
                'ኪኢላታት ሕርሻን ምኽርን'
            ),
            icon: Sprout,
            companies: [
                {
                    name: 'SoilTech Solutions',
                    location: 'National Coverage',
                    description: txt(
                        'Mobile soil audit lab using NIR scanners. Digital fertility maps.',
                        'ተንቀሳቃሽ የአፈር ምርመራ ላብራቶሪ። ዲጂታል የአፈር ለምነት ካርታዎችን ያዘጋጃሉ።',
                        "Labraatoorii biyyoo socho'aa. Kaartaa lummummaa biyyoo dijitaalaa.",
                        'ተንቀሳቓሲ ላብራቶሪ መርመራ ሓመድ። ዲጂታል ካርታ ሓመድ የዳልዉ።'
                    ),
                    tags: ['Soil Analysis', 'Tech', 'Consulting'],
                    logo: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Agri-Yield Management',
                    location: 'Hawassa',
                    description: txt(
                        'Farm management consultants. Expertise in crop rotation and IPM.',
                        'የእርሻ አስተዳደር አማካሪዎች። በሰብል ፈረቃ እና ተባይ መከላከል (IPM) ኤክስፐርት።',
                        'Gorsitoota bulchiinsa qonnaa. Ogeeyyii jijjiirraa midhaanii fi IPM.',
                        'ኣማከርቲ ምሕደራ ሕርሻ። ኪኢላታት ምክልኻል ተባይ።'
                    ),
                    tags: ['Management', 'Audit', 'IPM'],
                    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Green House Ventures',
                    location: 'Debre Zeit',
                    description: txt(
                        'Greenhouse horticulture experts. Design and automated climate control.',
                        'የግሪን ሃውስ (Greenhouse) ባለሙያዎች። ዲዛይን እና የአየር ንብረት ቁጥጥር።',
                        "Ogeeyyii 'Greenhouse'. Dizaayinii fi to'annoo qilleensaa.",
                        'ኪኢላታት ግሪን ሃውስ። ዲዛይንን ቁጽጽር ኣየርን።'
                    ),
                    tags: ['Greenhouse', 'Horticulture', 'Engineering'],
                    logo: 'https://images.unsplash.com/photo-1524247198759-450b73489851?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Organic Certifiers EA',
                    location: 'Addis Ababa',
                    description: txt(
                        'Consulting for international organic certifications (EU, USDA).',
                        'ለዓለም አቀፍ ኦርጋኒክ ሰርተፊኬቶች (EU, USDA) ማማከር አገልግሎት።',
                        "Gorsa sertifikeeshinii 'Organic' sadarkaa addunyaa.",
                        'ኣማከርቲ ብራና ማረጋገጺ ኦርጋኒክ (EU, USDA)።'
                    ),
                    tags: ['Certification', 'Organic', 'Compliance'],
                    logo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'WaterWise Irrigation',
                    location: 'Mekelle',
                    description: txt(
                        'Hydraulic engineering firm. Solar pumping systems and dam design.',
                        'የውሃ ምህንድስና ተቋም። የፀሐይ ኃይል ፓምፖች እና ግድብ ዲዛይን።',
                        'Dhaabbata ijaarsa bishaanii. Paampii soolaarii fi dizaayinii hidhaa.',
                        'ትካል ምህንድስና ማይ። ፓምፕ ጸሓይን ዲዛይን ግድብን።'
                    ),
                    tags: ['Water', 'Irrigation', 'Solar'],
                    logo: 'https://images.unsplash.com/photo-1563953284074-9b2f63f533f8?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-D',
            title: txt('Banks & Insurance', 'ባንኮች እና ኢንሹራንስ', 'Baankii fi Inshuraansii', 'ባንክን ኢንሹራንስን'),
            icon: Briefcase,
            companies: [
                {
                    name: 'Coop Bank of Oromia',
                    location: 'National',
                    description: txt(
                        'Agri-financing leader. Input loans and warehouse receipt financing.',
                        'በግብርና ፋይናንስ መሪ። የምርት ግብዓት ብድር እና የመጋዘን ደረሰኝ ብድር ይሰጣል።',
                        'Dursaa faayinaansii qonnaa. Liqii galtee fi kuusaa.',
                        'መራሒ ፋይናንስ ሕርሻ። ልቓሕ እታወታትን መኽዘንን።'
                    ),
                    tags: ['Banking', 'Loans', 'Warrantage'],
                    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Nyala Insurance S.C.',
                    location: 'Addis Ababa',
                    description: txt(
                        'Index-based crop insurance pioneer. Satellite drought coverage.',
                        'በአየር ንብረት መረጃ ላይ የተመሰረተ ሰብል ኢንሹራንስ። የድርቅ ሽፋን ይሰጣል።',
                        "Inshuraansii midhaanii haala qilleensaa irratti hundaa'e.",
                        'መራሒ ኢንሹራንስ ሰብል። ሽፋን ድርቂ ይህብ።'
                    ),
                    tags: ['Insurance', 'Climate', 'Risk'],
                    logo: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Ethio-Lease Equipment',
                    location: 'Addis Ababa',
                    description: txt(
                        'Machinery leasing. Tractors and combines without land collateral.',
                        'የግብርና ማሽኖች ኪራይ (Leasing)። ትራክተሮች ያለ መሬት ዋስትና።',
                        'Kireessa maashinoota qonnaa. Tiraaktara wabii lafaa malee.',
                        'ኪራይ ማሽናት ሕርሻ። ትራክተራት ብዘይ ዋሕስ መሬት።'
                    ),
                    tags: ['Leasing', 'Machinery', 'Finance'],
                    logo: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Awash Bank Micro-Agri',
                    location: 'Rural Branches',
                    description: txt(
                        'Mobile banking for rural areas. Micro-project financing.',
                        'ለገጠር አካባቢዎች የሞባይል ባንኪንግ። ለአነስተኛ ፕሮጀክቶች ብድር።',
                        'Baankii mobaayilaa baadiyyaaf. Liqii pirojeektii xixiqqaa.',
                        'ሞባይል ባንኪንግ ንገጠር። ልቓሕ ንኣንኣሽቱ ፕሮጀክትታት።'
                    ),
                    tags: ['Microfinance', 'Mobile Banking', 'Rural'],
                    logo: 'https://images.unsplash.com/photo-1565514020176-db792f4b6d80?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Africa Reinsurance',
                    location: 'Regional Hub',
                    description: txt(
                        'Reinsurance for agri-portfolios. Large scale risk modeling.',
                        'ለግብርና ኢንሹራንስ ሰጪዎች የድጋሚ ዋስትና (Reinsurance)።',
                        'Inshuraansii deebii damee qonnaatiif.',
                        'ሪ-ኢንሹራንስ ንሕርሻ። ዓቢ ሽፋን ሓደጋ።'
                    ),
                    tags: ['Reinsurance', 'Risk Modeling', 'Macro'],
                    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=200&auto=format&fit=crop'
                }
            ]
        },
        {
            id: 'CAT-E',
            title: txt('Training & Research', 'ስልጠና እና ምርምር', 'Leenjii fi Qorannoo', 'ስልጠናን ምርምርን'),
            icon: GraduationCap,
            companies: [
                {
                    name: 'Haramaya Ag-Extension',
                    location: 'Harar',
                    description: txt(
                        'Center of excellence. Short courses in agronomy and animal health.',
                        'የልህቀት ማዕከል። በግብርና እና እንስሳት ጤና አጫጭር ስልጠናዎች።',
                        'Giddu-gala leenjii fi qorannoo qonnaa fi fayyaa beeyladaa.',
                        'ማእከል ልህቀት። ሓጸርቲ ስልጠናታት ሕርሻን ጤና እንስሳን።'
                    ),
                    tags: ['Training', 'Research', 'Extension'],
                    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Addis Agrotech School',
                    location: 'Online / Addis',
                    description: txt(
                        'Hybrid digital farming courses. FMIS software and drone training.',
                        'ዲጂታል የግብርና ትምህርት። የሶፍትዌር እና ድሮን ስልጠና።',
                        'Barnoota qonnaa dijitaalaa. Leenjii sooftiweerii fi droonii.',
                        'ዲጂታል ትምህርቲ ሕርሻ። ስልጠና ሶፍትዌርን ድሮንን።'
                    ),
                    tags: ['Digital', 'Tech', 'Education'],
                    logo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Ethiopian Management Inst',
                    location: 'Bishoftu',
                    description: txt(
                        'Agribusiness management. Accounting and HR for cooperatives.',
                        'የአግሪቢዝነስ ማኔጅመንት። የሂሳብ እና የሰው ኃይል አስተዳደር ስልጠና።',
                        "Bulchiinsa 'Agribusiness'. Herregaa fi bulchiinsa humna namaa.",
                        'ምሕደራ ኣግሪ-ቢዝነስ። ስልጠና ሒሳብን ምሕደራ ሰባትን።'
                    ),
                    tags: ['Management', 'Business', 'Accounting'],
                    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Selam Vocational Center',
                    location: 'Addis Ababa',
                    description: txt(
                        'Technical training: mechanics, welding, tool making.',
                        'የቴክኒክ ስልጠና፡ መካኒክ፣ ብየዳ እና መሳሪያዎች ማምረት።',
                        'Leenjii teeknikaa: Makaaniksii fi oomisha meeshaalee.',
                        'ተክኒካዊ ስልጠና፡ መካኒክ፣ ብያዳን ምፍራይ መሳርሕን።'
                    ),
                    tags: ['Vocational', 'Mechanics', 'Skills'],
                    logo: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=200&auto=format&fit=crop'
                },
                {
                    name: 'Coffee Quality Institute',
                    location: 'Addis Ababa',
                    description: txt(
                        'Q-Grader certification. Sensory analysis and roasting.',
                        'የQ-Grader ሰርተፊኬት። የቡና ቀምሻ እና ማበጠር ስልጠና።',
                        'Sertifikeeshinii Q-Grader. Leenjii dhandhama bunaa.',
                        'ሰርቲፊኬት Q-Grader። ስልጠና ምምርማር ጽሬት ቡን።'
                    ),
                    tags: ['Coffee', 'Quality', 'Sensory'],
                    logo: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=200&auto=format&fit=crop'
                }
            ]
        }
    ];
};

// --- TRANSLATION ENGINE (UI STRINGS) ---
const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search directory (e.g. Processing, Bank)...', btn: 'Find', all: 'All' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Ready to Ship',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            biz: 'Business & News',
            help: 'Farmer Help Line'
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
            ship: 'ለመላክ ዝግጁ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ መስመር'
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
    or: {
        top: { text: 'Afaan Oromoo', cur: 'ETB (Qarshii Itoophiyaa)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Tajaajila barbaadaa...', btn: 'Barbaadi', all: 'Hunda' },
        nav: {
            browse: 'Kutaalee Gabaa',
            ship: 'Erguuf Qophii',
            mach: 'Maashinoota',
            seed: "Sanyii & Xaa'oo",
            biz: 'Daldala',
            help: 'Gargaarsa'
        },
        hero: {
            title: 'DALDALA & ODUU',
            subtitle: 'Odeeffannoo tarsiimawaa fi baafata tajaajiloota qonnaa Itoophiyaa.',
            items: {
                analysis: 'Xiinxala Gabaa',
                logistics: 'Giddugala Lojistikii',
                verify: 'Mirkaneessa Qulqullinaa'
            }
        },
        tabs: {
            news: 'ODUUwwan',
            biz: 'BAAFATA DALDALAA'
        },
        news: {
            header: 'Odeeffannoo Gabaa Yeroo Ammaa',
            read: 'Dubbisuu Itti Fufaa'
        },
        biz: {
            header: 'Baafata Dhiyeessitoota Tajaajilaa',
            sub: 'Dhiyeessitoota fi ogeeyyii amanamoo Itoophiyaa keessaa argadhaa.',
            filter: 'Maqaa kaampaanitiin barbaadaa...',
            contact: 'Quunnamaa',
            empty: 'Homtuu hin argamne',
            retry: 'Jecha biraa fayyadamaa.'
        },
        footer: {
            vision: "BU'UURAALEE DIJITAALAA INDAASTIRII QONNA ITOOPHIYAA.",
            sub_vision: 'Lojistikii ammayyaa fi odeeffannoo gatii yeroo qabatamaa fayyadamuun.',
            stay: 'Odeeffannoo',
            sub_text: 'Ogeeyyii 50,000+ makamaa.',
            btn: "GALMAA'AA",
            priv: 'Imaammata',
            terms: 'Waliigaltee',
            browse_title: 'Kutaalee Gabaa',
            trade_title: 'Tajaajila Daldalaa'
        }
    },
    ti: {
        top: { text: 'ትግርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ኣገልግሎት ድለይ...', btn: 'ድለይ', all: 'ኩሉ' },
        nav: { browse: 'ምድባት ዞር', ship: 'ንሰደድ ድሉw', mach: 'ማሽናት', seed: 'ዘርኢን ማዳበሪያን', biz: 'ንግዲ', help: 'ሓገዝ' },
        hero: {
            title: 'ንግዲን ዜናን',
            subtitle: 'ስትራቴጂካዊ ሓበሬታታትን ሓፈሻዊ መወከሲ ኣገልግሎታት ሕርሻን።',
            items: {
                analysis: 'ትንተና ዕዳጋ',
                logistics: 'ማእከል ሎጂስቲክስ',
                verify: 'መረጋገጺ ፅሬት'
            }
        },
        tabs: {
            news: 'ዜና',
            biz: 'መወከሲ ንግዲ'
        },
        news: {
            header: 'ሓደሽቲ ሓበሬታታት ዕዳጋ',
            read: 'ሙሉእ ኣንብብ'
        },
        biz: {
            header: 'መወከሲ ኣገልግሎት',
            sub: 'ኣብ መላእ ኢትዮጵያ ዘለዉ ተባባርትን ኣቕረብትን ርኸቡ።',
            filter: 'ብሽም ትካል ድለይ...',
            contact: 'ርኸቡ',
            empty: 'ምንም ውጽኢት የለን',
            retry: 'ካልእ ቃል ተጠቐሙ።'
        },
        footer: {
            vision: 'መርሓይ ኢንዱስትሪ ዲጂታል መሰረተ ልማት ንሕርሻ ኢትዮጵያ።',
            sub_vision: 'ብዘመናዊ KYCን ሎጂስቲክስን ዋጋ ምህርቲ ምክትታል።',
            stay: 'ሓበሬታ ርኸብ',
            sub_text: '50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል',
            browse_title: 'ምድባት ዞር',
            trade_title: 'ንግዳዊ ኣገልግሎት'
        }
    }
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
export default function BusinessNewsPage() {
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [searchQuery, setSearchQuery] = useState('');
    const [directorySearch, setDirectorySearch] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCatOpen, setCatOpen] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);

    // TAB STATE: MAIN SWITCH
    const [activeMainTab, setActiveMainTab] = useState<'NEWS' | 'BUSINESS'>('NEWS');

    // DYNAMIC DATA
    const currentNews = getNewsData(lang);
    const currentDirectory = getBusinessDirectory(lang);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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

                    {/* General Search Bar */}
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
                            <Link href='/seeds-fertilizer' className='transition hover:text-white'>
                                {t.nav.seed}
                            </Link>
                            {/* ACTIVE TAB HIGHLIGHTED BELOW */}
                            <Link
                                href='/business-&-news'
                                className='border-b-2 border-[#4CAF50] pb-1 text-white hover:text-[#4CAF50]'>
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
                        <Briefcase className='text-[#4CAF50]' size={32} />
                        <h1 className='text-3xl font-black tracking-tighter uppercase'>{t.hero.title}</h1>
                    </div>
                    <p className='pl-10 text-green-100 opacity-80'>{t.hero.subtitle}</p>
                </div>
            </div>

            {/* TAB SYSTEM (NEWS vs BUSINESS) */}
            <div className='sticky top-[80px] z-[90] border-b border-gray-200 bg-white shadow-sm'>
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
                                        <div className='absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 transition-opacity group-hover:opacity-80'></div>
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
                                                        {/* --- LOGO IMAGE SECTION --- */}
                                                        <div className='relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-200 shadow-sm transition-transform group-hover:scale-105'>
                                                            <Image
                                                                src={company.logo}
                                                                alt={`${company.name} logo`}
                                                                fill
                                                                className='object-cover'
                                                                unoptimized={true}
                                                            />
                                                        </div>
                                                        {/* ------------------------- */}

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
                                {t.footer.browse_title}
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
                                {t.footer.trade_title}
                            </h5>
                            <div className='grid grid-cols-1 gap-4'>
                                <Link
                                    href='/market-analysis'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <BarChart3 size={16} />
                                    </span>
                                    {t.hero.items.analysis || 'Market Analysis'}
                                </Link>
                                <Link
                                    href='/logistic-hub'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <Truck size={16} />
                                    </span>
                                    {t.hero.items.logistics || 'Logistics'}
                                </Link>
                                <Link
                                    href='/quality-verification'
                                    className='group flex cursor-pointer items-center gap-3 text-xs font-black tracking-widest text-slate-500 uppercase hover:text-white'>
                                    <span className='text-[#4CAF50] transition group-hover:scale-125'>
                                        <ShieldCheck size={16} />
                                    </span>
                                    {t.hero.items.verify || 'Quality Verification'}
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
        </div>
    );
}
