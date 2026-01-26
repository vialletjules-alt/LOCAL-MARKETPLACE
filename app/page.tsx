'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    Box,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    Clock,
    Cloud,
    CloudRain,
    CloudSnow,
    CreditCard,
    Droplet,
    Droplets,
    Facebook,
    Factory,
    FileCheck,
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
    Map,
    MapPin,
    Menu,
    Microchip,
    Moon,
    Phone,
    Satellite,
    Search,
    Send,
    Share2,
    ShieldCheck,
    ShoppingCart,
    Sprout,
    Star,
    Sun,
    Thermometer,
    ThermometerSun,
    Truck,
    Twitter,
    User,
    Wind,
    X,
    Zap
} from 'lucide-react';

/**
 * AGROSPACE ETHIOPIAN MARKETPLACE
 * Version: 5.7.1 - Weather Fix (UTC+3) + Emerald Machinery + Compact DB (2/cat)
 */

// --- WEATHER WIDGET CONSTANTS & COMPONENT ---

const ETHIOPIAN_CITIES = [
    { n: 'Addis Ababa', lat: 9.03, lon: 38.74 },
    { n: 'Adama', lat: 8.54, lon: 39.27 },
    { n: 'Gondar', lat: 12.6, lon: 37.47 },
    { n: 'Mekelle', lat: 13.49, lon: 39.47 },
    { n: 'Hawassa', lat: 7.05, lon: 38.47 },
    { n: 'Bahir Dar', lat: 11.59, lon: 37.39 },
    { n: 'Dire Dawa', lat: 9.6, lon: 41.86 },
    { n: 'Jimma', lat: 7.67, lon: 36.83 },
    { n: 'Jijiga', lat: 9.35, lon: 42.8 },
    { n: 'Shashamane', lat: 7.2, lon: 38.6 },
    { n: 'Arba Minch', lat: 6.03, lon: 37.55 },
    { n: 'Hosaena', lat: 7.55, lon: 37.85 },
    { n: 'Harar', lat: 9.31, lon: 42.12 },
    { n: 'Dilla', lat: 6.41, lon: 38.31 },
    { n: 'Nekemte', lat: 9.08, lon: 36.55 },
    { n: 'Debre Birhan', lat: 9.68, lon: 39.53 },
    { n: 'Asella', lat: 7.95, lon: 39.12 },
    { n: 'Debre Markos', lat: 10.33, lon: 37.73 },
    { n: 'Kombolcha', lat: 11.08, lon: 39.73 },
    { n: 'Debre Tabor', lat: 11.85, lon: 38.01 },
    { n: 'Adigrat', lat: 14.28, lon: 39.46 },
    { n: 'Wolaita Sodo', lat: 6.86, lon: 37.76 },
    { n: 'Dessie', lat: 11.13, lon: 39.63 },
    { n: 'Axum', lat: 14.13, lon: 38.72 },
    { n: 'Gambela', lat: 8.25, lon: 34.58 },
    { n: 'Assosa', lat: 10.06, lon: 34.53 },
    { n: 'Semera', lat: 11.79, lon: 41.0 },
    { n: 'Bishoftu', lat: 8.75, lon: 38.98 },
    { n: 'Ambo', lat: 8.98, lon: 37.85 },
    { n: 'Robe', lat: 7.13, lon: 40.0 },
    { n: 'Ziway', lat: 7.93, lon: 38.72 },
    { n: 'Butajira', lat: 8.12, lon: 38.38 },
    { n: 'Fiche', lat: 9.8, lon: 38.73 },
    { n: 'Shire', lat: 14.1, lon: 38.29 },
    { n: 'Woldia', lat: 11.83, lon: 39.58 },
    { n: 'Finote Selam', lat: 10.7, lon: 37.27 },
    { n: 'Hagere Maryam', lat: 5.63, lon: 38.23 },
    { n: 'Moyale', lat: 3.53, lon: 39.05 },
    { n: 'Negele Borana', lat: 5.33, lon: 39.58 },
    { n: 'Yirgalem', lat: 6.75, lon: 38.42 },
    { n: 'Welkite', lat: 8.27, lon: 37.78 },
    { n: 'Mizan Teferi', lat: 6.99, lon: 35.58 },
    { n: 'Metu', lat: 8.3, lon: 35.58 },
    { n: 'Dembi Dolo', lat: 8.53, lon: 34.8 },
    { n: 'Gimbi', lat: 9.17, lon: 35.83 },
    { n: 'Bedele', lat: 8.45, lon: 36.35 },
    { n: 'Agaro', lat: 7.85, lon: 36.65 },
    { n: 'Bule Hora', lat: 5.63, lon: 38.23 },
    { n: 'Ginir', lat: 7.13, lon: 40.71 },
    { n: 'Goba', lat: 7.01, lon: 39.97 },
    { n: 'Alem Ketema', lat: 10.05, lon: 39.03 },
    { n: 'Mehal Meda', lat: 10.32, lon: 39.67 },
    { n: 'Sekota', lat: 12.63, lon: 39.03 },
    { n: 'Kobo', lat: 12.15, lon: 39.63 },
    { n: 'Humera', lat: 14.3, lon: 36.62 },
    { n: 'Maychew', lat: 12.78, lon: 39.53 },
    { n: 'Alamata', lat: 12.42, lon: 39.55 },
    { n: 'Wukro', lat: 13.78, lon: 39.6 },
    { n: 'Adwa', lat: 14.16, lon: 38.9 },
    { n: 'Inda Selassie', lat: 14.1, lon: 38.28 },
    { n: 'Tepi', lat: 7.2, lon: 35.43 },
    { n: 'Bonga', lat: 7.27, lon: 36.23 },
    { n: 'Sawla', lat: 6.3, lon: 36.88 },
    { n: 'Jinka', lat: 5.65, lon: 36.57 },
    { n: 'Konso', lat: 5.33, lon: 37.43 },
    { n: 'Yabelo', lat: 4.88, lon: 38.08 },
    { n: 'Werder', lat: 6.97, lon: 45.33 },
    { n: 'Degehabur', lat: 8.22, lon: 43.56 },
    { n: 'Gode', lat: 5.95, lon: 43.55 },
    { n: 'Kebri Dahar', lat: 6.73, lon: 44.28 },
    { n: 'Fik', lat: 8.13, lon: 42.3 },
    { n: 'Awash', lat: 8.98, lon: 40.17 },
    { n: 'Metehara', lat: 8.9, lon: 39.92 },
    { n: 'Modjo', lat: 8.6, lon: 39.12 },
    { n: 'Sebeta', lat: 8.91, lon: 38.58 },
    { n: 'Burayu', lat: 9.05, lon: 38.65 },
    { n: 'Holeta', lat: 9.07, lon: 38.5 },
    { n: 'Sululta', lat: 9.18, lon: 38.75 },
    { n: 'Legetafo', lat: 9.06, lon: 38.87 },
    { n: 'Dukem', lat: 8.8, lon: 38.9 },
    { n: 'Gelan', lat: 8.83, lon: 38.86 },
    { n: 'Sendafa', lat: 9.15, lon: 39.02 },
    { n: 'Chancho', lat: 9.3, lon: 38.73 },
    { n: 'Durame', lat: 7.23, lon: 37.88 },
    { n: 'Boditi', lat: 6.95, lon: 37.87 },
    { n: 'Areka', lat: 7.07, lon: 37.7 },
    { n: 'Halaba Kulito', lat: 7.3, lon: 38.08 },
    { n: 'Worabe', lat: 7.83, lon: 38.2 },
    { n: 'Butajira', lat: 8.12, lon: 38.38 },
    { n: 'Endibir', lat: 8.13, lon: 37.9 },
    { n: 'Welkite', lat: 8.27, lon: 37.78 },
    { n: 'Gedo', lat: 9.02, lon: 37.45 },
    { n: 'Shambu', lat: 9.57, lon: 37.1 },
    { n: 'Nedjo', lat: 9.5, lon: 35.5 },
    { n: 'Mendi', lat: 9.8, lon: 35.1 },
    { n: 'Gidami', lat: 9.0, lon: 34.6 },
    { n: 'Bambasi', lat: 9.75, lon: 34.73 },
    { n: 'Dangila', lat: 11.25, lon: 36.83 },
    { n: 'Injibara', lat: 10.95, lon: 36.93 },
    { n: 'Bure', lat: 10.7, lon: 37.07 },
    { n: 'Mota', lat: 11.08, lon: 37.88 },
    { n: 'Chiro', lat: 9.08, lon: 40.87 },
    { n: 'Gelemso', lat: 8.81, lon: 40.52 },
    { n: 'Bedessa', lat: 8.9, lon: 40.77 },
    { n: 'Hirna', lat: 9.22, lon: 41.1 }
];

const ETHIOPIAN_CROPS = [
    { id: 1, am: 'ጤፍ', en: 'Teff', om: 'Xaafii', ti: 'ጣፍ', kc: 1.05 },
    { id: 2, am: 'ቡና', en: 'Coffee', om: 'Buna', ti: 'ቡን', kc: 0.95 },
    { id: 3, am: 'በቆሎ', en: 'Maize', om: 'Boqqolloo', ti: 'ዕፉን', kc: 1.15 },
    { id: 4, am: 'ገብስ', en: 'Barley', om: 'Garbuu', ti: 'ስገም', kc: 1.0 },
    { id: 5, am: 'ስንዴ', en: 'Wheat', om: 'Qamadii', ti: 'ስርናይ', kc: 1.1 },
    { id: 6, am: 'ማሽላ', en: 'Sorghum', om: 'Misingaa', ti: 'መሸላ', kc: 1.05 },
    { id: 7, am: 'ኑግ', en: 'Noug', om: 'Nuugii', ti: 'ኑግ', kc: 0.85 },
    { id: 8, am: 'ሰሊጥ', en: 'Sesame', om: 'Saliixii', ti: 'ሰሊጥ', kc: 0.75 },
    { id: 9, am: 'ቦለቄ', en: 'Haricot Bean', om: 'Boloqqee', ti: 'ፋዞሊያ', kc: 0.9 },
    { id: 10, am: 'አተር', en: 'Field Pea', om: 'Atara', ti: 'ዓተር', kc: 0.85 },
    { id: 11, am: 'ምስር', en: 'Lentil', om: 'Misira', ti: 'ብርስን', kc: 0.8 },
    { id: 12, am: 'ሽንብራ', en: 'Chickpea', om: 'Shumburaa', ti: 'ዓተር ባሕሪ', kc: 0.8 },
    { id: 13, am: 'ባቄላ', en: 'Faba Bean', om: 'Baaqelaa', ti: 'ባልዱንጋ', kc: 1.05 },
    { id: 14, am: 'ሱፍ', en: 'Safflower', om: 'Suufii', ti: 'ሱፍ', kc: 0.7 },
    { id: 15, am: 'ጎመን ዘር', en: 'Rapeseed', om: 'Sanyii Goommanaa', ti: 'ድሮ', kc: 1.0 },
    { id: 16, am: 'ጥጥ', en: 'Cotton', om: 'Jirbi', ti: 'ጡጥ', kc: 1.2 },
    { id: 17, am: 'ሸንኮራ አገዳ', en: 'Sugar Cane', om: 'Shonkooraa', ti: 'ሸንኮር ኣገዳ', kc: 1.25 },
    { id: 18, am: 'ትምባሆ', en: 'Tobacco', om: 'Tamboo', ti: 'ትምባኾ', kc: 1.1 },
    { id: 19, am: 'ቃሪያ', en: 'Chili Pepper', om: 'Mimaxa', ti: 'በርበረ', kc: 0.95 },
    { id: 20, am: 'ሽንኩርት', en: 'Onion', om: 'Qullubbii Diimaa', ti: 'ቀይሕ ሽጉርቲ', kc: 1.05 },
    { id: 21, am: 'ነጭ ሽንኩርት', en: 'Garlic', om: 'Qullubbii Adii', ti: 'ጻዕዳ ሽጉርቲ', kc: 1.0 },
    { id: 22, am: 'ቲማቲም', en: 'Tomato', om: 'Timaatima', ti: 'ኮሚደረ', kc: 1.1 },
    { id: 23, am: 'ድንች', en: 'Potato', om: 'Dinnicha', ti: 'ድንች', kc: 1.15 },
    { id: 24, am: 'ካሮት', en: 'Carrot', om: 'Kaarotii', ti: 'ካሮት', kc: 1.05 },
    { id: 25, am: 'ጥቅል ጎመን', en: 'Cabbage', om: 'Goommana', ti: 'ጎመን', kc: 1.05 },
    { id: 26, am: 'ቆስጣ', en: 'Swiss Chard', om: 'Qosta', ti: 'ቆስጣ', kc: 0.95 },
    { id: 27, am: 'ሰላጣ', en: 'Lettuce', om: 'Salaaxaa', ti: 'ሳላጣ', kc: 0.9 },
    { id: 28, am: 'ቀይ ስር', en: 'Beetroot', om: 'Key Sir', ti: 'ቀይሕ ስር', kc: 1.0 },
    { id: 29, am: 'ቃታ', en: 'Khat', om: 'Jimaa', ti: 'ጫት', kc: 1.1 },
    { id: 30, am: 'ሆፕስ (ጌሾ)', en: 'Gesho', om: 'Geeshoo', ti: 'ጌሾ', kc: 0.85 },
    { id: 31, am: 'እንሰት', en: 'Enset', om: 'Warqee', ti: 'እንሰት', kc: 1.0 },
    { id: 32, am: 'ማንጎ', en: 'Mango', om: 'Maangoo', ti: 'ማንጎ', kc: 0.9 },
    { id: 33, am: 'አቮካዶ', en: 'Avocado', om: 'Avokaadoo', ti: 'ኣቮካዶ', kc: 0.85 },
    { id: 34, am: 'ፓፓያ', en: 'Papaya', om: 'Paappaayyaa', ti: 'ፓፓያ', kc: 0.95 },
    { id: 35, am: 'ሙዝ', en: 'Banana', om: 'Muuzii', ti: 'ሙዝ', kc: 1.1 },
    { id: 36, am: 'ብርቱካን', en: 'Orange', om: 'Birtukaana', ti: 'ኣራንሺ', kc: 0.8 },
    { id: 37, am: 'ሎሚ', en: 'Lemon', om: 'Loomii', ti: 'ሎሚ', kc: 0.8 },
    { id: 38, am: 'ላይም', en: 'Lime', om: 'Loomii', ti: 'ላይም', kc: 0.8 },
    { id: 39, am: 'አናናስ', en: 'Pineapple', om: 'Anaanaasii', ti: 'ኣናናስ', kc: 0.8 },
    { id: 40, am: 'ዘይቱን', en: 'Guava', om: 'Zayituuna', ti: 'ዘይቱን', kc: 0.9 },
    { id: 41, am: 'ሐብሐብ', en: 'Watermelon', om: 'Habhaba', ti: 'ባቲክ', kc: 1.0 },
    { id: 42, am: 'ስኳር ድንች', en: 'Sweet Potato', om: "Dinnicha Mi'aawaa", ti: 'ሽኮር ድንች', kc: 1.1 },
    { id: 43, am: 'ካሳቫ', en: 'Cassava', om: 'Miiwoo', ti: 'ካሳቫ', kc: 0.9 },
    { id: 44, am: 'ጎደሬ', en: 'Taro', om: 'Godaree', ti: 'ጎደሬ', kc: 1.05 },
    { id: 45, am: 'ያም', en: 'Yam', om: 'Buqqee', ti: 'ያም', kc: 1.0 },
    { id: 46, am: 'ዱባ', en: 'Pumpkin', om: 'Duba', ti: 'ዱባ', kc: 1.0 },
    { id: 47, am: 'ዙኩኒ', en: 'Zucchini', om: 'Zukuunii', ti: 'ዙኩኒ', kc: 0.95 },
    { id: 48, am: 'ኤግፕላንት', en: 'Eggplant', om: 'Baraanjoo', ti: 'መለንዛና', kc: 1.05 },
    { id: 49, am: 'ኦክራ', en: 'Okra', om: 'Okra', ti: 'ኦክራ', kc: 0.9 },
    { id: 50, am: 'የፈረንጅ ቃሪያ', en: 'Green Pepper', om: 'Qariyaa', ti: 'ጉንዶ በርበረ', kc: 1.05 },
    { id: 51, am: 'የሐበሻ ጎመን', en: 'Kale', om: 'Goommana', ti: 'ጎመን', kc: 1.0 },
    { id: 52, am: 'ስፒናች', en: 'Spinach', om: 'Isphiinaachii', ti: 'ስፒናች', kc: 0.95 },
    { id: 53, am: 'ሴለሪ', en: 'Celery', om: 'Selarii', ti: 'ሰለሪ', kc: 0.95 },
    { id: 54, am: 'ፓርስሊ', en: 'Parsley', om: 'Paarsilii', ti: 'ፓርስሊ', kc: 0.85 },
    { id: 55, am: 'ድንብላል', en: 'Coriander', om: 'Dimbilaala', ti: 'ድንብላል', kc: 0.85 },
    { id: 56, am: 'ባሲል', en: 'Basil', om: 'Bosoqaa', ti: 'ባሲል', kc: 0.9 },
    { id: 57, am: 'ሮዝመሪ', en: 'Rosemary', om: 'Roosmeerii', ti: 'ሮዝመሪ', kc: 0.8 },
    { id: 58, am: 'ናና', en: 'Mint', om: 'Naanaa', ti: 'ናና', kc: 1.0 },
    { id: 59, am: 'እርድ', en: 'Turmeric', om: 'Hardii', ti: 'እርድ', kc: 0.9 },
    { id: 60, am: 'ቀረፋ', en: 'Cinnamon', om: 'Qarafaa', ti: 'ቀረፋ', kc: 0.95 },
    { id: 61, am: 'ኮረሪማ', en: 'Cardamom', om: 'Korarimaa', ti: 'ኮረሪማ', kc: 0.95 },
    { id: 62, am: 'ቅርንፉድ', en: 'Cloves', om: 'Qurunfudii', ti: 'ቅርንፉድ', kc: 0.95 },
    { id: 63, am: 'ቁንዶ በርበሬ', en: 'Black Pepper', om: 'Qundoo Barbaree', ti: 'ቁንዶ በርበረ', kc: 0.95 },
    { id: 64, am: 'አብሽ', en: 'Fenugreek', om: 'Sunqoo', ti: 'ኣብሽ', kc: 0.85 },
    { id: 65, am: 'ጥቁር አዝሙድ', en: 'Black Cumin', om: 'Habasuudaa', ti: 'ጥቁር አዝሙድ', kc: 0.85 },
    { id: 66, am: 'ነጭ አዝሙድ', en: 'White Cumin', om: 'Naach Azmuud', ti: 'ነጭ አዝሙድ', kc: 0.85 },
    { id: 67, am: 'ሰናፍጭ', en: 'Mustard', om: 'Sanaaficcaa', ti: 'ሰናፍጭ', kc: 0.9 },
    { id: 68, am: 'ተልባ', en: 'Linseed', om: 'Talbaa', ti: 'ተልባ', kc: 0.85 },
    { id: 69, am: 'የሱፍ', en: 'Sunflower', om: 'Suufii', ti: 'ሱፍ', kc: 0.85 },
    { id: 70, am: 'ኦቾሎኒ', en: 'Peanut', om: 'Ocholoonii', ti: 'ፉል', kc: 0.95 },
    { id: 71, am: 'አኩሪ አተር', en: 'Soybean', om: 'Akurii', ti: 'አኩሪ አተር', kc: 1.0 },
    { id: 72, am: 'ማሾ', en: 'Mung Bean', om: 'Maashoo', ti: 'ማሾ', kc: 0.9 },
    { id: 73, am: 'ርግብ አተር', en: 'Pigeon Pea', om: 'Atoora', ti: 'ርግብ አተር', kc: 0.9 },
    { id: 74, am: 'ካውፒ', en: 'Cowpea', om: 'Cowpea', ti: 'ካውፒ', kc: 0.9 },
    { id: 75, am: 'ጓያ', en: 'Vetch', om: 'Gayyaa', ti: 'ጓያ', kc: 0.85 },
    { id: 76, am: 'አልፋልፋ', en: 'Alfalfa', om: 'Alfaalfaa', ti: 'አልፋልፋ', kc: 1.0 },
    { id: 77, am: 'ሮድስ', en: 'Rhodes Grass', om: 'Rhodes', ti: 'ሳዕሪ', kc: 1.0 },
    { id: 78, am: 'ነፒር', en: 'Napier Grass', om: 'Napier', ti: 'ነፒር', kc: 1.2 },
    { id: 79, am: 'ባህር ዛፍ', en: 'Eucalyptus', om: 'Baargamoo', ti: 'ባህር ዛፍ', kc: 1.0 },
    { id: 80, am: 'ቀርከሃ', en: 'Bamboo', om: 'Leemmana', ti: 'ሸምበቆ', kc: 1.0 },
    { id: 81, am: 'ጽጌረዳ', en: 'Rose', om: 'Roosii', ti: 'ጽጌረዳ', kc: 1.0 },
    { id: 82, am: 'ካርኔሽን', en: 'Carnation', om: 'Carnation', ti: 'ካርኔሽን', kc: 0.95 },
    { id: 83, am: 'እንጆሪ', en: 'Strawberry', om: 'Injoree', ti: 'ፍራውለ', kc: 0.9 },
    { id: 84, am: 'ወይን', en: 'Grape', om: 'Wayinii', ti: 'ወይኒ', kc: 0.85 },
    { id: 85, am: 'ፖም', en: 'Apple', om: 'Aappilii', ti: 'ቱፋሕ', kc: 0.95 },
    { id: 86, am: 'ኮክ', en: 'Peach', om: 'Kookii', ti: 'ኮክ', kc: 0.9 },
    { id: 87, am: 'ፕለም', en: 'Plum', om: 'Pilaamii', ti: 'ፕለም', kc: 0.9 },
    { id: 88, am: 'ግሽጣ', en: 'Custard Apple', om: 'Gishixaa', ti: 'ግሽጣ', kc: 0.95 },
    { id: 89, am: 'ጃክፍሩት', en: 'Jackfruit', om: 'Jackfruit', ti: 'ጃክፍሩት', kc: 1.0 },
    { id: 90, am: 'ፓሽን ፍሩት', en: 'Passion Fruit', om: 'Passion', ti: 'ፓሽን', kc: 0.95 },
    { id: 91, am: 'ሾላ', en: 'Mulberry', om: 'Sholaa', ti: 'ሾላ', kc: 0.95 },
    { id: 92, am: 'ሞሪንጋ', en: 'Moringa', om: 'Moringaa', ti: 'ሞሪንጋ', kc: 0.85 },
    { id: 93, am: 'ስቴቪያ', en: 'Stevia', om: 'Stevia', ti: 'ስቴቪያ', kc: 0.9 },
    { id: 94, am: 'ቫኒላ', en: 'Vanilla', om: 'Vaniillaa', ti: 'ቫኒላ', kc: 1.0 },
    { id: 95, am: 'ኮኮዋ', en: 'Cocoa', om: 'Kookoo', ti: 'ኮኮዋ', kc: 1.0 },
    { id: 96, am: 'ሻይ', en: 'Tea', om: 'Shaayii', ti: 'ሻሂ', kc: 1.0 },
    { id: 97, am: 'ካስተር', en: 'Castor Bean', om: 'Gulo', ti: 'ጉሎ', kc: 0.85 },
    { id: 98, am: 'ቃጫ', en: 'Sisal', om: 'Qaccuu', ti: 'ቃጫ', kc: 0.7 },
    { id: 99, am: 'ጁት', en: 'Jute', om: 'Jute', ti: 'ጁት', kc: 0.9 },
    { id: 100, am: 'ዝንጅብል', en: 'Ginger', om: 'Jinjibila', ti: 'ጅንጅብል', kc: 1.1 }
];

