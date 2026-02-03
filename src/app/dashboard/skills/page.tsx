import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { SkillService } from "@/lib/services/skills";
import { TrendingUp, Target, Brain, ArrowUpRight, BookOpen, GraduationCap, Zap, Sparkles } from "lucide-react";
import Link from "next/link";

export default async function SkillLab() {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return null;

    const [user, gaps, stats] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        SkillService.getSkillGaps(userId),
        SkillService.getMatchingStats(userId)
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Skill Lab</h1>
                        <p className="text-muted-foreground mt-1">AI-driven professional growth and gap analysis.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="p-6 bg-primary/5 border-primary/10 overflow-hidden relative group">
                        <TrendingUp className="absolute -right-4 -bottom-4 w-32 h-32 text-primary/10 group-hover:scale-110 transition-transform" />
                        <div className="relative z-10">
                            <p className="text-sm font-bold text-primary uppercase tracking-widest">Avg Match Score</p>
                            <h2 className="text-4xl font-black mt-2">{stats.averageMatch}%</h2>
                            <p className="text-xs text-muted-foreground mt-1">Based on {stats.totalApps} applications</p>
                        </div>
                    </Card>

                    <Card className="p-6 bg-emerald-500/5 border-emerald-500/10 overflow-hidden relative group">
                        <Target className="absolute -right-4 -bottom-4 w-32 h-32 text-emerald-500/10 group-hover:scale-110 transition-transform" />
                        <div className="relative z-10">
                            <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Growth Potential</p>
                            <h2 className="text-4xl font-black mt-2">+{100 - stats.averageMatch}%</h2>
                            <p className="text-xs text-muted-foreground mt-1">Pathway to 100% matches</p>
                        </div>
                    </Card>

                    <Card className="p-6 bg-indigo-500/5 border-indigo-500/10 overflow-hidden relative group">
                        <Brain className="absolute -right-4 -bottom-4 w-32 h-32 text-indigo-500/10 group-hover:scale-110 transition-transform" />
                        <div className="relative z-10">
                            <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest">Top Hurdles</p>
                            <h2 className="text-4xl font-black mt-2">{gaps.length}</h2>
                            <p className="text-xs text-muted-foreground mt-1">Critical skills missing</p>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-black mb-1 flex items-center gap-2">
                                <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                                TOP 2 SKILL GAPS
                            </h3>
                            <p className="text-sm text-muted-foreground">Acquiring these will have the highest impact on your match scores.</p>
                        </div>

                        {gaps.length > 0 ? (
                            <div className="grid gap-4">
                                {gaps.slice(0, 2).map((gap, i) => (
                                    <Card key={gap.name} className="p-6 hover:border-primary/50 transition-all group overflow-hidden relative">
                                        <div className="absolute top-0 right-0 p-4 bg-primary/5 rounded-bl-3xl font-black text-2xl text-primary/20">
                                            #{i + 1}
                                        </div>
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-3 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                                    <BookOpen className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-xl font-black capitalize">{gap.name}</h4>
                                                    <p className="text-sm text-muted-foreground">Missing in {gap.count} of your target jobs</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 pt-4 border-t border-dashed">
                                                <div className="flex-1">
                                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Estimated Score Bump</p>
                                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-emerald-500 transition-all duration-1000"
                                                            style={{ width: `${Math.min(100, (gap.impact / 500) * 100)}%` }}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-2xl font-black text-emerald-600">+{Math.round(gap.impact / 10)}%</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <Card className="p-12 text-center bg-muted/5 border-2 border-dashed">
                                <p className="text-muted-foreground font-medium italic">Apply to more jobs to unlock personalized gap analysis.</p>
                            </Card>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-black mb-1 flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-indigo-500" />
                                RECOMMENDED LABS
                            </h3>
                            <p className="text-sm text-muted-foreground">Shortcuts to closing your priority skill gaps.</p>
                        </div>

                        <div className="grid gap-3">
                            {gaps.slice(0, 3).map((gap) => (
                                <Card key={`rec-${gap.name}`} className="p-4 flex items-center justify-between group hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black capitalize">{gap.name} Fundamentals</p>
                                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">AI-Curated Internal Lab • 1 hr</p>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="ghost" className="text-indigo-600 font-bold group-hover:bg-indigo-500 group-hover:text-white">
                                        Start
                                    </Button>
                                </Card>
                            ))}
                        </div>

                        <Card className="p-6 bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-none overflow-hidden relative">
                            <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-white/10 rotate-12" />
                            <h4 className="text-lg font-black italic">Ghost Learning™</h4>
                            <p className="text-indigo-100 text-sm mt-1 leading-relaxed">
                                Our agent can automatically update your resume bullets to highlight relevant sub-skills discovered in your matching results.
                            </p>
                            <Button className="mt-4 bg-white text-indigo-950 hover:bg-indigo-100 font-black w-full shadow-lg">
                                ENABLE RESUME AUTOPILOT
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
