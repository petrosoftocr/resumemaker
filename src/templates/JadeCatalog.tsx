import type { CSSProperties, ReactNode } from 'react';
import type { ResumeData, TemplateId, TextAlignment, ThemeSettings } from '../types/resume';
import { formatDate } from './shared';

type Layout = 'single' | 'header' | 'sidebar' | 'rightbar' | 'timeline' | 'cards' | 'split' | 'mosaic';
type Heading = 'rule' | 'caps' | 'bar' | 'pill' | 'plain' | 'ribbon';
type FontMode = 'sans' | 'serif' | 'mono';

interface TemplateStyle {
  layout: Layout;
  heading: Heading;
  font: FontMode;
  accent: string;
  accent2?: string;
  ink?: string;
  muted?: string;
  page?: string;
  panel?: string;
  header?: string;
  headerText?: string;
  density?: 'airy' | 'normal' | 'compact';
  radius?: number;
  uppercaseName?: boolean;
  nameWeight?: number;
  decor?: 'none' | 'gradient' | 'line' | 'dots' | 'grid' | 'zigzag' | 'rose' | 'blueprint';
}

const styles: Record<TemplateId, TemplateStyle> = {
  classic: { layout: 'single', heading: 'rule', font: 'serif', accent: '#27272a', ink: '#18181b', muted: '#71717a', density: 'normal', decor: 'line', nameWeight: 700 },
  modern: { layout: 'header', heading: 'bar', font: 'sans', accent: '#0f3460', accent2: '#1a1a2e', header: '#111827', headerText: '#ffffff', density: 'normal', decor: 'gradient', nameWeight: 700 },
  minimal: { layout: 'single', heading: 'caps', font: 'sans', accent: '#71717a', ink: '#27272a', muted: '#a1a1aa', density: 'airy', decor: 'none', nameWeight: 500 },
  professional: { layout: 'single', heading: 'rule', font: 'serif', accent: '#1e3a5f', ink: '#172033', muted: '#687385', density: 'normal', decor: 'line', nameWeight: 700 },
  'two-column': { layout: 'sidebar', heading: 'plain', font: 'sans', accent: '#1f2937', panel: '#1f2937', headerText: '#ffffff', density: 'compact', decor: 'none', nameWeight: 700 },
  creative: { layout: 'header', heading: 'pill', font: 'sans', accent: '#7c3aed', accent2: '#f97316', header: '#7c3aed', headerText: '#ffffff', density: 'normal', decor: 'gradient', nameWeight: 800 },
  ats: { layout: 'single', heading: 'rule', font: 'sans', accent: '#111111', ink: '#111111', muted: '#555555', density: 'compact', decor: 'none', nameWeight: 700 },
  academic: { layout: 'single', heading: 'plain', font: 'serif', accent: '#3f3f46', ink: '#18181b', muted: '#71717a', density: 'compact', decor: 'none', nameWeight: 600 },
  elegant: { layout: 'single', heading: 'caps', font: 'serif', accent: '#8a6d3b', ink: '#292524', muted: '#78716c', density: 'airy', decor: 'line', nameWeight: 500 },
  executive: { layout: 'header', heading: 'rule', font: 'serif', accent: '#374151', header: '#111827', headerText: '#f9fafb', density: 'normal', decor: 'line', nameWeight: 700 },
  developer: { layout: 'sidebar', heading: 'bar', font: 'mono', accent: '#16a34a', panel: '#0f172a', headerText: '#e2e8f0', density: 'compact', decor: 'grid', nameWeight: 700 },
  designer: { layout: 'split', heading: 'plain', font: 'sans', accent: '#e11d48', accent2: '#fb7185', panel: '#fff1f2', density: 'airy', decor: 'dots', nameWeight: 800 },
  startup: { layout: 'header', heading: 'pill', font: 'sans', accent: '#2563eb', accent2: '#06b6d4', header: '#0f172a', headerText: '#ffffff', density: 'compact', decor: 'gradient', nameWeight: 800 },
  formal: { layout: 'single', heading: 'rule', font: 'serif', accent: '#1f2937', ink: '#111827', muted: '#6b7280', density: 'normal', decor: 'none', nameWeight: 700 },
  infographic: { layout: 'sidebar', heading: 'pill', font: 'sans', accent: '#0ea5e9', accent2: '#8b5cf6', panel: '#0f172a', headerText: '#ffffff', density: 'normal', decor: 'dots', nameWeight: 800 },
  compact: { layout: 'split', heading: 'caps', font: 'sans', accent: '#334155', panel: '#f8fafc', density: 'compact', decor: 'none', nameWeight: 700 },
  euro: { layout: 'rightbar', heading: 'bar', font: 'sans', accent: '#1d4ed8', panel: '#eff6ff', density: 'normal', decor: 'none', nameWeight: 700 },
  clean: { layout: 'single', heading: 'caps', font: 'sans', accent: '#475569', ink: '#1e293b', muted: '#94a3b8', density: 'airy', decor: 'none', nameWeight: 600 },
  bold: { layout: 'header', heading: 'bar', font: 'sans', accent: '#111827', header: '#111827', headerText: '#ffffff', density: 'compact', decor: 'line', uppercaseName: true, nameWeight: 900 },
  timeline: { layout: 'timeline', heading: 'caps', font: 'sans', accent: '#4f46e5', density: 'normal', decor: 'line', nameWeight: 700 },
  nordic: { layout: 'single', heading: 'plain', font: 'sans', accent: '#64748b', ink: '#334155', muted: '#94a3b8', density: 'airy', decor: 'none', nameWeight: 500 },
  corporate: { layout: 'header', heading: 'rule', font: 'sans', accent: '#1e40af', header: '#1e3a8a', headerText: '#ffffff', density: 'normal', decor: 'line', nameWeight: 700 },
  consultant: { layout: 'single', heading: 'bar', font: 'sans', accent: '#0f766e', ink: '#134e4a', muted: '#64748b', density: 'compact', decor: 'line', nameWeight: 700 },
  finance: { layout: 'single', heading: 'rule', font: 'serif', accent: '#064e3b', ink: '#17201d', muted: '#64748b', density: 'compact', decor: 'line', nameWeight: 700 },
  medical: { layout: 'rightbar', heading: 'caps', font: 'sans', accent: '#0f766e', panel: '#f0fdfa', density: 'normal', decor: 'none', nameWeight: 700 },
  gradient: { layout: 'header', heading: 'pill', font: 'sans', accent: '#6366f1', accent2: '#ec4899', header: '#6366f1', headerText: '#ffffff', density: 'normal', decor: 'gradient', nameWeight: 800 },
  metro: { layout: 'mosaic', heading: 'bar', font: 'sans', accent: '#0891b2', accent2: '#f59e0b', panel: '#f8fafc', density: 'compact', decor: 'grid', nameWeight: 800 },
  material: { layout: 'cards', heading: 'plain', font: 'sans', accent: '#3b82f6', panel: '#f8fafc', density: 'normal', radius: 10, decor: 'none', nameWeight: 700 },
  coder: { layout: 'header', heading: 'bar', font: 'mono', accent: '#22c55e', header: '#111827', headerText: '#dcfce7', page: '#f8fafc', density: 'compact', decor: 'grid', nameWeight: 700 },
  blocks: { layout: 'mosaic', heading: 'bar', font: 'sans', accent: '#111827', accent2: '#f59e0b', panel: '#f3f4f6', density: 'compact', decor: 'grid', nameWeight: 900 },
  magazine: { layout: 'split', heading: 'plain', font: 'serif', accent: '#111827', accent2: '#dc2626', panel: '#fafafa', density: 'normal', decor: 'line', uppercaseName: true, nameWeight: 900 },
  artistic: { layout: 'header', heading: 'plain', font: 'serif', accent: '#9333ea', accent2: '#db2777', header: '#faf5ff', headerText: '#581c87', density: 'airy', decor: 'dots', nameWeight: 700 },
  retro: { layout: 'single', heading: 'bar', font: 'serif', accent: '#9a3412', ink: '#431407', muted: '#92400e', page: '#fffaf0', density: 'normal', decor: 'line', nameWeight: 800 },
  neon: { layout: 'sidebar', heading: 'bar', font: 'mono', accent: '#22d3ee', accent2: '#a3e635', panel: '#09090b', page: '#111113', ink: '#f4f4f5', muted: '#a1a1aa', headerText: '#f4f4f5', density: 'compact', decor: 'grid', nameWeight: 800 },
  watercolor: { layout: 'header', heading: 'plain', font: 'serif', accent: '#0f766e', accent2: '#f0abfc', header: '#f0fdfa', headerText: '#134e4a', density: 'airy', decor: 'rose', nameWeight: 600 },
  swiss: { layout: 'split', heading: 'caps', font: 'sans', accent: '#ef4444', ink: '#111111', muted: '#525252', density: 'compact', decor: 'grid', uppercaseName: true, nameWeight: 800 },
  japanese: { layout: 'rightbar', heading: 'plain', font: 'sans', accent: '#b91c1c', panel: '#fafafa', density: 'airy', decor: 'line', nameWeight: 500 },
  berlin: { layout: 'header', heading: 'caps', font: 'sans', accent: '#111111', header: '#111111', headerText: '#ffffff', density: 'compact', decor: 'line', uppercaseName: true, nameWeight: 900 },
  luxe: { layout: 'single', heading: 'caps', font: 'serif', accent: '#a16207', ink: '#292524', muted: '#78716c', page: '#fffdf8', density: 'airy', decor: 'line', nameWeight: 500 },
  rose: { layout: 'sidebar', heading: 'plain', font: 'serif', accent: '#be123c', panel: '#fff1f2', density: 'airy', decor: 'rose', nameWeight: 600 },
  architect: { layout: 'split', heading: 'bar', font: 'sans', accent: '#1d4ed8', panel: '#eff6ff', density: 'compact', decor: 'blueprint', uppercaseName: true, nameWeight: 800 },
  legal: { layout: 'single', heading: 'rule', font: 'serif', accent: '#78350f', ink: '#292524', muted: '#78716c', density: 'normal', decor: 'line', nameWeight: 700 },
  teacher: { layout: 'rightbar', heading: 'pill', font: 'sans', accent: '#ea580c', panel: '#fff7ed', density: 'normal', decor: 'dots', nameWeight: 700 },
  scientist: { layout: 'single', heading: 'bar', font: 'sans', accent: '#0369a1', ink: '#0c4a6e', muted: '#64748b', density: 'compact', decor: 'grid', nameWeight: 700 },
  engineer: { layout: 'sidebar', heading: 'bar', font: 'sans', accent: '#475569', panel: '#1e293b', headerText: '#f8fafc', density: 'compact', decor: 'grid', nameWeight: 800 },
  sidebar: { layout: 'sidebar', heading: 'caps', font: 'sans', accent: '#7c3aed', panel: '#312e81', headerText: '#ffffff', density: 'normal', decor: 'none', nameWeight: 700 },
  card: { layout: 'cards', heading: 'pill', font: 'sans', accent: '#4f46e5', panel: '#f8fafc', density: 'normal', radius: 14, decor: 'none', nameWeight: 700 },
  zigzag: { layout: 'split', heading: 'bar', font: 'sans', accent: '#f97316', accent2: '#0ea5e9', panel: '#fff7ed', density: 'normal', decor: 'zigzag', nameWeight: 800 },
  ribbon: { layout: 'single', heading: 'ribbon', font: 'sans', accent: '#7c2d12', ink: '#292524', muted: '#78716c', density: 'normal', decor: 'line', nameWeight: 700 },
  mosaic: { layout: 'mosaic', heading: 'plain', font: 'sans', accent: '#6d28d9', accent2: '#0d9488', panel: '#f5f3ff', density: 'compact', decor: 'grid', nameWeight: 800 },
};

