import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Search, Filter, Calendar, ExternalLink, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/Input";

export default async function Applications() {
    const session = await auth();
    const userId = session?.user?.id;

    const [user, applications] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.application.findMany({
            where: { userId },
            include: { job: true },
            orderBy: { createdAt: 'desc' }
        })
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
                        <p className="text-muted-foreground mt-1 text-lg">Tracking {applications.length} active application cycles.</p>
                    </div>
                    <Link href="/dashboard/jobs">
                        <Button className="shadow-lg shadow-primary/20">Find More Jobs</Button>
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input placeholder="Search applications..." className="pl-10 h-11 bg-card border-primary/10 rounded-xl" />
                    </div>
                    <Button variant="outline" className="h-11 rounded-xl">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </Button>
                </div>

                <div className="grid gap-6">
                    {applications.length > 0 ? (
                        applications.map((app) => (
                            <Card key={app.id} className="p-0 overflow-hidden hover:border-primary/40 transition-all group border-primary/5 shadow-lg shadow-primary/5">
                                <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="flex gap-6 items-start">
                                        <div className="w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold text-3xl border border-primary/10 shadow-inner group-hover:scale-105 transition-transform duration-300">
                                            {app.job.companyName[0]}
                                        </div>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-bold text-2xl group-hover:text-primary transition-colors">{app.job.title}</h3>
                                                <Badge variant={app.status === 'APPLIED' ? 'success' : 'primary'} className="uppercase text-[10px] tracking-widest px-2.5 py-0.5 font-black">
                                                    {app.status}
                                                </Badge>
                                            </div>
                                            <p className="text-lg text-muted-foreground font-medium">{app.job.companyName}</p>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-4 h-4" />
                                                    Applied {new Date(app.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-5 w-full md:w-auto">
                                        <div className="flex flex-col items-end">
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <Sparkles className="w-4 h-4 text-emerald-500" />
                                                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">AI Match Score</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-32 h-2.5 bg-secondary rounded-full overflow-hidden shadow-inner border border-primary/5">
                                                    <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-full rounded-full" style={{ width: `${app.matchScore || 0}%` }} />
                                                </div>
                                                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-none">{app.matchScore || 0}%</span>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 w-full md:w-auto">
                                            <Link href={`/dashboard/applications/${app.id}`} className="flex-1 md:flex-none">
                                                <Button variant="ghost" className="w-full font-bold group/btn">
                                                    Details
                                                    <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                                                </Button>
                                            </Link>
                                            <Button className="flex-1 md:flex-none bg-primary/10 hover:bg-primary/20 text-primary border-none font-bold">
                                                Follow Up
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <Card className="p-20 border-dashed border-2 flex flex-col items-center justify-center bg-muted/5 rounded-3xl">
                            <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6 text-primary/30">
                                <Search className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold">No applications found</h3>
                            <p className="text-muted-foreground text-center max-w-sm mt-3 mb-10 text-lg">
                                Your journey starts here. Let our AI find and apply to the best roles for you.
                            </p>
                            <Link href="/dashboard/jobs">
                                <Button size="lg" className="px-10 h-14 text-lg font-bold shadow-xl shadow-primary/20">Explore Job Board</Button>
                            </Link>
                        </Card>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
