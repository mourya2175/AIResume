
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, GeneratedResume, ResumeGrade } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateResume = async (profile: UserProfile): Promise<GeneratedResume> => {
  const prompt = `
    Generate a highly professional, ATS-optimized resume for a QA Professional.
    Focus on ${profile.targetDomain} Testing.
    
    Task:
    Extract the name, contact info, experience level, and current role from the "Existing Profile Content" and "Additional Details". 
    If not explicitly found, infer a professional title based on the content provided.

    Input Data:
    QA Domain Focus: ${profile.targetDomain}
    LinkedIn: ${profile.linkedIn || 'N/A'}
    GitHub: ${profile.github || 'N/A'}
    YouTube: ${profile.youtube || 'N/A'}
    Blogs: ${profile.blogs || 'N/A'}
    Extra Context/Details: ${profile.additionalDetails || 'N/A'}
    Existing Profile/Resume Text: ${profile.resumeFileContent || 'None provided'}

    Instructions:
    1. Tailor bullet points to emphasize impact (e.g., "Architected a custom framework using Playwright reducing CI execution time by 60%").
    2. Include relevant tools for ${profile.targetDomain} QA (e.g., Selenium, Playwright, JMeter, Burp Suite, Postman, Appium).
    3. Ensure the summary is punchy and professional.
    4. Provide the output in the specified JSON schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          header: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              title: { type: Type.STRING },
              contact: { type: Type.ARRAY, items: { type: Type.STRING } },
              summary: { type: Type.STRING },
            },
            required: ["name", "title", "contact", "summary"],
          },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                role: { type: Type.STRING },
                period: { type: Type.STRING },
                bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["company", "role", "period", "bullets"],
            },
          },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                items: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["category", "items"],
            },
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                degree: { type: Type.STRING },
                institution: { type: Type.STRING },
                year: { type: Type.STRING },
              },
              required: ["degree", "institution", "year"],
            },
          },
          certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["header", "experience", "skills", "education", "certifications"],
      },
    },
  });

  return JSON.parse(response.text);
};

export const gradeResume = async (profile: UserProfile): Promise<ResumeGrade> => {
  const prompt = `
    Grade this QA Professional's resume/profile for ${profile.targetDomain} testing.
    
    Task:
    Analyze the "Existing Profile Content" and "Additional Details" to evaluate the candidate's seniority and skill level.

    Input Data:
    Target Domain: ${profile.targetDomain}
    Resume/Profile Text: ${profile.resumeFileContent || 'Not provided'}
    Additional Details: ${profile.additionalDetails || 'N/A'}
    Online Presence: GitHub: ${profile.github}, LinkedIn: ${profile.linkedIn}, YouTube: ${profile.youtube}, Blogs: ${profile.blogs}

    Evaluate based on:
    1. ATS Friendliness
    2. Tool Mastery (Relevant to modern ${profile.targetDomain} trends like AI in testing, k6, Playwright, cloud-native testing)
    3. Accomplishment Focus (Quantified results)
    4. Online Presence (Portfolio/GitHub impact)
    
    Identify specific "Trending Skills" the user is missing for their domain.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER },
          categories: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                feedback: { type: Type.STRING },
              },
              required: ["name", "score", "feedback"],
            },
          },
          suggestedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvementChecklist: { type: Type.ARRAY, items: { type: Type.STRING } },
          trendingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["overallScore", "categories", "suggestedKeywords", "improvementChecklist", "trendingSkills"],
      },
    },
  });

  return JSON.parse(response.text);
};
