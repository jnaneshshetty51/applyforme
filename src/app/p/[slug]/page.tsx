import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Globe, Mail, Linkedin, Twitter, Sparkles, BrainCircuit, ArrowRight } from "lucide-react";
import Link from "next/link";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export default async function PublicPortfolio({ params }: PageProps) {
    const { slug } = await params;

    const portfolio = await prisma.portfolio.findUnique({
        where: { slug, published: true },
        include: { user: true }
    });

    if (!portfolio) notFound();

    const highlights = JSON.parse(portfolio.sections || '[]');

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-primary/30">
            {/* Minimal Navigation */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-neutral-950/50 backdrop-blur-xl">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="font-black text-xl tracking-tighter flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">T</div>
                        {portfolio.user.name?.split(' ')[0]}
                    </div>
                    <Link href="#contact">
                        <Button className="rounded-full bg-white text-black hover:bg-neutral-200 font-bold px-6">
                            Work with me
                        </Button>
                    </Link>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-6 pt-32 pb-20 space-y-32">
                {/* Hero Section */}
                <section className="space-y-8 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest text-primary">
                        <Sparkles className="w-3 h-3" />
                        Available for new opportunities
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9]">
                        {portfolio.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-400 font-medium leading-relaxed italic">
                        &quot;{portfolio.bio}&quot;
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <div className="flex items-center gap-6 text-neutral-500 font-bold">
                            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Linkedin className="w-5 h-5" /> LinkedIn
                            </span>
                            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Twitter className="w-5 h-5" /> Twitter
                            </span>
                            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Mail className="w-5 h-5" /> Email
                            </span>
                        </div>
                    </div>
                </section>

                {/* Highlights Grid */}
                <section className="space-y-12">
                    <h2 className="text-xs font-black uppercase tracking-widest text-neutral-500 flex items-center gap-3">
                        <div className="h-px w-8 bg-neutral-800" />
                        Key Achievements
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {highlights.map((h: any, i: number) => (
                            <div key={i} className="group p-8 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-primary/20 transition-all">
                                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{h.title}</h3>
                                <p className="text-neutral-400 font-medium leading-relaxed">{h.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Automation Banner */}
                <section className="p-12 rounded-[2rem] bg-primary relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-24 -mr-20 -mt-20 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-4 text-center md:text-left">
                            <h2 className="text-4xl font-black text-white leading-tight">
                                Built with TopClass AI ⚡️
                            </h2>
                            <p className="text-primary-foreground/80 font-bold text-lg">
                                This portfolio was generated in 3 seconds from career data.
                            </p>
                        </div>
                        <Link href="/">
                            <Button className="h-16 px-10 text-xl font-black bg-white text-primary hover:bg-neutral-100 rounded-2xl shadow-2xl">
                                Create Your Own Portfolio
                                <ArrowRight className="w-6 h-6 ml-3" />
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="border-t border-white/5 py-12">
                <div className="max-w-5xl mx-auto px-6 text-center text-neutral-600 text-sm font-bold">
                    © 2026 {portfolio.user.name} • Built autonomously with TopClass ApplyAI
                </div>
            </footer>
        </div>
    );
}
