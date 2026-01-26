'use client';

import React from 'react';

// Assurez-vous que ce chemin correspond à votre fichier sidebar modifié précédemment
import { AppSidebar } from '@/registry/new-york-v4/blocks/sidebar-07/components/app-sidebar';
import { SidebarProvider, SidebarTrigger } from '@/registry/new-york-v4/ui/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            {/* C'est ici que s'affiche la barre latérale noire */}
            <AppSidebar />

            {/* Zone principale du contenu */}
            <main className='relative min-h-screen w-full bg-gray-50/50'>
                <div className='sticky top-0 z-20 p-2'>
                    <SidebarTrigger />
                </div>
                {children}
            </main>
        </SidebarProvider>
    );
}
