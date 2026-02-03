import { prisma } from '../prisma';

export interface MarketStats {
    averageSalary: number;
    minSalary: number;
    maxSalary: number;
    hiringVelocity: number; // Avg jobs per week
    topPlatforms: { name: string; count: number }[];
    fastestHiringCompanies: { name: string; velocity: number }[];
}

export const MarketService = {
    /**
     * Aggregates job data to present market intelligence.
     */
    async getMarketStats(query?: string): Promise<MarketStats> {
        const jobs = await prisma.job.findMany({
            where: query ? {
                OR: [
                    { title: { contains: query } },
                    { description: { contains: query } }
                ]
            } : {},
            orderBy: { createdAt: 'desc' }
        });

        if (jobs.length === 0) {
            return {
                averageSalary: 0,
                minSalary: 0,
                maxSalary: 0,
                hiringVelocity: 0,
                topPlatforms: [],
                fastestHiringCompanies: []
            };
        }

        // 1. Process Salaries
        const salaries = jobs
            .map(j => this.parseSalary(j.salary))
            .filter(s => s > 0);

        const avgSalary = salaries.length > 0 ? salaries.reduce((a, b) => a + b, 0) / salaries.length : 0;

        // 2. Platform Distribution
        const platforms: Record<string, number> = {};
        jobs.forEach(j => {
            const p = j.platform || 'General';
            platforms[p] = (platforms[p] || 0) + 1;
        });

        // 3. Hiring Velocity (Simplified: jobs discovered in the last 7 days)
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const recentJobs = jobs.filter(j => j.createdAt >= weekAgo).length;
        const velocity = recentJobs; // Jobs per week

        // 4. Company Velocity
        const companyStats: Record<string, number> = {};
        jobs.filter(j => j.createdAt >= weekAgo).forEach(j => {
            companyStats[j.companyName] = (companyStats[j.companyName] || 0) + 1;
        });

        return {
            averageSalary: Math.round(avgSalary),
            minSalary: salaries.length > 0 ? Math.min(...salaries) : 0,
            maxSalary: salaries.length > 0 ? Math.max(...salaries) : 0,
            hiringVelocity: velocity,
            topPlatforms: Object.entries(platforms)
                .map(([name, count]) => ({ name, count }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 3),
            fastestHiringCompanies: Object.entries(companyStats)
                .map(([name, v]) => ({ name, velocity: v }))
                .sort((a, b) => b.velocity - a.velocity)
                .slice(0, 5)
        };
    },

    /**
     * Helper to turn "$150k - $200k" into a number (175000)
     */
    parseSalary(salaryStr: string | null): number {
        if (!salaryStr) return 0;
        const numbers = salaryStr.match(/\d+/g);
        if (!numbers) return 0;

        const values = numbers.map(n => {
            let val = parseInt(n);
            if (salaryStr.toLowerCase().includes('k')) val *= 1000;
            return val;
        });

        return values.reduce((a, b) => a + b, 0) / values.length;
    }
};
