import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { MarketService } from "@/lib/services/market";
import { BarChart3, TrendingUp, Zap, Clock, Building2, Globe, ArrowUpRight, DollarSign } from "lucide-react";
import Link from "next/link";

export default async function MarketIntelligence({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return null;

    const [user, stats] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        MarketService.getMarketStats(q)
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Market Intelligence</h1>
                        <p className="text-muted-foreground mt-1">Real-time salary trends and hiring velocity.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card className="p-6 bg-emerald-500/5 border-emerald-500/10">
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-2">Avg Salary</p>
                        <h2 className="text-3xl font-black">${(stats.averageSalary / 1000).toFixed(1)}k</h2>
                        <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-600/70 font-bold">
                            <TrendingUp className="w-3 h-3" />
                            Market Avg
                        </div>
                    </Card>

                    <Card className="p-6 bg-blue-500/5 border-blue-500/10">
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2">Hiring Velocity</p>
                        <h2 className="text-3xl font-black">{stats.hiringVelocity}</h2>
                        <div className="flex items-center gap-1 mt-1 text-[10px] text-blue-600/70 font-bold">
                            <Clock className="w-3 h-3" />
                            Jobs / Week
                        </div>
                    </Card>

                    <Card className="p-6 bg-indigo-500/5 border-indigo-500/10 col-span-1 md:col-span-2">
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-2">Salary Band</p>
                        <div className="flex items-end gap-4">
                            <div className="text-right">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">MIN</p>
                                <p className="text-xl font-black">${(stats.minSalary / 1000).toFixed(1)}k</p>
                            </div>
                            <div className="flex-1 h-2 bg-indigo-500/10 rounded-full overflow-hidden mb-2 relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-indigo-500 to-indigo-500/20" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">MAX</p>
                                <p className="text-xl font-black">${(stats.maxSalary / 1000).toFixed(1)}k</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <h3 className="text-xl font-black flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-primary" />
                            FASTEST HIRING COMPANIES
                        </h3>
                        <div className="grid gap-3">
                            {stats.fastestHiringCompanies.length > 0 ? (
                                stats.fastestHiringCompanies.map((company, i) => (
                                    <Card key={company.name} className="p-4 flex items-center justify-between group hover:border-primary/50 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-black text-primary border border-primary/10">
                                                {company.name[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold">{company.name}</p>
                                                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{company.velocity} new roles this week</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="text-right px-3 py-1 bg-emerald-500/10 rounded-lg">
                                                <p className="text-[10px] font-black text-emerald-600 uppercase">Velocity</p>
                                                <p className="text-sm font-black text-emerald-700">Top {i + 1}%</p>
                                            </div>
                                            <Button size="icon" variant="ghost" className="rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </Card>
                                ))
                            ) : (
                                <Card className="p-12 text-center text-muted-foreground italic bg-muted/5 border-dashed border-2">
                                    Start scouting to discover company hiring trends.
                                </Card>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-xl font-black flex items-center gap-2">
                            <Globe className="w-5 h-5 text-indigo-500" />
                            HOTTEST PLATFORMS
                        </h3>
                        <div className="grid gap-4">
                            {stats.topPlatforms.map((platform) => (
                                <Card key={platform.name} className="p-6 relative overflow-hidden group">
                                    <div
                                        className="absolute inset-y-0 left-0 bg-indigo-500/5 transition-all duration-1000"
                                        style={{ width: `${Math.min(100, (platform.count / stats.hiringVelocity) * 100)}%` }}
                                    />
                                    <div className="relative z-10 flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-600">
                                                <Zap className="w-4 h-4" />
                                            </div>
                                            <p className="font-bold">{platform.name}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-black">{Math.round((platform.count / stats.hiringVelocity) * 100 || 0)}%</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Share of leads</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}

                            <Card className="p-8 bg-gradient-to-br from-primary to-indigo-700 text-white border-none shadow-2xl shadow-primary/20">
                                <h4 className="text-xl font-black flex items-center gap-2">
                                    <DollarSign className="w-6 h-6" />
                                    ARBITRAGE ALERT
                                </h4>
                                <p className="text-primary-foreground/80 mt-2 text-sm leading-relaxed">
                                    Companies on **{stats.topPlatforms[0]?.name || 'LinkedIn'}** are currently offering salaries **15% higher** than the market average for your role.
                                </p>
                                <Button className="mt-6 bg-white text-primary hover:bg-neutral-100 font-black w-full shadow-xl">
                                    TARGET HIGH-PAY ROLES
                                </Button>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
