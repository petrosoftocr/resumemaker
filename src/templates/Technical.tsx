import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function TechnicalTemplate({ data, theme }: TemplateProps) {
  const { primary, accent } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <h2 style={{ fontSize: `${theme.fontSize * 1.05}pt`, fontWeight: 600, color: primary, borderBottom: `1px solid #ddd`, paddingBottom: '4px', marginBottom: '10px', fontFamily: "'Courier New', monospace", textTransform: 'lowercase' }}>
      {'// '}{children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>about</SectionTitle><p style={{ color: '#333', lineHeight: 1.6 }}>{data.summary}</p></div> : null;
      case 'skills':
        // Show skills first for technical template
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>tech stack</SectionTitle>
            {['programming', 'frameworks', 'tools', 'technical', 'languages', 'soft-skills'].map((cat) => {
              const catSkills = data.skills.filter((s) => s.category === cat);
              if (catSkills.length === 0) return null;
              const labels: Record<string, string> = { programming: 'Languages', frameworks: 'Frameworks', tools: 'Tools & Infra', technical: 'Technical', languages: 'Spoken Languages', 'soft-skills': 'Soft Skills' };
              return (
                <div key={cat} style={{ marginBottom: '6px', display: 'flex', gap: '8px', alignItems: 'baseline' }}>
                  <span style={{ fontSize: `${theme.fontSize * 0.8}pt`, color: accent, fontWeight: 600, minWidth: '90px', fontFamily: "'Courier New', monospace" }}>{labels[cat] || cat}:</span>
                  <span style={{ color: '#444', fontSize: `${theme.fontSize * 0.9}pt` }}>{catSkills.map((s) => s.name).join(' · ')}</span>
                </div>
              );
            })}
          </div>
        ) : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="exp" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>experience</SectionTitle>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <strong style={{ color: primary, fontSize: `${theme.fontSize * 1.05}pt` }}>{exp.position}</strong>
                    <span style={{ color: accent }}> @ {exp.company}</span>
                  </div>
                  <span style={{ color: '#999', fontSize: `${theme.fontSize * 0.8}pt`, fontFamily: "'Courier New', monospace" }}>{formatDate(exp.startDate)} → {exp.current ? 'now' : formatDate(exp.endDate)}</span>
                </div>
                <ul style={{ paddingLeft: '16px', margin: '4px 0 0' }}>
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#444', marginBottom: '2px' }}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="proj" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <strong style={{ color: primary }}>{p.name}</strong>
                  {p.technologies.length > 0 && <span style={{ fontSize: `${theme.fontSize * 0.8}pt`, color: '#999', fontFamily: "'Courier New', monospace" }}>[{p.technologies.join(', ')}]</span>}
                </div>
                {(p.url || p.github) && <div style={{ fontSize: `${theme.fontSize * 0.8}pt`, color: accent, fontFamily: "'Courier New', monospace" }}>{p.github || p.url}</div>}
                {p.description && <p style={{ color: '#444', marginTop: '3px' }}>{p.description}</p>}
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="edu" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '8px' }}>
                <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>
                <div style={{ color: '#666', fontSize: `${theme.fontSize * 0.9}pt` }}>{edu.institution} · {formatDate(edu.endDate)}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}</div>
              </div>
            ))}
          </div>
        ) : null;
      case 'certifications':
        return data.certifications.length > 0 ? (
          <div key="certs" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>certifications</SectionTitle>
            {data.certifications.map((c) => <div key={c.id} style={{ marginBottom: '3px' }}>• {c.name} — {c.issuer}</div>)}</div>
        ) : null;
      case 'languages':
        return data.languages.length > 0 ? (
          <div key="langs" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>languages</SectionTitle>
            <div style={{ display: 'flex', gap: '16px' }}>{data.languages.map((l) => <span key={l.id}>{l.name} ({l.proficiency})</span>)}</div></div>
        ) : null;
      case 'awards':
        return data.awards.length > 0 ? (
          <div key="awards" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>awards</SectionTitle>
            {data.awards.map((a) => <div key={a.id} style={{ marginBottom: '3px' }}>• {a.title} — {a.issuer}</div>)}</div>
        ) : null;
      default: {
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>{cs.title.toLowerCase()}</SectionTitle>
            {cs.items.map((item) => <div key={item.id} style={{ marginBottom: '3px' }}>• {item.title}{item.subtitle ? ` — ${item.subtitle}` : ''}</div>)}</div>
        ) : null;
      }
    }
  };

  // Reorder to show skills early for technical template
  const reorderedSections = enabledSections.includes('skills')
    ? ['summary', 'skills', ...enabledSections.filter((id) => id !== 'personal' && id !== 'summary' && id !== 'skills')]
    : enabledSections;

  return (
    <PageWrapper theme={theme}>
      <div style={{ marginBottom: `${theme.sectionSpacing}px`, borderBottom: '1px solid #ddd', paddingBottom: '12px' }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2.2}pt`, fontWeight: 700, color: primary, marginBottom: '2px' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.1}pt`, color: accent, fontFamily: "'Courier New', monospace" }}>{data.personal.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px', fontSize: `${theme.fontSize * 0.85}pt`, color: '#888', fontFamily: "'Courier New', monospace" }}>
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
          {data.personal.github && <span>{data.personal.github}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
        </div>
      </div>
      {reorderedSections.map(renderSection)}
    </PageWrapper>
  );
}
