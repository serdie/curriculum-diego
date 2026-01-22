export type Language = 'es' | 'en';

export interface ResumeData {
  profile: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    web: string;
    summary: string;
  };
  experience: {
    role: string;
    company: string;
    period: string;
    description: string;
    achievements: string[];
    stack?: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    details?: string;
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  certifications: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}