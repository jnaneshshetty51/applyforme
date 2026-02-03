"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Plus, Sparkles, Loader2 } from "lucide-react";
import { addJobAction } from "@/app/actions/jobs";
import { useRouter } from "next/navigation";

export function AddJobModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = await addJobAction(formData);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            setIsOpen(false);
            setLoading(false);
            if (result.jobId) {
                router.push(`/dashboard/jobs/${result.jobId}`);
            }
        }
    }

    return (
        <>
            <Button onClick={() => setIsOpen(true)} className="group shadow-lg shadow-primary/20">
                <Plus className="w-4 h-4 mr-2" />
                Add Job
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add New Job"
                footer={null}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1.5 flex items-center gap-2">
                            Job Description
                            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Sparkles className="w-2 h-2" /> AI Powered
                            </span>
                        </label>
                        <textarea
                            name="description"
                            required
                            placeholder="Paste the full job description or LinkedIn job URL here..."
                            className="w-full h-48 p-4 rounded-xl border border-primary/10 bg-muted/30 focus:bg-background focus:border-primary transition-all resize-none outline-none"
                        />
                    </div>

                    {error && (
                        <div className="p-3 text-sm bg-rose-50 text-rose-600 rounded-lg border border-rose-100 italic">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-6">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setIsOpen(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-primary hover:opacity-90"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Parsing with AI...
                                </>
                            ) : (
                                "Add & Parse"
                            )}
                        </Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
