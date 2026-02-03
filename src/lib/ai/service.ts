import { OpenAI } from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null;

const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
export async function generateStructuredData<T>(prompt: string, schema: any): Promise<T> {
    if (openai) {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
        });
        return JSON.parse(response.choices[0].message.content || '{}') as T;
    }

    if (genAI) {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        // Simple parsing for Gemini, assuming it returns JSON
        return JSON.parse(text.replace(/```json|```/g, '')) as T;
    }

    throw new Error('No AI provider configured. Please add OPENAI_API_KEY or GEMINI_API_KEY to .env');
}

export async function generateText(prompt: string): Promise<string> {
    if (openai) {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
        });
        return response.choices[0].message.content || '';
    }

    if (genAI) {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    }

    throw new Error('No AI provider configured. Please add OPENAI_API_KEY or GEMINI_API_KEY to .env');
}