const fontStack: Record<FontMode, string> = {
  sans: "Arial, Helvetica, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "'Courier New', Courier, monospace",
};

function safeDate(start: string, end?: string, current?: boolean) {
  const a = formatDate(start);
  const b = current ? 'Present' : formatDate(end || '');
  return [a, b].filter(Boolean).join(' — ');
}

function isEnabled(data: ResumeData, id: string) {
  const section = data.sectionOrder.find((x) => x.id === id);
  return section ? section.enabled : true;
}

function contactItems(data: ResumeData) {
  const p = data.personal;
  return [p.email, p.phone, p.location, p.website, p.linkedin, p.github, p.portfolio].filter(Boolean);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function sectionAlignment(theme: ThemeSettings, id: string): TextAlignment {
  return theme.sectionAlignments?.[id] || 'left';
}

function justifyFor(alignment: TextAlignment): CSSProperties['justifyContent'] {
  return alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : 'flex-start';
}

function bodyFontPt(theme: ThemeSettings, s: TemplateStyle) {
  const base = clamp(Number(theme.fontSize) || 10, 9, 11);
  if (s.density === 'compact') return Math.max(8.8, base - 0.25);
  return base;
}

function SectionTitle({ children, s, theme }: { children: ReactNode; s: TemplateStyle; theme: ThemeSettings }) {
  const body = bodyFontPt(theme, s);
  const base: CSSProperties = {
    fontSize: `${clamp(body * 1.16, 10.2, 12.4)}pt`,
    fontWeight: 700,
    color: s.accent,
    marginBottom: 8,
    lineHeight: 1.22,
  };
  if (s.heading === 'caps') return <h2 style={{ ...base, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: `${clamp(body, 9.2, 10.8)}pt` }}>{children}</h2>;
  if (s.heading === 'rule') return <h2 style={{ ...base, paddingBottom: 4, borderBottom: `1.2px solid ${s.accent}` }}>{children}</h2>;
  if (s.heading === 'bar') return <h2 style={{ ...base, borderLeft: `4px solid ${s.accent}`, paddingLeft: 7 }}>{children}</h2>;
  if (s.heading === 'pill') return <h2 style={{ ...base, display: 'inline-block', color: '#fff', background: s.accent, padding: '4px 9px', borderRadius: 999 }}>{children}</h2>;
  if (s.heading === 'ribbon') return <h2 style={{ ...base, display: 'inline-block', color: '#fff', background: s.accent, padding: '4px 14px 4px 9px', clipPath: 'polygon(0 0,100% 0,90% 50%,100% 100%,0 100%)' }}>{children}</h2>;
  return <h2 style={base}>{children}</h2>;
}

function Section({
  title,
  s,
  theme,
  sectionId,
  children,
  inverse = false,
}: {
  title: string;
  s: TemplateStyle;
  theme: ThemeSettings;
  sectionId: string;
  children: ReactNode;
  inverse?: boolean;
}) {
  const alignment = sectionAlignment(theme, sectionId);
  const body = bodyFontPt(theme, s);
  return <section style={{
    marginBottom: s.density === 'airy' ? 18 : s.density === 'compact' ? 11 : 14,
    breakInside: 'avoid',
    pageBreakInside: 'avoid',
    textAlign: alignment,
    overflowWrap: 'break-word',
  }}>
    <SectionTitle s={{ ...s, accent: inverse ? '#ffffff' : s.accent }} theme={theme}>{title}</SectionTitle>
    <div style={{
      color: inverse ? '#f4f4f5' : (s.ink || '#3f3f46'),
      fontSize: `${body}pt`,
      lineHeight: Math.max(1.35, theme.lineHeight || 1.4),
      textAlign: alignment,
      overflowWrap: 'break-word',
      wordBreak: 'normal',
    }}>{children}</div>
  </section>;
}

function ExperienceBlock({ data, s, theme, timeline = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; timeline?: boolean }) {
  if (!isEnabled(data, 'experience') || !data.experience.length) return null;
  const alignment = sectionAlignment(theme, 'experience');
  const stacked = alignment !== 'left';
  return <Section title="Experience" s={s} theme={theme} sectionId="experience">{data.experience.map((x) => (
    <div key={x.id} style={{ position: 'relative', marginBottom: s.density === 'compact' ? 9 : 12, paddingLeft: timeline && alignment === 'left' ? 18 : 0, breakInside: 'avoid' }}>
      {timeline && alignment === 'left' && <><span style={{ position: 'absolute', left: 1, top: 4, width: 8, height: 8, borderRadius: '50%', background: s.accent }} /><span style={{ position: 'absolute', left: 4.5, top: 13, bottom: -10, width: 1, background: `${s.accent}55` }} /></>}
      <div style={{ display: 'flex', justifyContent: stacked ? justifyFor(alignment) : 'space-between', alignItems: stacked ? (alignment === 'right' ? 'flex-end' : 'center') : 'baseline', flexDirection: stacked ? 'column' : 'row', gap: stacked ? 2 : 12, textAlign: alignment }}>
        <div><strong style={{ color: s.ink || '#18181b', fontSize: `${clamp(bodyFontPt(theme, s) * 1.06, 9.4, 11.4)}pt` }}>{x.position}</strong>{x.company && <span style={{ color: s.muted || '#64748b' }}> · {x.company}</span>}</div>
        <span style={{ color: s.muted || '#71717a', fontSize: `${clamp(bodyFontPt(theme, s) * .84, 7.8, 9.2)}pt`, whiteSpace: 'nowrap' }}>{safeDate(x.startDate, x.endDate, x.current)}</span>
      </div>
      {x.location && <div style={{ color: s.muted || '#71717a', fontSize: `${clamp(bodyFontPt(theme, s) * .83, 7.8, 9.1)}pt`, marginTop: 2 }}>{x.location}</div>}
      {x.description && <p style={{ marginTop: 4, color: s.ink || '#3f3f46', lineHeight: 1.42 }}>{x.description}</p>}
      {!!x.bullets.filter(Boolean).length && <ul style={{ paddingLeft: alignment === 'left' ? 16 : 0, marginTop: 4, listStylePosition: alignment === 'left' ? 'outside' : 'inside', textAlign: alignment }}>{x.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ marginBottom: 2, lineHeight: 1.42 }}>{b}</li>)}</ul>}
    </div>
  ))}</Section>;
}

