"use server";

import { SubmissionService } from "@/lib/services/submission";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function submitApplicationAction(applicationId: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        return { error: "You must be logged in." };
    }

    try {
        await SubmissionService.submit(applicationId);

        revalidatePath(`/dashboard/applications/${applicationId}`);
        revalidatePath("/dashboard/applications");
        revalidatePath("/dashboard");

        return { success: true };
    } catch (error: any) {
        console.error("Submission failed:", error);
        return { error: error.message || "Failed to submit application." };
    }
}
