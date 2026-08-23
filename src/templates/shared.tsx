import { ResumeData, ThemeSettings } from '../types/resume';
import { colorPresets } from '../data/templateData';

// Shared utility for formatting dates
export function formatDate(dateStr: string): string {
  const value = (dateStr || '').trim();
  if (!value) return '';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const iso = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(value);
  if (iso) {
    const monthIndex = Number(iso[2]) - 1;
    return monthIndex >= 0 && monthIndex < 12 ? `${months[monthIndex]} ${iso[1]}` : iso[1];
  }

  if (/^\d{4}$/.test(value)) return value;

  const slash = /^(\d{1,2})\/(\d{4})$/.exec(value);
  if (slash) {
    const monthIndex = Number(slash[1]) - 1;
    return monthIndex >= 0 && monthIndex < 12 ? `${months[monthIndex]} ${slash[2]}` : value;
  }

  // Preserve legacy/manual date text instead of producing "undefined".
  return value;
}

export function getColors(theme: ThemeSettings) {
  const preset = colorPresets[theme.colorPreset];
  return { primary: preset.primary, accent: preset.accent };
}

export interface TemplateProps {
  data: ResumeData;
  theme: ThemeSettings;
}

// Shared page wrapper
export function PageWrapper({ children, theme }: { children: React.ReactNode; theme: ThemeSettings }) {
  return (
    <div
      className="resume-page bg-white text-gray-900 shadow-lg"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: `${theme.margins}px`,
        fontFamily: `'${theme.fontFamily}', sans-serif`,
        fontSize: `${theme.fontSize}pt`,
        lineHeight: theme.lineHeight,
      }}
    >
      {children}
    </div>
  );
}
