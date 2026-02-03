import { prisma } from '../prisma';
import { AutomationEngine } from '../automation/engine';

export const SubmissionService = {
    /**
     * Submits an application to an external job portal/API
     */
    async submit(applicationId: string) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: {
                job: true,
                user: true,
                resume: true
            }
        });

        if (!application) throw new Error("Application not found");
        if (!application.job.url) throw new Error("Job URL is missing for automation");

        // 1. Update status to SUBMITTING
        await prisma.application.update({
            where: { id: applicationId },
            data: { status: 'SUBMITTING' }
        });

        const nameParts = (application.user.name || 'User').split(' ');
        const firstName = nameParts[0];
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : 'Applicant';

        try {
            // 2. Run Playwright Automation
            await AutomationEngine.run(application.job.url, {
                firstName,
                lastName,
                email: application.user.email || '',
                pitch: application.pitch || undefined,
                coverLetter: application.coverLetter || undefined,
            });

            // 3. Finalize status
            return prisma.application.update({
                where: { id: applicationId },
                data: { status: 'SUBMITTED' }
            });
        } catch (error) {
            console.error('Submission failed:', error);
            await prisma.application.update({
                where: { id: applicationId },
                data: { status: 'FAILED' }
            });
            throw error;
        }
    }
};
