import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function ProfessionalTemplate({ data, theme }: TemplateProps) {
  const { primary, accent } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <h2 style={{ fontSize: `${theme.fontSize * 1.15}pt`, fontWeight: 700, color: primary, borderBottom: `2px solid ${accent}`, paddingBottom: '6px', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
      {children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>Professional Summary</SectionTitle><p style={{ color: '#333', lineHeight: 1.6 }}>{data.summary}</p></div> : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="experience" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Professional Experience</SectionTitle>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <div><strong style={{ fontSize: `${theme.fontSize * 1.05}pt`, color: primary }}>{exp.position}</strong></div>
                  <span style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#666' }}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div style={{ color: accent, fontSize: `${theme.fontSize * 0.95}pt`, marginBottom: '6px' }}>{exp.company}{exp.location ? ` | ${exp.location}` : ''}</div>
                <ul style={{ paddingLeft: '18px', margin: 0 }}>
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#333', marginBottom: '3px' }}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="education" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>
                  <div style={{ color: '#666' }}>{edu.institution}{edu.location ? `, ${edu.location}` : ''}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}</div>
                </div>
                <span style={{ color: '#888', fontSize: `${theme.fontSize * 0.85}pt`, whiteSpace: 'nowrap' }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</span>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills':
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Technical Skills</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {data.skills.map((s) => <span key={s.id} style={{ background: `${accent}15`, color: primary, padding: '3px 10px', borderRadius: '4px', fontSize: `${theme.fontSize * 0.9}pt`, border: `1px solid ${accent}30` }}>{s.name}</span>)}
            </div>
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="projects" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '10px' }}>
                <strong style={{ color: primary }}>{p.name}</strong>
                {p.technologies.length > 0 && <span style={{ color: '#888', fontSize: `${theme.fontSize * 0.85}pt` }}> ({p.technologies.join(', ')})</span>}
                {p.description && <p style={{ color: '#444', marginTop: '2px' }}>{p.description}</p>}
              </div>
            ))}
          </div>
        ) : null;
      case 'certifications':
        return data.certifications.length > 0 ? (
          <div key="certifications" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Certifications</SectionTitle>
            {data.certifications.map((c) => <div key={c.id} style={{ marginBottom: '4px' }}><strong style={{ color: primary }}>{c.name}</strong> — {c.issuer} ({formatDate(c.date)})</div>)}
          </div>
        ) : null;
      case 'languages':
        return data.languages.length > 0 ? (
          <div key="languages" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Languages</SectionTitle>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>{data.languages.map((l) => <span key={l.id}><strong>{l.name}</strong> ({l.proficiency})</span>)}</div>
          </div>
        ) : null;
      case 'awards':
        return data.awards.length > 0 ? (
          <div key="awards" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Awards</SectionTitle>
            {data.awards.map((a) => <div key={a.id} style={{ marginBottom: '4px' }}><strong style={{ color: primary }}>{a.title}</strong> — {a.issuer}{a.description ? `: ${a.description}` : ''}</div>)}
          </div>
        ) : null;
      default: {
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>{cs.title}</SectionTitle>
            {cs.items.map((item) => <div key={item.id} style={{ marginBottom: '4px' }}><strong>{item.title}</strong>{item.subtitle ? ` — ${item.subtitle}` : ''}{item.description ? <p style={{ color: '#666' }}>{item.description}</p> : null}</div>)}
          </div>
        ) : null;
      }
    }
  };

  return (
    <PageWrapper theme={theme}>
      <div style={{ borderBottom: `3px solid ${accent}`, paddingBottom: '16px', marginBottom: `${theme.sectionSpacing}px` }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2.6}pt`, fontWeight: 700, color: primary, marginBottom: '4px' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.3}pt`, color: accent, fontWeight: 500 }}>{data.personal.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px', fontSize: `${theme.fontSize * 0.9}pt`, color: '#666' }}>
          {data.personal.email && <span>✉ {data.personal.email}</span>}
          {data.personal.phone && <span>☎ {data.personal.phone}</span>}
          {data.personal.location && <span>📍 {data.personal.location}</span>}
          {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
          {data.personal.github && <span>{data.personal.github}</span>}
        </div>
      </div>
      {enabledSections.map(renderSection)}
    </PageWrapper>
  );
}