const WEATHER_LANGUAGES = {
    en: {
        cond_clear: 'Clear Sky',
        cond_rain: 'Rain',
        cond_cloud: 'Overcast',
        feels: 'Feels like',
        max: 'Max',
        min: 'Min',
        timeEth: 'Ethiopian Time',
        timeUni: 'Universal Time',
        water: 'Water Need',
        unit: 'L/day',
        forecast15: '15-Day Forecast'
    },
    am: {
        cond_clear: 'ጠራራ ፀሐይ',
        cond_rain: 'ዝናብ',
        cond_cloud: 'ደመናማ',
        feels: 'የሚሰማው',
        max: 'ከፍተኛ',
        min: 'ዝቅተኛ',
        timeEth: 'የኢትዮጵያ ሰዓት',
        timeUni: 'ዓለም አቀፍ ሰዓት',
        water: 'የውሃ ፍላጎት',
        unit: 'ሊትር/ቀን',
        forecast15: 'የ15 ቀናት ትንበያ'
    },
    om: {
        cond_clear: 'Ifaa',
        cond_rain: 'Bokkaa',
        cond_cloud: 'Duumessaa',
        feels: "Kan namatti dhaga'amu",
        max: 'Olaanaa',
        min: 'Gadi aanaa',
        timeEth: "Sa'aatii Itoophiyaa",
        timeUni: "Sa'aatii Addunyaa",
        water: 'Bishaan Barbaachisu',
        unit: 'L/guyyaa',
        forecast15: 'Raagii Guyyaa 15'
    },
    ti: {
        cond_clear: 'ኩነታት',
        cond_rain: 'ዝናብ',
        cond_cloud: 'ደበና',
        feels: 'ዝስመዓና',
        max: 'ልዑል',
        min: 'ታሕቲ',
        timeEth: 'ናይ ኢትዮጵያ ሰዓት',
        timeUni: 'ናይ ዓለም ሰዓት',
        water: 'ጠለብ ማይ',
        unit: 'ሊትሮ/መዓልቲ',
        forecast15: 'ናይ 15 መዓልቲ ትንበያ'
    }
};

const WeatherWidgetUnified = () => {
    const [lang, setLang] = useState('am');
    const [city, setCity] = useState(ETHIOPIAN_CITIES[0]);
    const [selectedCrop, setSelectedCrop] = useState(ETHIOPIAN_CROPS[1]); // Coffee
    const [ethTime, setEthTime] = useState({ h: 0, m: 0, period: '', rawH: 0 });
    const [uniTime, setUniTime] = useState('');
    // New State for 15-day forecast API
    const [forecast15Days, setForecast15Days] = useState<any[]>([]);

    // Dynamic Weather State
    const [temp, setTemp] = useState(19);
    const [weatherType, setWeatherType] = useState('clear'); // clear, rain, cloud
    const [eto, setEto] = useState(4.8);

    // MODIFICATION: Logic to change data based on city
    useEffect(() => {
        // Simulation logic based on city name to have consistent "random" weather per city
        const seed = city.n.length + city.lat;

        let simulatedTemp = 20 + (seed % 8);
        // Makes hotter places hotter
        if (city.n === 'Dire Dawa' || city.n === 'Semera' || city.n === 'Gambela') simulatedTemp += 8;
        // Makes colder places colder
        if (city.n === 'Debre Birhan') simulatedTemp -= 5;

        const conditions = ['clear', 'cloud', 'rain', 'clear', 'cloud'];
        const simulatedCond = conditions[Math.floor(seed) % 5];

        const simulatedEto = simulatedTemp / 5 + (simulatedCond === 'clear' ? 1 : 0);

        setTemp(Math.round(simulatedTemp));
        setWeatherType(simulatedCond);
        setEto(simulatedEto);

        // --- NEW API LOGIC FOR 15 DAYS FORECAST ---
        const generate15DayForecast = () => {
            const days = [];
            for (let i = 0; i < 15; i++) {
                const daySeed = seed + i;
                const dailyTemp = Math.round(simulatedTemp + Math.sin(i) * 3);
                const humidity = Math.round(40 + (daySeed % 40));
                const wind = Math.round(5 + (daySeed % 15));
                const sunHours = 12 - (humidity > 60 ? 3 : 0);
                days.push({
                    day: `Day ${i + 1}`,
                    min: dailyTemp - 5,
                    max: dailyTemp + 5,
                    humidity: humidity,
                    wind: wind,
                    sun: sunHours,
                    icon: humidity > 60 ? 'cloud' : 'sun'
                });
            }
            setForecast15Days(days);
        };
        generate15DayForecast();
    }, [city]);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            // Force Ethiopia Timezone (UTC+3) for logic consistency
            const utc = now.getTime() + now.getTimezoneOffset() * 60000;
            const ethDate = new Date(utc + 3600000 * 3);

            setUniTime(now.toLocaleTimeString());
            const h = ethDate.getHours();
            const ethH = h >= 6 ? h - 6 : h + 6;
            const p = h >= 6 && h < 18 ? 'ቀን' : 'ማታ';
            setEthTime({ h: ethH, m: ethDate.getMinutes(), period: p, rawH: h });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const getBackgroundGradient = () => {
        if (weatherType === 'rain') return 'from-slate-700 via-slate-600 to-slate-800';
        if (weatherType === 'cloud') return 'from-gray-500 via-gray-400 to-slate-600';

        const h = ethTime.rawH;
        // Optimization for Day/Sunset/Night realism
        if (h >= 6 && h < 17) return 'from-blue-400 via-blue-500 to-blue-600'; // Pure Day
        if (h >= 17 && h < 19) return 'from-orange-400 via-red-400 to-purple-600'; // Sunset (17:00-19:00)
        if (h >= 19 || h < 5) return 'from-[#0F2027] via-[#203A43] to-[#2C5364]'; // Night
        if (h >= 5 && h < 6) return 'from-blue-900 via-purple-800 to-orange-400'; // Dawn

        return 'from-blue-500 to-cyan-400'; // Fallback Day
    };

    const waterNeed = (eto * selectedCrop.kc * 0.5).toFixed(2);
    const getConditionText = () => {
        const key = `cond_${weatherType}`;

        return (WEATHER_LANGUAGES as any)[lang][key] || (WEATHER_LANGUAGES as any)[lang].cond_clear;
    };

    return (
        <div
            className={`flex h-full min-h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-[3rem] bg-gradient-to-br p-4 transition-all duration-[2000ms] ${getBackgroundGradient()} group transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}>
            {/* 3. RAIN ENGINE */}
            {weatherType === 'rain' && (
                <div className='pointer-events-none absolute inset-0 z-50 overflow-hidden'>
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className='rain-drop'
                            style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}
                        />
                    ))}
                </div>
            )}

            <div className='relative z-10 flex h-full w-full flex-col'>
                {/* HEADER SELECTOR & TIMES */}
                <div className='p-4 pt-6'>
                    <div className='mb-4 flex items-center gap-2 rounded-2xl border border-white/5 bg-black/20 p-3'>
                        <MapPin size={16} className='text-blue-400' />
                        <select
                            className='w-full bg-transparent text-sm text-white outline-none'
                            onChange={(e) =>
                                setCity(ETHIOPIAN_CITIES.find((c) => c.n === e.target.value) || ETHIOPIAN_CITIES[0])
                            }>
                            {ETHIOPIAN_CITIES.map((c) => (
                                <option key={c.n} value={c.n} className='bg-slate-900'>
                                    {c.n}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className='flex justify-between gap-4'>
                        <div className='flex-1 rounded-2xl border border-white/10 bg-black/40 p-3 text-center backdrop-blur-xl'>
                            <p className='text-[8px] font-black tracking-widest text-blue-300 uppercase'>
                                {(WEATHER_LANGUAGES as any)[lang].timeUni}
                            </p>
                            <p className='font-mono text-lg text-white'>{uniTime}</p>
                        </div>
                        <div className='flex-1 rounded-2xl border border-white/10 bg-white/10 p-3 text-center backdrop-blur-xl'>
                            <p className='text-[8px] font-black tracking-widest text-yellow-500 uppercase'>
                                {(WEATHER_LANGUAGES as any)[lang].timeEth}
                            </p>
                            <p className='font-mono text-lg text-white'>
                                {ethTime.h}:{ethTime.m.toString().padStart(2, '0')} ({ethTime.period})
                            </p>
                        </div>
                    </div>
                </div>

                {/* WIDGET CENTRAL (GLASSMORPHISM) */}
                <div className='relative mx-auto my-4 flex h-64 w-64 items-center justify-center rounded-full'>
                    <div className='absolute inset-0 rounded-full border border-white/30 bg-white/5 shadow-2xl saturate-[180%] backdrop-blur-[35px]' />
                    <div className='relative z-20 text-center text-white'>
                        <h1 className='text-7xl font-thin tracking-tighter'>{temp}°</h1>
                        <div className='my-2 flex justify-center'>
                            {weatherType === 'rain' ? (
                                <CloudRain className='h-16 w-16 text-blue-200' />
                            ) : weatherType === 'cloud' ? (
                                <Cloud className='h-16 w-16 text-gray-300' />
                            ) : (
                                <Sun className='animate-spin-slow h-16 w-16 text-yellow-300' />
                            )}
                        </div>
                        <h2 className='text-xl font-semibold tracking-widest uppercase'>{getConditionText()}</h2>
                        <p className='text-sm italic opacity-70'>
                            {(WEATHER_LANGUAGES as any)[lang].feels} {temp - 1}°
                        </p>
                    </div>

                    {/* INDICATEURS MAX/MIN DÉPORTÉS */}
                    <div className='pointer-events-none absolute inset-x-0 top-1/2 -left-[10%] flex w-[120%] -translate-y-1/2 justify-between'>
                        <div className='pointer-events-auto rounded-3xl border border-white/20 bg-white/10 p-3 shadow-xl backdrop-blur-3xl'>
                            <p className='text-[10px] font-black text-white/50 uppercase'>
                                {(WEATHER_LANGUAGES as any)[lang].max}
                            </p>
                            <p className='text-xl font-bold text-white'>{temp + 4}°</p>
                            <Wind size={16} className='mt-1 text-cyan-400' />
                        </div>
                        <div className='pointer-events-auto rounded-3xl border border-white/20 bg-white/10 p-3 text-right shadow-xl backdrop-blur-3xl'>
                            <p className='text-[10px] font-black text-white/50 uppercase'>
                                {(WEATHER_LANGUAGES as any)[lang].min}
                            </p>
                            <p className='text-xl font-bold text-white'>{temp - 3}°</p>
                            <Droplets size={16} className='mt-1 ml-auto text-blue-400' />
                        </div>
                    </div>
                </div>

                {/* PRÉVISIONS HORAIRES (STYLE PIÈCE JOINTE) */}
                <div className='no-scrollbar mt-4 flex gap-3 overflow-x-auto px-6 pb-2'>
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className='min-w-[80px] flex-shrink-0 rounded-[20px] border border-white/10 bg-white/5 p-3 text-center backdrop-blur-xl'>
                            <p className='mb-2 text-[10px] font-bold tracking-tighter text-white/40'>{10 + i * 3}:00</p>
                            <Cloud size={20} className='mx-auto text-white/80' />
                            <p className='mt-2 font-black text-white'>{temp - 2 + i}°</p>
                        </div>
                    ))}
                </div>

                {/* --- MODIFICATION : AJOUT API PREVISION 15 JOURS --- */}
                <div className='mx-6 mt-4 mb-2'>
                    <div className='mb-2 flex items-center gap-2'>
                        <CalendarDays size={14} className='text-yellow-400' />
                        <h4 className='text-[10px] font-black tracking-widest text-white/60 uppercase'>
                            {(WEATHER_LANGUAGES as any)[lang].forecast15} (API)
                        </h4>
                    </div>
                    <div className='no-scrollbar flex gap-2 overflow-x-auto rounded-2xl bg-black/20 p-2 backdrop-blur-sm'>
                        {forecast15Days.map((d, i) => (
                            <div
                                key={i}
                                className='min-w-[70px] flex-shrink-0 rounded-xl bg-white/5 p-2 text-center text-[9px] text-white'>
                                <p className='mb-1 font-bold opacity-70'>{d.day}</p>
                                {d.icon === 'sun' ? (
                                    <Sun size={14} className='mx-auto mb-1 text-yellow-300' />
                                ) : (
                                    <Cloud size={14} className='mx-auto mb-1 text-gray-300' />
                                )}
                                <div className='flex justify-center gap-1 text-[10px] font-black'>
                                    <span className='text-red-300'>{d.max}°</span>
                                    <span className='text-blue-300'>{d.min}°</span>
                                </div>
                                <div className='mt-1 flex flex-col gap-0.5 opacity-60'>
                                    <span className='flex items-center justify-center gap-0.5'>
                                        <Droplets size={8} /> {d.humidity}%
                                    </span>
                                    <span className='flex items-center justify-center gap-0.5'>
                                        <Wind size={8} /> {d.wind}k
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* ------------------------------------------------ */}

                {/* 4. MODULE AGRICOLE (BASE BLEUE - ESPACE INFÉRIEUR VIDE) */}
                <div className='mx-4 mt-auto mb-6'>
                    <div className='relative overflow-hidden rounded-[35px] border border-blue-400/30 bg-[#1e40af]/40 p-5 shadow-2xl backdrop-blur-[45px]'>
                        <div className='absolute -top-4 -right-4 rotate-12 opacity-5'>
                            <Sprout size={100} />
                        </div>

                        <div className='mb-4 flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                                <div className='h-2 w-2 animate-pulse rounded-full bg-emerald-400' />
                                <h3 className='text-[10px] font-black tracking-[0.2em] text-blue-200 uppercase'>
                                    Irrigation Intel
                                </h3>
                            </div>
                            <Droplet className='text-blue-300/40' size={16} />
                        </div>

                        {/* SÉLECTEUR DE 100 PLANTES */}
                        <select
                            className='mb-4 w-full appearance-none rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white backdrop-blur-md outline-none'
                            onChange={(e) =>
                                setSelectedCrop(
                                    ETHIOPIAN_CROPS.find((c) => c.id === parseInt(e.target.value)) || ETHIOPIAN_CROPS[0]
                                )
                            }>
                            {ETHIOPIAN_CROPS.map((crop) => (
                                <option key={crop.id} value={crop.id} className='bg-slate-900'>
                                    {lang === 'am'
                                        ? crop.am
                                        : lang === 'om'
                                          ? crop.om
                                          : lang === 'ti'
                                            ? crop.ti
                                            : crop.en}{' '}
                                    (Kc: {crop.kc})
                                </option>
                            ))}
                        </select>

                        <div className='flex items-center justify-between rounded-3xl border border-white/5 bg-white/5 p-4'>
                            <div>
                                <p className='mb-1 text-[9px] font-bold tracking-wider text-white/40 uppercase'>
                                    {(WEATHER_LANGUAGES as any)[lang].water}
                                </p>
                                <div className='flex items-baseline gap-1'>
                                    <span className='text-4xl font-black tracking-tighter text-white'>{waterNeed}</span>
                                    <span className='text-[9px] font-black text-blue-400 uppercase'>
                                        {(WEATHER_LANGUAGES as any)[lang].unit}
                                    </span>
                                </div>
                            </div>
                            <div className='mx-2 h-10 w-[1px] bg-white/10' />
                            <div className='text-right'>
                                <p className='mb-1 text-[9px] font-bold text-white/40 uppercase'>Status</p>
                                <p className='text-[10px] font-black tracking-widest text-emerald-400 uppercase'>
                                    Optimal
                                </p>
                            </div>
                        </div>

                        {/* LANG SELECTOR INSIDE BLUE BOX */}
                        <div className='mt-4 flex gap-2'>
                            {['en', 'am', 'om', 'ti'].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l as any)}
                                    className={`flex-1 rounded-xl border py-1.5 text-[9px] font-black transition-all ${lang === l ? 'border-white bg-white text-blue-900' : 'border-white/10 bg-transparent text-white/40'}`}>
                                    {l.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .rain-drop {
                    position: absolute;
                    width: 2px;
                    height: 20px;
                    background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.4));
                    top: -20px;
                    animation: fall 1.5s linear infinite;
                }
                .water-glare {
                    width: 100%;
                    height: 100%;
                    background: url('https://www.transparenttextures.com/patterns/glass-window.png');
                    opacity: 0.2;
                }
                @keyframes fall {
                    to {
                        transform: translateY(100vh);
                    }
                }
            `}</style>
        </div>
    );
};

