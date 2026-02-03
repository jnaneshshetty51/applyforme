import React from 'react';
import { Navbar } from './Navbar';

interface PublicLayoutProps {
    children: React.ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 flex flex-col">
                {children}
            </main>
            <footer className="border-t border-border py-8 mt-auto bg-secondary/30">
                <div className="w-full max-w-7xl mx-auto px-6">
                    <p className="text-sm text-muted-foreground text-center">© {new Date().getFullYear()} ApplyForMe Inc.</p>
                </div>
            </footer>
        </div>
    );
}
