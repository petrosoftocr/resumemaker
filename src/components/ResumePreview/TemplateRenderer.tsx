import type { ResumeData, TemplateId, ThemeSettings } from '../../types/resume';
import { useResume } from '../../hooks/useResume';
import JadeCatalogTemplate from '../../templates/JadeCatalog';

export function ResumeTemplate({
  data,
  theme,
  templateId = theme.templateId,
}: {
  data: ResumeData;
  theme: ThemeSettings;
  templateId?: TemplateId;
}) {
  return <JadeCatalogTemplate data={data} theme={{ ...theme, templateId }} templateId={templateId} />;
}

export default function TemplateRenderer() {
  const { resume, theme } = useResume();
  return <ResumeTemplate data={resume} theme={theme} />;
}