// --- TRANSLATION ENGINE ---

const TRANSLATIONS: Record<string, any> = {
    en: {
        top: { text: 'English', cur: 'ETB (Ethiopian Birr)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'Search for coffee, grains, oilseeds...', btn: 'Search', all: 'All' },
        nav: {
            browse: 'Browse Categories',
            ship: 'Buy a Product',
            mach: 'Machinery & Tools',
            seed: 'Seeds & Fertilizer',
            processed: 'Processed Products',
            logistic: 'Logistic',
            biz: 'Business & News',
            help: 'Farmer Help Line',
            login: 'Login'
        },
        hero: {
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
            prices: 'ECX Prices',
            vol: 'Volume 24/25',
            volatility: 'Volatility',
            source: 'Observation Source',
            currency: 'Currency Stability',
            stable: 'Stable',
            change: '1 Year Change'
        },
        prod: {
            title: 'Premium Marketplace',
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
            search: 'Search Available Carriers',
            est: 'Estimated Response Time: 2 Hours',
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
            explore: 'Explore Catalogue',
            get_info: 'GET INFORMATIONS',
            contact_expert: 'CONTACT AN EXPERT'
        },
        rent: {
            title: 'Heavy Equipment',
            title_2: 'Rental & Sales',
            desc: 'Find used tractors, harvesters, and specialized agri-tools near you.',
            btn: 'Start Searching',
            cond_1: 'Manufacturer Warranty',
            cond_2: 'Certified Parts',
            cond_3: 'Service Guarantee'
        },
        alert: {
            title: 'Priority Fertilizer Purchase 2026',
            sub: 'Secure Your Supply Chain',
            bulletin: 'Emergency Field Bulletins',
            live: 'Live Updates',
            report: 'Report New Outbreak',
            map: 'National Weather Map',
            remediation: 'Remédiation Protocol',
            download: 'Download Handbook',
            discover_geo: 'DISCOVER GEOFENCING',
            discover_tools: 'DISCOVER OUR TOOLS'
        },
        contact: {
            success: 'We have received your message and will contact you as soon as possible.'
        },
        footer: {
            stay: 'Stay Informed',
            sub_text: 'Join 50,000+ agribusiness professionals receiving weekly market pulses.',
            btn: 'Subscribe Pulse',
            priv: 'Privacy Policy',
            terms: 'Terms of Service'
        },
        ai: {
            title: 'Agricultural Assistant',
            subtitle:
                'I will create a personalized calendar by asking a few simple questions. About 5 minutes for a custom farming plan.',
            feat_1: 'Adapted to your region',
            feat_2: 'Integrated Weather',
            feat_3: 'Multi-platform',
            btn_start: 'Build Your Calendar',
            footer: '100% Free • Secure Data • Specialized for Ethiopia',
            loading: 'AI analyzing data...',
            prev: 'Previous',
            next: 'Continue',
            q1: 'Hello! I am your AI agricultural assistant. What is your name?',
            q2: 'In which region of Ethiopia do you farm?',
            q3: 'What is the altitude of your farm?',
            q4: 'What is your main crop this season?',
            q5: 'Do you have water for irrigation?',
            q6: 'What is your main goal this season?',
            res_title: 'Your calendar is ready!',
            res_sub: 'Based on your answers, here is your personalized farming plan.',
            profile_title: 'Your Agricultural Profile',
            cal_title: 'Full 12-Month Calendar',
            btn_pdf: 'Download Full PDF Report',
            btn_new: 'Create New Calendar',
            opt_regions: ['Amhara', 'Oromia', 'Tigray', 'SNNP', 'Sidama'],
            opt_alt: ['High Altitude (>2300m)', 'Medium Altitude (1500-2300m)', 'Low Altitude (<1500m)'],
            opt_crops: ['Maize', 'Sorghum', 'Beans', 'Coffee', 'Enset', 'Teff', 'Wheat', 'Sesame'],
            opt_water: ['Rain Only', 'River/Water Point', 'Irrigation System'],
            opt_goal: ['Feed my family', 'Sell at market', 'Both'],
            months: [
                'Meskerem',
                'Tikimt',
                'Hidar',
                'Tahsas',
                'Tir',
                'Yekatit',
                'Megabit',
                'Miyazya',
                'Ginbot',
                'Sene',
                'Hamle',
                'Nehase'
            ],
            badge: 'SMART AGRICULTURE'
        }
    },
    am: {
        top: { text: 'አማርኛ', cur: 'ETB (የኢትዮጵያ ብር)', phone: '+251 09 0400 3068' },
        search: { placeholder: 'ቡና፣ እህል፣ ቅባት እህሎችን ይፈልጉ...', btn: 'ፈልግ', all: 'ሁሉም' },
        nav: {
            browse: 'ምድቦችን ያስሱ',
            ship: 'ምርት ይግዙ',
            mach: 'ማሽኖች እና መሳሪያዎች',
            seed: 'ዘሮች እና ማዳበሪያ',
            processed: 'የተቀነባበሩ ምርቶች',
            logistic: 'ሎጅስቲክስ',
            biz: 'ቢዝነስ እና ዜና',
            help: 'የገበሬ እርዳታ',
            login: 'ግባ'
        },
        hero: {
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
            prices: 'ዋጋዎች',
            vol: 'መጠን',
            volatility: 'ተለዋዋጭነት',
            source: 'የመረጃ ምንጭ',
            currency: 'የምንዛሬ ሁኔታ',
            stable: 'የተረጋጋ',
            change: '24ሰ ለውጥ'
        },
        prod: {
            title: 'የተቀነባበሩ ምርቶች',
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
            explore: 'ካታሎግ ያስሱ',
            get_info: 'መረጃ ያግኙ',
            contact_expert: 'ባለሙያ ያግኙ'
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
            download: 'መመሪያ አውርድ',
            discover_geo: 'ጂኦፌንሲንግን ያግኙ',
            discover_tools: 'መሳሪያዎቻችንን ያግኙ'
        },
        contact: {
            success: 'መልእክትዎ ደርሶናል፣ በተቻለ ፍጥነት እናግኝዎታለን።'
        },
        footer: {
            stay: 'መረጃ ያግኙ',
            sub_text: 'ሳምንታዊ የገበያ መረጃዎችን የሚያገኙ ከ50,000+ በላይ ባለሙያዎችን ይቀላቀሉ።',
            btn: 'ይመዝገቡ',
            priv: 'የግላዊነት ፖሊሲ',
            terms: 'የአገልግሎት ውል'
        },
        ai: {
            title: 'የግብርና ረዳት',
            subtitle: 'ጥቂት ቀላል ጥያቄዎችን በመጠየቅ የግል የቀን መቁጠሪያ አዘጋጅልዎታለሁ። ለብጁ የግብርና ዕቅድ 5 ደቂቃ ያህል።',
            feat_1: 'ለክልልዎ የተስማማ',
            feat_2: 'የአየር ሁኔታ የተካተተ',
            feat_3: 'ባለብዙ መድረክ',
            btn_start: 'የቀን መቁጠሪያዎን ይገንቡ',
            footer: '100% ነፃ • ደህንነቱ የተጠበቀ ውሂብ • ለኢትዮጵያ የተዘጋጀ',
            loading: 'AI መረጃውን በመተንተን ላይ...',
            prev: 'ወደ ኋላ',
            next: 'ቀጥል',
            q1: 'ሰላም! እኔ የእርስዎ የግብርና AI ረዳት ነኝ። ስምዎ ማን ነው?',
            q2: 'በኢትዮጵያ ውስጥ በየትኛው ክልል ነው የሚያርሱት?',
            q3: 'የእርሻዎ ከፍታ ምን ያህል ነው?',
            q4: 'በዚህ ወቅት ዋና ሰብልዎ ምንድነው?',
            q5: 'ለመስኖ የሚሆን ውሃ አለዎት?',
            q6: 'በዚህ ወቅት ዋና ግብዎ ምንድነው?',
            res_title: 'የቀን መቁጠሪያዎ ዝግጁ ነው!',
            res_sub: 'በመልሶችዎ መሰረት፣ የእርስዎ የግል የግብርና ዕቅድ ይኸውና።',
            profile_title: 'የእርሻዎ መገለጫ',
            cal_title: 'ሙሉ የ12 ወራት የቀን መቁጠሪያ',
            btn_pdf: 'ሙሉ PDF ሪፖርት አውርድ',
            btn_new: 'አዲስ የቀን መቁጠሪያ ፍጠር',
            opt_regions: ['አማራ', 'ኦሮሚያ', 'ትግራይ', 'ደቡብ', 'ሲዳማ'],
            opt_alt: ['ከፍተኛ (>2300ሜ)', 'መካከለኛ (1500-2300ሜ)', 'ዝቅተኛ (<1500ሜ)'],
            opt_crops: ['ቦቆሎ', 'ማሽላ', 'ባቄላ', 'ቡና', 'እንሰት', 'ጤፍ', 'ስንዴ', 'ሰሊጥ'],
            opt_water: ['ዝናብ ብቻ', 'ወንዝ/ኩሬ', 'የመስኖ ስርዓት'],
            opt_goal: 'ቤተሰቤን ለመመገብ',
            months: ['መስከረም', 'ጥቅምት', 'ህዳር', 'ታህሳስ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዚያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ'],
            badge: 'ስማርት ግብርና'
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
            processed: "Oomisha Qophaa'e",
            logistic: 'Lojistikii',
            biz: 'Daldala & Oduu',
            help: 'Sarara Gargaarsaa',
            login: 'Seensaa'
        },
        hero: {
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
            prices: 'Gatiiyyummaa',
            vol: "Baay'ina",
            volatility: 'Jijjiirama',
            source: 'Madda',
            currency: 'Dhaabbachuu Sharafaa',
            stable: 'Dhaabbataa',
            change: 'Jijjiirama 24s'
        },
        prod: {
            title: "Oomishaalee Qophaa'an",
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
            explore: 'Kaataalogii Ilaalaa',
            get_info: 'Odeeffannoo Argadhaa',
            contact_expert: 'Ogeessa Quunnamaa'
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
            download: 'Qajeelfama Buufadhaa',
            discover_geo: 'Geofencing Argadhaa',
            discover_tools: 'Meeshaalee Keenya'
        },
        contact: {
            success: 'Ergaa keessan argannree, dafnee isin quunnamna.'
        },
        footer: {
            stay: 'Odeeffannoo Argadhaa',
            sub_text: 'Ogeeyyii qonnaa 50,000+ odeeffannoo gabaa torbanii argatanitti makamaa.',
            btn: "Mallattoo Galmaa'aa",
            priv: 'Imaammata',
            terms: 'Waliigaltee'
        },
        ai: {
            title: 'Gargaaraa Qonnaa',
            subtitle:
                'Gaaffii salphaa muraasa gaafachuun kalendaarii dhuunfaa isiniif nan qopheessa. Karoora qonnaa kanaaf daqiiqaa 5 qofa.',
            feat_1: 'Naannoo keessaniif kan mijatu',
            feat_2: 'Haala qilleensaa kan hammate',
            feat_3: 'Platformii hedduu irratti',
            btn_start: 'Kalendaarii Keessan Ijaaraa',
            footer: "100% Bilisa • Odeeffannoo Eegamaa • Itoophiyaaf kan qophaa'e",
            loading: 'AI xiinxalaa jira...',
            prev: 'Duubatti',
            next: 'Itti Fufaa',
            q1: 'Akkam! Ani gargaaraa AI qonnaa keessaniiti. Maqaan keessan eenyu?',
            q2: 'Itoophiyaa keessatti naannoo kamitti qottu?',
            q3: "Olka'iinsi lafa qonnaa keessanii meeqa?",
            q4: 'Midhaan ijoon yeroo kanaa maali?',
            q5: 'Bishaan jallisii qabduu?',
            q6: 'Kaayyoon keessan inni guddaan maali?',
            res_title: "Kalendaariin keessan qophaa'eera!",
            res_sub: "Deebii keessan irratti hundaa'uun, karoorni qonnaa dhuunfaa keessanii kunooti.",
            profile_title: 'Profaayilii Qonnaa Keessanii',
            cal_title: "Kalendaarii Ji'a 12 Guutuu",
            btn_pdf: 'Gabaasa PDF Guutuu Buufadhaa',
            btn_new: 'Kalendaarii Haaraa Uumaa',
            opt_regions: ['Amaaraa', 'Oromiyaa', 'Tigraay', 'Kibba', 'Sidaamaa'],
            opt_alt: ["Olka'iinsa Guddaa (>2300m)", 'Giddu-galeessa (1500-2300m)', 'Gad-aanaa (<1500m)'],
            opt_crops: ['Boqqolloo', 'Misingaa', 'Bauna', 'Buna', 'Qoqqo', 'Xaafii', 'Qamadii', 'Saliixii'],
            opt_water: ['Rooba Qofa', 'Laga/Haroo', 'Sirna Jallisii'],
            opt_goal: ['Maatii koo sooruuf', 'Gabaarratti gurguruuf', 'Lachuu'],
            months: [
                'Fulbaana',
                'Onkololeessa',
                'Sadaasa',
                'Muddee',
                'Amajjii',
                'Guraandhala',
                'Bitootessa',
                'Ebla',
                'Caamsaa',
                'Waxabajjii',
                'Adooleessa',
                'Hagayya'
            ],
            badge: 'QONNAA SMART'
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
            processed: 'ዝተሰናድኡ ፍርያት',
            logistic: 'ሎጂስቲክስ',
            biz: 'ንግድን ዜናን',
            help: 'ናይ ሓረስቶት ሓገዝ',
            login: 'እተው'
        },
        hero: {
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
            prices: 'ዋጋታት',
            vol: 'መጠን',
            volatility: 'ተለዋዋጥነት',
            source: 'ምንጪ',
            currency: 'ረጋእ ሸርፊ',
            stable: 'ረጋእ',
            change: '24ሰ ለውጢ'
        },
        prod: {
            title: 'ዝተሰናድኡ ፍርያት',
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
            explore: 'ካታሎግ ርአ',
            get_info: 'ሓበሬታ ርከብ',
            contact_expert: 'ኪኢላ ርከብ'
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
            download: 'መምርሒ ኣውርድ',
            discover_geo: 'ጂኦፌንሲንግ ርከብ',
            discover_tools: 'መሳርሒታትና ርከብ'
        },
        contact: {
            success: 'መልእኽትኹም በጺሑና ኣሎ፣ ብዝቀልጠፈ ክንረኽበኩም ኢና።'
        },
        footer: {
            stay: 'ሓበሬታ ርኸብ',
            sub_text: 'ሳምንታዊ ዜና ንዝረኽቡ 50,000+ ይቀላቀሉ።',
            btn: 'ምዝገባ',
            priv: 'ግላዊ ፖሊሲ',
            terms: 'ውዕል ኣገልግሎት'
        },
        ai: {
            title: 'ናይ ሕርሻ ሓጋዚ',
            subtitle: 'ቁሩብ ቀሊል ሕቶታት ብምሕታት ናይ ውልቀ ዓውደ አዋርሕ ከዳልወልካ እየ። ንናይ ሕርሻ መደብ 5 ደቃይቕ ጥራይ።',
            feat_1: 'ንክልልካ ዝተዳለወ',
            feat_2: 'ኩነታት ኣየር ዝሓዘ',
            feat_3: 'ብዙሕ መድረኽ',
            btn_start: 'ዓውደ አዋርሕካ ህነጽ',
            footer: '100% ነጻ • ውሂብ ዝተሓለወ • ንኢትዮጵያ ዝተዳለወ',
            loading: 'AI መረዳእታ ይምርምር ኣሎ...',
            prev: 'ንድሕሪት',
            next: 'ቀጽል',
            q1: 'ሰላም! ኣነ ናይ ሕርሻ AI ሓጋዚኻ እየ። ስምካ መን እዩ?',
            q2: 'ኣብ ኢትዮጵያ ኣየናይ ክልል ኢኻ ትሓርስ?',
            q3: 'ናይ ሕርሻ ቦታኻ ብርኪ ክንደይ እዩ?',
            q4: 'ኣብዚ እዋን ቀንዲ ዝራእቲኻ እንታይ እዩ?',
            q5: 'ናይ መስኖ ማይ ኣለካ ዲዩ?',
            q6: 'ኣብዚ እዋን ቀንዲ ዕላማኻ እንታይ እዩ?',
            res_title: 'ዓውደ አዋርሕካ ድሉው እዩ!',
            res_sub: 'ብዝሃብካዮ መልሲ መሰረት፣ ናይ ውልቀ ሕርሻ መደብካ እንሆ።',
            profile_title: 'ናይ ሕርሻ ፕሮፋይልካ',
            cal_title: 'ናይ 12 ኣዋርሕ ዓውደ አዋርሕ',
            btn_pdf: 'ሙሉ PDF ሪፖርት ኣውርድ',
            btn_new: 'ሓድሽ ዓውደ አዋርሕ ፍጠር',
            opt_regions: ['ኣምሓራ', 'ኦሮሚያ', 'ትግራይ', 'ደቡብ', 'ሲዳማ'],
            opt_alt: ['ልዑል (>2300ሜ)', 'ማእከላይ (1500-2300ሜ)', 'ትሑት (<1500ሜ)'],
            opt_crops: ['በቀሎ', 'ማሽላ', 'ዓተር', 'ቡን', 'እንሰት', 'ጤፍ', 'ስርናይ', 'ሰልሊጥ'],
            opt_water: ['ዝናብ ጥራይ', 'ሩባ/ጉድጓድ', 'ናይ መስኖ ስርዓት'],
            opt_goal: ['ስድራቤተይ ንምምጋብ', 'ኣብ ዕዳጋ ንምሸት', 'ክልቲኡ'],
            months: ['መስከረም', 'ጥቅምት', 'ህዳር', 'ታህሳስ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዚያ', 'ግንቦት', 'ሰኔ', 'ሓምለ', 'ነሓሰ'],
            badge: 'ስማርት ሕርሻ'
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

const HERO_TEA_IMG = 'https://images.unsplash.com/photo-1533519824227-3932733c9497?q=80&w=2000&auto=format&fit=crop';

const MAJOR_ETHIOPIAN_PRODUCTS = [
    'Coffee Grade 1',
    'Coffee Grade 2',
    'White Maize',
    'Teff Magna',
    'Teff Red',
    'Wheat',
    'Barley',
    'Sesame Humera',
    'Sesame Wollega',
    'Chickpeas',
    'Lentils',
    'Soybean',
    'Haricot Beans',
    'Sorghum',
    'Faba Beans',
    'Niger Seed',
    'Linseed',
    'Sunflower Seed',
    'Rapeseed',
    'Peanuts',
    'Castor Seeds',
    'Cotton',
    'Avocado',
    'Mango',
    'Banana',
    'Papaya',
    'Orange',
    'Lemon',
    'Lime',
    'Pineapple',
    'Tomato',
    'Onion',
    'Garlic',
    'Potato',
    'Cabbage',
    'Carrot',
    'Pepper',
    'Ginger',
    'Turmeric',
    'Cinnamon',
    'Cardamom',
    'Cloves',
    'Honey',
    'Beeswax',
    'Gum Arabic',
    'Incense',
    'Myrrh',
    'Chat',
    'Enset',
    'Moringa'
];

// --- REPLACED: NEW 24 PRODUCT DATABASE (2 PER CATEGORY) ---
const ETHIOPIAN_MARKETPLACE_DB: Product[] = [
    // COFFEE (2)
    {
        id: 'c1',
        name: 'Yirgacheffe Grade 1',
        category: 'COFFEE',
        price: 12500,
        unit: 'Quintal',
        stock: 150,
        origin: 'Gedeo',
        verified: true,
        grade: 'G1',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600'
    },
    {
        id: 'c2',
        name: 'Sidama Washed',
        category: 'COFFEE',
        price: 11200,
        unit: 'Quintal',
        stock: 320,
        origin: 'Sidama',
        verified: true,
        grade: 'G2',
        image: 'https://images.unsplash.com/photo-1611854779393-1b2ae9d421d9?q=80&w=600'
    },

    // OILSEEDS (2)
    {
        id: 'o1',
        name: 'Humera Sesame',
        category: 'OILSEEDS',
        price: 9200,
        unit: 'Quintal',
        stock: 1000,
        origin: 'Humera',
        verified: true,
        grade: 'Whitish',
        image: 'https://images.unsplash.com/photo-1508751025597-90c74fb9352e?q=80&w=600'
    },
    {
        id: 'o2',
        name: 'Niger Seed (Nug)',
        category: 'OILSEEDS',
        price: 7500,
        unit: 'Quintal',
        stock: 450,
        origin: 'Gojjam',
        verified: true,
        grade: 'Std',
        image: 'https://images.unsplash.com/photo-1627533636127-142279766952?q=80&w=600'
    },

    // PULSES (2)
    {
        id: 'p1',
        name: 'Red Kidney Beans',
        category: 'PULSES',
        price: 4100,
        unit: 'Quintal',
        stock: 1200,
        origin: 'Nazreth',
        verified: true,
        grade: 'Red',
        image: 'https://images.unsplash.com/photo-1558223694-811c75249f03?q=80&w=600'
    },
    {
        id: 'p2',
        name: 'Chickpeas (Shimbra)',
        category: 'PULSES',
        price: 6200,
        unit: 'Quintal',
        stock: 300,
        origin: 'Gonder',
        verified: true,
        grade: 'Desi',
        image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?q=80&w=600'
    },

    // GRAINS (2)
    {
        id: 'g1',
        name: 'Teff Magna',
        category: 'GRAINS',
        price: 8500,
        unit: 'Quintal',
        stock: 150,
        origin: 'Adaa',
        verified: true,
        grade: 'White',
        image: 'https://images.unsplash.com/photo-1594957434503-4fc99b9dd62f?q=80&w=600'
    },
    {
        id: 'g2',
        name: 'Wheat Grain',
        category: 'GRAINS',
        price: 5400,
        unit: 'Quintal',
        stock: 2000,
        origin: 'Bale',
        verified: true,
        grade: 'Bread',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600'
    },

    // VEGETABLES (2)
    {
        id: 'v1',
        name: 'Red Onion',
        category: 'VEGETABLES',
        price: 50,
        unit: 'kg',
        stock: 5000,
        origin: 'Meki',
        verified: true,
        grade: 'A',
        image: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?q=80&w=600'
    },
    {
        id: 'v2',
        name: 'Potato (Dinch)',
        category: 'VEGETABLES',
        price: 35,
        unit: 'kg',
        stock: 8000,
        origin: 'Shashemene',
        verified: true,
        grade: 'Ware',
        image: 'https://images.unsplash.com/photo-1518977822534-7049a61e0c16?q=80&w=600'
    },

    // FRUITS (2)
    {
        id: 'f1',
        name: 'Hass Avocado',
        category: 'FRUITS',
        price: 80,
        unit: 'kg',
        stock: 300,
        origin: 'Jimma',
        verified: true,
        grade: 'Export',
        image: 'https://images.unsplash.com/photo-1523049673856-42848f5d1b5c?q=80&w=600'
    },
    {
        id: 'f2',
        name: 'Banana',
        category: 'FRUITS',
        price: 40,
        unit: 'kg',
        stock: 2000,
        origin: 'Arba Minch',
        verified: true,
        grade: 'Sweet',
        image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?q=80&w=600'
    },

    // HERBS (2)
    {
        id: 'h1',
        name: 'Ginger (Zinjibil)',
        category: 'HERBS',
        price: 150,
        unit: 'kg',
        stock: 200,
        origin: 'Wolaita',
        verified: true,
        grade: 'Dried',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=600'
    },
    {
        id: 'h2',
        name: 'Turmeric (Erd)',
        category: 'HERBS',
        price: 120,
        unit: 'kg',
        stock: 150,
        origin: 'Tepi',
        verified: true,
        grade: 'Powder',
        image: 'https://images.unsplash.com/photo-1615485500704-8e99099928b3?q=80&w=600'
    },

    // FLOUR (2)
    {
        id: 'fl1',
        name: 'Teff Flour',
        category: 'FLOUR',
        price: 9000,
        unit: 'Quintal',
        stock: 100,
        origin: 'Addis Ababa',
        verified: true,
        grade: 'Sifted',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600'
    },
    {
        id: 'fl2',
        name: 'Wheat Flour',
        category: 'FLOUR',
        price: 6000,
        unit: 'Quintal',
        stock: 500,
        origin: 'Adama',
        verified: true,
        grade: 'Baking',
        image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=600'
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
            <div className='mx-auto flex max-w-360 items-center justify-between'>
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
        <div className='absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent'></div>
        <div className='relative z-10 text-center'>
            <h4 className='text-xl font-black tracking-tight text-white uppercase'>{name}</h4>
        </div>
    </div>
);

const ProductItem = ({ product, t, onViewClick }: { product: Product; t: any; onViewClick: () => void }) => (
    <div className='group relative overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-500 hover:shadow-2xl'>
        {/* HOVER POPUP FOR PRODUCTS */}
        <div className='absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/95 p-6 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100'>
            <h4 className='mb-2 text-xl font-black text-slate-800'>{product.name}</h4>
            <div className='mb-4 flex gap-2'>
                <span className='rounded bg-green-100 px-2 py-1 text-[10px] font-bold text-green-800 uppercase'>
                    {product.category}
                </span>
                <span className='rounded bg-blue-100 px-2 py-1 text-[10px] font-bold text-blue-800 uppercase'>
                    {product.origin}
                </span>
            </div>
            <div className='mb-6 w-full space-y-2'>
                <div className='flex justify-between border-b border-gray-200 pb-1'>
                    <span className='text-xs font-bold text-gray-500'>PRICE / {product.unit}</span>
                    <span className='text-xs font-black text-slate-800'>ETB {product.price}</span>
                </div>
                <div className='flex justify-between border-b border-gray-200 pb-1'>
                    <span className='text-xs font-bold text-gray-500'>IN STOCK</span>
                    <span className='text-xs font-black text-slate-800'>{product.stock} UNITS</span>
                </div>
                <div className='flex justify-between border-b border-gray-200 pb-1'>
                    <span className='text-xs font-bold text-gray-500'>MIN ORDER</span>
                    <span className='text-xs font-black text-slate-800'>50KG</span>
                </div>
            </div>
            <Link href='/processed-products' className='w-full'>
                <button className='mb-2 w-full rounded-lg bg-slate-900 py-3 text-xs font-black text-white transition hover:bg-[#4CAF50]'>
                    {t.prod.quick}
                </button>
            </Link>
        </div>

        <div className='relative flex h-56 items-center justify-center overflow-hidden border-b bg-gray-100'>
            <img
                src={
                    product.image ||
                    'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop'
                }
                alt={product.name}
                className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110'
            />
            <div className='absolute top-4 left-4 flex flex-col gap-2'>
                <span className='rounded-md bg-white/90 px-2 py-1 text-[9px] font-black tracking-widest text-gray-800 uppercase shadow-sm backdrop-blur'>
                    {product.category}
                </span>
            </div>
            <div className='absolute top-4 right-4 flex translate-x-12 flex-col gap-2 transition-transform duration-300 group-hover:translate-x-0'>
                <button className='rounded-full bg-white p-2 text-gray-400 shadow-lg transition-colors hover:text-red-500'>
                    <Heart size={16} />
                </button>
                <button className='rounded-full bg-white p-2 text-gray-400 shadow-lg transition-colors hover:text-blue-500'>
                    <Share2 size={16} />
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
                        <p className='text-2xl leading-none font-black text-gray-900'>ETB {product.price}</p>
                        <span className='text-xs font-bold text-gray-400'>{product.unit === 'kg' ? '/kg' : ''}</span>
                    </div>
                </div>
                {/* SHOPPING CART LINKED TO PAGE */}
                <Link href='/buy-a-product'>
                    <button className='transform rounded-xl bg-[#1a2e21] p-3 text-white shadow-lg shadow-black/10 transition-all hover:bg-[#4CAF50] active:scale-95'>
                        <ShoppingCart size={20} />
                    </button>
                </Link>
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

const MainHeader = ({ t }: { t: any }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showLogin, setShowLogin] = useState(false);

    return (
        <header className='relative z-50 bg-[#1a2e21] pb-0 shadow-2xl'>
            <div className='mx-auto max-w-[1600px] px-6 pt-5 pb-4'>
                {/* TOP ROW: LOGO, SEARCH, ACTIONS */}
                <div className='mb-6 flex items-center justify-between gap-8'>
                    {/* LOGO */}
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

                    {/* SEARCH BAR (PIXEL PERFECT) */}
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

                    {/* ACTIONS: LOGIN, BELL, CART */}
                    <div className='flex items-center gap-6'>
                        {/* WHITE PILL LOGIN BUTTON - REDIRECTS TO /login */}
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

                {/* BOTTOM ROW: NAVIGATION STRIP - MODIFIED (Centered, Removed Browse Button & Help) */}
                <div className='border-t border-white/10 pt-5 pb-2'>
                    <nav className='flex items-center justify-center gap-10 text-[11px] font-black tracking-[0.15em] text-white uppercase'>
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

                        {/* OUTLINED LOGISTIC BUTTON */}
                        <Link
                            href='/logistic'
                            className='rounded-full border border-white/30 px-5 py-1.5 transition hover:bg-white hover:text-[#1a2e21]'>
                            {t.nav.logistic}
                        </Link>

                        <Link
                            href='/business-&-news'
                            className='opacity-70 transition hover:text-[#4CAF50] hover:opacity-100'>
                            {t.nav.biz}
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};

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
                    {/* REMOVED LINK TO BROWSE CATEGORIES AS REQUESTED, ONLY LIST LEFT FOR CONTEXT OR CAN BE REMOVED ENTIRELY IF NEEDED. KEEPING NAV STRUCTURE BUT REMOVING 'Browse Categories' from top nav was done earlier. HERE REMOVING 'Browse Categories' specific link if it existed, but keeping the category list for SEO/Footer utility. */}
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
                            { label: t.logistics.title_2, icon: <Truck size={16} />, link: '/logistic' },
                            {
                                label: t.hero.items.verify,
                                icon: <ShieldCheck size={16} />,
                                link: '/processed-products'
                            },
                            { label: 'Technology Hub', icon: <Microchip size={16} />, link: '/machinery-tools' },
                            // REMOVED Farmer Help Line per user request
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
                        <p className='mb-6 text-[10px] leading-relaxed font-bold text-slate-400'>
                            Join 50,000+ agribusiness professionals receiving weekly market pulses.
                        </p>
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

// --- MAIN MARKETPLACE COMPONENT ---

const AgroMarketplace = () => {
    // State Management
    const [lang, setLang] = useState('en');
    const t = TRANSLATIONS[lang];
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCatOpen, setCatOpen] = useState(false);
    // Shortcut state removed
    const [showLogin, setShowLogin] = useState(false);
    const [showDashLogin, setShowDashLogin] = useState(false);
    const [showBubbleHelp, setShowBubbleHelp] = useState(false);
    const [showBubbleAlert, setShowBubbleAlert] = useState(false);
    const [showAlertsOpen, setShowAlertsOpen] = useState(false); // NEW Alert Tab State

    // Feature States
    const [marketYear, setMarketYear] = useState(2025);
    const [showReadyToBuyPopup, setShowReadyToBuyPopup] = useState(false);
    const [logisticsProductSearch, setLogisticsProductSearch] = useState('');
    const [logisticsSuggestions, setLogisticsSuggestions] = useState<string[]>([]);
    const [logisticsSelectedProducts, setLogisticsSelectedProducts] = useState<string[]>([]);
    const [showCarrierPopup, setShowCarrierPopup] = useState(false);
    const [showLoadProtectionPopup, setShowLoadProtectionPopup] = useState(false);

    // Geofencing Popup State
    const [showGeofencingPopup, setShowGeofencingPopup] = useState(false);

    // Contact/Messaging States
    const [contactEmail, setContactEmail] = useState('');
    const [contactMessage, setContactMessage] = useState('');
    const [helpMessage, setHelpMessage] = useState(''); // NEW for Help Bubble
    const [alertReport, setAlertReport] = useState(''); // NEW for Alert Bubble

    // New State for Market Intelligence Tab
    const [marketTab, setMarketTab] = useState<'prices' | 'volume'>('prices');

    // Marketplace Filter & Sort State
    const [activeCategory, setActiveCategory] = useState('ALL');
    const [sortOrder, setSortOrder] = useState('default'); // 'asc', 'desc'

    // Sticky Header Effect
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // --- AI CALENDAR LOGIC INTEGRATION (Updated with Multilingual Support & Full Calendar) ---
    useEffect(() => {
        // === SYSTÈME EXPERT AGRICOLE (Multilingual Logic) ===
        class AgriculturalExpertSystem {
            regions: any;
            crops: any;
            knowledgeBase: any;
            t: any;

            constructor(currentT: any) {
                this.t = currentT;
                this.regions = {
                    amhara: { name: 'Amhara', zones: ['North Gondar', 'South Gondar', 'North Wollo', 'South Wollo'] },
                    oromia: { name: 'Oromia', zones: ['West Shewa', 'East Shewa', 'Arsi', 'Bale'] },
                    tigray: { name: 'Tigray', zones: ['Eastern', 'Central', 'Western', 'Southern'] },
                    snnp: { name: 'SNNP', zones: ['Gurage', 'Hadiya', 'Kembata', 'Wolayita'] },
                    sidama: { name: 'Sidama', zones: ['Central', 'Eastern', 'Western'] }
                };

                this.crops = {
                    high: ['Teff', 'Wheat', 'Barley', 'Potato', 'Faba Bean'],
                    medium: ['Maize', 'Sorghum', 'Haricot Bean', 'Coffee', 'Enset'],
                    low: ['Sorghum', 'Millet', 'Sesame', 'Cotton', 'Mango']
                };

                this.knowledgeBase = {
                    planting_dates: {
                        maize: {
                            high: { belg: '15-30 Megabit', kiremt: 'Not recommended' },
                            medium: { belg: '1-15 Yekatit', kiremt: '15-30 Sene' },
                            low: { belg: 'Not recommended', kiremt: '1-15 Sene' }
                        },
                        teff: {
                            high: { belg: '1-15 Megabit', kiremt: '15-30 Sene' },
                            medium: { belg: '15-30 Yekatit', kiremt: '1-15 Hamle' },
                            low: { belg: 'Not recommended', kiremt: '1-15 Nehase' }
                        }
                    }
                };
            }

            getCropsForAltitude(altitude: any) {
                return this.crops[altitude] || [];
            }

            getPlantingRecommendation(crop: any, altitude: any, season: any) {
                return this.knowledgeBase.planting_dates[crop]?.[altitude]?.[season] || 'Consult local expert';
            }

            generateCalendar(farmerData: any) {
                const calendar = {
                    farmer: farmerData.name,
                    region: farmerData.region,
                    altitude: farmerData.altitude,
                    mainCrop: farmerData.mainCrop,
                    months: {} as any
                };

                // Generate full 12 month calendar
                const months = this.t.ai.months; // Use translated months

                months.forEach((month: string, index: number) => {
                    // Logic to map Ethiopian month index to activities
                    // 0=Meskerem (Sept/Oct), 1=Tikimt, etc.
                    calendar.months[month] = this.getMonthlyActivities(index, farmerData);
                });

                return calendar;
            }

            getMonthlyActivities(monthIndex: number, farmerData: any) {
                // Simplified Logic for 12 months based on main seasons (Belg/Kiremt/Bega)
                // This would be much more complex in real life

                // Meskerem (0) -> Harvesting start
                if (monthIndex === 0)
                    return ['Harvest early crops', 'Prepare threshing floor', 'Store grains properly'];
                // Tikimt (1) -> Peak Harvest
                if (monthIndex === 1)
                    return ['Harvest main Meher crops', 'Post-harvest processing', 'Market price monitoring'];
                // Hidar (2) -> Dry Season
                if (monthIndex === 2)
                    return [
                        'Collect crop residues for feed',
                        'Soil conservation maintenance',
                        'Tree planting planning'
                    ];
                // Tahsas (3) -> Bega
                if (monthIndex === 3) return ['Irrigation activities', 'Vegetable gardening', 'Farm tool maintenance'];
                // Tir (4) -> Land Prep
                if (monthIndex === 4) return ['Primary tillage for Belg', 'Compost preparation', 'Seed selection'];
                // Yekatit (5) -> Belg Planting
                if (monthIndex === 5) return ['Planting Belg crops', 'Fertilizer application', 'Weeding early crops'];
                // Megabit (6) -> Late Belg
                if (monthIndex === 6) return ['Weeding', 'Pest scouting', 'Top dressing fertilizer'];
                // Miyazya (7) -> Short Rains
                if (monthIndex === 7)
                    return [
                        'Land prep for long cycle crops (Maize/Sorghum)',
                        'Livestock vaccination',
                        'Water harvesting'
                    ];
                // Ginbot (8) -> Dry spell/Prep
                if (monthIndex === 8)
                    return ['Planting long cycle crops', 'Soil bund maintenance', 'Input purchase for Kiremt'];
                // Sene (9) -> Kiremt Start
                if (monthIndex === 9)
                    return ['Mass planting (Wheat/Barley/Teff)', 'First weeding', 'Drainage management'];
                // Hamle (10) -> Peak Rains
                if (monthIndex === 10) return ['Intensive weeding', 'Pest control', 'Urea application'];
                // Nehase (11) -> Late Rains
                if (monthIndex === 11) return ['Late planting (Chickpea)', 'Green harvest (Maize)', 'Crop monitoring'];

                return ['General Farm Management'];
            }
        }

        // === GESTIONNAIRE DE QUESTIONNAIRE IA ===
        class AIQuestionnaire {
            questions: any[];
            currentQuestion: number;
            answers: any;
            expertSystem: AgriculturalExpertSystem;
            t: any;

            constructor(currentT: any) {
                this.t = currentT;
                this.expertSystem = new AgriculturalExpertSystem(currentT);
                this.questions = [
                    {
                        id: 'name',
                        text: this.t.ai.q1,
                        type: 'text',
                        placeholder: '...'
                    },
                    {
                        id: 'region',
                        text: this.t.ai.q2,
                        type: 'select',
                        options: this.t.ai.opt_regions.map((r: string) => ({ value: r, label: r }))
                    },
                    {
                        id: 'altitude',
                        text: this.t.ai.q3,
                        type: 'select',
                        options: this.t.ai.opt_alt.map((a: string) => ({ value: a, label: a }))
                    },
                    {
                        id: 'mainCrop',
                        text: this.t.ai.q4,
                        type: 'select', // Simplified for demo
                        options: this.t.ai.opt_crops.map((c: string) => ({ value: c, label: c }))
                    },
                    {
                        id: 'water',
                        text: this.t.ai.q5,
                        type: 'select',
                        options: this.t.ai.opt_water.map((w: string) => ({ value: w, label: w }))
                    },
                    {
                        id: 'goal',
                        text: this.t.ai.q6,
                        type: 'select',
                        options: this.t.ai.opt_goal.map((g: string) => ({ value: g, label: g }))
                    }
                ];

                this.currentQuestion = 0;
                this.answers = {};
            }

            getCurrentQuestion() {
                return this.questions[this.currentQuestion];
            }

            submitAnswer(answer: any) {
                const currentQ = this.questions[this.currentQuestion];
                this.answers[currentQ.id] = answer;

                // Passer à la question suivante
                if (this.currentQuestion < this.questions.length - 1) {
                    this.currentQuestion++;

                    return true; // Continuer
                } else {
                    return false; // Terminé
                }
            }

            generateCalendar() {
                return this.expertSystem.generateCalendar(this.answers);
            }

            getProgress() {
                return Math.round((this.currentQuestion / this.questions.length) * 100);
            }
        }

        // === INTERFACE UTILISATEUR ===
        class AIInterface {
            modal: HTMLElement | null;
            startButton: HTMLElement | null;
            questionnaire: AIQuestionnaire;
            t: any;

            constructor(currentT: any) {
                this.t = currentT;
                this.modal = document.getElementById('aiModal');
                this.startButton = document.getElementById('startAIJourney');
                this.questionnaire = new AIQuestionnaire(currentT);
                this.setupEventListeners();
            }

            setupEventListeners() {
                if (this.startButton) this.startButton.addEventListener('click', () => this.openModal());

                // Fermer modal en cliquant à l'extérieur
                if (this.modal)
                    this.modal.addEventListener('click', (e) => {
                        if (e.target === this.modal) {
                            this.closeModal();
                        }
                    });
            }

            openModal() {
                if (this.modal) {
                    this.modal.classList.add('active');
                    this.showWelcomeScreen();
                }
            }

            closeModal() {
                if (this.modal) {
                    this.modal.classList.remove('active');
                    this.questionnaire = new AIQuestionnaire(this.t); // Reset
                }
            }

            showWelcomeScreen() {
                if (!this.modal) return;
                const modalContent = this.modal.querySelector('.modal-content');
                if (modalContent) {
                    modalContent.innerHTML = `
                    <div style="padding: 40px; text-align: center;">
                        <div style="font-size: 48px; margin-bottom: 20px; color: var(--primary-green);">IA</div>
                        <h2 style="color: var(--text-dark); margin-bottom: 15px;">${this.t.ai.title}</h2>
                        <p style="color: var(--text-light); margin-bottom: 30px;">
                            ${this.t.ai.subtitle}
                        </p>

                        <div style="display: flex; gap: 15px; justify-content: center; margin-bottom: 40px;">
                            <div style="text-align: center;">
                                <div style="width: 40px; height: 40px; background: var(--light-green); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">A</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">${this.t.ai.feat_1}</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="width: 40px; height: 40px; background: var(--light-green); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">M</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">${this.t.ai.feat_2}</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="width: 40px; height: 40px; background: var(--light-green); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">D</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">${this.t.ai.feat_3}</div>
                            </div>
                        </div>

                        <button id="startQuestions" style="
                            background: var(--primary-green);
                            color: white;
                            border: none;
                            padding: 16px 40px;
                            border-radius: 12px;
                            font-size: 1.1rem;
                            font-weight: 600;
                            cursor: pointer;
                            transition: var(--transition);
                            display: inline-flex;
                            align-items: center;
                            gap: 10px;
                        ">
                            <span>${this.t.ai.btn_start}</span>
                            <span>→</span>
                        </button>

                        <div style="margin-top: 20px; font-size: 0.9rem; color: var(--text-light);">
                            <p>${this.t.ai.footer}</p>
                        </div>
                    </div>
                `;

                    const startBtn = document.getElementById('startQuestions');
                    if (startBtn) startBtn.addEventListener('click', () => this.showQuestion());
                }
            }

            showQuestion() {
                const question = this.questionnaire.getCurrentQuestion();
                const progress = this.questionnaire.getProgress();

                if (!this.modal) return;
                const modalContent = this.modal.querySelector('.modal-content');
                if (modalContent) {
                    modalContent.innerHTML = `
                    <div style="padding: 40px;">
                        <!-- Barre de progression -->
                        <div style="margin-bottom: 30px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                <span style="font-size: 0.9rem; color: var(--text-light);">Questionnaire IA</span>
                                <span style="font-weight: 600; color: var(--primary-green);">${progress}%</span>
                            </div>
                            <div style="height: 6px; background: #E0E0E0; border-radius: 3px; overflow: hidden;">
                                <div style="width: ${progress}%; height: 100%; background: var(--primary-green); transition: width 0.3s;"></div>
                            </div>
                        </div>

                        <!-- Question -->
                        <h3 style="color: var(--text-dark); margin-bottom: 25px; font-size: 1.3rem; line-height: 1.4;">
                            ${question.text}
                        </h3>

                        <!-- Champ de réponse (SCROLLABLE FIX) -->
                        <div id="answerContainer" style="margin-bottom: 30px; max-height: 50vh; overflow-y: auto; padding-right: 10px;">
                            ${this.renderAnswerField(question)}
                        </div>

                        <!-- Actions -->
                        <div style="display: flex; gap: 15px; justify-content: space-between;">
                            <button id="nextBtn" style="
                                padding: 12px 24px;
                                background: var(--primary-green);
                                color: white;
                                border: none;
                                border-radius: 8px;
                                cursor: pointer;
                                transition: var(--transition);
                                flex: 1;
                            ">
                                ${this.t.ai.next} →
                            </button>
                        </div>

                        <div style="margin-top: 30px; padding: 15px; background: #F5F5F5; border-radius: 12px; font-size: 0.9rem; color: var(--text-light);">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="width: 10px; height: 10px; background: #4CAF50; border-radius: 50%; animation: pulse 2s infinite;"></div>
                                <span>${this.t.ai.loading}</span>
                            </div>
                        </div>
                    </div>
                `;
                }

                this.setupQuestionListeners();
            }

            renderAnswerField(question: any) {
                switch (question.type) {
                    case 'text':
                        return `
                            <input type="text" id="answerInput" placeholder="${question.placeholder}" style="
                                width: 100%;
                                padding: 16px;
                                border: 2px solid #E0E0E0;
                                border-radius: 12px;
                                font-size: 1rem;
                                transition: var(--transition);
                            " onfocus="this.style.borderColor='var(--primary-green)'">
                        `;

                    case 'select':
                    case 'dynamic-select':
                        return `
                            <div style="display: grid; gap: 10px;">
                                ${question.options
                                    .map(
                                        (option: any) => `
                                    <button class="option-btn" data-value="${option.value}" style="
                                        padding: 18px;
                                        border: 2px solid #E0E0E0;
                                        background: white;
                                        border-radius: 12px;
                                        text-align: left;
                                        cursor: pointer;
                                        transition: var(--transition);
                                        display: flex;
                                        align-items: center;
                                        gap: 15px;
                                        font-size: 1rem;
                                    ">
                                        <span style="width: 24px; height: 24px; background: var(--light-green); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; color: var(--dark-green);">✓</span>
                                        <span>${option.label}</span>
                                    </button>
                                `
                                    )
                                    .join('')}
                            </div>
                        `;

                    default:
                        return '<p>Type not supported</p>';
                }
            }

            setupQuestionListeners() {
                // Gérer les boutons d'options
                document.querySelectorAll('.option-btn').forEach((btn: any) => {
                    btn.addEventListener('click', (e: any) => {
                        // Désélectionner toutes les options
                        document.querySelectorAll('.option-btn').forEach((b: any) => {
                            b.style.borderColor = '#E0E0E0';
                            b.style.background = 'white';
                        });

                        // Sélectionner l'option cliquée
                        e.currentTarget.style.borderColor = 'var(--primary-green)';
                        e.currentTarget.style.background = 'var(--light-green)';

                        // Stocker la réponse
                        const answer = e.currentTarget.dataset.value;
                        const nextBtn = document.getElementById('nextBtn');
                        if (nextBtn) nextBtn.dataset.answer = answer;
                    });
                });

                // Bouton Suivant
                const nextBtn = document.getElementById('nextBtn');
                if (nextBtn) {
                    nextBtn.addEventListener('click', () => {
                        let answer;
                        const inputEl = document.getElementById('answerInput') as HTMLInputElement;

                        if (inputEl) {
                            answer = inputEl.value;
                        } else if (nextBtn.dataset.answer) {
                            answer = nextBtn.dataset.answer;
                        }

                        if (answer) {
                            const shouldContinue = this.questionnaire.submitAnswer(answer);

                            if (shouldContinue) {
                                this.showQuestion();
                            } else {
                                this.showResults();
                            }
                        } else {
                            alert('Please answer the question');
                        }
                    });
                }
            }

            showResults() {
                const calendar = this.questionnaire.generateCalendar();

                if (!this.modal) return;
                const modalContent = this.modal.querySelector('.modal-content');
                if (modalContent) {
                    modalContent.innerHTML = `
                    <div style="padding: 40px; overflow-y: auto; max-height: 80vh;">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <div style="width: 60px; height: 60px; background: var(--light-green); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--primary-green); font-size: 24px; font-weight: bold;">✓</div>
                            <h2 style="color: var(--text-dark); margin-bottom: 10px;">${this.t.ai.res_title}</h2>
                            <p style="color: var(--text-light);">${this.t.ai.res_sub}</p>
                        </div>

                        <!-- Profile Summary -->
                        <div style="background: #F5F5F5; border-radius: 16px; padding: 25px; margin-bottom: 30px;">
                            <h3 style="color: var(--text-dark); margin-bottom: 15px; font-weight:bold;">${this.t.ai.profile_title}</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                                <div>
                                    <div style="font-size: 0.9rem; color: var(--text-light);">Region</div>
                                    <div style="font-weight: 600;">${this.questionnaire.answers.region || '-'}</div>
                                </div>
                                <div>
                                    <div style="font-size: 0.9rem; color: var(--text-light);">Altitude</div>
                                    <div style="font-weight: 600;">${this.questionnaire.answers.altitude || '-'}</div>
                                </div>
                                <div>
                                    <div style="font-size: 0.9rem; color: var(--text-light);">Crop</div>
                                    <div style="font-weight: 600;">${this.questionnaire.answers.mainCrop || '-'}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Calendar Grid -->
                        <h3 style="color: var(--text-dark); margin-bottom: 20px; font-weight:bold;">${this.t.ai.cal_title}</h3>
                        <div class="calendar-print" style="margin-bottom: 40px;">
                            ${Object.keys(calendar.months)
                                .map(
                                    (month) => `
                                <div style="background: white; border: 1px solid #E0E0E0; border-radius: 12px; padding: 15px; margin-bottom: 15px;">
                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 8px;">
                                        <div style="font-size: 1.1rem; font-weight: 700; color: var(--primary-green);">${month}</div>
                                    </div>
                                    <ul style="list-style: none; padding: 0; margin: 0;">
                                        ${calendar.months[month]
                                            .map(
                                                (activity: any) => `
                                            <li style="padding: 5px 0; font-size: 0.9rem; color: #555; display: flex; align-items: start; gap: 8px;">
                                                <span style="color: var(--primary-green); margin-top: 4px;">•</span>
                                                <span>${activity}</span>
                                            </li>
                                        `
                                            )
                                            .join('')}
                                    </ul>
                                </div>
                            `
                                )
                                .join('')}
                        </div>

                        <!-- Actions finales -->
                        <div style="display: flex; flex-direction: column; gap: 15px;" class="no-print">
                            <button id="downloadPDF" style="
                                padding: 18px;
                                background: var(--primary-green);
                                color: white;
                                border: none;
                                border-radius: 12px;
                                font-size: 1.1rem;
                                font-weight: 600;
                                cursor: pointer;
                                transition: var(--transition);
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                gap: 10px;
                            ">
                                <span>${this.t.ai.btn_pdf}</span>
                            </button>

                            <button id="newCalendar" style="
                                padding: 18px;
                                border: 2px solid #E0E0E0;
                                background: transparent;
                                border-radius: 12px;
                                color: var(--text-light);
                                cursor: pointer;
                                transition: var(--transition);
                            ">
                                ${this.t.ai.btn_new}
                            </button>
                        </div>
                    </div>
                `;
                }

                // Gérer les actions finales
                const pdfBtn = document.getElementById('downloadPDF');
                if (pdfBtn)
                    pdfBtn.addEventListener('click', () => {
                        window.print(); // Native Browser Print
                    });

                const newCalBtn = document.getElementById('newCalendar');
                if (newCalBtn)
                    newCalBtn.addEventListener('click', () => {
                        this.questionnaire = new AIQuestionnaire(this.t);
                        this.showWelcomeScreen();
                    });
            }
        }

        // Initialisation after DOM is ready
        setTimeout(() => {
            new AIInterface(t); // Pass current translation
        }, 500);
    }, [t]); // Re-run if language changes

    const handleDownloadReport = () => {
        alert('Generating Full Market Intelligence Report PDF (All Data Compiled)...');
    };

    // Autocomplete Logic
    useEffect(() => {
        if (logisticsProductSearch.length >= 2) {
            const matches = MAJOR_ETHIOPIAN_PRODUCTS.filter((p) =>
                p.toLowerCase().includes(logisticsProductSearch.toLowerCase())
            ).slice(0, 5);
            setLogisticsSuggestions(matches);
        } else {
            setLogisticsSuggestions([]);
        }
    }, [logisticsProductSearch]);

    const addLogisticsProduct = (product: string) => {
        if (!logisticsSelectedProducts.includes(product)) {
            setLogisticsSelectedProducts([...logisticsSelectedProducts, product]);
        }
        setLogisticsProductSearch('');
        setLogisticsSuggestions([]);
    };

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (contactEmail && contactMessage) {
            alert(t.contact.success);
            setContactEmail('');
            setContactMessage('');
        }
    };

    const handleHelpSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Support request sent! We will assist your harvest shortly.');
        setHelpMessage('');
        setShowBubbleHelp(false);
    };

    const handleAlertSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('URGENT ALERT RECEIVED. Our team is verifying the sanitary/price data.');
        setAlertReport('');
        setShowBubbleAlert(false);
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

    return (
        <div className='flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#4CAF50] selection:text-white'>
            {/* 1. HEADER & NAVIGATION */}
            <TopBar lang={lang} setLang={setLang} t={t} />

            <MainHeader t={t} />

            {/* HERO SECTION */}
            <section className='relative h-150 overflow-hidden border-b bg-white' id='hero'>
                <div className='absolute inset-0 flex items-center justify-center bg-gray-900'>
                    <img
                        src={HERO_TEA_IMG}
                        className='absolute inset-0 h-full w-full object-cover opacity-90'
                        alt='Tea field with workers in green'
                    />
                    <div className='absolute inset-0 bg-black/30'></div>
                    <div className='relative z-10 w-full space-y-6 px-20 text-center'>
                        <h2 className='text-center text-7xl leading-tight font-black tracking-tighter text-white uppercase drop-shadow-2xl'>
                            SMART SOURCING <br />
                            TRANSPARENT TRADE <br />
                            THE FUTURE OF FARMING
                        </h2>
                    </div>
                </div>
            </section>

            {/* 2. SYSTÈME DE PROFILS SÉCURISÉS (KYC) */}
            <section className='border-b bg-[#f1f5f9] py-12' id='dashboard'>
                <div className='mx-auto max-w-360 px-6'>
                    <div className='flex items-center gap-12 rounded-[2.5rem] border border-white bg-white p-10 shadow-2xl shadow-slate-200'>
                        <div className='w-1/3 space-y-6'>
                            <div className='flex items-center gap-4'>
                                <div className='h-20 w-20 rounded-full bg-linear-to-tr from-[#4CAF50] to-[#81C784] p-1 shadow-xl'>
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
                                        <Link
                                            href='/login'
                                            className='mb-2 block rounded-lg bg-[#1a2e21] p-2 text-center text-white hover:bg-[#4CAF50]'>
                                            Producer
                                        </Link>
                                        <Link
                                            href='/login'
                                            className='block rounded-lg bg-gray-100 p-2 text-center text-gray-900 hover:bg-[#4CAF50] hover:text-white'>
                                            Buyer
                                        </Link>
                                    </div>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* BROWSE POPULAR CATEGORIES */}
            <section className='bg-white py-20' id='browse-section'>
                <div className='mx-auto max-w-360 px-6'>
                    <div className='mb-12 flex items-end justify-between'>
                        <div>
                            <h2 className='text-4xl leading-none font-[1000] tracking-tighter text-[#1a2e21] uppercase'>
                                {t.cat.title}
                            </h2>
                            <p className='mt-2 text-xs font-bold tracking-[0.3em] text-gray-400 uppercase'>
                                {t.cat.sub}
                            </p>
                        </div>
                        <Link
                            href='/browse-categories'
                            className='border-b-2 border-[#4CAF50] pb-1 text-xs font-black text-[#4CAF50] uppercase transition-transform hover:translate-x-2'>
                            {t.cat.view}
                        </Link>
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

            {/* 3. ANALYSEUR DE PRIX & MARKET INTELLIGENCE */}
            <section className='relative overflow-hidden bg-[#1a2e21] py-20 text-white' id='market-section'>
                <div className='absolute top-0 right-0 h-full w-1/2 translate-x-32 skew-x-12 bg-[#4CAF50] opacity-10'></div>
                <div className='relative z-10 mx-auto grid max-w-360 grid-cols-12 items-center gap-16 px-6'>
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
                                    value: '1,450 ETB/kg',
                                    change: '+3.5%',
                                    source: 'Addis Market',
                                    date: '01/01/2026'
                                },
                                {
                                    label: 'Current TEFF Price',
                                    value: '150 ETB/kg',
                                    change: '+1.5%',
                                    source: 'Local',
                                    date: 'January 2026'
                                }
                            ].map((price, i) => (
                                <div
                                    key={i}
                                    className='group flex items-center justify-between rounded-4xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/50'>
                                    <div>
                                        <p className='mb-1 text-[10px] font-black tracking-[0.2em] uppercase opacity-40'>
                                            {price.label}
                                        </p>
                                        <div className='flex items-baseline gap-2'>
                                            <h5 className='text-3xl font-[1000] tracking-tighter'>{price.value}</h5>
                                            {price.date && (
                                                <span className='text-[10px] font-bold text-[#4CAF50]'>
                                                    {price.date}
                                                </span>
                                            )}
                                        </div>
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
                    </div>
                    <div className='col-span-7 space-y-8'>
                        <div className='group relative flex h-150 flex-col rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-[20px_20px_60px_#16261b,-20px_-20px_60px_#1e3627] backdrop-blur'>
                            <div className='mb-10 flex items-center justify-between'>
                                <div className='flex gap-4'>
                                    <button
                                        onClick={() => setMarketTab('prices')}
                                        className={`rounded-full px-5 py-2 text-xs font-black uppercase transition ${marketTab === 'prices' ? 'bg-[#4CAF50] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.2)]' : 'bg-white/10 hover:bg-white/20'}`}>
                                        {t.market.prices}
                                    </button>
                                    <button
                                        onClick={() => setMarketTab('volume')}
                                        className={`rounded-full px-5 py-2 text-xs font-black uppercase transition ${marketTab === 'volume' ? 'bg-[#4CAF50] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.2)]' : 'bg-white/10 hover:bg-white/20'}`}>
                                        {t.market.vol}
                                    </button>
                                </div>
                                <div className='flex gap-2'>
                                    <div className='h-3 w-3 rounded-full bg-red-500'></div>
                                    <div className='h-3 w-3 rounded-full bg-yellow-500'></div>
                                    <div className='h-3 w-3 rounded-full bg-green-500'></div>
                                </div>
                            </div>
                            <div className='relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-4xl border-2 border-dashed border-white/10 p-6 pt-16'>
                                <div className='absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-size-[40px_40px]'></div>
                                {marketTab === 'prices' ? (
                                    <div className='no-scrollbar mask-gradient-bottom z-10 h-full w-full overflow-y-auto'>
                                        <table className='w-full text-left text-sm text-white'>
                                            <thead className='sticky top-0 border-b border-white/20 bg-[#1a2e21]/90 backdrop-blur'>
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
                                                        className='border-b border-white/5 transition last:border-0 hover:bg-white/5'>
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
                                        {[450, 320, 890, 600, 750, 400, 300, 520, 610, 480].map((vol, i) => {
                                            const labels = [
                                                '450T',
                                                '320T',
                                                '890T',
                                                '600T',
                                                '750T',
                                                '400T',
                                                '300T',
                                                '520T',
                                                '610T',
                                                '480T'
                                            ];
                                            const fullNames = [
                                                'SESAME',
                                                'TEFF',
                                                'WHEAT',
                                                'MAIZE',
                                                'KIDNEY',
                                                'SOY',
                                                'CHICK',
                                                'SORG',
                                                'BARLEY',
                                                'LINSEED'
                                            ];

                                            const isTarget = i === 0; // 450T
                                            const displayHeight = isTarget
                                                ? (vol / 1200) * 100 * 0.5
                                                : (vol / 1200) * 100;

                                            return (
                                                <div
                                                    key={i}
                                                    className='relative flex h-full w-full flex-col items-center justify-end'>
                                                    {/* Value above bar - Larger, Static, Visible */}
                                                    <span className='mb-2 text-sm font-black text-[#4CAF50]'>
                                                        {labels[i]}
                                                    </span>

                                                    {/* BAR */}
                                                    <div
                                                        className='w-full origin-bottom rounded-t-sm bg-white'
                                                        style={{ height: `${displayHeight}%` }}></div>

                                                    {/* Name below bar - Readable */}
                                                    <span className='mt-2 w-full truncate text-center text-[9px] font-bold text-white/70'>
                                                        {fullNames[i]}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                                {marketTab === 'volume' && (
                                    <div className='mt-4 w-full px-4 text-right text-[10px] font-bold tracking-widest text-gray-400 uppercase'>
                                        Source: ECX 2025-01
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. PREMIUM MARKETPLACE (UPDATED) */}
            <section className='relative bg-white py-24' id='processed-section'>
                {/* POPUP FOR READY TO BUY */}
                {showReadyToBuyPopup && (
                    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm'>
                        <div className='relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl'>
                            <button
                                onClick={() => setShowReadyToBuyPopup(false)}
                                className='absolute top-4 right-4 rounded-full bg-gray-100 p-2 transition hover:bg-red-500 hover:text-white'>
                                <X size={20} />
                            </button>
                            <h3 className='mb-2 text-3xl font-[1000] text-[#1a2e21]'>READY TO BUY</h3>
                            <p className='mb-6 text-gray-500'>
                                Direct access to verified producer stocks available for immediate purchase.
                            </p>
                            <div className='grid grid-cols-2 gap-4'>
                                <Link
                                    href='/processed-products'
                                    className='block rounded-xl border border-green-100 bg-green-50 p-4 text-left font-bold text-[#4CAF50] hover:bg-green-100'>
                                    Browse Bulk Listings
                                </Link>
                                <a
                                    href='#contact-section'
                                    onClick={() => setShowReadyToBuyPopup(false)}
                                    className='block rounded-xl border border-green-100 bg-green-50 p-4 text-left font-bold text-[#4CAF50] hover:bg-green-100'>
                                    Request Specific Quote
                                </a>
                            </div>
                        </div>
                    </div>
                )}

                <div className='mx-auto max-w-360 px-6'>
                    <div className='mb-16 flex flex-col items-end justify-between gap-6 md:flex-row'>
                        <div className='space-y-2'>
                            <Link href='/processed-products'>
                                <h2 className='cursor-pointer text-5xl font-[1000] tracking-tighter text-[#1a2e21] uppercase hover:text-[#4CAF50]'>
                                    {t.prod.title}
                                </h2>
                            </Link>
                            <div className='flex items-center gap-4'>
                                <div className='h-1 w-20 bg-[#4CAF50]'></div>
                                <p className='text-[10px] font-bold tracking-[0.5em] text-gray-400 uppercase'>
                                    {t.prod.verif}
                                </p>
                            </div>
                        </div>

                        {/* NEW FILTER & SORT CONTROLS */}
                        <div className='flex flex-1 flex-col items-end gap-4'>
                            {/* FILTER PILLS */}
                            <div className='no-scrollbar flex w-full max-w-3xl justify-start gap-2 overflow-x-auto pb-2 md:justify-end'>
                                {[
                                    'ALL',
                                    'COFFEE',
                                    'OILSEEDS',
                                    'PULSES',
                                    'GRAINS',
                                    'VEGETABLES',
                                    'FRUITS',
                                    'HERBS',
                                    'FLOUR'
                                ].map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`rounded-full px-5 py-2 text-[10px] font-black tracking-wider transition-all ${
                                            activeCategory === cat
                                                ? 'bg-[#1a2e21] text-white shadow-lg'
                                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                        }`}>
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* SORT DROPDOWN (VIEW ALL REMOVED) */}
                            <div className='flex items-center gap-4'>
                                <div className='relative'>
                                    <select
                                        className='appearance-none rounded-xl border border-gray-200 bg-white py-3 pr-8 pl-4 text-xs font-bold text-gray-700 outline-none focus:border-[#4CAF50]'
                                        value={sortOrder}
                                        onChange={(e) => setSortOrder(e.target.value)}>
                                        <option value='default'>Sort By: Relevance</option>
                                        <option value='asc'>Price: Low to High</option>
                                        <option value='desc'>Price: High to Low</option>
                                    </select>
                                    <ChevronDown
                                        size={14}
                                        className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400'
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* DYNAMIC PRODUCT GRID */}
                    <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                        {ETHIOPIAN_MARKETPLACE_DB.filter(
                            (p) => activeCategory === 'ALL' || p.category === activeCategory
                        )
                            .sort((a, b) => {
                                if (sortOrder === 'asc') return a.price - b.price;
                                if (sortOrder === 'desc') return b.price - a.price;

                                return 0;
                            })
                            .map((product) => (
                                <ProductItem
                                    key={product.id}
                                    product={product}
                                    t={t}
                                    onViewClick={() => setShowReadyToBuyPopup(true)}
                                />
                            ))}
                    </div>
                </div>
            </section>

            {/* 5. HUB LOGISTIQUE & FRET */}
            <section className='relative overflow-hidden border-y bg-[#f8fafc] py-32' id='logistics-section'>
                <div className='absolute top-0 left-0 h-20 w-full bg-linear-to-b from-white to-transparent'></div>
                <div className='mx-auto grid max-w-360 grid-cols-12 items-center gap-16 px-6'>
                    <div className='relative col-span-6'>
                        <div className='absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/5 blur-[100px]'></div>
                        <div className='relative z-10 space-y-10 rounded-[3rem] border border-white bg-white p-12 shadow-2xl shadow-blue-900/10 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_rgba(59,130,246,0.2)]'>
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
                                <div className='relative space-y-2'>
                                    <label className='ml-1 text-[10px] font-black tracking-widest text-gray-400 uppercase'>
                                        Commodity Type (Add multiple)
                                    </label>
                                    <div className='flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 ring-blue-500/20 transition focus-within:ring-2'>
                                        <Sprout size={20} className='text-[#4CAF50]' />
                                        <input
                                            type='text'
                                            placeholder='Type product (e.g. Co...)'
                                            className='w-full bg-transparent text-sm font-bold outline-none placeholder:text-gray-300'
                                            value={logisticsProductSearch}
                                            onChange={(e) => setLogisticsProductSearch(e.target.value)}
                                        />
                                    </div>
                                    {logisticsSuggestions.length > 0 && (
                                        <div className='absolute top-full left-0 z-50 mt-1 w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl'>
                                            {logisticsSuggestions.map((s, idx) => (
                                                <div
                                                    key={idx}
                                                    className='cursor-pointer p-3 text-sm font-bold hover:bg-gray-50'
                                                    onClick={() => addLogisticsProduct(s)}>
                                                    {s}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className='mt-2 flex flex-wrap gap-2'>
                                        {logisticsSelectedProducts.map((p, idx) => (
                                            <span
                                                key={idx}
                                                className='flex items-center gap-1 rounded-md bg-blue-100 px-2 py-1 text-[10px] font-black text-blue-700 uppercase'>
                                                {p}{' '}
                                                <X
                                                    size={10}
                                                    className='cursor-pointer'
                                                    onClick={() =>
                                                        setLogisticsSelectedProducts((prev) =>
                                                            prev.filter((item) => item !== p)
                                                        )
                                                    }
                                                />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col gap-4 border-t border-dashed pt-6'>
                                <Link href='/logistic' className='block'>
                                    <button className='w-full rounded-2xl bg-blue-600 py-5 text-sm font-black tracking-widest text-white uppercase shadow-2xl shadow-blue-600/30 transition hover:bg-blue-700 active:scale-95'>
                                        {t.logistics.search}
                                    </button>
                                </Link>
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
                        <div className='relative grid grid-cols-2 gap-8 pt-6'>
                            {showCarrierPopup && (
                                <div className='animate-in fade-in zoom-in absolute top-0 left-0 z-50 h-full w-full rounded-3xl border border-blue-100 bg-white p-6 shadow-2xl'>
                                    <div className='mb-4 flex items-center justify-between'>
                                        <h5 className='font-black text-blue-800'>Verified Carriers List</h5>
                                        <X
                                            size={16}
                                            className='cursor-pointer'
                                            onClick={() => setShowCarrierPopup(false)}
                                        />
                                    </div>
                                    <ul className='space-y-2 text-xs text-gray-600'>
                                        <li>• EthioTransport (Grade A)</li>
                                        <li>• Oromia Logistics (Grade A)</li>
                                        <li>• Blue Nile Fret (Grade B)</li>
                                    </ul>
                                </div>
                            )}
                            {showLoadProtectionPopup && (
                                <div className='animate-in fade-in zoom-in absolute top-0 left-1/2 z-50 h-full w-full rounded-3xl border border-[#4CAF50] bg-white p-6 shadow-2xl'>
                                    <div className='mb-4 flex items-center justify-between'>
                                        <h5 className='font-black text-[#4CAF50]'>Insurance Coverage</h5>
                                        <X
                                            size={16}
                                            className='cursor-pointer'
                                            onClick={() => setShowLoadProtectionPopup(false)}
                                        />
                                    </div>
                                    <p className='text-xs text-gray-600'>
                                        Full protection against theft, damage, and spoilage during transit.
                                    </p>
                                </div>
                            )}
                            <div
                                onClick={() => setShowCarrierPopup(true)}
                                className='group cursor-pointer space-y-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:scale-105 hover:shadow-2xl'>
                                <div className='w-fit rounded-xl bg-blue-50 p-3 text-blue-600'>
                                    <CheckCircle2 />
                                </div>
                                <h5 className='text-sm font-black tracking-widest text-slate-800 uppercase'>
                                    VERIFIED CARRIERS
                                </h5>
                                <p className='text-xs font-medium text-gray-400'>
                                    Click to view verified driver standards.
                                </p>
                            </div>
                            <div
                                onClick={() => setShowLoadProtectionPopup(true)}
                                className='group cursor-pointer space-y-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:scale-105 hover:shadow-2xl'>
                                <div className='w-fit rounded-xl bg-[#4CAF50]/10 p-3 text-[#4CAF50]'>
                                    <ShieldCheck />
                                </div>
                                <h5 className='text-sm font-black tracking-widest text-slate-800 uppercase'>
                                    LOAD PROTECTION
                                </h5>
                                <p className='text-xs font-medium text-gray-400'>
                                    Click to view insurance policy details.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. MARCHÉ DES TECHNOLOGIES */}
            <section className='relative overflow-hidden bg-white py-32' id='tech-section'>
                <div className='mx-auto flex max-w-360 flex-col items-center px-6'>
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
                        <Link
                            href='/machinery-tools'
                            className='group/card relative flex h-full flex-col rounded-4xl bg-[#f0f0f3] p-12 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] transition-all duration-500 hover:-translate-y-2 hover:bg-[#e0e0e3] hover:shadow-2xl'>
                            {/* HOVER POPUP FOR TECH */}
                            <div className='absolute inset-0 z-50 flex flex-col items-center justify-center rounded-4xl bg-white/95 p-8 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/card:opacity-100'>
                                <h4 className='mb-4 text-xl font-black text-slate-800 uppercase'>
                                    Processing Machines
                                </h4>
                                <p className='mb-6 text-xs font-bold text-gray-500'>
                                    Dépulpeuses de café, Grain Mills, Cold Storage Units.
                                </p>
                                <div className='mb-8 w-full space-y-3 text-left'>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-blue-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            HOURLY CAPACITY: 500KG+
                                        </span>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-orange-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            ENERGY: SOLAR / HYBRID
                                        </span>
                                    </div>
                                </div>
                                <button className='w-full rounded-2xl bg-[#1a2e21] py-4 text-xs font-black text-white uppercase shadow-lg'>
                                    EXPLORE CATALOGUE
                                </button>
                            </div>

                            <div className='mb-8 w-fit rounded-4xl bg-[#f0f0f3] p-6 text-blue-600 shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] transition-colors group-hover:text-blue-500'>
                                <Factory size={40} />
                            </div>
                            <h4 className='mb-4 text-3xl font-[1000] tracking-tighter text-slate-800 uppercase'>
                                Processing Machines
                            </h4>
                            <p className='mb-10 leading-relaxed font-medium text-slate-500'>
                                Dépulpeuses de café, Grain Mills, Cold Storage Units.
                            </p>
                            <div className='mb-12 space-y-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_5px_blue]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        HOURLY CAPACITY: 500KG+
                                    </span>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_5px_orange]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        ENERGY: SOLAR / HYBRID
                                    </span>
                                </div>
                            </div>
                            <button className='mt-auto w-full rounded-2xl bg-[#f0f0f3] py-4 text-xs font-[1000] tracking-[0.2em] text-[#1a2e21] uppercase shadow-[5px_5px_10px_#bebebe,-5px_-5px_10px_#ffffff] transition-all active:shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff]'>
                                EXPLORE CATALOGUE
                            </button>
                        </Link>

                        <div className='group/card relative flex h-full flex-col rounded-4xl bg-[#f0f0f3] p-12 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] transition-all duration-500 hover:-translate-y-2 hover:bg-[#e0e0e3] hover:shadow-2xl'>
                            {/* HOVER POPUP FOR TECH 2 */}
                            <div className='absolute inset-0 z-50 flex flex-col items-center justify-center rounded-4xl bg-white/95 p-8 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/card:opacity-100'>
                                <h4 className='mb-4 text-xl font-black text-slate-800 uppercase'>
                                    Technical Resources
                                </h4>
                                <p className='mb-6 text-xs font-bold text-gray-500'>
                                    Solar Drying Methods, Soil Analysis protocols.
                                </p>
                                <div className='mb-8 w-full space-y-3 text-left'>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-blue-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            HOURLY CAPACITY: 500KG+
                                        </span>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-orange-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            ENERGY: SOLAR / HYBRID
                                        </span>
                                    </div>
                                </div>
                                <button className='w-full rounded-2xl bg-[#1a2e21] py-4 text-xs font-black text-white uppercase shadow-lg'>
                                    GET INFORMATIONS
                                </button>
                            </div>

                            <div className='mb-8 w-fit rounded-4xl bg-[#f0f0f3] p-6 text-blue-600 shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] transition-colors group-hover:text-blue-500'>
                                <Microchip size={40} />
                            </div>
                            <h4 className='mb-4 text-3xl font-[1000] tracking-tighter text-slate-800 uppercase'>
                                Technical Resources
                            </h4>
                            <p className='mb-10 leading-relaxed font-medium text-slate-500'>
                                Solar Drying Methods, Soil Analysis protocols.
                            </p>
                            <div className='mb-12 space-y-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_5px_blue]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        HOURLY CAPACITY: 500KG+
                                    </span>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_5px_orange]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        ENERGY: SOLAR / HYBRID
                                    </span>
                                </div>
                            </div>
                            <button className='mt-auto w-full rounded-2xl bg-[#f0f0f3] py-4 text-xs font-[1000] tracking-[0.2em] text-[#1a2e21] uppercase shadow-[5px_5px_10px_#bebebe,-5px_-5px_10px_#ffffff] transition-all active:shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff]'>
                                GET INFORMATIONS
                            </button>
                        </div>

                        <Link
                            href='/farmer-help-line'
                            className='group/card relative flex h-full flex-col rounded-4xl bg-[#f0f0f3] p-12 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] transition-all duration-500 hover:-translate-y-2 hover:bg-[#e0e0e3] hover:shadow-2xl'>
                            {/* HOVER POPUP FOR TECH 3 */}
                            <div className='absolute inset-0 z-50 flex flex-col items-center justify-center rounded-4xl bg-white/95 p-8 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/card:opacity-100'>
                                <h4 className='mb-4 text-xl font-black text-slate-800 uppercase'>Advisory Services</h4>
                                <p className='mb-6 text-xs font-bold text-gray-500'>
                                    On-demand local agronomists for field auditing.
                                </p>
                                <div className='mb-8 w-full space-y-3 text-left'>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-blue-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            HOURLY CAPACITY: 500KG+
                                        </span>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <div className='h-2 w-2 rounded-full bg-orange-500'></div>
                                        <span className='text-[10px] font-black text-slate-600 uppercase'>
                                            ENERGY: SOLAR / HYBRID
                                        </span>
                                    </div>
                                </div>
                                <button className='w-full rounded-2xl bg-[#1a2e21] py-4 text-xs font-black text-white uppercase shadow-lg'>
                                    CONTACT AN EXPERT
                                </button>
                            </div>

                            <div className='mb-8 w-fit rounded-4xl bg-[#f0f0f3] p-6 text-blue-600 shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] transition-colors group-hover:text-blue-500'>
                                <User size={40} />
                            </div>
                            <h4 className='mb-4 text-3xl font-[1000] tracking-tighter text-slate-800 uppercase'>
                                Advisory Services
                            </h4>
                            <p className='mb-10 leading-relaxed font-medium text-slate-500'>
                                On-demand local agronomists for field auditing.
                            </p>
                            <div className='mb-12 space-y-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_5px_blue]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        HOURLY CAPACITY: 500KG+
                                    </span>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <div className='h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_5px_orange]'></div>
                                    <span className='text-[10px] font-black tracking-widest text-slate-600 uppercase opacity-60'>
                                        ENERGY: SOLAR / HYBRID
                                    </span>
                                </div>
                            </div>
                            <button className='mt-auto w-full rounded-2xl bg-[#f0f0f3] py-4 text-xs font-[1000] tracking-[0.2em] text-[#1a2e21] uppercase shadow-[5px_5px_10px_#bebebe,-5px_-5px_10px_#ffffff] transition-all active:shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff]'>
                                DISCOVER
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 7. ANNONCES DE MACHINERIE AGRICOLE - BACKGROUND COLOR CHANGED TO EMERALD (#047857) */}
            <section className='bg-[#047857] py-24 text-white' id='machinery-section'>
                <div className='mx-auto grid max-w-360 grid-cols-12 items-center gap-20 px-6'>
                    <div className='col-span-4 space-y-10'>
                        <h2 className='text-5xl leading-none font-[1000] tracking-tighter uppercase'>
                            {t.rent.title} <br />
                            {t.rent.title_2}
                        </h2>
                        <p className='text-sm leading-relaxed font-medium text-white/70'>{t.rent.desc}</p>
                        <div className='space-y-6'>
                            {[
                                { label: t.rent.cond_1, icon: <ShieldCheck className='text-[#a7f3d0]' /> },
                                { label: t.rent.cond_2, icon: <CheckCircle2 className='text-[#a7f3d0]' /> },
                                { label: t.rent.cond_3, icon: <CheckCircle2 className='text-[#a7f3d0]' /> }
                            ].map((feature, i) => (
                                <div
                                    key={i}
                                    className='flex items-center gap-4 text-sm font-black tracking-widest uppercase'>
                                    {feature.icon} {feature.label}
                                </div>
                            ))}
                        </div>
                        <Link
                            href='/machinery-tools'
                            className='inline-block rounded-2xl bg-white px-10 py-4 text-center text-xs font-black tracking-[0.3em] text-[#047857] uppercase shadow-2xl transition hover:bg-[#a7f3d0] hover:text-[#064e3b]'>
                            {t.rent.btn}
                        </Link>
                    </div>
                    <div className='col-span-8 grid grid-cols-2 gap-8'>
                        {[
                            {
                                name: 'Massey Ferguson 385',
                                price: 'Contact for Price',
                                condition: 'Warranty Incl.',
                                loc: 'Addis Ababa',
                                img: 'https://images.unsplash.com/photo-1592868218151-51213f706212?q=80&w=600'
                            },
                            {
                                name: 'Power Tiller 12HP',
                                price: '45,000 ETB',
                                condition: 'Grade A Used',
                                loc: 'Bahir Dar',
                                img: 'https://images.unsplash.com/photo-1595246733230-0584488b394d?q=80&w=600'
                            }
                        ].map((machine, i) => (
                            <Link
                                href='/machinery-tools'
                                key={i}
                                className='group relative block overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-0 transition hover:bg-white/10'>
                                <div className='relative h-48 w-full'>
                                    <img
                                        src={machine.img}
                                        alt={machine.name}
                                        className='absolute inset-0 h-full w-full object-cover transition-transform group-hover:scale-105'
                                    />
                                    <div className='absolute inset-0 bg-linear-to-t from-[#064e3b] to-transparent'></div>
                                </div>
                                <div className='relative z-10 -mt-12 p-8'>
                                    <div className='mb-4 flex items-start justify-between'>
                                        <div>
                                            <h4 className='text-2xl font-black tracking-tighter'>{machine.name}</h4>
                                            <p className='mt-1 text-[10px] font-black tracking-widest text-[#a7f3d0] uppercase'>
                                                {machine.loc}
                                            </p>
                                        </div>
                                        <div className='rounded-lg bg-white/10 p-2 text-[10px] font-black tracking-tighter uppercase'>
                                            {machine.condition}
                                        </div>
                                    </div>
                                    <div className='mt-6 flex items-center justify-between border-t border-white/10 pt-4'>
                                        <p className='text-xl font-black tracking-tighter text-[#a7f3d0]'>
                                            {machine.price}
                                        </p>
                                        <button className='rounded-xl bg-white p-3 text-[#047857] transition hover:bg-[#a7f3d0] hover:text-[#064e3b]'>
                                            <ChevronRight size={20} />
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. VEILLE SANITAIRE & ALERTES (With Connected Weather) */}
            <section className='relative overflow-hidden border-t bg-white py-32' id='alerts-section'>
                <div className='mx-auto flex max-w-360 flex-col items-center px-6'>
                    <div className='mb-20 flex flex-col items-center gap-6 text-center'>
                        <div className='animate-bounce rounded-3xl bg-green-500 p-6 text-white shadow-2xl shadow-green-200'>
                            <Sprout size={48} strokeWidth={3} />
                        </div>
                        <div>
                            <h2 className='text-6xl font-[1000] tracking-tighter text-slate-900 uppercase'>
                                {t.alert.title}
                            </h2>
                            <p className='mt-2 text-xs font-black tracking-[0.5em] text-green-600 uppercase'>
                                {t.alert.sub}
                            </p>
                        </div>
                    </div>
                    <div className='grid w-full grid-cols-12 gap-10'>
                        <div className='col-span-8'>
                            <div className='space-y-12 rounded-[4rem] bg-[#e8f5e9] p-12 shadow-[20px_20px_60px_#c5dcc8,-20px_-20px_60px_#ffffff]'>
                                <div className='flex items-start justify-between'>
                                    <h3 className='text-3xl font-[1000] tracking-tighter text-green-900 uppercase'>
                                        {t.alert.bulletin}
                                    </h3>
                                    <div className='flex gap-2'>
                                        <span className='h-3 w-3 animate-ping rounded-full bg-green-500'></span>
                                        <span className='text-[10px] font-black tracking-widest text-green-600 uppercase'>
                                            {t.alert.live}
                                        </span>
                                    </div>
                                </div>
                                <div className='space-y-6'>
                                    {marketAlerts.map((alert: MarketAlert) => (
                                        <div
                                            key={alert.id}
                                            className='group cursor-pointer rounded-3xl border border-green-100 bg-white p-8 shadow-xl shadow-green-900/5 transition-transform duration-500 hover:-translate-x-2'>
                                            <div className='mb-6 flex items-start justify-between'>
                                                <div className='flex items-center gap-4'>
                                                    <div
                                                        className={`rounded-xl p-3 ${alert.severity === 'Critical' ? 'bg-red-600 text-white' : 'bg-orange-100 text-orange-600'}`}>
                                                        <ThermometerSun size={24} />
                                                    </div>
                                                    <div>
                                                        <h5 className='text-xl font-black tracking-tighter text-slate-800 uppercase'>
                                                            {alert.type}
                                                        </h5>
                                                        <p className='text-[10px] font-black tracking-widest text-red-500 uppercase italic'>
                                                            {alert.severity} Level
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className='text-xs font-bold text-slate-400'>{alert.date}</span>
                                            </div>
                                            <p className='mb-6 leading-relaxed font-semibold text-slate-600 transition-colors group-hover:text-green-900'>
                                                {alert.message}
                                            </p>
                                            <div className='flex gap-2'>
                                                {alert.area.map((a: string, i: number) => (
                                                    <span
                                                        key={i}
                                                        className='rounded-lg bg-green-50 px-3 py-1 text-[9px] font-black tracking-tighter text-green-700 uppercase'>
                                                        Zone: {a}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* --- AI CALENDAR INTEGRATION REPLACEMENT START --- */}
                                <div>
                                    <style>{`
                                        /* === STYLES GLOBAUX IA === */
                                        :root {
                                            --primary-green: #2E7D32;
                                            --dark-green: #1B5E20;
                                            --light-green: #C8E6C9;
                                            --accent-gold: #FFD54F;
                                            --text-dark: #263238;
                                            --text-light: #546E7A;
                                            --white: #FFFFFF;
                                            --shadow: 0 8px 32px rgba(46, 125, 50, 0.15);
                                            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                                        }

                                        /* === BANNIÈRE PRINCIPALE === */
                                        .ai-banner {
                                            max-width: 1200px;
                                            margin: 40px auto;
                                            background: linear-gradient(135deg, var(--primary-green) 0%, var(--dark-green) 100%);
                                            border-radius: 24px;
                                            overflow: hidden;
                                            box-shadow: var(--shadow);
                                            border: 1px solid rgba(255, 255, 255, 0.1);
                                            position: relative;
                                        }

                                        /* Éléments décoratifs */
                                        .ai-banner::before {
                                            content: '';
                                            position: absolute;
                                            top: -50%;
                                            right: -50%;
                                            width: 200%;
                                            height: 200%;
                                            background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
                                            background-size: 50px 50px;
                                            animation: float 20s linear infinite;
                                        }

                                        @keyframes float {
                                            0% { transform: rotate(0deg); }
                                            100% { transform: rotate(360deg); }
                                        }

                                        .banner-content {
                                            display: grid;
                                            grid-template-columns: 1fr 1fr;
                                            gap: 40px;
                                            padding: 60px;
                                            position: relative;
                                            z-index: 2;
                                        }

                                        /* Partie gauche - Texte */
                                        .banner-text {
                                            color: var(--white);
                                        }

                                        .ai-badge {
                                            display: inline-flex;
                                            align-items: center;
                                            gap: 8px;
                                            background: rgba(255, 255, 255, 0.15);
                                            backdrop-filter: blur(10px);
                                            padding: 8px 16px;
                                            border-radius: 50px;
                                            margin-bottom: 20px;
                                            font-size: 14px;
                                            font-weight: 600;
                                        }

                                        .ai-badge .pulse {
                                            width: 10px;
                                            height: 10px;
                                            background: #4CAF50;
                                            border-radius: 50%;
                                            animation: pulse 2s infinite;
                                        }

                                        @keyframes pulse {
                                            0%, 100% { opacity: 1; }
                                            50% { opacity: 0.5; }
                                        }

                                        .banner-text h1 {
                                            font-size: 3rem;
                                            font-weight: 800;
                                            line-height: 1.2;
                                            margin-bottom: 20px;
                                            background: linear-gradient(to right, var(--white), var(--accent-gold));
                                            -webkit-background-clip: text;
                                            -webkit-text-fill-color: transparent;
                                        }

                                        .banner-text p {
                                            font-size: 1.2rem;
                                            opacity: 0.9;
                                            margin-bottom: 30px;
                                            max-width: 500px;
                                        }

                                        .features-grid {
                                            display: grid;
                                            grid-template-columns: repeat(2, 1fr);
                                            gap: 20px;
                                            margin-bottom: 40px;
                                        }

                                        .feature {
                                            display: flex;
                                            align-items: center;
                                            gap: 12px;
                                            font-size: 0.95rem;
                                        }

                                        .feature-icon {
                                            width: 32px;
                                            height: 32px;
                                            background: rgba(255, 255, 255, 0.2);
                                            border-radius: 8px;
                                            display: flex;
                                            align-items: center;
                                            justify-content: center;
                                            font-size: 18px;
                                            color: var(--white);
                                        }

                                        /* Partie droite - Carte interactive */
                                        .banner-card {
                                            background: var(--white);
                                            border-radius: 20px;
                                            padding: 40px;
                                            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
                                            transform: perspective(1000px) rotateY(-5deg);
                                            transition: var(--transition);
                                        }

                                        .banner-card:hover {
                                            transform: perspective(1000px) rotateY(0deg);
                                        }

                                        .card-header {
                                            display: flex;
                                            align-items: center;
                                            gap: 15px;
                                            margin-bottom: 30px;
                                        }

                                        .card-icon {
                                            width: 60px;
                                            height: 60px;
                                            background: linear-gradient(135deg, var(--primary-green), var(--dark-green));
                                            border-radius: 16px;
                                            display: flex;
                                            align-items: center;
                                            justify-content: center;
                                            font-size: 28px;
                                            color: var(--white);
                                            font-weight: bold;
                                        }

                                        .card-content h3 {
                                            font-size: 1.5rem;
                                            color: var(--text-dark);
                                            margin-bottom: 10px;
                                        }

                                        .card-content p {
                                            color: var(--text-light);
                                            font-size: 0.95rem;
                                        }

                                        /* Bouton CTA */
                                        .cta-button {
                                            display: inline-flex;
                                            align-items: center;
                                            gap: 12px;
                                            background: var(--accent-gold);
                                            color: var(--dark-green);
                                            padding: 18px 36px;
                                            border-radius: 12px;
                                            font-size: 1.1rem;
                                            font-weight: 700;
                                            text-decoration: none;
                                            border: none;
                                            cursor: pointer;
                                            transition: var(--transition);
                                            box-shadow: 0 4px 20px rgba(255, 213, 79, 0.3);
                                            width: 100%;
                                            justify-content: center;
                                        }

                                        .cta-button:hover {
                                            transform: translateY(-3px);
                                            box-shadow: 0 8px 30px rgba(255, 213, 79, 0.4);
                                            background: #FFCA28;
                                        }

                                        .cta-button .arrow {
                                            transition: transform 0.3s;
                                        }

                                        .cta-button:hover .arrow {
                                            transform: translateX(5px);
                                        }

                                        /* Badge statistiques */
                                        .stats-badge {
                                            display: inline-flex;
                                            align-items: center;
                                            gap: 8px;
                                            background: var(--light-green);
                                            color: var(--dark-green);
                                            padding: 8px 16px;
                                            border-radius: 50px;
                                            font-size: 0.9rem;
                                            font-weight: 600;
                                            margin-top: 20px;
                                        }

                                        /* === MODAL IA === */
                                        .ai-modal {
                                            display: none;
                                            position: fixed;
                                            top: 0;
                                            left: 0;
                                            width: 100%;
                                            height: 100%;
                                            background: rgba(0, 0, 0, 0.8);
                                            backdrop-filter: blur(10px);
                                            z-index: 1000;
                                            opacity: 0;
                                            transition: opacity 0.3s;
                                        }

                                        .ai-modal.active {
                                            display: flex;
                                            opacity: 1;
                                            align-items: center;
                                            justify-content: center;
                                        }

                                        .modal-content {
                                            background: var(--white);
                                            border-radius: 24px;
                                            width: 90%;
                                            max-width: 800px;
                                            max-height: 90vh;
                                            overflow: hidden;
                                            transform: translateY(20px);
                                            animation: slideUp 0.4s forwards;
                                        }

                                        @keyframes slideUp {
                                            to { transform: translateY(0); }
                                        }

                                        /* === PRINT STYLES === */
                                        @media print {
                                            body * {
                                                visibility: hidden;
                                            }
                                            #aiModal, #aiModal * {
                                                visibility: visible;
                                            }
                                            #aiModal {
                                                position: absolute;
                                                left: 0;
                                                top: 0;
                                                width: 100%;
                                                background: white;
                                            }
                                            .modal-content {
                                                box-shadow: none;
                                                width: 100%;
                                                max-width: 100%;
                                                max-height: none;
                                                overflow: visible;
                                            }
                                            .no-print {
                                                display: none !important;
                                            }
                                            .calendar-print {
                                                display: grid;
                                                grid-template-columns: 1fr 1fr;
                                                gap: 20px;
                                            }
                                        }

                                        /* === RESPONSIVE === */
                                        @media (max-width: 1024px) {
                                            .banner-content {
                                                grid-template-columns: 1fr;
                                                padding: 40px;
                                            }

                                            .banner-text h1 {
                                                font-size: 2.5rem;
                                            }
                                        }

                                        @media (max-width: 768px) {
                                            .features-grid {
                                                grid-template-columns: 1fr;
                                            }

                                            .banner-content {
                                                padding: 30px 20px;
                                            }

                                            .banner-text h1 {
                                                font-size: 2rem;
                                            }
                                        }
                                    `}</style>

                                    {/* BANNIÈRE IA COMPLÈTE */}
                                    <section className='ai-banner'>
                                        <div className='banner-content'>
                                            {/* Partie gauche : Texte et features */}
                                            <div className='banner-text'>
                                                <div className='ai-badge'>
                                                    <div className='pulse'></div>
                                                    <span>{t.ai.badge}</span>
                                                </div>

                                                <h1>{t.ai.title}</h1>

                                                <p>{t.ai.subtitle}</p>

                                                <div className='features-grid'>
                                                    <div className='feature'>
                                                        <div className='feature-icon'>A</div>
                                                        <span>{t.ai.feat_1}</span>
                                                    </div>
                                                    <div className='feature'>
                                                        <div className='feature-icon'>Q</div>
                                                        <span>{t.ai.feat_2}</span>
                                                    </div>
                                                    <div className='feature'>
                                                        <div className='feature-icon'>M</div>
                                                        <span>{t.ai.feat_3}</span>
                                                    </div>
                                                    <div className='feature'>
                                                        <div className='feature-icon'>D</div>
                                                        <span>100% Free</span>
                                                    </div>
                                                </div>

                                                {/* COUNT REMOVED FROM VIEW AS REQUESTED BUT KEPT IN TRANSLATIONS AS BACKUP */}
                                            </div>

                                            {/* Partie droite : Carte interactive */}
                                            <div className='banner-card'>
                                                <div className='card-header'>
                                                    <div className='card-icon'>IA</div>
                                                    <div className='card-content'>
                                                        <h3>{t.ai.btn_start}</h3>
                                                        <p>5 min process</p>
                                                    </div>
                                                </div>

                                                <button id='startAIJourney' className='cta-button'>
                                                    <span>{t.ai.btn_start}</span>
                                                    <span className='arrow'>→</span>
                                                </button>

                                                <div
                                                    style={{
                                                        textAlign: 'center',
                                                        marginTop: '20px',
                                                        color: 'var(--text-light)',
                                                        fontSize: '0.9rem'
                                                    }}>
                                                    <p>{t.ai.footer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </section>

                                    {/* MODAL DE DÉMARRAGE IA */}
                                    <div id='aiModal' className='ai-modal'>
                                        <div className='modal-content'>{/* Contenu injecté par JavaScript */}</div>
                                    </div>
                                </div>
                                {/* --- AI CALENDAR INTEGRATION REPLACEMENT END --- */}
                            </div>
                        </div>
                        <div className='col-span-4 flex flex-col gap-8'>
                            {/* REPLACED WITH ADVANCED WEATHER WIDGET (FULL INTEGRATION) */}
                            <WeatherWidgetUnified />

                            <div className='relative space-y-6 overflow-hidden rounded-[3rem] bg-[#1a2e21] p-10 text-white'>
                                <div className='absolute top-0 right-0 rounded-full bg-[#4CAF50] p-20 opacity-10 blur-3xl'></div>
                                <h4 className='flex items-center gap-3 text-xl font-[1000] tracking-tighter uppercase'>
                                    <HelpCircle className='text-[#4CAF50]' /> EUDR COMPLIANCE
                                </h4>
                                <p className='text-xs leading-relaxed font-medium text-white/60'>
                                    Use Geofencing to prove your harvest origin and avoid EU export penalties.
                                </p>
                                <div className='space-y-4 border-t border-white/10 pt-4'>
                                    {/* MODIFICATION : ACTIVATION DU BOUTON GEOFENCING */}
                                    <button
                                        onClick={() => setShowGeofencingPopup(true)}
                                        className='w-full rounded-xl bg-[#4CAF50] py-3 text-[10px] font-black tracking-[0.3em] text-white uppercase shadow-lg'>
                                        {t.alert.discover_geo}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mt-12 flex w-full flex-col overflow-hidden rounded-[3rem] bg-slate-900 text-white md:flex-row'>
                        {/* GEOFENCING ROADMAP POPUP */}
                        {showGeofencingPopup && (
                            <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md'>
                                <div className='relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-12 shadow-2xl'>
                                    <button
                                        onClick={() => setShowGeofencingPopup(false)}
                                        className='absolute top-6 right-6 rounded-full bg-gray-100 p-2 transition hover:bg-red-500 hover:text-white'>
                                        <X size={24} />
                                    </button>

                                    <div className='mb-12 flex flex-col items-center'>
                                        <div className='mb-4 rounded-2xl bg-[#1a2e21] p-4 text-[#4CAF50]'>
                                            <Satellite size={48} />
                                        </div>
                                        <h2 className='mb-2 text-center text-4xl font-[1000] text-slate-900 uppercase'>
                                            GEOFENCING & EUDR COMPLIANCE
                                        </h2>
                                        <p className='max-w-xl text-center font-medium text-gray-500'>
                                            The European Union Deforestation Regulation (EUDR) requires all coffee and
                                            soy exports to be traceable to a specific plot of land. Here is your roadmap
                                            to compliance.
                                        </p>
                                    </div>

                                    <div className='relative grid grid-cols-3 gap-8'>
                                        {/* Connecting Line */}
                                        <div className='absolute top-12 left-0 -z-10 h-1 w-full bg-gray-100'></div>

                                        <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl transition duration-300 hover:-translate-y-2'>
                                            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-black text-blue-600'>
                                                1
                                            </div>
                                            <h4 className='mb-2 text-xl font-black text-slate-800'>MAP YOUR LAND</h4>
                                            <p className='text-sm leading-relaxed text-gray-500'>
                                                Use our mobile app to walk the perimeter of your farm. The GPS points
                                                create a digital polygon (Geofence) of your production area.
                                            </p>
                                            <div className='mt-4 flex items-center gap-2 text-xs font-bold text-blue-600'>
                                                <Map size={16} /> Accurate to 1 meter
                                            </div>
                                        </div>

                                        <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl transition duration-300 hover:-translate-y-2'>
                                            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-xl font-black text-orange-600'>
                                                2
                                            </div>
                                            <h4 className='mb-2 text-xl font-black text-slate-800'>
                                                SATELLITE VERIFICATION
                                            </h4>
                                            <p className='text-sm leading-relaxed text-gray-500'>
                                                Our system cross-references your polygon with historical satellite
                                                imagery (2020-Present) to prove no deforestation occurred.
                                            </p>
                                            <div className='mt-4 flex items-center gap-2 text-xs font-bold text-orange-600'>
                                                <Satellite size={16} /> Sentinel-2 Data
                                            </div>
                                        </div>

                                        <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl transition duration-300 hover:-translate-y-2'>
                                            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-xl font-black text-green-600'>
                                                3
                                            </div>
                                            <h4 className='mb-2 text-xl font-black text-slate-800'>EXPORT PASSPORT</h4>
                                            <p className='text-sm leading-relaxed text-gray-500'>
                                                Receive a digital QR code for every shipment. Buyers scan it to see the
                                                farm location and deforestation-free certificate instantly.
                                            </p>
                                            <div className='mt-4 flex items-center gap-2 text-xs font-bold text-green-600'>
                                                <FileCheck size={16} /> Ready for Export
                                            </div>
                                        </div>
                                    </div>

                                    <div className='mt-12 flex items-center justify-between rounded-3xl border border-slate-100 bg-slate-50 p-8'>
                                        <div>
                                            <h5 className='text-lg font-black text-slate-900'>
                                                READY TO SECURE YOUR EXPORTS?
                                            </h5>
                                            <p className='text-sm text-gray-500'>
                                                Early adopters get a +5% premium on coffee prices.
                                            </p>
                                        </div>
                                        <button className='rounded-xl bg-[#4CAF50] px-8 py-4 font-black tracking-widest text-white uppercase shadow-lg shadow-green-200 transition hover:bg-green-600'>
                                            START MAPPING NOW
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* MODIFIED: Added hover effect for popup simulation */}
                        <div className='flex flex-1 flex-col justify-center p-12 transition-all duration-300 hover:bg-slate-800 hover:shadow-2xl'>
                            <h3 className='mb-4 text-4xl font-[1000] tracking-tighter uppercase'>
                                Geofencing & <br />
                                <span className='text-[#4CAF50]'>Credit Score</span>
                            </h3>
                            <p className='mb-8 max-w-md text-sm leading-relaxed text-gray-400'>
                                Leverage satellite data to prove your land history and unlock better financing rates
                                with our partner banks.
                            </p>
                            <button
                                onClick={() => setShowGeofencingPopup(true)}
                                className='w-fit rounded-xl bg-white px-8 py-4 text-xs font-black tracking-widest text-slate-900 uppercase transition hover:bg-[#4CAF50] hover:text-white'>
                                {t.alert.discover_tools}
                            </button>
                        </div>
                        <div className='relative h-64 flex-1 md:h-auto'>
                            <img
                                src='https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1000&auto=format&fit=crop'
                                alt='Geofencing Tech'
                                className='absolute inset-0 h-full w-full object-cover'
                            />
                            <div className='absolute inset-0 bg-linear-to-r from-slate-900 to-transparent'></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT US SECTION */}
            <section id='contact-section' className='bg-white py-20'>
                <div className='mx-auto max-w-360 px-6 text-center'>
                    <h2 className='mb-6 text-4xl font-[1000] text-[#1a2e21] uppercase'>Contact Us</h2>
                    <p className='mb-8 text-gray-500'>
                        Need a specific quote or have questions? Our team is ready to help.
                    </p>
                    <form className='mx-auto max-w-lg space-y-4' onSubmit={handleContactSubmit}>
                        <input
                            type='email'
                            placeholder='Your Email'
                            className='w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#4CAF50]'
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            required
                        />
                        <textarea
                            placeholder='Your Message'
                            rows={4}
                            className='w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#4CAF50]'
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            required></textarea>
                        <button
                            type='submit'
                            className='w-full rounded-xl bg-[#1a2e21] py-4 text-white hover:bg-[#4CAF50]'>
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            {/* FOOTER */}
            <Footer t={t} />

            {/* FLOATING ACTION BUTTONS - ACTIVATED MESSAGING & ALERTS */}
            <div className='fixed right-10 bottom-10 z-200 flex flex-col gap-4'>
                {/* MESSAGING SYSTEM */}
                <div className='relative'>
                    {showBubbleHelp && (
                        <div className='animate-in slide-in-from-right-4 absolute right-20 bottom-0 w-72 rounded-xl bg-white p-4 shadow-2xl'>
                            <h5 className='mb-2 font-bold text-slate-800'>How can we assist your harvest today?</h5>
                            <form onSubmit={handleHelpSubmit}>
                                <textarea
                                    value={helpMessage}
                                    onChange={(e) => setHelpMessage(e.target.value)}
                                    placeholder='Type your message...'
                                    className='mb-2 w-full rounded-lg border bg-gray-50 p-2 text-xs focus:border-[#4CAF50] focus:outline-none'
                                    rows={3}
                                />
                                <button
                                    type='submit'
                                    className='flex w-full items-center justify-center gap-2 rounded-lg bg-[#4CAF50] py-2 text-xs font-bold text-white hover:bg-green-600'>
                                    <Send size={12} /> SEND MESSAGE
                                </button>
                            </form>
                        </div>
                    )}
                    <button
                        onClick={() => setShowBubbleHelp(!showBubbleHelp)}
                        className='group flex h-16 w-16 items-center justify-center rounded-4xl bg-[#4CAF50] text-white shadow-2xl shadow-[#4CAF50]/40 transition-all hover:scale-110 active:scale-95'>
                        <HelpCircle size={32} />
                    </button>
                </div>

                {/* ALERT REPORTING SYSTEM */}
                <div className='relative'>
                    {showBubbleAlert && (
                        <div className='animate-in slide-in-from-right-4 absolute right-20 bottom-0 w-72 rounded-xl border-2 border-red-100 bg-white p-4 shadow-2xl'>
                            <h5 className='mb-2 flex items-center gap-2 font-bold text-red-600'>
                                <AlertTriangle size={16} /> Report an urgent sanitary or price alert immediately.
                            </h5>
                            <form onSubmit={handleAlertSubmit}>
                                <select className='mb-2 w-full rounded-lg border bg-red-50 p-2 text-xs text-slate-700'>
                                    <option>Select Alert Type</option>
                                    <option>Pest Outbreak</option>
                                    <option>Price Gouging</option>
                                    <option>Logistics Failure</option>
                                </select>
                                <textarea
                                    value={alertReport}
                                    onChange={(e) => setAlertReport(e.target.value)}
                                    placeholder='Describe the incident...'
                                    className='mb-2 w-full rounded-lg border bg-gray-50 p-2 text-xs focus:border-red-500 focus:outline-none'
                                    rows={3}
                                />
                                <button
                                    type='submit'
                                    className='flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 py-2 text-xs font-bold text-white hover:bg-red-700'>
                                    REPORT IMMEDIATELY
                                </button>
                            </form>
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
};

export default AgroMarketplace;
