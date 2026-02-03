import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { InterviewClient } from "./InterviewClient";

type PageProps = {
    params: Promise<{ id: string; interviewId: string }>;
};

export default async function InterviewSession({ params }: PageProps) {
    const { id, interviewId } = await params;
    const session = await auth();
    const userId = session?.user?.id;

    const interview = await prisma.interview.findUnique({
        where: { id: interviewId },
        include: {
            questions: true,
            application: { include: { job: true } }
        }
    });

    if (!interview || interview.application.userId !== userId) notFound();

    return (
        <InterviewClient
            interview={interview}
            questions={interview.questions}
            applicationId={id}
        />
    );
}
