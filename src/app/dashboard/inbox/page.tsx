import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { Mail, Calendar, ExternalLink, RefreshCw, MessageSquare } from "lucide-react";
import { scanEmailsAction } from "@/app/actions/inbox";
import Link from "next/link";

export default async function Inbox() {
    const session = await auth();
    const userId = session?.user?.id;

    const [user, messages] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.message.findMany({
            where: { userId },
            orderBy: { receivedAt: 'desc' },
            include: { application: { include: { job: true } } }
        })
    ]);

    if (!user) return null;

    const getCategoryStyles = (category: string) => {
        switch (category) {
            case 'INTERVIEW': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'REJECTION': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
            case 'FOLLOW_UP': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">AI Inbox</h1>
                        <p className="text-muted-foreground mt-1">Smart tracking for your job applications.</p>
                    </div>
                    <form action={async (formData: FormData) => { "use server"; await scanEmailsAction(); }}>
                        <Button className="font-bold flex items-center gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Scan Emails
                        </Button>
                    </form>
                </div>

                <div className="grid gap-4">
                    {messages.length > 0 ? (
                        messages.map((msg) => (
                            <Card key={msg.id} className="p-0 overflow-hidden border-primary/5 hover:border-primary/20 transition-all group">
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                        <div className="flex gap-4 items-start">
                                            <div className="mt-1 p-2 bg-primary/10 rounded-lg text-primary">
                                                <Mail className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="font-bold text-lg">{msg.subject}</h3>
                                                    <Badge className={getCategoryStyles(msg.category)}>
                                                        {msg.category}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm font-medium text-muted-foreground mb-4">From: {msg.sender}</p>

                                                <div className="bg-muted/30 p-4 rounded-xl text-sm italic text-foreground/80 border border-primary/5 leading-relaxed">
                                                    "{msg.content}"
                                                </div>

                                                {(msg.meetingDate || msg.meetingLink) && (
                                                    <div className="mt-4 flex flex-wrap gap-4">
                                                        {msg.meetingDate && (
                                                            <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-500/5 px-3 py-1.5 rounded-lg border border-emerald-500/10">
                                                                <Calendar className="w-4 h-4" />
                                                                {msg.meetingDate.toLocaleString()}
                                                            </div>
                                                        )}
                                                        {msg.meetingLink && (
                                                            <a
                                                                href={msg.meetingLink}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-2 text-sm font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10 hover:bg-primary/10 transition-colors"
                                                            >
                                                                <ExternalLink className="w-4 h-4" />
                                                                Join Meeting
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {msg.application && (
                                            <Link
                                                href={`/dashboard/applications/${msg.applicationId}`}
                                                className="w-full md:w-auto p-4 bg-muted/20 border border-primary/5 rounded-2xl flex flex-col items-center justify-center gap-1 group/link hover:bg-primary/5 hover:border-primary/20 transition-all"
                                            >
                                                <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Linked Application</span>
                                                <span className="font-bold text-sm text-center">{msg.application.job.companyName}</span>
                                                <span className="text-[10px] text-primary group-hover/link:underline">View Application</span>
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <div className="p-20 text-center bg-muted/5 border-2 border-dashed rounded-[2.5rem] flex flex-col items-center">
                            <div className="p-4 bg-primary/10 rounded-full text-primary mb-4">
                                <MessageSquare className="w-10 h-10" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Inbox is empty</h3>
                            <p className="text-muted-foreground mb-6">We haven&apos;t found any relevant emails yet. Connect your email to get started.</p>
                            <form action={async () => { "use server"; await scanEmailsAction(); }} className="mt-8">
                                <Button className="font-bold px-8 h-12 shadow-lg shadow-primary/20">
                                    Simulate Email Scan
                                </Button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
