import { generateStructuredData } from './service';
import { JOB_PARSER_PROMPT } from './prompts';

export interface ParsedJob {
    title: string;
    company: string;
    location?: string;
    keyResponsibilities: string[];
    requiredSkills: string[];
    preferredSkills: string[];
    experienceLevel: string;
}

export async function parseJobDescription(description: string): Promise<ParsedJob> {
    const prompt = JOB_PARSER_PROMPT(description);
    return generateStructuredData<ParsedJob>(prompt, {});
}
