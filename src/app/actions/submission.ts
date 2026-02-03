"use server";

import { SubmissionService } from "@/lib/services/submission";
import { revalidatePath } from "next/cache";

export async function submitApplicationAction(applicationId: string) {
    try {
        await SubmissionService.submit(applicationId);
        revalidatePath(`/dashboard/applications/\${applicationId}`);
        revalidatePath('/dashboard/applications');
        revalidatePath('/dashboard/jobs');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
