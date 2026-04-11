import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from 'openai';

export interface ParsedJD {
  company: string;
  role: string;
  location: string;
  seniority: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  suggestions: string[];
}

const getOpenAIClient = (): OpenAI | null => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey.startsWith('your_')) return null;
  return new OpenAI({ apiKey });
};

const getGeminiClient = (): GoogleGenerativeAI | null => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenerativeAI(apiKey);
};

const getMockParsedJD = (jdText: string): ParsedJD => {
  const cleanedText = jdText.replace(/\s+/g, ' ').trim();
  const firstSentence = cleanedText.split(/[\.\n]/)[0] || '';
  const titleMatch = firstSentence.match(/(Senior|Junior|Lead|Principal)?\s*([A-Za-z ]+?)(?: Engineer| Developer| Manager| Specialist| Analyst)/i);
  const role = titleMatch?.[0]?.trim() || 'Software Engineer';

  return {
    company: 'Target Company',
    role,
    location: 'Remote',
    seniority: titleMatch?.[1]?.trim() || 'Mid',
    requiredSkills: ['Communication', 'Problem solving', 'Team collaboration'],
    niceToHaveSkills: ['Time management', 'Leadership', 'Adaptability'],
    suggestions: [
      `Highlight your experience in ${role} responsibilities`,
      'Include measurable achievements and results',
      'Show how you solved problems and improved processes',
      'Tailor your resume to the job description keywords',
      'Emphasize teamwork and communication skills'
    ]
  };
};

export const parseJD = async (jdText: string): Promise<ParsedJD> => {
  const prompt = `
    You are a job description parser. Parse the following job description and return a JSON object with these exact fields:
    - company: company name (string)
    - role: job title (string)
    - location: job location (string)
    - seniority: seniority level like Junior, Mid, Senior (string)
    - requiredSkills: array of required skills (string[])
    - niceToHaveSkills: array of nice to have skills (string[])
    - suggestions: array of 3 to 5 resume bullet points tailored specifically for this role (string[])

    Return ONLY the JSON object, no extra text.

    Job Description:
    ${jdText}
  `;

  try {
    // Try Gemini first (Free Tier)
    const gemini = getGeminiClient();
    if (gemini) {
      console.log('Using Gemini API...');
      const model = gemini.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]) as ParsedJD;
      }
    }

    // Fallback to OpenAI
    const openai = getOpenAIClient();
    if (openai) {
      console.log('Using OpenAI API...');
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
        max_tokens: 600
      });

      const content = response.choices?.[0]?.message?.content?.trim();
      if (content) {
        const jsonString = content.slice(content.indexOf('{'), content.lastIndexOf('}') + 1);
        return JSON.parse(jsonString) as ParsedJD;
      }
    }

    console.warn('No AI API key provided or AI failed. Using mock data.');
    return getMockParsedJD(jdText);
  } catch (error) {
    console.error('AI Parsing Error:', error);
    return getMockParsedJD(jdText);
  }
};
