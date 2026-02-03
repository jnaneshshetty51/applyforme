import { Page } from 'playwright';
import { ApplicationData } from './engine';

export const LeverFiller = {
    async fill(page: Page, url: string, data: ApplicationData) {
        // Lever URLs often end with /apply
        const applyUrl = url.endsWith('/apply') ? url : `${url}/apply`;
        await page.goto(applyUrl);

        console.log('Filling Lever form...');

        // Standard fields
        await page.fill('input[name="name"]', `${data.firstName} ${data.lastName}`);
        await page.fill('input[name="email"]', data.email);
        if (data.phone) await page.fill('input[name="phone"]', data.phone);

        // LinkedIn
        if (data.linkedIn) await page.fill('input[name="urls[LinkedIn]"]', data.linkedIn);
        if (data.portfolio) await page.fill('input[name="urls[Portfolio]"]', data.portfolio);

        // Additional Information (Pitch)
        if (data.pitch || data.coverLetter) {
            await page.fill('textarea[name="comments"]', (data.pitch || data.coverLetter)!);
        }

        console.log('Lever form filled.');
    }
};
