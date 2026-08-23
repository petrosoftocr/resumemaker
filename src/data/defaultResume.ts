import { ResumeData, ThemeSettings, SectionConfig } from '../types/resume';

export const defaultSectionOrder: SectionConfig[] = [
  { id: 'personal', label: 'Personal', enabled: true, order: 0 },
  { id: 'summary', label: 'Summary', enabled: true, order: 1 },
  { id: 'experience', label: 'Experience', enabled: true, order: 2 },
  { id: 'education', label: 'Education', enabled: true, order: 3 },
  { id: 'skills', label: 'Skills', enabled: true, order: 4 },
  { id: 'projects', label: 'Projects', enabled: true, order: 5 },
  { id: 'certifications', label: 'Certifications', enabled: true, order: 6 },
  { id: 'languages', label: 'Languages', enabled: true, order: 7 },
  { id: 'awards', label: 'Awards', enabled: true, order: 8 },
];

export const createEmptyResume = (): ResumeData => ({
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  awards: [],
  customSections: [],
  sectionOrder: [...defaultSectionOrder],
});

export const defaultTheme: ThemeSettings = {
  templateId: 'minimal',
  hasChosenTemplate: false,
  colorPreset: 'mono',
  primaryColor: '#1a1a1a',
  // Resume output uses template-safe font stacks (Arial/Georgia/Courier).
  fontFamily: 'Arial',
  fontSize: 10,
  lineHeight: 1.4,
  sectionSpacing: 16,
  margins: 40,
  textAlignment: 'left',
  sectionAlignments: {
    personal: 'left',
    summary: 'left',
    experience: 'left',
    education: 'left',
    skills: 'left',
    projects: 'left',
    certifications: 'left',
    languages: 'left',
    awards: 'left',
  },
};
