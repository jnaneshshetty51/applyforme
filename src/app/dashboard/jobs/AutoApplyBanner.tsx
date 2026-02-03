"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { autoApplyAction, scoutJobsAction } from "@/app/actions/sourcing";
import { toggleGhostModeAction, triggerGhostPulseAction } from "@/app/actions/ghost";
import { Sparkles, Loader2, Zap, CheckCircle2, ChevronRight, Radar, Power, Ghost, Activity } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";

interface AutoApplyBannerProps {
    initialGhostMode?: boolean;
    initialQuery?: string;
    initialFullAuto?: boolean;
    initialMinScore?: number;
}

export function AutoApplyBanner({
    initialGhostMode = false,
    initialQuery = "",
    initialFullAuto = false,
    initialMinScore = 80
}: AutoApplyBannerProps) {
    const [loading, setLoading] = useState(false);
    const [ghostActive, setGhostActive] = useState(initialGhostMode);
    const [scoutingQuery, setScoutingQuery] = useState(initialQuery);
    const [fullAuto, setFullAuto] = useState(initialFullAuto);
    const [minScore, setMinScore] = useState(initialMinScore);
    const [result, setResult] = useState<{ message: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    async function handleToggleGhost() {
        const newState = !ghostActive;
        setGhostActive(newState);
        await toggleGhostModeAction(newState, scoutingQuery);
        router.refresh();
    }

    async function handleUpdateSettings() {
        setLoading(true);
        await toggleGhostModeAction(ghostActive, scoutingQuery);
        const { updateFullAutoSettingsAction } = await import("@/app/actions/ghost");
        await updateFullAutoSettingsAction(fullAuto, minScore);
        setLoading(false);
        setResult({ message: "Settings updated successfully! Ghost is calibrating..." });
        setTimeout(() => setResult(null), 3000);
    }

    async function handleGhostPulse() {
        setLoading(true);
        const res = await triggerGhostPulseAction();
        setLoading(false);
        if (res.success) {
            setResult({ message: "Ghost Pulse completed! New jobs discovered." });
            setTimeout(() => router.refresh(), 2000);
        }
    }

    if (result) {
        return (
            <Card className="p-6 bg-emerald-500/10 border-emerald-500/20 shadow-xl shadow-emerald-500/5 animate-in fade-in zoom-in duration-500">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-500/30">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-black text-emerald-700">System Synced!</h3>
                        <p className="text-emerald-600 font-medium italic">{result.message}</p>
                    </div>
                    <Button
                        variant="ghost"
                        onClick={() => setResult(null)}
                        className="ml-auto text-emerald-600 hover:bg-emerald-500/10 font-bold"
                    >
                        Dismiss
                    </Button>
                </div>
            </Card>
        );
    }

    return (
        <Card className={`p-8 relative overflow-hidden transition-all duration-500 border-none group ${ghostActive ? 'bg-indigo-950 shadow-[0_20px_50px_rgba(49,46,129,0.5)]' : 'bg-primary shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)]'}`}>
            {/* Background elements */}
            <div className={`absolute top-0 right-0 p-12 -mr-16 -mt-16 rounded-full blur-3xl transition-all duration-700 ${ghostActive ? 'bg-indigo-500/20 animate-pulse' : 'bg-white/10 group-hover:bg-white/20'}`} />

            <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col md:flex-row items-start justify-between gap-8">
                    <div className="flex gap-6 items-start">
                        <div className={`p-4 rounded-2xl backdrop-blur-md border shadow-inner transition-all duration-500 ${ghostActive ? 'bg-white/20 border-white/40 scale-110' : 'bg-white/10 border-white/20'}`}>
                            {ghostActive ? <Ghost className="w-8 h-8 text-white animate-bounce" /> : <Zap className="w-8 h-8 text-white fill-white" />}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-0.5 rounded-md text-[10px] font-black tracking-widest uppercase border ${ghostActive ? 'bg-emerald-500 text-white border-white/20' : 'bg-white/20 text-white border-white/10'}`}>
                                    {ghostActive ? 'AGENT LIVE' : 'AUTOPILOT'}
                                </span>
                                <h2 className="text-2xl font-black text-white tracking-tight uppercase">
                                    {ghostActive ? 'Ghost Autopilot' : 'ACTIVATE GHOST MODE'}
                                </h2>
                            </div>
                            <p className="text-white/80 text-lg font-medium max-w-xl leading-relaxed italic">
                                {ghostActive
                                    ? "Your agent is scanning global boards. It will automatically apply to jobs exceeding your match threshold."
                                    : "Let our AI scan external boards, find jobs that match your exact stack, and apply for you autonomously."}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 w-full md:w-auto">
                        <Button
                            onClick={handleToggleGhost}
                            className={`h-16 w-full md:w-64 rounded-2xl text-xl font-black shadow-2xl transition-all hover:scale-[1.05] active:scale-[0.98] ${ghostActive ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/20' : 'bg-white text-primary hover:bg-white/90'}`}
                        >
                            {ghostActive ? <><Power className="w-6 h-6 mr-3" /> DEACTIVATE</> : <><Radar className="w-6 h-6 mr-3" /> GO GHOST</>}
                        </Button>
                        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">AUTONOMOUS: 10 CREDITS PER SUBMISSION</p>
                    </div>
                </div>

                {ghostActive && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest">Scouting Query</label>
                            <Input
                                value={scoutingQuery}
                                onChange={(e) => setScoutingQuery(e.target.value)}
                                placeholder="Job Title, Tech Stack..."
                                className="h-12 bg-white/5 border-white/10 text-white rounded-xl focus:bg-white/10 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1 block">Apply Threshold: {minScore}%</label>
                            <input
                                type="range"
                                min="60"
                                max="100"
                                value={minScore}
                                onChange={(e) => setMinScore(parseInt(e.target.value))}
                                className="w-full h-8 accent-emerald-500 bg-white/5 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                        <div className="flex items-end gap-3">
                            <Button
                                onClick={() => setFullAuto(!fullAuto)}
                                className={`h-12 flex-1 rounded-xl font-black border transition-all ${fullAuto ? 'bg-emerald-500 border-emerald-400 text-white' : 'bg-white/5 border-white/20 text-white hover:bg-white/10'}`}
                            >
                                <Zap className={`w-4 h-4 mr-2 ${fullAuto ? 'fill-white' : ''}`} />
                                {fullAuto ? "FULL AUTO: ON" : "FULL AUTO: OFF"}
                            </Button>
                            <Button
                                onClick={handleUpdateSettings}
                                disabled={loading}
                                className="h-12 px-6 bg-white text-indigo-950 hover:bg-neutral-200 rounded-xl font-black transition-all"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save"}
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {error && (
                <p className="mt-4 text-center text-rose-300 font-bold italic">{error}</p>
            )}
        </Card>
    );
}
