import { prisma } from '../prisma';
import { generateStructuredData } from '../ai/service';
import { INTERVIEW_GENERATION_PROMPT, INTERVIEW_EVALUATION_PROMPT } from '../ai/prompts';

export const InterviewService = {
    /**
     * Start a new interview session for an application
     */
    async startInterview(applicationId: string) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: { job: true, resume: true }
        });

        if (!application) throw new Error("Application not found");

        // 1. Create the Interview record
        const interview = await prisma.interview.create({
            data: {
                applicationId,
                status: 'STARTED'
            }
        });

        // 2. Generate Questions via AI
        const generation = await generateStructuredData<{ questions: { text: string }[] }>(
            INTERVIEW_GENERATION_PROMPT(
                application.job.title,
                application.job.companyName,
                application.job.description,
                application.resume.rawContent
            ),
            {}
        );

        // 3. Save Questions
        const questions = await Promise.all(
            generation.questions.map(q =>
                prisma.interviewQuestion.create({
                    data: {
                        interviewId: interview.id,
                        question: q.text
                    }
                })
            )
        );

        return { interview, questions };
    },

    /**
     * Submit an answer for a specific question and get AI feedback
     */
    async submitAnswer(questionId: string, answer: string) {
        const question = await prisma.interviewQuestion.findUnique({
            where: { id: questionId },
            include: { interview: true }
        });

        if (!question) throw new Error("Question not found");

        // 1. Evaluate via AI
        const evaluation = await generateStructuredData<{ score: number, feedback: string }>(
            INTERVIEW_EVALUATION_PROMPT(question.question, answer),
            {}
        );

        // 2. Update Question
        await prisma.interviewQuestion.update({
            where: { id: questionId },
            data: {
                answer,
                score: evaluation.score,
                feedback: evaluation.feedback
            }
        });

        return evaluation;
    },

    /**
     * Finalize the interview and calculate overall score
     */
    async completeInterview(interviewId: string) {
        const questions = await prisma.interviewQuestion.findMany({
            where: { interviewId }
        });

        const totalScore = questions.reduce((acc, q) => acc + (q.score || 0), 0);
        const averageScore = Math.round(totalScore / questions.length);

        const interview = await prisma.interview.update({
            where: { id: interviewId },
            data: {
                status: 'COMPLETED',
                score: averageScore,
                feedback: `Overall performance: ${averageScore}/100. Practicing these specific areas will yield the best results.`
            }
        });

        return interview;
    }
};
