
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'devops' | 'tools';
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export enum Section {
  HERO = 'hero',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  CONTACT = 'contact'
}
