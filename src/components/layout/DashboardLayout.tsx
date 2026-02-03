"use client";

import React from 'react';
import { Sidebar } from './Sidebar';

interface DashboardLayoutProps {
    children: React.ReactNode;
    user: {
        name: string;
        credits: number;
    };
}

export function DashboardLayout({ children, user }: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-muted/30">
            <Sidebar user={user} />
            <main className="flex-1 p-8 ml-[260px] overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
