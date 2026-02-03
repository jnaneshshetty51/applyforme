import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { Brain, Globe, Eye, Palette, Check, ExternalLink, Sparkles, Loader2 } from "lucide-react";
import Link from "next/link";
import { generatePortfolioAction, togglePortfolioPublishedAction, updatePortfolioThemeAction } from "@/app/actions/portfolio";
import { Badge } from "@/components/ui/Badge";

export default async function PortfolioManagement() {
    const session = await auth();
    const userId = session?.user?.id;

    const [user, portfolio] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.portfolio.findUnique({ where: { userId } })
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="max-w-4xl mx-auto space-y-10 py-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">Personal Portfolio</h1>
                        <p className="text-muted-foreground font-medium mt-1">Showcase your career highlights instantly.</p>
                    </div>
                    {portfolio && (
                        <Badge variant={portfolio.published ? "success" : "secondary"} className="uppercase font-black tracking-widest px-4 py-1.5 rounded-full">
                            {portfolio.published ? "Live" : "Draft"}
                        </Badge>
                    )}
                </div>

                {!portfolio ? (
                    <Card className="p-16 border-dashed border-2 border-primary/20 bg-primary/[0.02] flex flex-col items-center text-center gap-8">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary shadow-inner">
                            <Brain className="w-12 h-12" />
                        </div>
                        <div className="max-w-md space-y-3">
                            <h2 className="text-3xl font-black">Ready to go Live?</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                We&apos;ll analyze your resumes and top applications to build a high-performance portfolio site for you in seconds.
                            </p>
                        </div>
                        <form action={generatePortfolioAction}>
                            <Button className="h-16 px-10 text-xl font-black rounded-3xl shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
                                <Sparkles className="w-6 h-6 mr-3" />
                                Generate My Portfolio
                            </Button>
                        </form>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-8">
                            {/* Preview Card */}
                            <Card className="overflow-hidden border-primary/5 shadow-2xl shadow-primary/5">
                                <div className="p-8 border-b border-primary/5 bg-gradient-to-br from-primary/[0.03] to-transparent">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Live Theme: {portfolio.theme}</p>
                                            <h3 className="text-2xl font-black italic">&quot;{portfolio.title}&quot;</h3>
                                        </div>
                                        <Link href={`/p/${portfolio.slug}`} target="_blank">
                                            <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2">
                                                <Eye className="w-4 h-4" />
                                                Live Preview
                                            </Button>
                                        </Link>
                                    </div>
                                    <p className="text-muted-foreground mt-2 text-sm">
                                        Your public portfolio is live at: <Link href={`/p/${portfolio.slug}`} target="_blank" className="text-primary hover:underline underline-offset-4">applyfor.me/p/{portfolio.slug}</Link>
                                    </p>
                                    <p className="text-muted-foreground font-medium leading-relaxed italic mt-4">
                                        &quot;{portfolio.bio}&quot;
                                    </p>
                                </div>
                                <div className="p-8 space-y-6">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Resume Highlights</h4>
                                    <div className="grid grid-cols-1 gap-4">
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {JSON.parse(portfolio.sections || '[]').map((section: any, i: number) => (
                                            <div key={i} className="p-4 bg-muted/30 rounded-2xl border border-primary/5">
                                                <p className="font-bold text-sm text-primary mb-1">{section.title}</p>
                                                <p className="text-xs text-muted-foreground font-medium leading-relaxed">{section.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Card>

                            <div className="flex gap-4">
                                <form action={async () => { "use server"; await generatePortfolioAction(); }} className="flex-1">
                                    <Button variant="outline" className="w-full h-14 rounded-2xl font-black text-primary border-primary/10 hover:bg-primary/5">
                                        <Brain className="w-5 h-5 mr-3" />
                                        Regenerate Content
                                    </Button>
                                </form>
                                <form action={async () => { "use server"; await togglePortfolioPublishedAction(!portfolio.published); }} className="flex-1">
                                    <Button className={`w-full h-14 rounded-2xl font-black shadow-xl \${portfolio.published ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20'}`}>
                                        <Globe className="w-5 h-5 mr-3" />
                                        {portfolio.published ? "Unpublish Site" : "Publish to Web"}
                                    </Button>
                                </form>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <Card className="p-8 border-primary/5 shadow-xl shadow-primary/5 h-fit sticky top-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <Palette className="w-5 h-5 text-primary" />
                                    <h3 className="font-black text-lg">Theme System</h3>
                                </div>

                                <div className="space-y-3">
                                    {['modern', 'minimal', 'dark', 'visionary'].map((t) => (
                                        <form key={t} action={async () => { "use server"; await updatePortfolioThemeAction(t); }}>
                                            <button
                                                className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all \${portfolio.theme === t ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' : 'border-transparent hover:bg-muted/50'}`}
                                            >
                                                <span className="font-black capitalize">{t}</span>
                                                {portfolio.theme === t && <Check className="w-4 h-4 text-primary" />}
                                            </button>
                                        </form>
                                    ))}
                                </div>

                                <div className="mt-8 pt-8 border-t border-primary/5">
                                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">
                                        <Globe className="w-4 h-4" />
                                        Public Link
                                    </div>
                                    <div className="p-4 bg-muted/50 rounded-2xl font-mono text-[10px] break-all border border-primary/5 group relative overflow-hidden">
                                        topclass.ai/p/{portfolio.slug}
                                        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-muted/50 to-transparent flex items-center justify-center">
                                            <ExternalLink className="w-3 h-3 text-muted-foreground" />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                )
                }
            </div >
        </DashboardLayout >
    );
}
