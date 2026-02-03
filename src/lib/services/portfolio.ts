import { prisma } from '../prisma';
import { generateStructuredData } from '../ai/service';
import { PORTFOLIO_GENERATION_PROMPT } from '../ai/prompts';

export interface PortfolioContent {
    title: string;
    bio: string;
    highlights: { title: string; description: string }[];
    suggestedSlug: string;
}

export const PortfolioService = {
    /**
     * Generate or regenerate portfolio content for a user
     */
    async generatePortfolio(userId: string) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                resumes: true,
                applications: {
                    include: { job: true },
                    take: 5
                }
            }
        });

        if (!user) throw new Error("User not found");

        // 1. Generate via AI
        const content = await generateStructuredData<PortfolioContent>(
            PORTFOLIO_GENERATION_PROMPT(
                user.name || "Professional",
                user.resumes.map(r => r.rawContent.substring(0, 1000)),
                user.applications
            ),
            {}
        );

        // 2. Upsert portfolio
        const portfolio = await prisma.portfolio.upsert({
            where: { userId },
            update: {
                title: content.title,
                bio: content.bio,
                sections: JSON.stringify(content.highlights),
                slug: content.suggestedSlug.toLowerCase(),
            },
            create: {
                userId,
                title: content.title,
                bio: content.bio,
                sections: JSON.stringify(content.highlights),
                slug: content.suggestedSlug.toLowerCase(),
                theme: "modern",
                published: false
            }
        });

        return portfolio;
    },

    async togglePublished(userId: string, published: boolean) {
        return await prisma.portfolio.update({
            where: { userId },
            data: { published }
        });
    },

    async updateTheme(userId: string, theme: string) {
        return await prisma.portfolio.update({
            where: { userId },
            data: { theme }
        });
    }
};
