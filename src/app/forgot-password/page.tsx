'use client';

import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSubmitted(true);
    };

    return (
        <PublicLayout>
            <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-background via-muted/50 to-background relative overflow-hidden">
                {/* ... decorative elements ... */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-accent/10 rounded-full blur-[100px]" />
                </div>

                <Card className="w-full max-w-md p-8 md:p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-primary/10 backdrop-blur-xl bg-card/80 rounded-[2.5rem] relative z-10 transition-all duration-500">
                    {/* Header... */}
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/5">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">Recovery</h1>
                        <p className="text-muted-foreground mt-2 font-medium">Re-establish your connection</p>
                    </div>

                    {isSubmitted ? (
                        <div className="text-center p-8 space-y-6 animate-in fade-in zoom-in duration-300">
                            {/* ... Success state ... */}
                            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto animate-pulse">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-2xl font-black">Link Dispatched</h2>
                                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                    If an account exists for that email, recovery instructions have been sent.
                                </p>
                            </div>
                            <Link href="/login" className="block">
                                <Button className="w-full h-14 text-lg font-black bg-primary text-white shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all rounded-2xl">
                                    Return to Access
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Input label="Email Address" type="email" placeholder="name@example.com" required className="h-14 bg-background/50 border-primary/5 focus:border-primary/40 focus:ring-primary/10 rounded-2xl px-5" />
                            </div>

                            <Button type="submit" className="w-full h-14 text-lg font-black bg-primary text-white shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all rounded-2xl" isLoading={isLoading}>
                                Dispatch Recovery Link
                            </Button>

                            <div className="text-center">
                                <Link href="/login" className="text-sm font-black text-primary hover:underline underline-offset-4 decoration-2">
                                    Back to Access Key
                                </Link>
                            </div>
                        </form>
                    )}
                </Card>
            </div>
        </PublicLayout>
    );
}
