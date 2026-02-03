"use server";

import { SalaryService } from "@/lib/services/salary";
import { revalidatePath } from "next/cache";

export async function runSalaryAnalysisAction(applicationId: string) {
    await SalaryService.generateAnalysis(applicationId);
    revalidatePath(`/dashboard/applications/${applicationId}`);
}
