import { generateStructuredData, generateText } from './service';
import { RESUME_ANALYZER_PROMPT, TAILORED_PITCH_PROMPT, COVER_LETTER_PROMPT, MATCH_ANALYSIS_PROMPT } from './prompts';

export interface AnalyzedResume {
    skills: string[];
    topAchievements: string[];
    summary: string;
}

export interface MatchAnalysis {
    score: number;
    reasoning: string;
    matchingSkills: string[];
    missingSkills: string[];
}

export async function analyzeResume(content: string): Promise<AnalyzedResume> {
    const prompt = RESUME_ANALYZER_PROMPT(content);
    return generateStructuredData<AnalyzedResume>(prompt, {});
}

export async function generatePitch(jobDescription: string, resumeContent: string): Promise<string> {
    const prompt = TAILORED_PITCH_PROMPT(jobDescription, resumeContent);
    return generateText(prompt);
}

export async function generateCoverLetter(jobDescription: string, resumeContent: string): Promise<string> {
    const prompt = COVER_LETTER_PROMPT(jobDescription, resumeContent);
    return generateText(prompt);
}

export async function calculateMatchScore(jobDescription: string, resumeContent: string): Promise<MatchAnalysis> {
    const prompt = MATCH_ANALYSIS_PROMPT(jobDescription, resumeContent);
    return generateStructuredData<MatchAnalysis>(prompt, {});
}
