import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function CompactTemplate({ data, theme }: TemplateProps) {
  const { primary, accent } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <h2 style={{ fontSize: `${theme.fontSize * 0.95}pt`, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', borderBottom: `1px solid ${accent}30`, paddingBottom: '3px' }}>
      {children}
    </h2>
  );

  // Split sections into sidebar and main content
  const sidebarSections = ['skills', 'languages', 'certifications', 'awards'];
  const mainSections = enabledSections.filter((id) => !sidebarSections.includes(id) && id !== 'personal');
  const rightSections = enabledSections.filter((id) => sidebarSections.includes(id));

  return (
    <PageWrapper theme={{ ...theme, margins: 30 }}>
      {/* Header */}
      <div style={{ marginBottom: '14px', borderBottom: `2px solid ${primary}`, paddingBottom: '10px' }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2}pt`, fontWeight: 700, color: primary, marginBottom: '2px' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.1}pt`, color: accent }}>{data.personal.title}</p>}
        <div style={{ fontSize: `${theme.fontSize * 0.8}pt`, color: '#666', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>

      {/* Two column layout */}
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Main column */}
        <div style={{ flex: '1 1 65%' }}>
          {mainSections.map((id) => {
            switch (id) {
              case 'summary':
                return data.summary ? <div key="summary" style={{ marginBottom: '12px' }}><SectionTitle>Summary</SectionTitle><p style={{ color: '#333', fontSize: `${theme.fontSize * 0.9}pt`, lineHeight: 1.5 }}>{data.summary}</p></div> : null;
              case 'experience':
                return data.experience.length > 0 ? (
                  <div key="exp" style={{ marginBottom: '12px' }}>
                    <SectionTitle>Experience</SectionTitle>
                    {data.experience.map((exp) => (
                      <div key={exp.id} style={{ marginBottom: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ color: primary, fontSize: `${theme.fontSize * 0.95}pt` }}>{exp.position}</strong>
                          <span style={{ color: '#999', fontSize: `${theme.fontSize * 0.75}pt` }}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                        </div>
                        <div style={{ color: '#666', fontSize: `${theme.fontSize * 0.85}pt` }}>{exp.company}</div>
                        <ul style={{ paddingLeft: '14px', margin: '3px 0 0', fontSize: `${theme.fontSize * 0.85}pt` }}>
                          {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#444', marginBottom: '1px' }}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null;
              case 'education':
                return data.education.length > 0 ? (
                  <div key="edu" style={{ marginBottom: '12px' }}>
                    <SectionTitle>Education</SectionTitle>
                    {data.education.map((edu) => (
                      <div key={edu.id} style={{ marginBottom: '6px', fontSize: `${theme.fontSize * 0.9}pt` }}>
                        <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` — ${edu.field}` : ''}</strong>
                        <div style={{ color: '#666' }}>{edu.institution} · {formatDate(edu.endDate)}{edu.gpa ? ` · ${edu.gpa}` : ''}</div>
                      </div>
                    ))}
                  </div>
                ) : null;
              case 'projects':
                return data.projects.length > 0 ? (
                  <div key="proj" style={{ marginBottom: '12px' }}>
                    <SectionTitle>Projects</SectionTitle>
                    {data.projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: '6px', fontSize: `${theme.fontSize * 0.9}pt` }}>
                        <strong style={{ color: primary }}>{p.name}</strong>
                        {p.description && <p style={{ color: '#444', marginTop: '1px', fontSize: `${theme.fontSize * 0.85}pt` }}>{p.description}</p>}
                      </div>
                    ))}
                  </div>
                ) : null;
              default: return null;
            }
          })}
        </div>

        {/* Sidebar */}
        {rightSections.length > 0 && (
          <div style={{ flex: '0 0 30%', borderLeft: `1px solid ${primary}15`, paddingLeft: '16px' }}>
            {rightSections.map((id) => {
              switch (id) {
                case 'skills':
                  return data.skills.length > 0 ? (
                    <div key="skills" style={{ marginBottom: '14px' }}>
                      <SectionTitle>Skills</SectionTitle>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {data.skills.map((s) => <span key={s.id} style={{ fontSize: `${theme.fontSize * 0.8}pt`, color: '#444', background: '#f3f3f3', padding: '2px 6px', borderRadius: '3px' }}>{s.name}</span>)}
                      </div>
                    </div>
                  ) : null;
                case 'languages':
                  return data.languages.length > 0 ? (
                    <div key="langs" style={{ marginBottom: '14px' }}>
                      <SectionTitle>Languages</SectionTitle>
                      {data.languages.map((l) => <div key={l.id} style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#444', marginBottom: '2px' }}>{l.name} — {l.proficiency}</div>)}
                    </div>
                  ) : null;
                case 'certifications':
                  return data.certifications.length > 0 ? (
                    <div key="certs" style={{ marginBottom: '14px' }}>
                      <SectionTitle>Certifications</SectionTitle>
                      {data.certifications.map((c) => <div key={c.id} style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#444', marginBottom: '3px' }}>{c.name}</div>)}
                    </div>
                  ) : null;
                case 'awards':
                  return data.awards.length > 0 ? (
                    <div key="awards" style={{ marginBottom: '14px' }}>
                      <SectionTitle>Awards</SectionTitle>
                      {data.awards.map((a) => <div key={a.id} style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#444', marginBottom: '3px' }}>{a.title}</div>)}
                    </div>
                  ) : null;
                default: return null;
              }
            })}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
