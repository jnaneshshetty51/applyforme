export const MATCH_ANALYSIS_PROMPT = (jobDescription: string, resumeContent: string) => `
Compare the following job description and resume. 

Return a JSON object with:
{
  "score": 0-100,
  "reasoning": "brief explanation",
  "matchingSkills": ["skill1", "skill2"],
  "missingSkills": ["missing1", "missing2"]
}

Job Description:
${jobDescription}

Resume Content:
${resumeContent}
`;

export const EMAIL_PARSER_PROMPT = (subject: string, content: string) => `
Analyze the following email and categorize it.

Return a JSON object with:
{
  "category": "INTERVIEW" | "REJECTION" | "FOLLOW_UP" | "OTHER",
  "sentiment": "POSITIVE" | "NEGATIVE" | "NEUTRAL",
  "reasoning": "brief explanation",
  "meetingDate": "ISO date string or null",
  "meetingLink": "URL or null"
}

Subject: ${subject}
Content: ${content}
`;

export const INTERVIEW_GENERATION_PROMPT = (title: string, company: string, description: string, resume: string) => `
You are a world-class interviewer for the role of ${title} at ${company}.
Based on the job description and user's resume below, generate 3 highly targeted interview questions.

Job Description: ${description}
Resume: ${resume}

Return a JSON object with:
{
  "questions": [
    { "text": "behavioral or technical question 1" },
    { "text": "behavioral or technical question 2" },
    { "text": "behavioral or technical question 3" }
  ]
}
`;

export const INTERVIEW_EVALUATION_PROMPT = (question: string, answer: string) => `
Evaluate the following interview answer for the question: "${question}"

Answer: ${answer}

Return a JSON object with:
{
  "score": 0-100,
  "feedback": "constructive feedback on how to improve"
}
`;

export const SALARY_BENCHMARK_PROMPT = (title: string, company: string, location: string, description: string, resume: string) => `
You are a career compensation expert. Analyze the following job and candidate details to provide salary benchmarks and a negotiation strategy.

Job: ${title} at ${company} (${location})
Description: ${description}
Candidate Resume Summary: ${resume}

Return a JSON object with:
{
  "benchmark": {
    "low": number,
    "median": number,
    "high": number,
    "currency": "USD",
    "notes": "Market context (e.g., 'High cost of living premium', 'Tech giant premium')"
  },
  "negotiationStrategy": "Markdown formatted script and strategy including: 
    1. Initial approach
    2. How to handle the 'what is your range' question
    3. Counter-offer script focusing on specific value match based on resume."
}
`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PORTFOLIO_GENERATION_PROMPT = (name: string, resumes: string[], applications: any[]) => `
You are a personal branding expert. Create a professional portfolio content for ${name}.

Context:
Resumes: ${resumes.join('\n')}
Applied Jobs: ${applications.map(a => a.job.title + " at " + a.job.companyName).join(', ')}

Return a JSON object with:
{
  "title": "Professional tagline (e.g. Senior Fullstack Engineer & Architecture Enthusiast)",
  "bio": "Compelling 3-sentence professional bio",
  "highlights": [
    { "title": "Achievement 1", "description": "1-sentence detail" },
    { "title": "Achievement 2", "description": "1-sentence detail" },
    { "title": "Achievement 3", "description": "1-sentence detail" }
  ],
  "suggestedSlug": "url-friendly-name"
}
`;

export const RESUME_ANALYZER_PROMPT = (resumeContext: string) => `
Analyze the following resume and extract key information.
Resume: ${resumeContext}
Return a JSON object with: { "skills": ["skill1"], "experience": ["job1"], "education": ["degree"] }
`;

export const TAILORED_PITCH_PROMPT = (resume: string, job: string) => `
Write a 3-sentence elevator pitch connecting this resume to this job.
Resume: ${resume}
Job: ${job}
Return string.
`;

export const COVER_LETTER_PROMPT = (resume: string, job: string) => `
Write a professional cover letter.
Resume: ${resume}
Job: ${job}
Return string.
`;

export const JOB_PARSER_PROMPT = (description: string) => `
Extract job details.
Description: ${description}
Return JSON: { "title": "string", "company": "string", "skills": [] }
`;
