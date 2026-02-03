import { AutomationEngine } from './src/lib/automation/engine';

async function testAutomation() {
    console.log('--- Testing Automation Engine ---');

    const testData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '1234567890',
        linkedIn: 'https://linkedin.com/in/johndoe',
        pitch: 'I am a highly motivated software engineer with experience in Playwright and Next.js.'
    };

    // Test Greenhouse (using a public job post for testing - Note: This will NOT submit)
    const greenhouseUrl = 'https://boards.greenhouse.io/vimeo/jobs/4523673003';

    try {
        console.log('\nTesting Greenhouse Parser...');
        await AutomationEngine.run(greenhouseUrl, testData);
        console.log('Greenhouse Test Passed (Form filled, not submitted)');
    } catch (error) {
        console.error('Greenhouse Test Failed:', error);
    }

    // Test Lever
    const leverUrl = 'https://jobs.lever.co/lever/09899182-1a48-466d-965a-d1436e2f694e';
    try {
        console.log('\nTesting Lever Parser...');
        await AutomationEngine.run(leverUrl, testData);
        console.log('Lever Test Passed (Form filled, not submitted)');
    } catch (error) {
        console.error('Lever Test Failed:', error);
    }
}

testAutomation().catch(console.error);
