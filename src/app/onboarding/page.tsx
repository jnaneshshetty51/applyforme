import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Onboarding() {
    return (
        <PublicLayout>
            <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-background via-muted/50 to-background relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px]" />
                </div>

                <Card className="w-full max-w-2xl p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-primary/10 backdrop-blur-xl bg-card/80 rounded-[2.5rem] relative z-10">
                    <div className="mb-10">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-black text-lg shadow-lg shadow-primary/25">1</span>
                            <div className="h-2 flex-1 bg-secondary/50 rounded-full overflow-hidden">
                                <div className="h-full w-1/3 bg-primary rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
                            </div>
                            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Resume Analysis</span>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Upload Master Resume</h1>
                        <p className="text-muted-foreground mt-2 text-lg font-medium">We&apos;ll extract your skills to build your AI profile.</p>
                    </div>

                    <div className="border-3 border-dashed border-primary/10 hover:border-primary/30 rounded-[2rem] p-16 flex flex-col items-center justify-center bg-background/50 hover:bg-white/50 transition-all duration-300 cursor-pointer mb-10 group">
                        <div className="w-20 h-20 bg-primary/5 group-hover:bg-primary/10 rounded-3xl flex items-center justify-center mb-6 transition-colors">
                            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">📄</span>
                        </div>
                        <p className="font-black text-xl mb-2 text-foreground/80 group-hover:text-primary transition-colors">Click to upload or drag and drop</p>
                        <p className="text-sm text-muted-foreground font-medium">PDF or DOCX up to 5MB</p>
                    </div>

                    <div className="flex justify-end">
                        <Button size="lg" className="h-14 px-8 text-lg font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Parse & Continue
                        </Button>
                    </div>
                </Card>
            </div>
        </PublicLayout>
    );
}
