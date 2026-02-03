"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { addResumeAction } from "@/app/actions/resumes";
import { FileText, Sparkles, Loader2 } from "lucide-react";

export function AddResumeModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        setError(null);

        const result = await addResumeAction(content);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            setIsOpen(false);
            setContent("");
            setLoading(false);
        }
    }

    return (
        <>
            <Button onClick={() => setIsOpen(true)} className="shadow-lg shadow-primary/20">
                <FileText className="w-4 h-4 mr-2" />
                Upload Resume
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add New Resume Profile"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">
                            Resume Content
                        </label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Paste your resume text here (Work history, education, skills...)"
                            className="w-full h-64 rounded-2xl bg-muted/30 border-primary/5 p-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none resize-none transition-all"
                            required
                        />
                        <p className="text-xs text-muted-foreground mt-2 italic">
                            Our AI will parse this into a structured profile for matching.
                        </p>
                    </div>

                    {error && (
                        <p className="text-sm text-rose-500 font-bold italic">{error}</p>
                    )}

                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setIsOpen(false)}
                            className="font-bold"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading || !content.trim()}
                            className="bg-primary shadow-lg shadow-primary/20 px-8 font-bold"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Parsing Experience...
                                </>
                            ) : (
                                <>
                                    Save Profile
                                    <Sparkles className="w-4 h-4 ml-2" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
