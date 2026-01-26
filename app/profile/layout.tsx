// app/profile/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AgroSpace - User Profile',
    description: 'User profile and dashboard for AgroSpace Ethiopian Marketplace'
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang='en'>
            <body style={{ margin: 0, padding: 0, minHeight: '100vh' }}>{children}</body>
        </html>
    );
}
