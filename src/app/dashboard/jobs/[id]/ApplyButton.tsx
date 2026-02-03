"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { applyForJobAction } from "@/app/actions/applications";
import { useRouter } from "next/navigation";

interface ApplyButtonProps {
    jobId: string;
    initialStatus?: string;
}

export function ApplyButton({ jobId, initialStatus }: ApplyButtonProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    async function handleApply() {
        setLoading(true);
        setError(null);

        const result = await applyForJobAction(jobId);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            setSuccess(true);
            setTimeout(() => {
                if (result.applicationId) {
                    router.push(`/dashboard/applications/${result.applicationId}`);
                }
            }, 1000);
        }
    }

    if (success) {
        return (
            <Button className="w-full py-6 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 text-white cursor-default">
                Success!
                <CheckCircle2 className="w-5 h-5 ml-2 animate-in zoom-in" />
            </Button>
        );
    }

    return (
        <div className="space-y-3">
            <Button
                onClick={handleApply}
                disabled={loading}
                className="w-full py-6 text-lg font-bold group shadow-xl shadow-primary/20 bg-primary hover:scale-[1.02] transition-transform active:scale-[0.98]"
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating Application...
                    </>
                ) : (
                    <>
                        {initialStatus === 'PROSPECT' ? 'Confirm AI Application' : 'Apply with AI'}
                        <Sparkles className="w-5 h-5 ml-2 group-hover:animate-pulse" />
                    </>
                )}
            </Button>
            {error && (
                <p className="text-xs text-rose-500 text-center font-medium italic mt-2">{error}</p>
            )}
        </div>
    );
}
