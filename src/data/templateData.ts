import type { TemplateId } from '../types/resume';

export interface TemplateInfo {
  id: TemplateId;
  name: string;
  description: string;
  category: 'minimal' | 'professional' | 'creative' | 'technical';
  features: string[];
}

// Template set adapted from the open-source JadeAI template catalog while
// keeping this application's existing cards, builder and editing UI unchanged.
export const templates: TemplateInfo[] = [
  { id: 'classic', name: 'Classic', description: 'Traditional centered header with crisp section rules', category: 'professional', features: ['Traditional', 'Readable', 'Single column'] },
  { id: 'modern', name: 'Modern', description: 'Contemporary header with strong visual hierarchy', category: 'creative', features: ['Modern header', 'Accent color', 'Clean body'] },
  { id: 'minimal', name: 'Minimal', description: 'Quiet typography and generous whitespace', category: 'minimal', features: ['Minimal', 'Whitespace', 'Focused'] },
  { id: 'professional', name: 'Professional', description: 'Refined corporate styling with elegant dividers', category: 'professional', features: ['Corporate', 'Structured', 'Polished'] },
  { id: 'two-column', name: 'Two Column', description: 'Compact information sidebar with a focused main column', category: 'professional', features: ['Two column', 'Sidebar', 'Space efficient'] },
  { id: 'creative', name: 'Creative', description: 'Expressive color treatment for design-forward resumes', category: 'creative', features: ['Gradient', 'Bold', 'Visual'] },
  { id: 'ats', name: 'ATS', description: 'Simple black-and-white structure for easy parsing', category: 'minimal', features: ['Plain layout', 'Clear headings', 'Simple typography'] },
  { id: 'academic', name: 'Academic', description: 'Dense scholarly layout inspired by academic CVs', category: 'professional', features: ['Academic', 'Serif', 'Dense content'] },
  { id: 'elegant', name: 'Elegant', description: 'Delicate serif typography and restrained detailing', category: 'professional', features: ['Elegant serif', 'Fine rules', 'Balanced'] },
  { id: 'executive', name: 'Executive', description: 'Premium leadership-focused layout with strong presence', category: 'professional', features: ['Leadership', 'Premium', 'Formal'] },
  { id: 'developer', name: 'Developer', description: 'Skills-first layout tuned for software profiles', category: 'technical', features: ['Skills first', 'Projects', 'Tech focused'] },
  { id: 'designer', name: 'Designer', description: 'Editorial composition with an expressive visual system', category: 'creative', features: ['Portfolio feel', 'Editorial', 'Creative'] },
  { id: 'startup', name: 'Startup', description: 'Energetic modern layout with concise sections', category: 'creative', features: ['Energetic', 'Modern', 'Compact'] },
  { id: 'formal', name: 'Formal', description: 'Conservative serif resume for traditional industries', category: 'professional', features: ['Formal', 'Serif', 'Traditional'] },
  { id: 'infographic', name: 'Infographic', description: 'Visual resume with metric and skill emphasis', category: 'creative', features: ['Visual skills', 'Blocks', 'Distinctive'] },
  { id: 'compact', name: 'Compact', description: 'Dense layout designed to fit more content cleanly', category: 'minimal', features: ['Compact', 'Dense', 'One-page friendly'] },
  { id: 'euro', name: 'Euro', description: 'European-inspired CV layout with understated accents', category: 'professional', features: ['European', 'Clean', 'Structured'] },
  { id: 'clean', name: 'Clean', description: 'Simple open layout with soft hierarchy', category: 'minimal', features: ['Clean', 'Airy', 'Readable'] },
  { id: 'bold', name: 'Bold', description: 'Oversized typography and strong section blocks', category: 'creative', features: ['Bold type', 'High contrast', 'Strong'] },
  { id: 'timeline', name: 'Timeline', description: 'Chronological experience shown along a visual timeline', category: 'creative', features: ['Timeline', 'Chronological', 'Visual'] },
  { id: 'nordic', name: 'Nordic', description: 'Calm Scandinavian-inspired typography and spacing', category: 'minimal', features: ['Nordic', 'Calm', 'Minimal'] },
  { id: 'corporate', name: 'Corporate', description: 'Structured business resume with confident blue accents', category: 'professional', features: ['Business', 'Blue accents', 'Formal'] },
  { id: 'consultant', name: 'Consultant', description: 'Results-oriented layout for strategy and consulting roles', category: 'professional', features: ['Results driven', 'Structured', 'Consulting'] },
  { id: 'finance', name: 'Finance', description: 'Conservative finance layout with precise alignment', category: 'professional', features: ['Finance', 'Precise', 'Conservative'] },
  { id: 'medical', name: 'Medical', description: 'Clinical, legible resume with calm healthcare accents', category: 'professional', features: ['Clinical', 'Readable', 'Healthcare'] },
  { id: 'gradient', name: 'Gradient', description: 'Modern color gradient header with a clean body', category: 'creative', features: ['Gradient', 'Modern', 'Colorful'] },
  { id: 'metro', name: 'Metro', description: 'Grid-based modular composition inspired by metro tiles', category: 'creative', features: ['Grid', 'Modular', 'Contemporary'] },
  { id: 'material', name: 'Material', description: 'Card-like sections with subtle depth and spacing', category: 'creative', features: ['Cards', 'Depth', 'Modern'] },
  { id: 'coder', name: 'Coder', description: 'Terminal-inspired styling for engineering portfolios', category: 'technical', features: ['Monospace', 'Code feel', 'Technical'] },
  { id: 'blocks', name: 'Blocks', description: 'Strong geometric sections built from modular blocks', category: 'creative', features: ['Blocks', 'Geometric', 'Strong'] },
  { id: 'magazine', name: 'Magazine', description: 'Editorial magazine composition with prominent type', category: 'creative', features: ['Editorial', 'Magazine', 'Typographic'] },
  { id: 'artistic', name: 'Artistic', description: 'Expressive composition with creative accents', category: 'creative', features: ['Artistic', 'Expressive', 'Portfolio'] },
  { id: 'retro', name: 'Retro', description: 'Warm vintage styling with classic typography', category: 'creative', features: ['Retro', 'Warm', 'Vintage'] },
  { id: 'neon', name: 'Neon', description: 'Dark high-contrast resume with electric accents', category: 'technical', features: ['Dark', 'Neon', 'High contrast'] },
  { id: 'watercolor', name: 'Watercolor', description: 'Soft artistic color fields with a light editorial feel', category: 'creative', features: ['Soft color', 'Artistic', 'Light'] },
  { id: 'swiss', name: 'Swiss', description: 'International typographic style with rigorous grid alignment', category: 'minimal', features: ['Swiss grid', 'Typography', 'Precise'] },
  { id: 'japanese', name: 'Japanese', description: 'Minimal asymmetric layout with refined red accents', category: 'minimal', features: ['Asymmetric', 'Minimal', 'Red accent'] },
  { id: 'berlin', name: 'Berlin', description: 'Confident European layout with strong monochrome structure', category: 'creative', features: ['Monochrome', 'Urban', 'Bold'] },
  { id: 'luxe', name: 'Luxe', description: 'Luxury editorial styling with gold-inspired accents', category: 'professional', features: ['Luxury', 'Serif', 'Premium'] },
  { id: 'rose', name: 'Rose', description: 'Soft rose palette with elegant modern typography', category: 'creative', features: ['Rose', 'Elegant', 'Soft'] },
  { id: 'architect', name: 'Architect', description: 'Blueprint-inspired grid for architecture and design', category: 'technical', features: ['Grid', 'Architecture', 'Precise'] },
  { id: 'legal', name: 'Legal', description: 'Traditional legal resume with authoritative serif type', category: 'professional', features: ['Legal', 'Authoritative', 'Serif'] },
  { id: 'teacher', name: 'Teacher', description: 'Warm education-focused structure with approachable details', category: 'professional', features: ['Education', 'Warm', 'Clear'] },
  { id: 'scientist', name: 'Scientist', description: 'Research-oriented layout with crisp technical hierarchy', category: 'technical', features: ['Research', 'Technical', 'Structured'] },
  { id: 'engineer', name: 'Engineer', description: 'Engineering resume with technical skills and projects upfront', category: 'technical', features: ['Engineering', 'Skills', 'Projects'] },
  { id: 'sidebar', name: 'Sidebar', description: 'Strong information rail paired with a spacious main column', category: 'professional', features: ['Sidebar', 'Two column', 'Focused'] },
  { id: 'card', name: 'Card', description: 'Resume sections grouped into clean card surfaces', category: 'creative', features: ['Cards', 'Modular', 'Modern'] },
  { id: 'zigzag', name: 'Zigzag', description: 'Alternating visual rhythm with playful angular details', category: 'creative', features: ['Angular', 'Playful', 'Distinctive'] },
  { id: 'ribbon', name: 'Ribbon', description: 'Section headings carried by crisp ribbon accents', category: 'creative', features: ['Ribbon headings', 'Structured', 'Visual'] },
  { id: 'mosaic', name: 'Mosaic', description: 'Modular mosaic grid that balances profile and experience', category: 'creative', features: ['Mosaic', 'Grid', 'Modular'] },
];

export const colorPresets = {
  mono: { primary: '#1a1a1a', accent: '#333333', name: 'Mono' },
  slate: { primary: '#1e293b', accent: '#475569', name: 'Slate' },
  blue: { primary: '#1e3a5f', accent: '#2563eb', name: 'Blue' },
  green: { primary: '#14532d', accent: '#16a34a', name: 'Green' },
  burgundy: { primary: '#4a1526', accent: '#991b1b', name: 'Burgundy' },
};

export const fontOptions = ['Inter', 'Georgia', 'Merriweather', 'Roboto', 'Open Sans', 'Lato', 'Source Sans Pro', 'Playfair Display'];
