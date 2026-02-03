"use server";

import { ApplicationService } from "@/lib/services/applications";
import { UsageService } from "@/lib/services/usage";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function applyForJobAction(jobId: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        return { error: "You must be logged in to apply." };
    }

    try {
        await UsageService.deductCredits(userId, 5);
        const application = await ApplicationService.createWithAI(userId, jobId);
        revalidatePath(`/dashboard/jobs/${jobId}`);
        revalidatePath("/dashboard/applications");
        revalidatePath("/dashboard");

        return { success: true, applicationId: application.id };
    } catch (error: any) {
        console.error("Application failed:", error);
        return { error: error.message || "Failed to generate application." };
    }
}
