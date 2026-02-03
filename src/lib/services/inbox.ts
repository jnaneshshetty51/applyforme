import { prisma } from '../prisma';
import { generateStructuredData } from '../ai/service';
import { EMAIL_PARSER_PROMPT } from '../ai/prompts';

export interface EmailAnalysis {
    category: 'INTERVIEW' | 'REJECTION' | 'FOLLOW_UP' | 'OTHER';
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
    reasoning: string;
    meetingDate: string | null;
    meetingLink: string | null;
}

export const InboxService = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async sync(user: any) {
        // Implementation for sync method would go here
        console.log(`Syncing inbox for user: ${user.id}`);
    },
    /**
     * Process a new email, categorize it with AI, and update application status.
     */
    async processEmail(userId: string, sender: string, subject: string, content: string) {
        console.log(`📧 Processing email from ${sender}: ${subject}`);

        // 1. Ask AI to analyze the email
        const analysis = await generateStructuredData<EmailAnalysis>(
            EMAIL_PARSER_PROMPT(subject, content),
            {}
        );

        // 2. Try to find the linked application
        // In a real app, we might search for the sender's domain or keywords in the email
        const application = await prisma.application.findFirst({
            where: {
                userId,
                job: {
                    OR: [
                        { companyName: { contains: sender.split('@')[0] } },
                        { title: { contains: subject } }
                    ]
                }
            },
            include: { job: true }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }) as any; // Cast to any to bypass strict Prisma include type mismatch in local env

        const message = await prisma.message.create({
            data: {
                userId,
                applicationId: application?.id,
                sender,
                subject,
                content,
                category: analysis.category,
                sentiment: analysis.sentiment,
                meetingDate: analysis.meetingDate ? new Date(analysis.meetingDate) : null,
                meetingLink: analysis.meetingLink,
            }
        });

        // 4. If an application was found, update its status
        if (application) {
            let newStatus = application.status;
            if (analysis.category === 'INTERVIEW') newStatus = 'INTERVIEWING';
            if (analysis.category === 'REJECTION') newStatus = 'REJECTED';
            if (analysis.category === 'FOLLOW_UP' && application.status === 'APPLIED') newStatus = 'FOLLOWED_UP';

            if (newStatus !== application.status) {
                await prisma.application.update({
                    where: { id: application.id },
                    data: { status: newStatus }
                });
                console.log(`✅ Updated application status for ${application.job.companyName} to ${newStatus}`);
            }
        }

        return message;
    },

    /**
     * Get all messages for a user
     */
    async getMessages(userId: string) {
        return prisma.message.findMany({
            where: { userId },
            orderBy: { receivedAt: 'desc' },
            include: { application: { include: { job: true } } }
        });
    }
};
