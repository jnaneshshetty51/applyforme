import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ArrowLeft, Building2, MapPin, Sparkles, FileText, Copy, Check, ExternalLink, Mail, MessageSquare, BrainCircuit } from "lucide-react";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { SubmitButton } from "./SubmitButton";
import { startInterviewAction } from "@/app/actions/interviews";
import { runSalaryAnalysisAction } from "@/app/actions/salary";
import { SkillGapAnalysis } from "@/components/features/SkillGapAnalysis";

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function ApplicationDetails({ params }: PageProps) {
    const { id } = await params;
    const session = await auth();
    const userId = session?.user?.id;

    const [user, application] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.application.findUnique({
            where: { id },
            include: {
                job: true,
                resume: true
            }
        })
    ]);

    if (!application || !user || application.userId !== userId) notFound();

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="max-w-5xl mx-auto flex flex-col gap-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <Link href="/dashboard/applications">
                        <Button variant="ghost" size="sm" className="pl-0 hover:bg-transparent -ml-2 text-muted-foreground hover:text-foreground group">
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Applications
                        </Button>
                    </Link>
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-bold">
                            <Mail className="w-4 h-4 mr-2" />
                            Email Draft
                        </Button>
                        <Button className="rounded-xl font-bold shadow-lg shadow-primary/20">
                            Apply Manually
                            <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                        {/* Header Section */}
                        <div className="flex flex-col gap-6">
                            <div className="flex gap-6 items-start">
                                <div className="w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold text-3xl border border-primary/10 shadow-inner">
                                    {application.job.companyName[0]}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-3xl font-black tracking-tight">{application.job.title}</h1>
                                        <Badge variant="success" className="uppercase text-[10px] tracking-widest px-2.5 py-1 font-black shadow-sm">
                                            {application.status}
                                        </Badge>
                                    </div>
                                    <p className="text-xl text-muted-foreground font-medium italic">{application.job.companyName}</p>
                                    <div className="flex items-center gap-5 text-sm font-bold text-muted-foreground pt-1">
                                        <span className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-primary/60" />
                                            {application.job.location || "Remote"}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Sparkles className="w-4 h-4 text-emerald-500" />
                                            {application.matchScore}% Match Score
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Content Sections */}
                        <div className="space-y-10">
                            {/* Pitch Section */}
                            <section className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                            <MessageSquare className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-black">Tailored Elevator Pitch</h2>
                                    </div>
                                    <Button variant="ghost" size="sm" className="font-bold text-primary hover:bg-primary/10">
                                        <Copy className="w-4 h-4 mr-2" />
                                        Copy
                                    </Button>
                                </div>
                                <Card className="p-8 border-primary/10 bg-gradient-to-br from-primary/[0.02] to-transparent shadow-xl shadow-primary/5 leading-relaxed text-lg font-medium italic text-muted-foreground border-l-4 border-l-primary">
                                    &quot;{application.pitch || "AI failed to generate a pitch for this application."}&quot;
                                </Card>
                            </section>

                            {/* Skill Gap Analysis Section */}
                            <section className="space-y-4">
                                <SkillGapAnalysis
                                    matchingSkills={JSON.parse(application.matchingSkills || '[]')}
                                    missingSkills={JSON.parse(application.missingSkills || '[]')}
                                />
                            </section>

                            {/* Cover Letter Section */}
                            <section className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-black">Cover Letter</h2>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" className="font-bold text-primary hover:bg-primary/10">
                                            <Copy className="w-4 h-4 mr-2" />
                                            Copy
                                        </Button>
                                        <Button variant="ghost" size="sm" className="font-bold text-primary hover:bg-primary/10">
                                            <ArrowLeft className="w-4 h-4 mr-2 rotate-90" />
                                            Download PDF
                                        </Button>
                                    </div>
                                </div>
                                <Card className="p-10 border-primary/5 bg-neutral-50 dark:bg-neutral-900 shadow-inner font-serif leading-relaxed text-neutral-800 dark:text-neutral-200">
                                    <div className="whitespace-pre-wrap">
                                        {application.coverLetter || "AI failed to generate a cover letter for this application."}
                                    </div>
                                </Card>
                            </section>

                            {/* Salary & Negotiation Section [NEW] */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                                        <div className="font-bold text-xl">$</div>
                                    </div>
                                    <h2 className="text-2xl font-black">Salary & Negotiation</h2>
                                </div>

                                {!application.salaryBenchmark ? (
                                    <Card className="p-12 border-emerald-500/10 bg-emerald-500/[0.02] flex flex-col items-center text-center gap-4">
                                        <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-600">
                                            <Sparkles className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold">Uncover Your Market Value</h3>
                                            <p className="text-muted-foreground max-w-sm mt-1 font-medium">
                                                Analyze this role's compensation and get a custom negotiation script based on your match score.
                                            </p>
                                        </div>
                                        <form action={async () => { "use server"; await runSalaryAnalysisAction(application.id); }}>
                                            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-8 h-12 rounded-2xl shadow-xl shadow-emerald-500/20">
                                                Run Market Analysis
                                            </Button>
                                        </form>
                                    </Card>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Card className="p-8 border-emerald-500/10 bg-emerald-500/[0.02] flex flex-col gap-6">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-4">Market Benchmark (Estimated)</p>
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-4xl font-black italic">
                                                        {JSON.parse(application.salaryBenchmark).currency} {Math.round(JSON.parse(application.salaryBenchmark).median / 1000)}k
                                                    </span>
                                                    <span className="text-muted-foreground font-bold">/ year</span>
                                                </div>
                                                <div className="flex justify-between text-xs font-bold text-muted-foreground mt-4 pb-1">
                                                    <span>Low: {Math.round(JSON.parse(application.salaryBenchmark).low / 1000)}k</span>
                                                    <span>High: {Math.round(JSON.parse(application.salaryBenchmark).high / 1000)}k</span>
                                                </div>
                                                <div className="w-full bg-emerald-500/10 h-2 rounded-full overflow-hidden">
                                                    <div className="bg-emerald-500 h-full w-[60%] mx-auto rounded-full" />
                                                </div>
                                            </div>
                                            <p className="text-xs font-medium text-muted-foreground italic leading-relaxed">
                                                * {JSON.parse(application.salaryBenchmark).notes}
                                            </p>
                                        </Card>

                                        <Card className="p-8 border-primary/10 bg-primary/[0.02] relative group">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-4">Negotiation Script</p>
                                            <div className="text-sm font-medium leading-relaxed prose prose-sm dark:prose-invert">
                                                {application.negotiationScript?.split('\n').slice(0, 4).join('\n')}...
                                            </div>
                                            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none rounded-b-3xl" />
                                            <Button variant="outline" className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-xl font-bold border-primary/20 text-primary bg-background shadow-lg">
                                                Open Full Strategy
                                            </Button>
                                        </Card>
                                    </div>
                                )}
                            </section>
                        </div>
                    </div>

                    {/* Sidebar / Stats */}
                    <div className="space-y-8">
                        <Card className="p-8 border-primary/5 shadow-xl shadow-primary/5 bg-card/50 backdrop-blur-sm">
                            <h3 className="font-black text-lg mb-6 border-b pb-4 border-primary/5">Analysis Overview</h3>
                            <div className="space-y-5">
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
                                        <span>Match Confidence</span>
                                        <span className="text-emerald-500">{application.matchScore}%</span>
                                    </div>
                                    <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden shadow-inner border border-primary/5">
                                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${application.matchScore}%` }} />
                                    </div>
                                </div>

                                <div className="pt-4 space-y-4">
                                    <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-primary/5">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                            <BrainCircuit className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Keywords Matched</p>
                                            <p className="font-bold text-sm">8 / 12 Key Skills</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-primary/5">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                                            <Sparkles className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">AI Optimization</p>
                                            <p className="font-bold text-sm">94th Percentile</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Link href={`/dashboard/jobs/${application.jobId}`} className="block">
                            <Card className="p-6 border-primary/5 hover:border-primary/40 transition-all group bg-primary/5 cursor-pointer">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Source Opening</p>
                                        <h4 className="font-bold group-hover:text-primary transition-colors">Original Job Post</h4>
                                    </div>
                                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                            </Card>
                        </Link>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-transparent border border-primary/5">
                            <p className="text-xs font-black uppercase tracking-widest text-primary mb-2">AI Reasoning</p>
                            <p className="text-sm font-bold leading-relaxed italic text-muted-foreground">
                                &quot;{application.reasoning || "No reasoning provided by AI."}&quot;
                            </p>
                        </div>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent border border-emerald-500/5">
                            <h4 className="text-xs font-black uppercase tracking-widest text-emerald-600 mb-3 flex items-center gap-2">
                                <BrainCircuit className="w-4 h-4" />
                                Interview Ready?
                            </h4>
                            <p className="text-sm font-medium leading-relaxed text-muted-foreground mb-4">
                                Practice your pitch and technical answers with our AI tutor before the real thing.
                            </p>
                            <form action={async () => { "use server"; await startInterviewAction(application.id); }}>
                                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20">
                                    Start Mock Interview
                                </Button>
                            </form>
                        </div>

                        {application.status !== 'SUBMITTED' && (
                            <SubmitButton applicationId={application.id} />
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
