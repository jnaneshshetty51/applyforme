import { prisma } from '../prisma';
import { ApplicationService } from './applications';
import { calculateMatchScore } from '../ai/resumes';
import { UsageService } from './usage';

export interface ExternalJob {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    url: string;
    salary?: string;
    platform: string;
}

export const JobSourcingService = {
    /**
     * Simulates fetching jobs from an external API (e.g., LinkedIn, Indeed, JSearch)
     */
    async searchJobs(query: string, location: string = "Remote"): Promise<ExternalJob[]> {
        const RAPID_API_KEY = process.env.RAPID_API_KEY;

        if (!RAPID_API_KEY || RAPID_API_KEY === "YOUR_KEY_HERE") {
            console.warn("⚠️ No RAPID_API_KEY found. Returning valid mock data for testing.");
            return [
                {
                    id: "mock_1",
                    title: `Senior ${query} Engineer (Mock)`,
                    company: "Tech Giant Corp",
                    location: location,
                    description: "This is a mock job because no API key was provided. Add a key to .env to see real results. We are looking for a rockstar developer...",
                    url: "https://example.com/job/1",
                    salary: "$150k - $200k",
                    platform: "LinkedIn"
                }
            ];
        }

        const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query + ' in ' + location)}&page=1&num_pages=1`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'X-RapidAPI-Key': RAPID_API_KEY,
                    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
                }
            });

            if (!response.ok) {
                console.error(`JSearch API Error: ${response.status} ${response.statusText}`);
                return [];
            }

            const data = await response.json();
            const jobs = data.data || [];

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return jobs.map((job: any) => ({
                id: job.job_id,
                title: job.job_title,
                company: job.employer_name,
                location: `${job.job_city || ''}, ${job.job_country || ''}`.replace(/^, /, ''),
                description: job.job_description,
                url: job.job_apply_link,
                image: job.employer_logo,
                salary: job.job_min_salary && job.job_max_salary
                    ? `$${job.job_min_salary} - $${job.job_max_salary}`
                    : undefined,
                platform: job.job_publisher || 'Aggregator',
                postedAt: job.job_posted_at_datetime_utc
            }));

        } catch (error) {
            console.error("Failed to fetch jobs from JSearch:", error);
            return [];
        }
    },

    /**
     * Finds jobs and marks them as 'isDiscovered' so the user can review them
     * before applying.
     */
    async scoutJobs(userId: string, query: string) {
        const resume = await prisma.resume.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });

        if (!resume) throw new Error("No resume found. Please upload a resume first.");

        const externalJobs = await this.searchJobs(query);
        const discovered = [];

        await UsageService.deductCredits(userId, 5);

        for (const extJob of externalJobs) {
            const analysis = await calculateMatchScore(extJob.description, resume.rawContent);

            const company = await prisma.company.upsert({
                where: { name: extJob.company },
                update: {},
                create: { name: extJob.company }
            });

            const job = await prisma.job.create({
                data: {
                    title: extJob.title,
                    companyName: extJob.company,
                    companyId: company.id,
                    location: extJob.location,
                    description: extJob.description,
                    url: extJob.url,
                    platform: extJob.platform,
                    salary: extJob.salary,
                    isDiscovered: true
                }
            });

            await prisma.application.create({
                data: {
                    userId,
                    jobId: job.id,
                    resumeId: resume.id,
                    status: 'PROSPECT',
                    matchScore: analysis.score,
                    reasoning: analysis.reasoning,
                    matchingSkills: JSON.stringify(analysis.matchingSkills),
                    missingSkills: JSON.stringify(analysis.missingSkills),
                }
            });

            discovered.push(job);
        }

        return discovered;
    },

    /**
     * Uses AI to filter jobs and either creates applications or auto-submits them
     */
    async autoApply(userId: string, query: string): Promise<{ applied: number; skipped: number }> {
        const [resume, user] = await Promise.all([
            prisma.resume.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } }),
            prisma.user.findUnique({ where: { id: userId } })
        ]);

        if (!resume) throw new Error("No resume found.");
        if (!user) throw new Error("User not found.");

        const externalJobs = await this.searchJobs(query);
        let appliedCount = 0;
        let skippedCount = 0;

        await UsageService.deductCredits(userId, 10);

        for (const extJob of externalJobs) {
            const analysis = await calculateMatchScore(extJob.description, resume.rawContent);

            if (analysis.score >= user.minMatchScore) {
                const company = await prisma.company.upsert({
                    where: { name: extJob.company },
                    update: {},
                    create: { name: extJob.company }
                });

                const job = await prisma.job.create({
                    data: {
                        title: extJob.title,
                        companyName: extJob.company,
                        companyId: company.id,
                        location: extJob.location,
                        description: extJob.description,
                        url: extJob.url,
                        platform: extJob.platform,
                        salary: extJob.salary
                    }
                });

                const application = await prisma.application.create({
                    data: {
                        userId,
                        jobId: job.id,
                        resumeId: resume.id,
                        status: 'GENERATED',
                        matchScore: analysis.score,
                        reasoning: analysis.reasoning,
                        matchingSkills: JSON.stringify(analysis.matchingSkills),
                        missingSkills: JSON.stringify(analysis.missingSkills),
                    }
                });

                await ApplicationService.updateContent(application.id);

                // If Full Auto is ON, submit immediately!
                if (user.fullAutoMode) {
                    try {
                        const { SubmissionService } = await import('./submission');
                        await SubmissionService.submit(application.id);
                        console.log(`🤖 Full Auto: Submitted application for ${extJob.title}`);
                    } catch (e) {
                        console.error(`🤖 Full Auto: Submission failed for ${extJob.title}`, e);
                    }
                }

                appliedCount++;
            } else {
                skippedCount++;
            }
        }

        return { applied: appliedCount, skipped: skippedCount };
    }
};
