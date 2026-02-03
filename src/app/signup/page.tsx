'use client';

import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { register } from "@/app/actions/auth";
import { redirect } from "next/navigation";

export default function Signup() {
    const [errorMessage, dispatch, isPending] = useActionState(register, undefined);

    // Quick hack to handle success redirect on client for now, or assume user will login manually
    // In a real app we'd likely use useEffect to watch state or handle it differently
    useEffect(() => {
        if (errorMessage === 'Success') {
            // Redirect to login page on success
            if (typeof window !== 'undefined') {
                window.location.href = '/login?registered=true';
            }
        }
    }, [errorMessage]);

    return (
        <PublicLayout>
            <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-background via-muted/50 to-background relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px]" />
                </div>

                <Card className="w-full max-w-md p-8 md:p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-primary/10 backdrop-blur-xl bg-card/80 rounded-[2.5rem] relative z-10">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20 transform rotate-6 hover:rotate-0 transition-transform duration-300">
                            <span className="text-white text-3xl font-black">A</span>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">Join the Hunt</h1>
                        <p className="text-muted-foreground mt-2 font-medium">Automate your career growth</p>
                    </div>

                    {errorMessage === 'Success' ? (
                        <div className="text-center p-8 space-y-4">
                            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-black">Account Initialized</h2>
                            <p className="text-muted-foreground font-medium">Securely redirecting to your access point...</p>
                        </div>
                    ) : (
                        <form action={dispatch} className="space-y-5">
                            <div className="space-y-2">
                                <Input label="Full Name" name="name" placeholder="John Doe" required className="h-14 bg-background/50 border-primary/5 focus:border-primary/40 focus:ring-primary/10 rounded-2xl px-5" />
                            </div>
                            <div className="space-y-2">
                                <Input label="Email Address" name="email" type="email" placeholder="name@example.com" required className="h-14 bg-background/50 border-primary/5 focus:border-primary/40 focus:ring-primary/10 rounded-2xl px-5" />
                            </div>
                            <div className="space-y-2 relative">
                                <Input label="Secure Password" name="password" type="password" placeholder="••••••••" required minLength={6} className="h-14 bg-background/50 border-primary/5 focus:border-primary/40 focus:ring-primary/10 rounded-2xl px-5" />
                                <p className="text-[10px] text-muted-foreground/60 font-black uppercase tracking-wider mt-1 px-1">Min. 6 characters required</p>
                            </div>

                            {errorMessage && (
                                <div className="text-sm font-bold text-red-600 bg-red-600/5 p-4 rounded-2xl border border-red-600/10 animate-in fade-in slide-in-from-top-2 duration-300">
                                    {errorMessage}
                                </div>
                            )}

                            <Button className="w-full h-14 text-lg font-black bg-primary text-white shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all rounded-2xl mt-4" isLoading={isPending}>
                                Create Account
                            </Button>
                        </form>
                    )}

                    <div className="mt-10 text-center text-sm font-medium text-muted-foreground">
                        Already in the system? <Link href="/login" className="text-primary font-black hover:underline underline-offset-4 decoration-2">Access Key</Link>
                    </div>
                </Card>
            </div>
        </PublicLayout>
    );
}
