import { prisma } from '../prisma';
import { analyzeResume } from '../ai/resumes';

export const ResumeService = {
    async create(userId: string, content: string, fileUrl?: string) {
        const analysis = await analyzeResume(content);

        return prisma.resume.create({
            data: {
                userId,
                fileUrl,
                content: JSON.stringify(analysis),
                rawContent: content,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        });
    },

    async getLatestForUser(userId: string) {
        return prisma.resume.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });
    }
};
