'use client';

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useActionState, useState } from "react";
import { authenticate, mockAuthenticate } from "@/app/actions/auth";

export default function Login() {
    const [errorMessage, dispatch, isPending] = useActionState(authenticate, undefined);
    const [mockError, setMockError] = useState<string | null>(null);

    const handleMockLogin = async () => {
        setMockError(null);
        const result = await mockAuthenticate();
        if (result && typeof result === 'string') {
            setMockError(result);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Branding (Hidden on mobile) */}
            <div className="hidden lg:flex flex-col relative bg-[#0A0A0B] text-white p-12 overflow-hidden justify-between">
                {/* Background Effects */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-blue-600/20 rounded-full blur-[150px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[150px]" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                </div>

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 w-fit">
                        <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/10">
                            <span className="font-bold text-xl">A</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight">ApplyForMe</span>
                    </Link>
                </div>

                <div className="relative z-10 max-w-lg">
                    <h2 className="text-5xl font-bold tracking-tight mb-6 leading-tight">
                        Automate your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">career growth</span>
                        .
                    </h2>
                    <p className="text-lg text-white/60 leading-relaxed mb-8">
                        Join thousands of candidates using our autonomous agent to scout, match, and apply for their dream jobs 24/7.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/5">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            </div>
                            <div>
                                <p className="font-medium">Job #482 Applied</p>
                                <p className="text-xs text-white/40">Just now via Auto-Apply</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/5 opacity-60 scale-95 origin-left">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            </div>
                            <div>
                                <p className="font-medium">Scouting 50+ Platforms</p>
                                <p className="text-xs text-white/40">Active search in progress</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 text-xs text-white/30">
                    © 2024 ApplyForMe Inc. All rights reserved.
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex flex-col items-center justify-center p-6 md:p-20 bg-background overflow-y-auto">
                <div className="w-full max-w-sm space-y-8">
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                        <p className="text-muted-foreground mt-2">Enter your credentials to access your dashboard.</p>
                    </div>

                    <form action={dispatch} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                                className="h-12"
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
                                <Link
                                    href="/forgot-password"
                                    className="text-xs font-semibold text-primary hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                className="h-12"
                            />
                        </div>

                        {(errorMessage || mockError) && (
                            <div className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                {errorMessage || mockError}
                            </div>
                        )}

                        <Button
                            className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                            isLoading={isPending}
                        >
                            Sign In
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-muted" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full h-12 border-muted hover:bg-muted/30 hover:text-foreground font-medium transition-all flex items-center justify-center gap-2 group"
                        onClick={handleMockLogin}
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse group-hover:scale-125 transition-transform" />
                        One-Click Demo Access
                    </Button>

                    <Button
                        type="button"
                        variant="ghost"
                        className="w-full h-12 text-muted-foreground hover:text-foreground font-medium transition-all text-xs uppercase tracking-wider"
                        onClick={async () => {
                            const { mockAdminAuthenticate } = await import('@/app/actions/auth');
                            await mockAdminAuthenticate();
                        }}
                    >
                        Secret Admin Access
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="font-semibold text-primary hover:underline underline-offset-4">
                            Sign up for free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
