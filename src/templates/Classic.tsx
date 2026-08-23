import { TemplateProps, PageWrapper, formatDate } from './shared';

// Classic template — ultra-simple, single-column, and easy to scan
export default function ClassicTemplate({ data, theme }: TemplateProps) {
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <h2 style={{ fontSize: `${theme.fontSize * 1.2}pt`, fontWeight: 700, color: '#000', borderBottom: '1px solid #000', paddingBottom: '3px', marginBottom: '10px', textTransform: 'uppercase' }}>
      {children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>Summary</SectionTitle><p style={{ color: '#222' }}>{data.summary}</p></div> : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="exp" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Experience</SectionTitle>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '14px' }}>
                <div><strong>{exp.position}</strong> | {exp.company}{exp.location ? ` | ${exp.location}` : ''}</div>
                <div style={{ color: '#444', fontSize: `${theme.fontSize * 0.9}pt` }}>{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</div>
                <ul style={{ paddingLeft: '18px', margin: '4px 0 0' }}>
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ marginBottom: '2px' }}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="edu" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '8px' }}>
                <div><strong>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong> | {edu.institution}</div>
                <div style={{ color: '#444', fontSize: `${theme.fontSize * 0.9}pt` }}>{formatDate(edu.startDate)} - {formatDate(edu.endDate)}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</div>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills':
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Skills</SectionTitle>
            <p>{data.skills.map((s) => s.name).join(', ')}</p>
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="proj" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '8px' }}>
                <strong>{p.name}</strong>{p.technologies.length > 0 ? ` | ${p.technologies.join(', ')}` : ''}
                {p.description && <p style={{ marginTop: '2px' }}>{p.description}</p>}
              </div>
            ))}
          </div>
        ) : null;
      case 'certifications':
        return data.certifications.length > 0 ? (
          <div key="certs" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Certifications</SectionTitle>
            {data.certifications.map((c) => <div key={c.id}>{c.name} — {c.issuer} ({formatDate(c.date)})</div>)}
          </div>
        ) : null;
      case 'languages':
        return data.languages.length > 0 ? (
          <div key="langs" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Languages</SectionTitle>
            <p>{data.languages.map((l) => `${l.name} (${l.proficiency})`).join(', ')}</p>
          </div>
        ) : null;
      case 'awards':
        return data.awards.length > 0 ? (
          <div key="awards" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
            <SectionTitle>Awards</SectionTitle>
            {data.awards.map((a) => <div key={a.id}><strong>{a.title}</strong> — {a.issuer}{a.description ? `. ${a.description}` : ''}</div>)}
          </div>
        ) : null;
      default: {
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing}px` }}><SectionTitle>{cs.title}</SectionTitle>{cs.items.map((item) => <div key={item.id}><strong>{item.title}</strong>{item.subtitle ? ` — ${item.subtitle}` : ''}{item.description ? `. ${item.description}` : ''}</div>)}</div>
        ) : null;
      }
    }
  };

  return (
    <PageWrapper theme={theme}>
      <div style={{ marginBottom: `${theme.sectionSpacing}px` }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2.4}pt`, fontWeight: 700, color: '#000' }}>{data.personal.name || 'Your Name'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.2}pt`, color: '#333', marginBottom: '6px' }}>{data.personal.title}</p>}
        <div style={{ fontSize: `${theme.fontSize * 0.9}pt`, color: '#444' }}>
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).join(' | ')}
        </div>
      </div>
      {enabledSections.map(renderSection)}
    </PageWrapper>
  );
}
