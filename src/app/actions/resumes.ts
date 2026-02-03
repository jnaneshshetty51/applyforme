"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { ResumeService } from "@/lib/services/resumes";

export async function addResumeAction(content: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        return { error: "You must be logged in to add a resume." };
    }

    try {
        const resume = await ResumeService.create(userId, content);

        revalidatePath("/dashboard/resumes");
        revalidatePath("/dashboard");

        return { success: true, resumeId: resume.id };
    } catch (error: any) {
        console.error("Failed to add resume:", error);
        return { error: "Failed to save resume." };
    }
}
