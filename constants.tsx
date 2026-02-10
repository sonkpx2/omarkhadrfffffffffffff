
import React from 'react';
import { Project, Skill } from './types';
import { 
  Code2, 
  Database, 
  Layout, 
  Terminal, 
  Globe, 
  Cpu, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail 
} from 'lucide-react';

export const SOCIAL_LINKS = [
  { name: 'GitHub', icon: <Github size={20} />, url: 'https://github.' },
  { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://linkedin.com' },
  { name: 'Twitter', icon: <Twitter size={20} />, url: 'https://twitter.com' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aether Cloud Platform',
    description: 'A serverless deployment orchestrator built with Go and React. Features real-time logs and automated CI/CD pipelines.',
    image: 'https://picsum.photos/seed/aether/800/600',
    tags: ['React', 'Go', 'Kubernetes', 'gRPC'],
    link: '#',
    github: '#'
  },
  {
    id: '2',
    title: 'Lumina Analytics',
    description: 'High-performance data visualization dashboard processing millions of events per second with D3.js and Apache Kafka.',
    image: 'https://picsum.photos/seed/lumina/800/600',
    tags: ['TypeScript', 'D3.js', 'Redis', 'Node.js'],
    link: '#',
    github: '#'
  },
  {
    id: '3',
    title: 'Nova E-Commerce',
    description: 'A headless commerce engine with a custom GraphQL API, integrated Stripe payments, and dynamic inventory management.',
    image: 'https://picsum.photos/seed/nova/800/600',
    tags: ['Next.js', 'GraphQL', 'PostgreSQL', 'Stripe'],
    link: '#',
    github: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'PostgreSQL', level: 80, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  { name: 'Docker / K8s', level: 70, category: 'devops' },
  { name: 'AWS', level: 75, category: 'devops' },
  { name: 'Git', level: 90, category: 'tools' },
];

export const SKILL_CATEGORIES = [
  { id: 'frontend', name: 'Frontend', icon: <Layout className="text-blue-400" /> },
  { id: 'backend', name: 'Backend', icon: <Database className="text-emerald-400" /> },
  { id: 'devops', name: 'Infrastructure', icon: <Terminal className="text-purple-400" /> },
  { id: 'tools', name: 'Tooling', icon: <Globe className="text-orange-400" /> },
];
