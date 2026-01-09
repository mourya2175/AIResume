
export type QADomain = 'Functional' | 'Automation' | 'Performance' | 'Security' | 'General';

export type AppMode = 'BUILD' | 'GRADE';

export interface UserProfile {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  experienceYears?: number;
  currentDesignation?: string;
  targetDomain: QADomain;
  linkedIn?: string;
  github?: string;
  portfolio?: string;
  youtube?: string;
  blogs?: string;
  additionalDetails?: string;
  resumeFileContent?: string;
}

export interface GeneratedResume {
  header: {
    name: string;
    title: string;
    contact: string[];
    summary: string;
  };
  experience: {
    company: string;
    role: string;
    period: string;
    bullets: string[];
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
  certifications: string[];
}

export interface ResumeGrade {
  overallScore: number;
  categories: {
    name: string;
    score: number;
    feedback: string;
  }[];
  suggestedKeywords: string[];
  improvementChecklist: string[];
  trendingSkills: string[];
}

export enum AppStep {
  HOME = 'HOME',
  FORM = 'FORM',
  PROCESSING = 'PROCESSING',
  RESULTS = 'RESULTS'
}
