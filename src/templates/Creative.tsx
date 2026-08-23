import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function CreativeTemplate({ data, theme }: TemplateProps) {
  const { primary, accent } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <h2 style={{ fontSize: `${theme.fontSize * 1.6}pt`, fontWeight: 300, color: primary, letterSpacing: '-0.02em', marginBottom: '12px' }}>
      {children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing + 10}px`, borderLeft: `3px solid ${accent}`, paddingLeft: '16px' }}><p style={{ color: '#333', lineHeight: 1.7, fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 300 }}>{data.summary}</p></div> : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="exp" style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}>
            <SectionTitle>Experience</SectionTitle>
            {data.experience.map((exp, idx) => (
              <div key={exp.id} style={{ marginBottom: '20px', display: 'flex', gap: '20px' }}>
                <div style={{ minWidth: '120px', textAlign: 'right', color: '#999', fontSize: `${theme.fontSize * 0.85}pt`, paddingTop: '2px' }}>
                  {formatDate(exp.startDate)}
                  <br />— {exp.current ? 'Present' : formatDate(exp.endDate)}
                </div>
                <div style={{ borderLeft: `1px solid ${idx === 0 ? accent : '#ddd'}`, paddingLeft: '20px', flex: 1 }}>
                  <div style={{ fontSize: `${theme.fontSize * 1.15}pt`, fontWeight: 600, color: primary }}>{exp.position}</div>
                  <div style={{ color: accent, fontSize: `${theme.fontSize}pt`, marginBottom: '8px' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
                  <ul style={{ paddingLeft: '16px', margin: 0 }}>
                    {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#444', marginBottom: '3px', lineHeight: 1.5 }}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="edu" style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ display: 'flex', gap: '20px', marginBottom: '12px' }}>
                <div style={{ minWidth: '120px', textAlign: 'right', color: '#999', fontSize: `${theme.fontSize * 0.85}pt` }}>{formatDate(edu.endDate)}</div>
                <div style={{ borderLeft: '1px solid #ddd', paddingLeft: '20px' }}>
                  <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>
                  <div style={{ color: '#666' }}>{edu.institution}{edu.gpa ? ` · ${edu.gpa}` : ''}</div>
                </div>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills':
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}>
            <SectionTitle>Skills</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {data.skills.map((s) => <span key={s.id} style={{ border: `1px solid ${accent}40`, color: primary, padding: '4px 14px', borderRadius: '20px', fontSize: `${theme.fontSize * 0.9}pt`, fontWeight: 400 }}>{s.name}</span>)}
            </div>
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="proj" style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}>
            <SectionTitle>Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, color: primary }}>{p.name}</div>
                {p.technologies.length > 0 && <div style={{ color: accent, fontSize: `${theme.fontSize * 0.85}pt`, marginTop: '2px' }}>{p.technologies.join(' · ')}</div>}
                {p.description && <p style={{ color: '#444', marginTop: '4px', lineHeight: 1.5 }}>{p.description}</p>}
              </div>
            ))}
          </div>
        ) : null;
      default: {
        const sections: Record<string, { title: string; render: () => React.ReactNode }> = {
          certifications: { title: 'Certifications', render: () => data.certifications.map((c) => <div key={c.id} style={{ marginBottom: '4px' }}>{c.name} — <span style={{ color: '#888' }}>{c.issuer}</span></div>) },
          languages: { title: 'Languages', render: () => <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>{data.languages.map((l) => <span key={l.id}><strong>{l.name}</strong> ({l.proficiency})</span>)}</div> },
          awards: { title: 'Awards', render: () => data.awards.map((a) => <div key={a.id} style={{ marginBottom: '4px' }}><strong>{a.title}</strong> — {a.issuer}</div>) },
        };
        const sec = sections[id];
        if (sec) {
          const items = id === 'certifications' ? data.certifications : id === 'languages' ? data.languages : data.awards;
          return items.length > 0 ? <div key={id} style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}><SectionTitle>{sec.title}</SectionTitle>{sec.render()}</div> : null;
        }
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing + 10}px` }}><SectionTitle>{cs.title}</SectionTitle>
            {cs.items.map((item) => <div key={item.id} style={{ marginBottom: '4px' }}><strong>{item.title}</strong>{item.subtitle ? ` — ${item.subtitle}` : ''}</div>)}</div>
        ) : null;
      }
    }
  };

  return (
    <PageWrapper theme={theme}>
      <div style={{ marginBottom: `${theme.sectionSpacing + 16}px` }}>
        <h1 style={{ fontSize: `${theme.fontSize * 3.5}pt`, fontWeight: 200, color: primary, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '8px' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.4}pt`, color: accent, fontWeight: 500, letterSpacing: '-0.01em' }}>{data.personal.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '12px', fontSize: `${theme.fontSize * 0.85}pt`, color: '#999' }}>
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.website, data.personal.linkedin, data.personal.github].filter(Boolean).map((item, i, arr) => (
            <span key={i}>{item}{i < arr.length - 1 ? ' /' : ''}</span>
          ))}
        </div>
      </div>
      {enabledSections.map(renderSection)}
    </PageWrapper>
  );
}
