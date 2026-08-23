import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function ModernTemplate({ data, theme }: TemplateProps) {
  const { primary, accent } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
      <div style={{ width: '4px', height: '20px', backgroundColor: accent, borderRadius: '2px' }} />
      <h2 style={{ fontSize: `${theme.fontSize * 1.15}pt`, fontWeight: 600, color: primary, letterSpacing: '-0.01em' }}>{children}</h2>
    </div>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}><SectionTitle>Summary</SectionTitle><p style={{ color: '#444', lineHeight: 1.65, paddingLeft: '14px' }}>{data.summary}</p></div> : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="experience" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Experience</SectionTitle>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '16px', paddingLeft: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                  <strong style={{ color: primary, fontSize: `${theme.fontSize * 1.05}pt` }}>{exp.position}</strong>
                  <span style={{ color: '#999', fontSize: `${theme.fontSize * 0.8}pt`, background: '#f8f8f8', padding: '2px 8px', borderRadius: '10px' }}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div style={{ color: accent, fontSize: `${theme.fontSize * 0.95}pt`, marginBottom: '6px' }}>{exp.company}{exp.location ? `, ${exp.location}` : ''}</div>
                <ul style={{ paddingLeft: '16px', margin: 0 }}>
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#444', marginBottom: '3px' }}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="education" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px', paddingLeft: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>
                  <span style={{ color: '#999', fontSize: `${theme.fontSize * 0.8}pt` }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</span>
                </div>
                <div style={{ color: '#666' }}>{edu.institution}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}</div>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills':
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Skills</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingLeft: '14px' }}>
              {data.skills.map((s) => <span key={s.id} style={{ background: `${accent}12`, color: primary, padding: '4px 12px', borderRadius: '20px', fontSize: `${theme.fontSize * 0.85}pt`, border: `1px solid ${accent}25` }}>{s.name}</span>)}
            </div>
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="projects" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Projects</SectionTitle>
            {data.projects.map((p) => <div key={p.id} style={{ marginBottom: '10px', paddingLeft: '14px' }}><strong style={{ color: primary }}>{p.name}</strong>{p.technologies.length > 0 && <span style={{ color: '#aaa', fontSize: `${theme.fontSize * 0.8}pt` }}> · {p.technologies.join(' · ')}</span>}{p.description && <p style={{ color: '#444', marginTop: '2px' }}>{p.description}</p>}</div>)}
          </div>
        ) : null;
      case 'certifications':
        return data.certifications.length > 0 ? (
          <div key="certs" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Certifications</SectionTitle>
            {data.certifications.map((c) => <div key={c.id} style={{ paddingLeft: '14px', marginBottom: '4px' }}><strong>{c.name}</strong> · {c.issuer}</div>)}
          </div>
        ) : null;
      case 'languages':
        return data.languages.length > 0 ? (
          <div key="langs" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Languages</SectionTitle>
            <div style={{ paddingLeft: '14px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>{data.languages.map((l) => <span key={l.id}><strong>{l.name}</strong> ({l.proficiency})</span>)}</div>
          </div>
        ) : null;
      case 'awards':
        return data.awards.length > 0 ? (
          <div key="awards" style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}>
            <SectionTitle>Awards</SectionTitle>
            {data.awards.map((a) => <div key={a.id} style={{ paddingLeft: '14px', marginBottom: '4px' }}><strong>{a.title}</strong> — {a.issuer}</div>)}
          </div>
        ) : null;
      default: {
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing + 4}px` }}><SectionTitle>{cs.title}</SectionTitle>
            {cs.items.map((item) => <div key={item.id} style={{ paddingLeft: '14px', marginBottom: '4px' }}><strong>{item.title}</strong>{item.subtitle ? ` — ${item.subtitle}` : ''}</div>)}</div>
        ) : null;
      }
    }
  };

  return (
    <PageWrapper theme={theme}>
      <div style={{ marginBottom: `${theme.sectionSpacing + 6}px` }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2.8}pt`, fontWeight: 300, color: primary, letterSpacing: '-0.03em', marginBottom: '2px' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.3}pt`, color: accent, fontWeight: 500, marginBottom: '10px' }}>{data.personal.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: `${theme.fontSize * 0.85}pt`, color: '#888' }}>
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).map((item, i) => (
            <span key={i}>{item}{i < [data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).length - 1 ? ' ·' : ''}</span>
          ))}
        </div>
      </div>
      {enabledSections.map(renderSection)}
    </PageWrapper>
  );
}
