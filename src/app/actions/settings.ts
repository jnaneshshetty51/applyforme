"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { randomBytes } from "crypto";

export async function generateApiTokenAction() {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
        throw new Error("Unauthorized");
    }

    const newToken = `af_${randomBytes(24).toString('hex')}`;

    await prisma.user.update({
        where: { id: userId },
        data: { apiToken: newToken }
    });

    revalidatePath("/dashboard/settings");
    return { success: true, token: newToken };
}
