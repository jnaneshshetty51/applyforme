"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { submitApplicationAction } from "@/app/actions/submissions";
import { Rocket, Loader2, Sparkles } from "lucide-react";

interface SubmitButtonProps {
    applicationId: string;
}

export function SubmitButton({ applicationId }: SubmitButtonProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit() {
        setLoading(true);
        setError(null);

        const result = await submitApplicationAction(applicationId);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            setSuccess(true);
            setLoading(false);
        }
    }

    if (success) {
        return (
            <div className="p-6 rounded-[2.5rem] bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 text-center animate-in zoom-in">
                <Rocket className="w-10 h-10 mx-auto mb-3" />
                <h3 className="text-xl font-black">Application Sent!</h3>
                <p className="text-sm font-medium opacity-80 mt-1 italic">Good luck on the interview.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <Button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full h-20 rounded-[2.5rem] bg-primary text-white text-xl font-black shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] hover:scale-[1.03] transition-all group overflow-hidden relative"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                {loading ? (
                    <>
                        <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                        SUBMITTING...
                    </>
                ) : (
                    <>
                        <Rocket className="w-6 h-6 mr-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        FINAL SUBMIT
                        <Sparkles className="w-5 h-5 ml-3 animate-pulse text-accent" />
                    </>
                )}
            </Button>
            {error && (
                <p className="text-center text-rose-500 font-bold italic text-sm">{error}</p>
            )}
        </div>
    );
}