function EducationBlock({ data, s, theme }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings }) {
  if (!isEnabled(data, 'education') || !data.education.length) return null;
  const alignment = sectionAlignment(theme, 'education');
  const stacked = alignment !== 'left';
  return <Section title="Education" s={s} theme={theme} sectionId="education">{data.education.map((x) => (
    <div key={x.id} style={{ marginBottom: 9, breakInside: 'avoid' }}>
      <div style={{ display: 'flex', justifyContent: stacked ? justifyFor(alignment) : 'space-between', alignItems: stacked ? (alignment === 'right' ? 'flex-end' : 'center') : 'baseline', flexDirection: stacked ? 'column' : 'row', gap: stacked ? 2 : 10 }}>
        <strong style={{ color: s.ink || '#18181b' }}>{[x.degree, x.field].filter(Boolean).join(' in ')}</strong>
        <span style={{ color: s.muted || '#71717a', fontSize: `${clamp(bodyFontPt(theme, s) * .84, 7.8, 9.2)}pt`, whiteSpace: 'nowrap' }}>{safeDate(x.startDate, x.endDate)}</span>
      </div>
      <div style={{ color: s.muted || '#64748b', marginTop: 2 }}>{x.institution}{x.location ? ` · ${x.location}` : ''}{x.gpa ? ` · GPA ${x.gpa}` : ''}</div>
      {x.description && <p style={{ marginTop: 3, lineHeight: 1.42 }}>{x.description}</p>}
    </div>
  ))}</Section>;
}

