"use server";

import { InterviewService } from "@/lib/services/interviews";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function startInterviewAction(applicationId: string) {
    const { interview } = await InterviewService.startInterview(applicationId);
    revalidatePath(`/dashboard/applications/${applicationId}`);
    redirect(`/dashboard/applications/${applicationId}/interview/${interview.id}`);
}

export async function submitAnswerAction(questionId: string, answer: string, interviewId: string, appId: string) {
    await InterviewService.submitAnswer(questionId, answer);
    revalidatePath(`/dashboard/applications/${appId}/interview/${interviewId}`);
}

export async function completeInterviewAction(interviewId: string, appId: string) {
    await InterviewService.completeInterview(interviewId);
    revalidatePath(`/dashboard/applications/${appId}`);
    redirect(`/dashboard/applications/${appId}`);
}
