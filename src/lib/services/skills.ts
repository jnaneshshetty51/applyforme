import { prisma } from '../prisma';

export interface SkillGap {
    name: string;
    count: number;
    impact: number;
}

export const SkillService = {
    /**
     * Aggregates missing skills across all of a user's applications
     * to identify the top hurdles to a 100% match.
     */
    async getSkillGaps(userId: string): Promise<SkillGap[]> {
        const applications = await prisma.application.findMany({
            where: { userId, missingSkills: { not: null } },
            select: { missingSkills: true, matchScore: true }
        });

        const gaps: Record<string, { count: number; totalScore: number; appsWithGap: number }> = {};

        applications.forEach(app => {
            const missing = JSON.parse(app.missingSkills || '[]');
            missing.forEach((skill: string) => {
                const normalized = skill.toLowerCase().trim();
                if (!gaps[normalized]) {
                    gaps[normalized] = { count: 0, totalScore: 0, appsWithGap: 0 };
                }
                gaps[normalized].count++;
                gaps[normalized].totalScore += (app.matchScore || 0);
                gaps[normalized].appsWithGap++;
            });
        });

        // Calculate "Impact": How much fixing this gap might help overall.
        // Higher frequency + lower existing match scores = higher impact.
        return Object.entries(gaps)
            .map(([name, data]) => ({
                name,
                count: data.count,
                // Simple impact formula: frequency * (100 - average_score_when_missing)
                impact: Math.round(data.count * (100 - (data.totalScore / data.appsWithGap)))
            }))
            .sort((a, b) => b.impact - a.impact)
            .slice(0, 5); // Return top 5 gaps
    },

    async getMatchingStats(userId: string) {
        const apps = await prisma.application.findMany({
            where: { userId },
            select: { matchScore: true }
        });

        if (apps.length === 0) return { averageMatch: 0, totalApps: 0 };

        const totalScore = apps.reduce((sum, app) => sum + (app.matchScore || 0), 0);
        return {
            averageMatch: Math.round(totalScore / apps.length),
            totalApps: apps.length
        };
    }
};