function ProjectsBlock({ data, s, theme }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings }) {
  if (!isEnabled(data, 'projects') || !data.projects.length) return null;
  const alignment = sectionAlignment(theme, 'projects');
  return <Section title="Projects" s={s} theme={theme} sectionId="projects">{data.projects.map((x) => (
    <div key={x.id} style={{ marginBottom: 9, breakInside: 'avoid' }}>
      <div style={{ display: 'flex', flexDirection: alignment === 'left' ? 'row' : 'column', justifyContent: alignment === 'left' ? 'space-between' : justifyFor(alignment), alignItems: alignment === 'right' ? 'flex-end' : alignment === 'center' ? 'center' : 'baseline', gap: alignment === 'left' ? 10 : 2 }}>
        <div><strong style={{ color: s.ink || '#18181b' }}>{x.name}</strong>{!!x.technologies.length && <span style={{ color: s.muted || '#64748b', fontSize: `${clamp(bodyFontPt(theme, s) * .84, 7.8, 9.2)}pt` }}> · {x.technologies.join(' · ')}</span>}</div>
        {(x.startDate || x.endDate) && <span style={{ color: s.muted || '#71717a', fontSize: `${clamp(bodyFontPt(theme, s) * .84, 7.8, 9.2)}pt`, whiteSpace: 'nowrap' }}>{safeDate(x.startDate, x.endDate)}</span>}
      </div>
      {x.description && <p style={{ marginTop: 3, lineHeight: 1.42 }}>{x.description}</p>}
    </div>
  ))}</Section>;
}

