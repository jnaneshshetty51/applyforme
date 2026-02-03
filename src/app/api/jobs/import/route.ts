import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { JobService } from '@/lib/services/jobs';

export async function POST(req: NextRequest) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const user = await prisma.user.findUnique({
        where: { apiToken: token }
    });

    if (!user) {
        return NextResponse.json({ error: 'Invalid API Token' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { description, url, company, title } = body;

        if (!description) {
            return NextResponse.json({ error: 'Description is required' }, { status: 400 });
        }

        // Use JobService to create/parse the job
        // Note: JobService.createFromDescription currently doesn't take URL/Company/Title
        // but it parses them from description. We'll update it or handle it here.
        const job = await JobService.createFromDescription(description);

        // Update the job with provided URL and platform if available
        await prisma.job.update({
            where: { id: job.id },
            data: {
                url: url || job.url,
                companyName: company || job.companyName,
                title: title || job.title,
                isDiscovered: true // Mark as discovered via extension
            }
        });

        return NextResponse.json({ success: true, jobId: job.id });
    } catch (error) {
        console.error('Extension Import Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
