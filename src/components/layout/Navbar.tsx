import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
    return (
        <nav className="h-16 border-b border-border bg-white/80 backdrop-blur-md sticky top-0 z-50 flex items-center">
            <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl text-primary tracking-tight">
                    ApplyForMe
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/how-it-works" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">How it Works</Link>
                    <Link href="/pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost" size="sm">Log In</Button>
                    </Link>
                    <Link href="/signup">
                        <Button size="sm">Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