function SkillsBlock({ data, s, theme, compact = false, inverse = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; compact?: boolean; inverse?: boolean }) {
  if (!isEnabled(data, 'skills') || !data.skills.length) return null;
  const alignment = sectionAlignment(theme, 'skills');
  const groups = data.skills.reduce<Record<string, string[]>>((acc, skill) => { (acc[skill.category] ||= []).push(skill.name); return acc; }, {});
  return <Section title="Skills" s={{ ...s, accent: inverse ? '#ffffff' : s.accent }} theme={theme} sectionId="skills" inverse={inverse}>
    {Object.entries(groups).map(([cat, skills]) => <div key={cat} style={{ marginBottom: compact ? 6 : 8 }}>
      <strong style={{ display: 'block', textTransform: 'capitalize', fontSize: `${clamp(bodyFontPt(theme, s) * .86, 8, 9.5)}pt`, opacity: .72, marginBottom: 3 }}>{cat.replace(/-/g, ' ')}</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: justifyFor(alignment), gap: 5 }}>{skills.map((name) => <span key={name} style={{ border: `1px solid ${inverse ? '#ffffff44' : `${s.accent}33`}`, borderRadius: 999, padding: '2px 6px', fontSize: `${clamp(bodyFontPt(theme, s) * .82, 7.8, 9.2)}pt` }}>{name}</span>)}</div>
    </div>)}
  </Section>;
}

