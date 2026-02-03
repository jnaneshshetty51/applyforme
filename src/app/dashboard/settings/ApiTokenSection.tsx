"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Copy, RefreshCw, Check, Key } from "lucide-react";
import { generateApiTokenAction } from "@/app/actions/settings";

interface ApiTokenSectionProps {
    initialToken: string | null;
}

export function ApiTokenSection({ initialToken }: ApiTokenSectionProps) {
    const [token, setToken] = useState(initialToken);
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const result = await generateApiTokenAction();
            if (result.success) {
                setToken(result.token);
            }
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        if (token) {
            navigator.clipboard.writeText(token);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Chrome Extension API Token</label>
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Input
                            value={token || "No token generated"}
                            readOnly
                            type={token ? "text" : "password"}
                            className="h-11 rounded-xl bg-muted/30 border-primary/5 pr-10 font-mono text-xs"
                        />
                        {token && (
                            <button
                                onClick={handleCopy}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                            >
                                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                            </button>
                        )}
                    </div>
                    <Button
                        variant="outline"
                        onClick={handleGenerate}
                        isLoading={isGenerating}
                        className="h-11 rounded-xl border-primary/20 text-primary font-bold hover:bg-primary/5"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                        {token ? "Rotate Token" : "Generate Token"}
                    </Button>
                </div>
                <p className="text-[10px] text-muted-foreground italic">
                    Paste this token into the ApplyForMe Chrome Extension to link your browser.
                </p>
            </div>
        </div>
    );
}
