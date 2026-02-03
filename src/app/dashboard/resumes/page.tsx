import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/Badge";
import { FileText, Plus, MoreVertical, Edit3, Trash2, Globe, Lock } from "lucide-react";
import Link from "next/link";
import { AddResumeModal } from "./AddResumeModal";

export default async function Resumes() {
    const session = await auth();
    const userId = session?.user?.id;

    const [user, resumes] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.resume.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        })
    ]);

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">My Resumes</h1>
                        <p className="text-muted-foreground mt-1 text-lg">Manage your base profiles and tailored variants.</p>
                    </div>
                    <AddResumeModal />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resumes.length > 0 ? (
                        resumes.map((resume, i) => (
                            <Card key={resume.id} className={`p-6 flex flex-col group relative overflow-hidden transition-all hover:shadow-2xl hover:shadow-primary/5 ${i === 0 ? 'border-primary/40 bg-primary/[0.02]' : 'border-primary/5'}`}>
                                {i === 0 && (
                                    <div className="absolute top-0 right-0 p-4">
                                        <Badge variant="primary" className="uppercase tracking-widest text-[10px] bg-primary text-white shadow-lg shadow-primary/30">Master</Badge>
                                    </div>
                                )}

                                <div className="p-3 bg-primary/10 rounded-xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <FileText className="w-6 h-6" />
                                </div>

                                <div className="space-y-1 mb-8">
                                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                                        {i === 0 ? "Default Engineering Profile" : `Tailored Variant ${String.fromCharCode(64 + i)}`}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">Updated {new Date(resume.createdAt).toLocaleDateString()}</p>
                                </div>

                                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-primary/5">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                                        <Globe className="w-3.5 h-3.5" />
                                        PUBLIC
                                    </div>
                                    <div className="flex gap-2 ml-auto">
                                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-primary/10">
                                            <Edit3 className="w-4 h-4" />
                                        </Button>
                                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-rose-500/10 hover:text-rose-600">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full">
                            <Card className="p-16 border-dashed border-2 flex flex-col items-center justify-center bg-muted/5 rounded-3xl">
                                <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6 text-primary/30">
                                    <FileText className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight">Upload your first resume</h3>
                                <p className="text-muted-foreground text-center max-w-sm mt-3 mb-10 text-lg">
                                    Our AI will parse your experience to find the best matching jobs and tailor your applications perfectly.
                                </p>
                                <AddResumeModal />
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
