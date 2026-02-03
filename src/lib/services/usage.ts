import { prisma } from '../prisma';

export const UsageService = {
    async getUserCredits(userId: string) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { credits: true }
        });
        return user?.credits || 0;
    },

    async deductCredits(userId: string, amount: number) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { credits: true }
        });

        if (!user || user.credits < amount) {
            throw new Error("Insufficient AI credits. Please upgrade your plan.");
        }

        return prisma.$transaction([
            prisma.user.update({
                where: { id: userId },
                data: {
                    credits: {
                        decrement: amount
                    }
                }
            }),
            prisma.creditTransaction.create({
                data: {
                    userId,
                    amount,
                    type: 'DEBIT',
                    description: `AI Service usage: ${amount} credits deducted.`
                }
            })
        ]);
    }
};
