import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';

interface SkillGapAnalysisProps {
    matchingSkills: string[];
    missingSkills: string[];
}

export const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({ matchingSkills, missingSkills }) => {
    return (
        <Card className="p-6 border-primary/10 bg-gradient-to-br from-card to-primary/5">
            <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold tracking-tight">Skill Gap Analysis</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        Matching Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {matchingSkills.length > 0 ? (
                            matchingSkills.map((skill, i) => (
                                <Badge key={i} variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 px-3 py-1">
                                    {skill}
                                </Badge>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground italic">No matching skills found.</p>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-wider text-xs">
                        <XCircle className="w-4 h-4" />
                        Missing Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {missingSkills.length > 0 ? (
                            missingSkills.map((skill, i) => (
                                <Badge key={i} variant="outline" className="border-amber-500/20 text-amber-600 dark:text-amber-400 bg-amber-500/5 px-3 py-1">
                                    {skill}
                                </Badge>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground italic">You have all the required skills!</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <p className="text-sm font-medium text-primary">
                    💡 <span className="underline">Pro Tip:</span> Mention the missing skills in your portfolio or learning section to show proactive growth.
                </p>
            </div>
        </Card>
    );
};
