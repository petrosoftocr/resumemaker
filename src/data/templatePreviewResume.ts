import type { ResumeData } from '../types/resume';
import { defaultSectionOrder } from './defaultResume';

/**
 * Rich demo content used only inside the Templates gallery so every template
 * has a realistic full-page preview even before the user has entered data.
 * Selecting a template never copies this content into the user's resume.
 */
export const templatePreviewResume: ResumeData = {
  personal: {
    name: 'Alex Morgan',
    title: 'Senior Software Engineer',
    email: 'alex.morgan@example.com',
    phone: '+1 415 555 0148',
    location: 'San Francisco, CA',
    website: 'alexmorgan.dev',
    linkedin: 'linkedin.com/in/alexmorgan',
    github: 'github.com/alexmorgan',
    portfolio: 'alexmorgan.dev/work',
  },
  summary:
    'Software engineer with 8+ years of experience building reliable web platforms and scalable cloud services. Strong background in TypeScript, React, Node.js, distributed systems, performance optimization, and mentoring engineering teams.',
  experience: [
    {
      id: 'preview-exp-1',
      position: 'Senior Software Engineer',
      company: 'Northwind Analytics',
      location: 'San Francisco, CA',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description: 'Lead engineer for customer-facing analytics and internal platform services.',
      bullets: [
        'Designed a multi-tenant analytics platform used by 40,000+ monthly users.',
        'Reduced API latency by 42% through caching, query tuning, and service profiling.',
        'Mentored five engineers and introduced reusable frontend architecture standards.',
      ],
    },
    {
      id: 'preview-exp-2',
      position: 'Software Engineer II',
      company: 'Brightline Health',
      location: 'Remote',
      startDate: '2019-07',
      endDate: '2022-02',
      current: false,
      description: 'Built product features and backend services for a fast-growing healthcare platform.',
      bullets: [
        'Shipped React and Node.js workflows supporting 100,000+ customer records.',
        'Improved automated test coverage from 61% to 88% across core services.',
        'Partnered with design and product teams to deliver accessible user experiences.',
      ],
    },
    {
      id: 'preview-exp-3',
      position: 'Software Engineer',
      company: 'Fieldstone Labs',
      location: 'Austin, TX',
      startDate: '2017-06',
      endDate: '2019-06',
      current: false,
      description: 'Developed responsive web applications and data integrations for B2B clients.',
      bullets: [
        'Created reusable UI components that shortened feature delivery cycles.',
        'Built REST integrations and automated deployment workflows.',
      ],
    },
  ],
  education: [
    {
      id: 'preview-edu-1',
      degree: 'B.S.',
      field: 'Computer Science',
      institution: 'University of Texas at Austin',
      location: 'Austin, TX',
      startDate: '2013-08',
      endDate: '2017-05',
      gpa: '3.8 / 4.0',
      description: 'Coursework in algorithms, databases, operating systems, and distributed computing.',
    },
  ],
  skills: [
    { id: 'preview-skill-1', name: 'TypeScript', category: 'programming' },
    { id: 'preview-skill-2', name: 'JavaScript', category: 'programming' },
    { id: 'preview-skill-3', name: 'Python', category: 'programming' },
    { id: 'preview-skill-4', name: 'React', category: 'frameworks' },
    { id: 'preview-skill-5', name: 'Next.js', category: 'frameworks' },
    { id: 'preview-skill-6', name: 'Node.js', category: 'frameworks' },
    { id: 'preview-skill-7', name: 'PostgreSQL', category: 'technical' },
    { id: 'preview-skill-8', name: 'Redis', category: 'technical' },
    { id: 'preview-skill-9', name: 'AWS', category: 'tools' },
    { id: 'preview-skill-10', name: 'Docker', category: 'tools' },
    { id: 'preview-skill-11', name: 'GitHub Actions', category: 'tools' },
    { id: 'preview-skill-12', name: 'System Design', category: 'technical' },
  ],
  projects: [
    {
      id: 'preview-project-1',
      name: 'Realtime Metrics Platform',
      description: 'Streaming dashboard for operational metrics with alerting, drill-down analytics, and role-based access.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
      url: 'metrics.example.com',
      github: '',
      startDate: '2023-01',
      endDate: '2023-10',
    },
    {
      id: 'preview-project-2',
      name: 'Developer Productivity Toolkit',
      description: 'Internal CLI and automation suite that standardized local setup, testing, and deployments.',
      technologies: ['TypeScript', 'Docker', 'GitHub Actions'],
      url: '',
      github: 'github.com/alexmorgan/dev-toolkit',
      startDate: '2022-05',
      endDate: '2022-12',
    },
  ],
  certifications: [
    {
      id: 'preview-cert-1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2024-04',
      url: '',
      description: '',
    },
  ],
  languages: [
    { id: 'preview-lang-1', name: 'English', proficiency: 'native' },
    { id: 'preview-lang-2', name: 'Spanish', proficiency: 'intermediate' },
  ],
  awards: [
    {
      id: 'preview-award-1',
      title: 'Engineering Impact Award',
      issuer: 'Northwind Analytics',
      date: '2024',
      description: 'Recognized for platform performance and developer experience improvements.',
    },
  ],
  customSections: [],
  sectionOrder: defaultSectionOrder.map((section) => ({ ...section })),
};
