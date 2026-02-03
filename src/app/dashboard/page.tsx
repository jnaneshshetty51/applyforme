import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { LayoutDashboard, Briefcase, FileText, CheckCircle2 } from "lucide-react";

export default async function Dashboard() {
    const session = await auth();
    const userId = session?.user?.id;

    const [user, appCount, recentApps, resumeCount] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.application.count({ where: { userId } }),
        prisma.application.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 5,
            include: { job: true }
        }),
        prisma.resume.count({ where: { userId } })
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex justify-between items-center bg-gradient-to-r from-primary/10 via-transparent to-transparent p-6 rounded-2xl border border-primary/10">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
                        <p className="text-muted-foreground mt-1 text-lg">Here&apos;s what&apos;s happening with your applications.</p>
                    </div>
                    <Link href="/dashboard/resumes">
                        <Button className="shadow-lg shadow-primary/20">
                            <FileText className="w-4 h-4 mr-2" />
                            Update Resume
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="p-6 relative overflow-hidden group border-primary/10 hover:border-primary/30 transition-all">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Briefcase className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Applied</h3>
                        <div className="text-4xl font-bold tracking-tight">{appCount}</div>
                        <div className="mt-2 text-xs text-emerald-500 font-medium">+2 this week</div>
                    </Card>

                    <Card className="p-6 relative overflow-hidden group border-primary/10 hover:border-primary/30 transition-all">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <CheckCircle2 className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">Interviews</h3>
                        <div className="text-4xl font-bold tracking-tight">0</div>
                        <div className="mt-2 text-xs text-muted-foreground font-medium">Coming soon</div>
                    </Card>

                    <Card className="p-6 relative overflow-hidden group border-primary/10 hover:border-primary/30 transition-all">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <FileText className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">Resumes</h3>
                        <div className="text-4xl font-bold tracking-tight">{resumeCount}</div>
                        <div className="mt-2 text-xs text-primary font-medium">Active: Main-2024</div>
                    </Card>

                    <Card className="p-6 relative overflow-hidden group border-primary/10 hover:border-primary/30 transition-all">
                        <div className="absolute top-1/2 -translate-y-1/2 right-0 p-3 opacity-5">
                            <LayoutDashboard className="w-24 h-24" />
                        </div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">AI Credits</h3>
                        <div className="text-4xl font-bold tracking-tight">{user.credits}<span className="text-sm text-muted-foreground font-normal ml-1">/50</span></div>
                        <div className="mt-2 w-full bg-secondary h-1.5 rounded-full overflow-hidden shadow-inner">
                            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${(user.credits / 50) * 100}%` }} />
                        </div>
                    </Card>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold tracking-tight">Recent Applications</h2>
                        <Link href="/dashboard/applications">
                            <Button variant="ghost" size="sm" className="hover:underline">View all</Button>
                        </Link>
                    </div>

                    <div className="grid gap-4">
                        {recentApps.length > 0 ? (
                            recentApps.map((app) => (
                                <Card key={app.id} className="p-4 flex items-center justify-between hover:border-primary/50 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary font-bold text-xl border border-primary/10 group-hover:scale-105 transition-transform">
                                            {app.job.companyName[0]}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{app.job.title}</h3>
                                            <p className="text-sm text-muted-foreground">{app.job.companyName} • {new Date(app.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="hidden md:block">
                                            <p className="text-xs text-muted-foreground mb-1 text-right">Match Score</p>
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                                                    <div className="bg-emerald-500 h-full" style={{ width: `${app.matchScore || 0}%` }} />
                                                </div>
                                                <span className="text-sm font-bold text-emerald-600">{app.matchScore || 0}%</span>
                                            </div>
                                        </div>
                                        <Badge variant={app.status === 'SUBMITTED' ? 'success' : app.status === 'PROSPECT' ? 'secondary' : 'primary'} className="uppercase tracking-wider px-3 py-1">
                                            {app.status}
                                        </Badge>
                                        <Link href={`/dashboard/applications/${app.id}`}>
                                            <Button variant="ghost" size="sm">Details</Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <Card className="p-12 border-dashed border-2 flex flex-col items-center justify-center bg-muted/5">
                                <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary/40">
                                    <Briefcase className="w-8 h-8" />
                                </div>
                                <h3 className="font-semibold text-lg">No applications yet</h3>
                                <p className="text-muted-foreground text-center max-w-sm mt-2 mb-6">
                                    Start by finding a job you love, and let our AI help you craft the perfect application.
                                </p>
                                <Link href="/dashboard/jobs">
                                    <Button variant="outline">Browse Jobs</Button>
                                </Link>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