function ExtraBlocks({ data, s, theme, inverse = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; inverse?: boolean }) {
  const accent = inverse ? '#ffffff' : s.accent;
  const languageAlignment = sectionAlignment(theme, 'languages');
  return <>
    {isEnabled(data, 'certifications') && !!data.certifications.length && <Section title="Certifications" s={{ ...s, accent }} theme={theme} sectionId="certifications" inverse={inverse}>{data.certifications.map(x => <div key={x.id} style={{ marginBottom: 6, breakInside: 'avoid' }}><strong>{x.name}</strong>{x.issuer && <span style={{ opacity: .72 }}> · {x.issuer}</span>}{x.date && <span style={{ opacity: .65 }}> · {formatDate(x.date)}</span>}{x.description && <div style={{ opacity: .82, marginTop: 2 }}>{x.description}</div>}</div>)}</Section>}
    {isEnabled(data, 'languages') && !!data.languages.length && <Section title="Languages" s={{ ...s, accent }} theme={theme} sectionId="languages" inverse={inverse}><div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: justifyFor(languageAlignment), gap: '5px 11px' }}>{data.languages.map(x => <span key={x.id}><strong>{x.name}</strong><span style={{ opacity: .68 }}> · {x.proficiency}</span></span>)}</div></Section>}
    {isEnabled(data, 'awards') && !!data.awards.length && <Section title="Awards" s={{ ...s, accent }} theme={theme} sectionId="awards" inverse={inverse}>{data.awards.map(x => <div key={x.id} style={{ marginBottom: 6, breakInside: 'avoid' }}><strong>{x.title}</strong>{x.issuer && <span style={{ opacity: .72 }}> · {x.issuer}</span>}{x.date && <span style={{ opacity: .65 }}> · {formatDate(x.date)}</span>}{x.description && <div style={{ opacity: .82, marginTop: 2 }}>{x.description}</div>}</div>)}</Section>}
    {data.customSections.map(section => isEnabled(data, section.id) && section.items.length ? <Section key={section.id} title={section.title} s={{ ...s, accent }} theme={theme} sectionId={section.id} inverse={inverse}>{section.items.map(x => <div key={x.id} style={{ marginBottom: 6, breakInside: 'avoid' }}><strong>{x.title}</strong>{x.subtitle && <span style={{ opacity: .72 }}> · {x.subtitle}</span>}{x.date && <span style={{ opacity: .65 }}> · {formatDate(x.date)}</span>}{x.description && <div style={{ opacity: .82, marginTop: 2 }}>{x.description}</div>}</div>)}</Section> : null)}
  </>;
}

function Profile({ data, s, theme, inverse = false, compact = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; inverse?: boolean; compact?: boolean }) {
  const p = data.personal;
  const alignment = sectionAlignment(theme, 'personal');
  const ink = inverse ? (s.headerText || '#ffffff') : (s.ink || '#18181b');
  const muted = inverse ? '#ffffffb8' : (s.muted || '#71717a');
  const justifyContent = justifyFor(alignment);
  const rowDirection = alignment === 'right' && p.image ? 'row-reverse' : 'row';
  const body = bodyFontPt(theme, s);

  return <div style={{ width: '100%', textAlign: alignment, overflowWrap: 'break-word' }}>
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent, flexDirection: rowDirection, width: '100%' }}>
      {p.image && <img src={p.image} alt="" style={{ width: compact ? 44 : 56, height: compact ? 44 : 56, objectFit: 'cover', borderRadius: s.layout === 'sidebar' ? '50%' : 4, border: `1px solid ${inverse ? '#ffffff55' : `${s.accent}33`}`, flexShrink: 0 }} />}
      <div style={{ minWidth: 0, width: p.image ? 'auto' : '100%', textAlign: alignment }}>
        {p.name && <h1 style={{ color: ink, fontSize: `${compact ? clamp(body * 2.05, 19, 23) : clamp(body * 2.5, 24, 29)}pt`, letterSpacing: s.uppercaseName ? '.025em' : '-.015em', textTransform: s.uppercaseName ? 'uppercase' : 'none', fontWeight: s.nameWeight || 700, lineHeight: 1.12, textAlign: alignment }}>{p.name}</h1>}
        {p.title && <div style={{ color: inverse ? '#ffffffd5' : s.accent, marginTop: 5, fontSize: `${clamp(body * 1.02, 9.3, 11.4)}pt`, fontWeight: 600, letterSpacing: s.heading === 'caps' ? '.06em' : 0, textTransform: s.heading === 'caps' ? 'uppercase' : 'none', textAlign: alignment, lineHeight: 1.3 }}>{p.title}</div>}
      </div>
    </div>
    {!!contactItems(data).length && <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent, gap: compact ? '4px 9px' : '5px 12px', marginTop: 8, color: muted, fontSize: `${clamp(body * .8, 7.7, 9)}pt`, lineHeight: 1.4, textAlign: alignment }}>{contactItems(data).map((x, i) => <span key={`${x}-${i}`}>{x}</span>)}</div>}
  </div>;
}

