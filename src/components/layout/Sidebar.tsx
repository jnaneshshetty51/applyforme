"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, FileStack, Settings, User as UserIcon, Sparkles, CreditCard, LogOut, Inbox, Globe, BarChart3 } from 'lucide-react';

const navItems = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/jobs', label: 'Job Board', icon: Briefcase },
    { href: '/dashboard/applications', label: 'Applications', icon: Sparkles },
    { href: '/dashboard/inbox', label: 'AI Inbox', icon: Inbox },
    { href: '/dashboard/portfolio', label: 'My Portfolio', icon: Globe },
    { href: '/dashboard/skills', label: 'Skill Lab', icon: Sparkles },
    { href: '/dashboard/market', label: 'Market Intelligence', icon: BarChart3 },
    { href: '/dashboard/resumes', label: 'Resumes', icon: FileStack },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
    user: {
        name: string;
        credits: number;
    };
}

export function Sidebar({ user }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-[260px] border-r border-primary/5 bg-card flex flex-col shadow-xl shadow-primary/[0.02]">
            <div className="h-20 flex items-center px-8 border-b border-primary/5">
                <Link href="/dashboard" className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter text-foreground">Apply<span className="text-primary">AI</span></span>
                </Link>
            </div>

            <nav className="flex-1 flex flex-col gap-1.5 p-6 pt-8">
                <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-3">Main Menu</p>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-bold transition-all duration-200 ${isActive
                                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]'
                                : 'text-muted-foreground hover:bg-primary/5 hover:text-primary'
                                }`}
                        >
                            <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'rotate-0' : 'group-hover:scale-110'}`} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 mt-auto space-y-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/5">
                    <div className="flex items-center justify-between mb-3 text-[10px] font-black uppercase tracking-widest text-primary">
                        Usage Plan
                        <Badge variant="primary">Pro</Badge>
                    </div>
                    <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden mb-2 shadow-inner">
                        <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${(user.credits / 50) * 100}%` }} />
                    </div>
                    <p className="text-[11px] font-bold text-muted-foreground">{user.credits} / 50 AI credits left</p>
                </div>

                <div className="flex items-center gap-3 p-2 bg-muted/30 rounded-2xl border border-primary/5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black text-lg shadow-inner">
                        {user.name?.[0] || 'U'}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold truncate">{user.name || 'User'}</span>
                        <span className="text-[10px] font-medium text-muted-foreground">Pro Member</span>
                    </div>
                    <button className="ml-auto p-2 text-muted-foreground hover:text-rose-500 transition-colors">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </aside>
    );
}

function Badge({ children, variant = "primary" }: { children: React.ReactNode, variant?: "primary" }) {
    return (
        <span className="px-1.5 py-0.5 rounded-md bg-primary text-white text-[9px] font-black tracking-widest uppercase shadow-sm">
            {children}
        </span>
    );
}
