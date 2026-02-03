import { prisma } from '../prisma';
import { parseJobDescription } from '../ai/jobs';

export const JobService = {
    async createFromDescription(description: string) {
        const parsed = await parseJobDescription(description);

        const company = await prisma.company.upsert({
            where: { name: parsed.company },
            update: {},
            create: { name: parsed.company }
        });

        return prisma.job.create({
            data: {
                title: parsed.title,
                companyName: parsed.company,
                companyId: company.id,
                location: parsed.location,
                description: description,
            }
        });
    },

    async getAll() {
        return prisma.job.findMany({
            orderBy: { createdAt: 'desc' }
        });
    },

    async getById(id: string) {
        return prisma.job.findUnique({
            where: { id },
            include: {
                applications: true
            }
        });
    }
};