function Summary({ data, s, theme, inverse = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; inverse?: boolean }) {
  if (!isEnabled(data, 'summary') || !data.summary.trim()) return null;
  return <Section title="Profile" s={s} theme={theme} sectionId="summary" inverse={inverse}><p style={{ lineHeight: 1.45 }}>{data.summary}</p></Section>;
}

function MainSections({ data, s, theme, timeline = false }: { data: ResumeData; s: TemplateStyle; theme: ThemeSettings; timeline?: boolean }) {
  return <><Summary data={data} s={s} theme={theme} /><ExperienceBlock data={data} s={s} theme={theme} timeline={timeline} /><EducationBlock data={data} s={s} theme={theme} /><ProjectsBlock data={data} s={s} theme={theme} /><SkillsBlock data={data} s={s} theme={theme} /><ExtraBlocks data={data} s={s} theme={theme} /></>;
}

function backgroundDecor(s: TemplateStyle): CSSProperties {
  if (s.decor === 'grid' || s.decor === 'blueprint') return { backgroundImage: `linear-gradient(${s.accent}0d 1px,transparent 1px),linear-gradient(90deg,${s.accent}0d 1px,transparent 1px)`, backgroundSize: s.decor === 'blueprint' ? '18px 18px' : '24px 24px' };
  if (s.decor === 'dots') return { backgroundImage: `radial-gradient(${s.accent}20 1px,transparent 1px)`, backgroundSize: '15px 15px' };
  if (s.decor === 'rose') return { backgroundImage: `radial-gradient(circle at 85% 8%,${s.accent}15,transparent 23%),radial-gradient(circle at 7% 92%,${s.accent2 || s.accent}18,transparent 20%)` };
  if (s.decor === 'zigzag') return { backgroundImage: `linear-gradient(135deg,transparent 75%,${s.accent}0d 75%),linear-gradient(225deg,transparent 75%,${s.accent2 || s.accent}0d 75%)`, backgroundSize: '28px 28px' };
  return {};
}

