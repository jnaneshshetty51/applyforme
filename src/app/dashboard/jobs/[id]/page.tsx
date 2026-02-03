import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ArrowLeft, Building2, MapPin, Sparkles, BrainCircuit, Rocket } from "lucide-react";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { ApplyButton } from "./ApplyButton";

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function JobDetails({ params }: PageProps) {
    const { id } = await params;
    const session = await auth();
    const userId = session?.user?.id;

    const [user, job, application] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.job.findUnique({
            where: { id },
            include: {
                applications: {
                    where: { userId }
                }
            }
        }),
        prisma.application.findFirst({
            where: { jobId: id, userId }
        })
    ]);

    if (!job || !user) notFound();

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="max-w-5xl mx-auto flex flex-col gap-6">
                <Link href="/dashboard/jobs">
                    <Button variant="ghost" size="sm" className="pl-0 hover:bg-transparent -ml-2 text-muted-foreground hover:text-foreground group">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Job Board
                    </Button>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold text-3xl border border-primary/10">
                                        {job.companyName[0]}
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-bold tracking-tight">{job.title}</h1>
                                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-muted-foreground">
                                            <div className="flex items-center gap-2 font-medium">
                                                <Building2 className="w-5 h-5 text-primary/60" />
                                                {job.companyName}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-5 h-5 text-primary/60" />
                                                {job.location || "Remote"}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Badge variant="secondary" className="bg-primary/5 text-primary px-3 py-1">Full-time</Badge>
                                <Badge variant="outline" className="px-3 py-1">Enterprise</Badge>
                                <Badge variant="outline" className="px-3 py-1">Technology</Badge>
                            </div>
                        </div>

                        <Card className="p-8 border-primary/5 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/5">
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <h3 className="text-xl font-bold mb-4 border-b pb-4 border-primary/5">Job Description</h3>
                                <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                                    {job.description}
                                </div>
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="p-6 sticky top-8 border-emerald-500/20 shadow-2xl shadow-emerald-500/10 overflow-hidden">
                            <div className="absolute top-0 right-0 -mr-4 -mt-4 p-8 bg-emerald-500/5 rounded-full blur-2xl" />

                            <div className="relative">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                                        <Sparkles className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <h3 className="font-bold text-lg">AI Performance Insight</h3>
                                </div>

                                <div className="flex flex-col items-center mb-8">
                                    <div className="relative w-32 h-32 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-secondary" />
                                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364} strokeDashoffset={364 - (364 * 92 / 100)} className="text-emerald-500" />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-3xl font-black text-emerald-600">92%</span>
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Match</span>
                                        </div>
                                    </div>
                                    <p className="text-center text-sm text-muted-foreground mt-4 font-medium px-4">
                                        Your experience with <span className="text-foreground font-bold italic">React & Next.js</span> is a perfect match for TechCorp's stack.
                                    </p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center justify-between text-sm p-3 bg-muted/40 rounded-xl border border-primary/5">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <BrainCircuit className="w-4 h-4 text-primary/60" /> Tech Fit
                                        </span>
                                        <span className="font-bold text-foreground">Extreme</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm p-3 bg-muted/40 rounded-xl border border-primary/5">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <Rocket className="w-4 h-4 text-primary/60" /> Seniority
                                        </span>
                                        <span className="font-bold text-foreground">Perfect</span>
                                    </div>
                                </div>

                                {application && application.status !== 'PROSPECT' ? (
                                    <div className="space-y-3">
                                        <Badge variant={application.status === 'SUBMITTED' ? 'success' : 'primary'} className="w-full justify-center py-2 text-sm uppercase tracking-widest font-black">
                                            {application.status}
                                        </Badge>
                                        <Link href={`/dashboard/applications/${application.id}`} className="block">
                                            <Button variant="outline" className="w-full font-bold h-12 rounded-xl">View Details</Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <ApplyButton jobId={job.id} initialStatus={application?.status} />
                                        <Button variant="outline" className="w-full h-12 rounded-xl font-bold border-primary/20 hover:bg-primary/5">Save for Later</Button>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
