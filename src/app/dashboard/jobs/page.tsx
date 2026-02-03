import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { Sparkles, MapPin, Building2, Search, Plus, Radar, Loader2, Zap } from "lucide-react";
import { AddJobModal } from "@/app/dashboard/jobs/AddJobModal";
import { AutoApplyBanner } from "./AutoApplyBanner";

import { auth } from "@/auth";

export default async function JobBoard({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    const session = await auth();
    const userId = session?.user?.id;

    const [user, jobs] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.job.findMany({
            where: q ? {
                OR: [
                    { title: { contains: q } },
                    { companyName: { contains: q } },
                ]
            } : {},
            orderBy: { createdAt: 'desc' },
            include: {
                applications: true
            }
        })
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Job Board</h1>
                        <p className="text-muted-foreground mt-1">Found {jobs.length} opportunities for you.</p>
                    </div>
                    <AddJobModal />
                </div>

                <AutoApplyBanner
                    initialGhostMode={user.ghostModeActive}
                    initialQuery={user.scoutingQuery || ""}
                    initialFullAuto={user.fullAutoMode}
                    initialMinScore={user.minMatchScore}
                />

                <div className="relative max-w-2xl">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <form>
                        <Input
                            name="q"
                            defaultValue={q}
                            placeholder="Search by title, company, or skills..."
                            className="pl-10 h-12 bg-card border-primary/10 focus:border-primary/40 focus:ring-primary/10 rounded-xl"
                        />
                    </form>
                </div>

                <div className="grid gap-4">
                    {jobs.length > 0 ? (
                        jobs.map((job) => {
                            const application = job.applications[0];
                            const matchScore = application?.matchScore ?? 0;
                            const isSubmitted = application?.status === 'SUBMITTED';
                            const isSubmitting = application?.status === 'SUBMITTING';

                            return (
                                <Card key={job.id} className="p-6 hover:border-primary/50 transition-all group relative overflow-hidden">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                                        <div className="flex gap-5">
                                            <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold text-2xl border border-primary/10 group-hover:scale-105 transition-transform">
                                                {job.companyName[0]}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{job.title}</h3>
                                                    {isSubmitted && <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Applied</Badge>}
                                                </div>
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-muted-foreground">
                                                    <div className="flex items-center gap-1.5 font-medium">
                                                        <Building2 className="w-4 h-4" />
                                                        {job.companyName}
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location || "Remote"}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 mt-4">
                                                    {job.isDiscovered && (
                                                        <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 flex items-center gap-1 py-1">
                                                            <Radar className="w-3 h-3" />
                                                            AI Scout Pick
                                                        </Badge>
                                                    )}
                                                    <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">Full-time</Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                                            <div className={`px-4 py-2 rounded-2xl flex flex-col items-end gap-1 ${matchScore >= 80 ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100' : 'bg-amber-50 dark:bg-amber-500/10 border-amber-100'}`}>
                                                <div className="flex items-center gap-2">
                                                    <Sparkles className={`w-4 h-4 ${matchScore >= 80 ? 'text-emerald-600' : 'text-amber-600'}`} />
                                                    <span className={`text-sm font-bold ${matchScore >= 80 ? 'text-emerald-700' : 'text-amber-700'}`}>{matchScore}% AI Match</span>
                                                </div>
                                                {application?.reasoning && (
                                                    <p className="text-[10px] text-muted-foreground font-medium italic max-w-[200px] text-right truncate">
                                                        "{application.reasoning}"
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex gap-2 w-full md:w-auto">
                                                <Link href={`/dashboard/jobs/${job.id}`} className="flex-1 md:flex-none">
                                                    <Button variant="outline" className="w-full">
                                                        Details
                                                    </Button>
                                                </Link>
                                                {application && !isSubmitted && (
                                                    <form action={async () => { "use server"; const { submitApplicationAction } = await import("@/app/actions/submission"); await submitApplicationAction(application.id); }}>
                                                        <Button
                                                            disabled={isSubmitting}
                                                            className="w-full bg-primary text-white shadow-lg shadow-primary/20"
                                                        >
                                                            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Zap className="w-4 h-4 mr-2" />}
                                                            1-Click Apply
                                                        </Button>
                                                    </form>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            )
                        })
                    ) : (
                        <div className="p-12 text-center py-20 bg-muted/5 border-2 border-dashed rounded-3xl">
                            <h3 className="text-lg font-semibold mb-2">No jobs tracked yet</h3>
                            <p className="text-muted-foreground mb-6">You haven&apos;t saved or applied to any jobs yet. Start by scouting for opportunities.</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
