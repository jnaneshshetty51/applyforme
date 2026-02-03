"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { GhostEngine } from "@/lib/automation/ghost";

export async function toggleGhostModeAction(active: boolean, query?: string) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) throw new Error("Unauthorized");

    await prisma.user.update({
        where: { id: userId },
        data: {
            ghostModeActive: active,
            scoutingQuery: query || null
        }
    });

    revalidatePath("/dashboard/jobs");
    return { success: true };
}

export async function triggerGhostPulseAction() {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized");

    // In a real app, this would be a CRON job. 
    // For the demo, we allow manual triggering.
    const results = await GhostEngine.pulse();

    revalidatePath("/dashboard/jobs");
    revalidatePath("/dashboard/applications");

    return { success: true, results };
}

export async function updateFullAutoSettingsAction(fullAuto: boolean, minScore: number) {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) throw new Error("Unauthorized");

    await prisma.user.update({
        where: { id: userId },
        data: {
            fullAutoMode: fullAuto,
            minMatchScore: minScore
        }
    });

    revalidatePath("/dashboard/jobs");
    return { success: true };
}
