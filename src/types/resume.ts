export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  portfolio: string;
  image?: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  bullets: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}

export type SkillCategory =
  | 'technical'
  | 'programming'
  | 'tools'
  | 'frameworks'
  | 'languages'
  | 'soft-skills';

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url: string;
  github: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
  description: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'beginner';
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomSectionItem[];
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export type SectionId =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'awards'
  | 'custom';

export interface SectionConfig {
  id: SectionId | string;
  label: string;
  enabled: boolean;
  order: number;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  awards: Award[];
  customSections: CustomSection[];
  sectionOrder: SectionConfig[];
}

export type TemplateId =
  'classic'
  | 'modern'
  | 'minimal'
  | 'professional'
  | 'two-column'
  | 'creative'
  | 'ats'
  | 'academic'
  | 'elegant'
  | 'executive'
  | 'developer'
  | 'designer'
  | 'startup'
  | 'formal'
  | 'infographic'
  | 'compact'
  | 'euro'
  | 'clean'
  | 'bold'
  | 'timeline'
  | 'nordic'
  | 'corporate'
  | 'consultant'
  | 'finance'
  | 'medical'
  | 'gradient'
  | 'metro'
  | 'material'
  | 'coder'
  | 'blocks'
  | 'magazine'
  | 'artistic'
  | 'retro'
  | 'neon'
  | 'watercolor'
  | 'swiss'
  | 'japanese'
  | 'berlin'
  | 'luxe'
  | 'rose'
  | 'architect'
  | 'legal'
  | 'teacher'
  | 'scientist'
  | 'engineer'
  | 'sidebar'
  | 'card'
  | 'zigzag'
  | 'ribbon'
  | 'mosaic';

export type ColorPreset = 'mono' | 'slate' | 'blue' | 'green' | 'burgundy';
export type TextAlignment = 'left' | 'center' | 'right';

export interface ThemeSettings {
  templateId: TemplateId;
  hasChosenTemplate: boolean;
  colorPreset: ColorPreset;
  primaryColor: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  sectionSpacing: number;
  margins: number;
  /** Legacy global alignment kept only for older saved resumes. */
  textAlignment: TextAlignment;
  /** Alignment is now controlled independently for every resume section. */
  sectionAlignments: Record<string, TextAlignment>;
}

export interface EditorState {
  activeSection: string;
  zoom: number;
  showPreview: boolean;
  lastSaved: number | null;
}

export interface AppState {
  resume: ResumeData;
  theme: ThemeSettings;
  editor: EditorState;
}
