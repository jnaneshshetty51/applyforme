import { chromium, Browser, Page } from 'playwright';
import { GreenhouseFiller } from './greenhouse';
import { LeverFiller } from './lever';

export interface ApplicationData {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    resumeUrl?: string;
    pitch?: string;
    coverLetter?: string;
    linkedIn?: string;
    portfolio?: string;
}

export const AutomationEngine = {
    async run(url: string, data: ApplicationData) {
        console.log(`🚀 Starting automation engine for: ${url}`);

        const browser: Browser = await chromium.launch({ headless: true });
        const context = await browser.newContext();
        const page: Page = await context.newPage();

        try {
            if (url.includes('greenhouse.io')) {
                await GreenhouseFiller.fill(page, url, data);
            } else if (url.includes('lever.co')) {
                await LeverFiller.fill(page, url, data);
            } else {
                throw new Error('Unsupported platform. Only Greenhouse and Lever are currently supported.');
            }

            console.log('✅ Form filled successfully!');
            // In a real scenario, we might want to wait for submission confirmation here
            // await page.click('#submit_app'); 

            return { success: true };
        } catch (error) {
            console.error('❌ Automation failed:', error);
            throw error;
        } finally {
            await browser.close();
        }
    }
};