export default function JadeCatalogTemplate({ data, theme, templateId }: { data: ResumeData; theme: ThemeSettings; templateId: TemplateId }) {
  const s = styles[templateId] || styles.classic;
  const page: CSSProperties = { width: '210mm', minHeight: '297mm', background: s.page || '#ffffff', color: s.ink || '#27272a', fontFamily: fontStack[s.font], fontSize: `${bodyFontPt(theme, s)}pt`, lineHeight: Math.max(1.35, theme.lineHeight || 1.4), textAlign: 'left', boxSizing: 'border-box', overflow: 'visible', overflowWrap: 'break-word', wordBreak: 'normal', ...backgroundDecor(s) };
  const pad = Math.max(28, theme.margins);

  if (s.layout === 'header') {
    const headerBg = s.decor === 'gradient' ? `linear-gradient(135deg,${s.accent2 || s.accent},${s.accent})` : (s.header || s.accent);
    return <div className="resume-page" style={page}>
      <header style={{ background: headerBg, padding: `${pad * .8}px ${pad}px`, position: 'relative' }}><Profile data={data} s={s} theme={theme} inverse />{s.decor === 'dots' && <div style={{ position: 'absolute', width: 90, height: 90, borderRadius: '50%', right: -25, top: -30, border: '18px solid #ffffff10' }} />}</header>
      <main style={{ padding: `${pad * .7}px ${pad}px` }}><MainSections data={data} s={s} theme={theme} /></main>
    </div>;
  }

  if (s.layout === 'sidebar' || s.layout === 'rightbar') {
    const sidebar = <aside style={{ width: '31%', background: s.panel || s.accent, color: s.headerText || '#ffffff', padding: `${pad}px ${Math.max(18, pad * .55)}px`, ...backgroundDecor({ ...s, accent: '#ffffff' }) }}>
      <Profile data={data} s={s} theme={theme} inverse compact />
      <div style={{ marginTop: 22 }}><SkillsBlock data={data} s={s} theme={theme} compact inverse /><ExtraBlocks data={{ ...data, awards: [], customSections: [] }} s={s} theme={theme} inverse /></div>
    </aside>;
    const main = <main style={{ width: '69%', padding: `${pad}px ${Math.max(24, pad * .72)}px` }}><Summary data={data} s={s} theme={theme} /><ExperienceBlock data={data} s={s} theme={theme} /><EducationBlock data={data} s={s} theme={theme} /><ProjectsBlock data={data} s={s} theme={theme} />{!!data.awards.length && <ExtraBlocks data={{ ...data, certifications: [], languages: [], customSections: data.customSections }} s={s} theme={theme} />}</main>;
    return <div className="resume-page" style={{ ...page, display: 'flex' }}>{s.layout === 'rightbar' ? <>{main}{sidebar}</> : <>{sidebar}{main}</>}</div>;
  }

  if (s.layout === 'split') {
    return <div className="resume-page" style={{ ...page, padding: `${pad}px` }}>
      <Profile data={data} s={s} theme={theme} />
      <div style={{ height: 2, background: `linear-gradient(90deg,${s.accent},${s.accent2 || 'transparent'})`, margin: '14px 0 18px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr .8fr', gap: 24 }}>
        <div><Summary data={data} s={s} theme={theme} /><ExperienceBlock data={data} s={s} theme={theme} /><ProjectsBlock data={data} s={s} theme={theme} /></div>
        <aside style={{ background: s.panel || '#f8fafc', padding: 14, borderTop: `4px solid ${s.accent}` }}><EducationBlock data={data} s={s} theme={theme} /><SkillsBlock data={data} s={s} theme={theme} compact /><ExtraBlocks data={data} s={s} theme={theme} /></aside>
      </div>
    </div>;
  }

  if (s.layout === 'timeline') {
    return <div className="resume-page" style={{ ...page, padding: `${pad}px` }}><Profile data={data} s={s} theme={theme} /><div style={{ marginTop: 20 }}><Summary data={data} s={s} theme={theme} /><ExperienceBlock data={data} s={s} theme={theme} timeline /><EducationBlock data={data} s={s} theme={theme} /><ProjectsBlock data={data} s={s} theme={theme} /><SkillsBlock data={data} s={s} theme={theme} /><ExtraBlocks data={data} s={s} theme={theme} /></div></div>;
  }

  if (s.layout === 'cards') {
    const card = (node: ReactNode, key: string) => <div key={key} style={{ background: '#ffffff', border: '1px solid #e5e7eb', boxShadow: '0 3px 14px #0000000a', borderRadius: s.radius || 10, padding: 13 }}>{node}</div>;
    return <div className="resume-page" style={{ ...page, padding: `${pad}px`, background: s.panel || '#f8fafc' }}>
      {card(<Profile data={data} s={s} theme={theme} />, 'profile')}
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr .8fr', gap: 10, marginTop: 10 }}>
        <div style={{ display: 'grid', gap: 10 }}>{data.summary && card(<Summary data={data} s={s} theme={theme} />, 'summary')}{data.experience.length ? card(<ExperienceBlock data={data} s={s} theme={theme} />, 'exp') : null}{data.projects.length ? card(<ProjectsBlock data={data} s={s} theme={theme} />, 'proj') : null}</div>
        <div style={{ display: 'grid', alignContent: 'start', gap: 10 }}>{data.education.length ? card(<EducationBlock data={data} s={s} theme={theme} />, 'edu') : null}{data.skills.length ? card(<SkillsBlock data={data} s={s} theme={theme} compact />, 'skills') : null}{card(<ExtraBlocks data={data} s={s} theme={theme} />, 'extras')}</div>
      </div>
    </div>;
  }

  if (s.layout === 'mosaic') {
    return <div className="resume-page" style={{ ...page, padding: `${pad}px` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 10 }}>
        <div style={{ padding: 15, background: s.accent, color: '#fff' }}><Profile data={data} s={s} theme={theme} inverse /></div>
        <div style={{ padding: 13, background: s.accent2 || '#f59e0b', color: '#fff' }}><SkillsBlock data={data} s={s} theme={theme} compact inverse /></div>
        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 10 }}>
          <div style={{ padding: 14, border: `1px solid ${s.accent}22`, background: '#fff' }}><Summary data={data} s={s} theme={theme} /><ExperienceBlock data={data} s={s} theme={theme} /><ProjectsBlock data={data} s={s} theme={theme} /></div>
          <div style={{ padding: 14, background: s.panel || '#f8fafc' }}><EducationBlock data={data} s={s} theme={theme} /><ExtraBlocks data={data} s={s} theme={theme} /></div>
        </div>
      </div>
    </div>;
  }

  return <div className="resume-page" style={{ ...page, padding: `${pad}px` }}>
    <Profile data={data} s={s} theme={theme} />
    {s.decor === 'line' && <div style={{ height: 1, background: `${s.accent}55`, margin: '13px 0 17px' }} />}
    {s.decor !== 'line' && <div style={{ height: 12 }} />}
    <MainSections data={data} s={s} theme={theme} />
  </div>;
}
