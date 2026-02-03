"use server";

import { JobService } from "@/lib/services/jobs";
import { revalidatePath } from "next/cache";

export async function addJobAction(formData: FormData) {
    const description = formData.get("description") as string;
    if (!description) return { error: "Description is required" };

    try {
        const job = await JobService.createFromDescription(description);
        revalidatePath("/dashboard/jobs");
        return { success: true, jobId: job.id };
    } catch (error) {
        console.error("Failed to add job:", error);
        return { error: "Failed to parse job description" };
    }
}
