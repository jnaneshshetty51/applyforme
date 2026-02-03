"use server";

import { JobSourcingService } from "@/lib/services/sourcing";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function autoApplyAction(query: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        return { error: "You must be logged in." };
    }

    try {
        const result = await JobSourcingService.autoApply(userId, query);

        revalidatePath("/dashboard/jobs");
        revalidatePath("/dashboard/applications");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: `Successfully applied to ${result.applied} jobs. ${result.skipped} jobs were skipped due to low match scores.`
        };
    } catch (error: any) {
        console.error("Auto-apply failed:", error);
        return { error: error.message || "Failed to auto-apply." };
    }
}

export async function scoutJobsAction(query: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        return { error: "You must be logged in." };
    }

    try {
        const result = await JobSourcingService.scoutJobs(userId, query);

        revalidatePath("/dashboard/jobs");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: `Scouted ${result.length} new opportunities for you. Review them below!`
        };
    } catch (error: any) {
        console.error("Scouting failed:", error);
        return { error: error.message || "Failed to scout jobs." };
    }
}
