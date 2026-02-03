import { Page } from 'playwright';
import { ApplicationData } from './engine';

export const GreenhouseFiller = {
    async fill(page: Page, url: string, data: ApplicationData) {
        await page.goto(url);

        // Wait for form to load
        await page.waitForSelector('#application_form');

        console.log('Filling Greenhouse form...');

        // Standard fields
        await page.fill('#first_name', data.firstName);
        await page.fill('#last_name', data.lastName);
        await page.fill('#email', data.email);
        if (data.phone) await page.fill('#phone', data.phone);

        // Resume upload (Simulated for now, would need local file path)
        // if (data.resumeUrl) {
        //    const [fileChooser] = await Promise.all([
        //        page.waitForEvent('filechooser'),
        //        page.click('button[data-source="attach"]')
        //    ]);
        //    await fileChooser.setFiles(data.resumeUrl);
        // }

        // Social / Portfolio
        if (data.linkedIn) await page.fill('input[autocomplete="custom-question-linkedin-profile"]', data.linkedIn);
        if (data.portfolio) await page.fill('input[autocomplete="custom-question-website"]', data.portfolio);

        // Cover Letter / Pitch
        if (data.coverLetter || data.pitch) {
            const content = data.coverLetter || data.pitch;
            // Greenhouse often has a "Cover Letter" link or area
            const hasTextBox = await page.$('#cover_letter_text');
            if (hasTextBox) {
                await page.fill('#cover_letter_text', content!);
            }
        }

        console.log('Greenhouse form filled.');
    }
};
