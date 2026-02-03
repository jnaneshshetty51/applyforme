import { prisma } from '@/lib/prisma';
import { JobSourcingService } from '../services/sourcing';

export const GhostEngine = {
    /**
     * Simulates a "Ghost Pulse" - a background run that discovers jobs
     * for all active Ghost Mode users.
     */
    async pulse() {
        console.log('👻 Ghost Mode: Starting background pulse...');

        const activeUsers = await prisma.user.findMany({
            where: {
                ghostModeActive: true,
                scoutingQuery: { not: null }
            }
        });

        console.log(`👻 Ghost Mode: Found ${activeUsers.length} active users.`);

        const results = [];

        for (const user of activeUsers) {
            try {
                console.log(`👻 Ghost Mode: Scouting for ${user.email} with query "${user.scoutingQuery}"`);

                // In a real background worker, we'd handle rate limiting and credits more robustly
                const discovered = await JobSourcingService.scoutJobs(user.id, user.scoutingQuery!);

                results.push({
                    userId: user.id,
                    discoveredCount: discovered.length
                });

                console.log(`👻 Ghost Mode: Discovered ${discovered.length} jobs for ${user.email}`);
            } catch (error) {
                console.error(`👻 Ghost Mode: Failed for user ${user.id}:`, error);
            }
        }

        console.log('👻 Ghost Mode: Pulse completed.');
        return results;
    }
};
