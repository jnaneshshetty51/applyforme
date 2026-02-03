import { prisma } from '../prisma';
import { calculateMatchScore, generatePitch, generateCoverLetter } from '../ai/resumes';

export const ApplicationService = {
    async createWithAI(userId: string, jobId: string) {
        const job = await prisma.job.findUnique({ where: { id: jobId } });
        const resume = await prisma.resume.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });

        if (!job || !resume) {
            throw new Error('Job or Resume not found');
        }

        const { score, reasoning, matchingSkills, missingSkills } = await calculateMatchScore(job.description, resume.rawContent);
        const pitch = await generatePitch(job.description, resume.rawContent);
        const coverLetter = await generateCoverLetter(job.description, resume.rawContent);

        return prisma.application.create({
            data: {
                userId,
                jobId,
                resumeId: resume.id,
                status: 'GENERATED',
                matchScore: score,
                reasoning: reasoning,
                pitch: pitch,
                coverLetter: coverLetter,
                matchingSkills: JSON.stringify(matchingSkills),
                missingSkills: JSON.stringify(missingSkills),
            }
        });
    },

    async updateContent(applicationId: string) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: { job: true, resume: true }
        });

        if (!application) throw new Error("Application not found");

        const pitch = await generatePitch(application.job.description, application.resume.rawContent);
        const coverLetter = await generateCoverLetter(application.job.description, application.resume.rawContent);

        return prisma.application.update({
            where: { id: applicationId },
            data: { pitch, coverLetter }
        });
    },

    async getForUser(userId: string) {
        return prisma.application.findMany({
            where: { userId },
            include: {
                job: true
            }
        });
    }
};
