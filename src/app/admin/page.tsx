import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export default async function AdminDashboard() {
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
        redirect('/');
    }

    const [userCount, jobCount, applicationCount] = await Promise.all([
        prisma.user.count(),
        prisma.job.count(),
        prisma.application.count(),
    ]);

    return (
        <div className="min-h-screen bg-background p-8">
            <header className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
                    <p className="text-muted-foreground">System overview and management</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/dashboard" className="text-sm font-medium hover:underline">
                        Go to User Dashboard
                    </Link>
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">
                        Admin Mode
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Users</h3>
                    <p className="text-4xl font-black mt-2">{userCount}</p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Jobs Scouted</h3>
                    <p className="text-4xl font-black mt-2">{jobCount}</p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Applications</h3>
                    <p className="text-4xl font-black mt-2">{applicationCount}</p>
                </Card>
            </div>

            <div className="bg-card border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Recent System Activity</h2>
                <p className="text-muted-foreground text-sm">Activity logs coming soon...</p>
                {/* Placeholder for list of recent signups or applications */}
            </div>
        </div>
    );
}
