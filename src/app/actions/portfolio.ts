"use server";

import { PortfolioService } from "@/lib/services/portfolio";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function generatePortfolioAction() {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) throw new Error("Unauthorized");

    await PortfolioService.generatePortfolio(userId);
    revalidatePath("/dashboard/portfolio");
}

export async function updatePortfolioThemeAction(theme: string) {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) throw new Error("Unauthorized");

    await PortfolioService.updateTheme(userId, theme);
    revalidatePath("/dashboard/portfolio");
}

export async function togglePortfolioPublishedAction(published: boolean) {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) throw new Error("Unauthorized");

    await PortfolioService.togglePublished(userId, published);
    revalidatePath("/dashboard/portfolio");
}
