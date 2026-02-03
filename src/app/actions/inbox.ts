"use server";

import { auth } from "@/auth";
import { InboxService } from "@/lib/services/inbox";
import { revalidatePath } from "next/cache";

export async function scanEmailsAction() {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) throw new Error("Unauthorized");

    // Simulate receiving a few different types of emails
    const mockEmails = [
        {
            sender: "recruiters@vimeo.com",
            subject: "Interview Request: Senior Frontend Engineer",
            content: "Hi there! We loved your application and would like to invite you for a first round interview next Tuesday at 10 AM. Please join via this link: https://zoom.us/j/123456"
        },
        {
            sender: "hr@techgiant.com",
            subject: "Update on your application",
            content: "Thank you for your interest in the position. At this time, we have decided to move forward with other candidates who more closely match our current needs."
        }
    ];

    for (const email of mockEmails) {
        await InboxService.processEmail(userId, email.sender, email.subject, email.content);
    }

    revalidatePath("/dashboard/inbox");
    revalidatePath("/dashboard/applications");

    return { success: true };
}
