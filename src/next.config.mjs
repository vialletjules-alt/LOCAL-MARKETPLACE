// next.config.mjs (ES Modules - compatible TypeScript/ESLint)
import path from 'path';
import { fileURLToPath } from 'url';

/** @type {import('next').NextConfig} */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
    reactStrictMode: true,

    // Fix l'avertissement Turbopack lockfiles (package-lock.json parent)
    turbopack: {
        root: __dirname // GlobalMarketPlace = répertoire courant
    },

    // Optionnel : configurations courantes Next.js 16
    swcMinify: true,
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production'
    },

    // Bon pour le dev Safari/localhost
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'no-cache, no-store, must-revalidate'
                    }
                ]
            }
        ];
    }
};

export default nextConfig;
