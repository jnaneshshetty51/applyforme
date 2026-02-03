import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Sparkles, ArrowRight, Zap, Target, MousePointer2, Globe, Shield, Ghost, MessageSquare, Timer, Lock, CheckCircle2, Search, ZapOff, XCircle } from "lucide-react";

export default function Home() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center pt-32 pb-24 text-center px-4 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/20 blur-[120px] rounded-full -z-10 opacity-50" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-black tracking-widest uppercase mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Sparkles className="w-4 h-4" />
          Powered by Gemini 1.5 Pro
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] max-w-5xl">
          WIN THE JOB HUNT <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-500 to-accent animate-gradient">WITHOUT THE GRIND.</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 font-medium leading-relaxed italic">
          Stop wasting hours on repetitive applications. Our AI tailors your resume for every role and applies for you. <span className="text-foreground font-bold">10x your interview rate</span>, zero burnout.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6 animate-in fade-in zoom-in duration-1000 delay-300">
          <Link href="/signup">
            <Button size="lg" className="h-16 px-10 rounded-2xl text-xl font-black shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] hover:scale-105 transition-all group bg-primary">
              START APPLYING FREE
              <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/how-it-works">
            <Button variant="ghost" size="lg" className="h-16 px-8 rounded-2xl text-lg font-bold hover:bg-muted/50 transition-colors">
              How it works
            </Button>
          </Link>
        </div>

        {/* Social Proof */}
        <div className="mt-24 pt-8 border-t border-primary/5 flex flex-col items-center gap-6 opacity-60">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Trusted by engineers at</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale contrast-125">
            <span className="text-2xl font-black">GOOGLE</span>
            <span className="text-2xl font-black">NETFLIX</span>
            <span className="text-2xl font-black">AIRBNB</span>
            <span className="text-2xl font-black">STRIPE</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10">
            <Card className="p-10 border-primary/5 bg-card/50 backdrop-blur-xl hover:border-primary/20 transition-all group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                <Zap className="w-8 h-8 font-black" />
              </div>
              <h3 className="text-2xl font-black mb-4">Hyper-Tailoring</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium capitalize">
                Our AI analyzes the JD and modifies your bullet points to match the language of recruiters automatically.
              </p>
            </Card>

            <Card className="p-10 border-primary/5 bg-card/50 backdrop-blur-xl hover:border-primary/20 transition-all group scale-105 shadow-2xl shadow-primary/10">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 transform group-hover:-rotate-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4">Precision Scoring</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Get a "Match Score" for every job before you apply. Know exactly where your skills overlap and where they gap.
              </p>
            </Card>

            <Card className="p-10 border-primary/5 bg-card/50 backdrop-blur-xl hover:border-primary/20 transition-all group">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                <MousePointer2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4">Ghost Apply</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                We automate the submission process for Greenhouse, Lever, and Workday portals so you don't stay up till 2 AM.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* The Struggle Section */}
      <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 uppercase italic">JOB HUNTING <span className="text-rose-500">IS BROKEN.</span></h2>
            <p className="text-xl text-slate-400 font-medium">You're competing against thousands of bots and flawed ATS filters. Doing it manually is a losing game.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-rose-500/20 transition-all group">
              <div className="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-rose-500 group-hover:text-white transition-all">
                <ZapOff className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Soul-Crushing Repetition</h4>
                <p className="text-slate-400 leading-relaxed">Entering your work history for the 500th time on a Workday portal that already has your resume.</p>
              </div>
            </div>
            <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-rose-500/20 transition-all group">
              <div className="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-rose-500 group-hover:text-white transition-all">
                <Search className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">The ATS Black Hole</h4>
                <p className="text-slate-400 leading-relaxed">Your resume being rejected by an algorithm before a human even sees it because you missed one keyword.</p>
              </div>
            </div>
            <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-rose-500/20 transition-all group">
              <div className="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-rose-500 group-hover:text-white transition-all">
                <Ghost className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Professional Ghosting</h4>
                <p className="text-slate-400 leading-relaxed">Sending out 200 applications and getting zero responses. Not even a rejection email.</p>
              </div>
            </div>
            <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-rose-500/20 transition-all group">
              <div className="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-rose-500 group-hover:text-white transition-all">
                <XCircle className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Burnt-Out Benchmarks</h4>
                <p className="text-slate-400 leading-relaxed">Losing your edge because you're spend 40 hours a week applying instead of building and learning.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Ghost Mode Deep Dive */}
      <section className="py-32 bg-white overflow-hidden relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-black tracking-widest uppercase">
                Advanced Automation
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
                MEET THE <br />
                <span className="text-primary">GHOST ENGINE.</span>
              </h2>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-xl">
                Our proprietary automation layer doesn't just "fill forms". It understands the context of every question and answers like a human expert would.
              </p>

              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="p-1 bg-emerald-500/10 rounded text-emerald-600 mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-black text-lg">Cross-Platform Sync</span>
                    <p className="text-muted-foreground font-medium">LinkedIn, Indeed, Greenhouse, and Lever—all in one place.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-1 bg-emerald-500/10 rounded text-emerald-600 mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-black text-lg">Dynamic Keyword Injection</span>
                    <p className="text-muted-foreground font-medium">Naturally weave job requirements into your pitch without looking like spam.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-1 bg-emerald-500/10 rounded text-emerald-600 mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-black text-lg">24/7 Background Scouting</span>
                    <p className="text-muted-foreground font-medium">We find jobs while you sleep. You wake up to fresh matches and pending submissions.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="flex-1 w-full max-w-2xl">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/5 rounded-[4rem] blur-3xl -z-10" />
                <div className="bg-slate-950 rounded-[3rem] p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
                  {/* Mock Shell */}
                  <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-6">
                    <div className="w-3 h-3 rounded-full bg-rose-500/50" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                    <div className="ml-4 px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-white/40 tracking-widest uppercase">sourcing_engine.run()</div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2 animate-pulse">
                      <div className="flex items-center justify-between">
                        <div className="h-4 w-32 bg-primary/20 rounded" />
                        <div className="h-3 w-12 bg-white/10 rounded" />
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-primary" />
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 transform transition-all group-hover:scale-[1.02] duration-500">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold">G</div>
                        <div className="h-3 w-40 bg-white/20 rounded" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 w-full bg-white/5 rounded" />
                        <div className="h-2 w-5/6 bg-white/5 rounded" />
                        <div className="h-2 w-4/6 bg-white/5 rounded" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-4 border-slate-950 bg-primary/20 backdrop-blur-sm" />
                        ))}
                      </div>
                      <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest animate-pulse">Scanning Active...</div>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-6 -right-6 p-6 bg-white rounded-3xl shadow-2xl border border-primary/5 flex flex-col items-center animate-bounce duration-[3000ms]">
                  <span className="text-3xl font-black text-primary leading-none">98%</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mt-1">Match Accuracy</span>
                </div>
                <div className="absolute -bottom-10 -left-10 p-6 bg-slate-900 rounded-3xl shadow-2xl border border-white/5 flex items-center gap-4 animate-in slide-in-from-left-10 duration-1000">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-black italic">Security Standard</span>
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">TLS 1.3 Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 italic uppercase">Wall of <span className="text-primary">Victory.</span></h2>
            <p className="text-muted-foreground text-lg font-medium">Stories from engineers who stopped applying and started interviewing.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-primary/5 bg-white shadow-xl shadow-primary/5 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary flex items-center justify-center text-white rounded-2xl shadow-lg shadow-primary/20 transform -rotate-12">
                <MessageSquare className="w-6 h-6" />
              </div>
              <p className="text-lg font-bold italic leading-relaxed mb-6 mt-4">
                &quot;I applied to 500 jobs in one week with ApplyForMe. I got 12 interviews and 3 offers. It&apos;s insane.&quot;
              </p>
              <div className="flex items-center gap-4 border-t border-primary/5 pt-6">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div>
                  <p className="font-black text-sm uppercase tracking-wider">Alex Rivers</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 tracking-widest leading-none mt-1">L6 at BigTech</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-primary/5 bg-white shadow-xl shadow-primary/5 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-emerald-500 flex items-center justify-center text-white rounded-2xl shadow-lg shadow-emerald-500/20">
                <Timer className="w-6 h-6" />
              </div>
              <p className="text-lg font-bold italic leading-relaxed mb-6 mt-4">
                "The ATS optimization is insane. I'm actually getting calls from companies that ghosted me for years. It's all in the keywords."
              </p>
              <div className="flex items-center gap-4 border-t border-primary/5 pt-6">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div>
                  <p className="font-black text-sm uppercase tracking-wider">Sarah Chen</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 tracking-widest leading-none mt-1">Full Stack Lead</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-primary/5 bg-white shadow-xl shadow-primary/5 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent flex items-center justify-center text-white rounded-2xl shadow-lg shadow-accent/20 transform rotate-12">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-lg font-bold italic leading-relaxed mb-6 mt-4">
                "Finally, a job tool built for the modern market. I can focus on my side projects while ApplyAI handles the tedious portal forms."
              </p>
              <div className="flex items-center gap-4 border-t border-primary/5 pt-6">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div>
                  <p className="font-black text-sm uppercase tracking-wider">Marcus Thorne</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 tracking-widest leading-none mt-1">Frontend Architect</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden text-center bg-slate-950 text-white">
        <div className="absolute top-0 left-0 w-full h-full bg-primary/10 blur-[150px] -z-10" />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.8] max-w-4xl mx-auto uppercase">
            READY TO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient">BE UNSTOPPABLE?</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
            Join 5,000+ engineers landing their dream roles with zero burnout. Start your 7-day free trial today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/signup">
              <Button size="lg" className="h-20 px-12 rounded-[2rem] text-2xl font-black shadow-[0_20px_60px_rgba(var(--primary-rgb),0.5)] hover:scale-105 transition-all group bg-primary">
                CLAIM MY ACCOUNT
                <ArrowRight className="w-7 h-7 ml-3 group-hover:translate-x-1 transition-transform font-bold" />
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-slate-500 font-bold tracking-widest uppercase text-xs">No credit card required • Cancel anytime</p>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container mx-auto px-6 relative flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-tight">
              BUILT FOR HUMANS, <br />
              <span className="opacity-50">TUNED FOR BOTS.</span>
            </h2>
            <p className="text-lg font-bold opacity-80 leading-relaxed italic">
              ATS systems use AI to filter you out. We use AI to get you in. It's a fair fight now.
            </p>
          </div>
          <div className="flex gap-8">
            <div className="flex flex-col items-center">
              <Globe className="w-12 h-12 mb-4 opacity-30" />
              <span className="text-3xl font-black">1.2M+</span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Apps Sent</span>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-12 h-12 mb-4 opacity-30" />
              <span className="text-3xl font-black">99.9%</span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Privacy rate</span>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`rounded-[2.5rem] border p-8 ${className}`}>
      {children}
    </div>
  );
}
