import { prisma } from '../prisma';
import { generateStructuredData } from '../ai/service';
import { SALARY_BENCHMARK_PROMPT } from '../ai/prompts';

export interface SalaryAnalysis {
    benchmark: {
        low: number;
        median: number;
        high: number;
        currency: string;
        notes: string;
    };
    negotiationStrategy: string;
}

export const SalaryService = {
    /**
     * Generate salary benchmarks and negotiation strategy for an application
     */
    async generateAnalysis(applicationId: string) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: { job: true, resume: true }
        });

        if (!application) throw new Error("Application not found");

        // 1. Generate via AI
        const analysis = await generateStructuredData<SalaryAnalysis>(
            SALARY_BENCHMARK_PROMPT(
                application.job.title,
                application.job.companyName,
                application.job.location || "Remote",
                application.job.description,
                application.resume.rawContent.substring(0, 2000) // Truncate resume for context
            ),
            {}
        );

        // 2. Save to database
        await prisma.application.update({
            where: { id: applicationId },
            data: {
                salaryBenchmark: JSON.stringify(analysis.benchmark),
                negotiationScript: analysis.negotiationStrategy
            }
        });

        return analysis;
    }
};
