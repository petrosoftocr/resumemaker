import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function ExecutiveTemplate({ data, theme }: TemplateProps) {
  const { primary } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  const SectionTitle = ({ children }: { children: string }) => (
    <div style={{ marginBottom: '14px' }}>
      <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 400, color: primary, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{children}</h2>
      <div style={{ width: '30px', height: '1px', backgroundColor: primary, marginTop: '6px' }} />
    </div>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case 'personal': return null;
      case 'summary':
        return data.summary ? <div key="summary" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}><SectionTitle>Profile</SectionTitle><p style={{ color: '#333', lineHeight: 1.7, fontStyle: 'italic', fontSize: `${theme.fontSize * 1.05}pt` }}>{data.summary}</p></div> : null;
      case 'experience':
        return data.experience.length > 0 ? (
          <div key="exp" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Experience</SectionTitle>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '18px' }}>
                <div style={{ fontSize: `${theme.fontSize * 1.15}pt`, fontWeight: 600, color: primary, letterSpacing: '-0.01em' }}>{exp.position}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px', marginBottom: '8px' }}>
                  <span style={{ color: '#666', fontSize: `${theme.fontSize}pt` }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                  <span style={{ color: '#999', fontSize: `${theme.fontSize * 0.85}pt`, letterSpacing: '0.05em' }}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <ul style={{ paddingLeft: '16px', margin: 0 }}>
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i} style={{ color: '#333', marginBottom: '4px', lineHeight: 1.5 }}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'education':
        return data.education.length > 0 ? (
          <div key="edu" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontWeight: 600, color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</div>
                <div style={{ color: '#666' }}>{edu.institution} · {formatDate(edu.endDate)}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}</div>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills':
        return data.skills.length > 0 ? (
          <div key="skills" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Core Competencies</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px 20px' }}>
              {data.skills.map((s) => <span key={s.id} style={{ color: '#444', fontSize: `${theme.fontSize * 0.95}pt` }}>• {s.name}</span>)}
            </div>
          </div>
        ) : null;
      case 'certifications':
        return data.certifications.length > 0 ? (
          <div key="certs" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Certifications</SectionTitle>
            {data.certifications.map((c) => <div key={c.id} style={{ marginBottom: '4px', color: '#444' }}>• {c.name} — {c.issuer}</div>)}
          </div>
        ) : null;
      case 'projects':
        return data.projects.length > 0 ? (
          <div key="proj" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Key Projects</SectionTitle>
            {data.projects.map((p) => <div key={p.id} style={{ marginBottom: '8px' }}><strong style={{ color: primary }}>{p.name}</strong>{p.description && <p style={{ color: '#444', marginTop: '2px' }}>{p.description}</p>}</div>)}
          </div>
        ) : null;
      case 'languages':
        return data.languages.length > 0 ? (
          <div key="langs" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Languages</SectionTitle>
            <div style={{ display: 'flex', gap: '20px' }}>{data.languages.map((l) => <span key={l.id} style={{ color: '#444' }}>{l.name} — <em>{l.proficiency}</em></span>)}</div>
          </div>
        ) : null;
      case 'awards':
        return data.awards.length > 0 ? (
          <div key="awards" style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}>
            <SectionTitle>Awards & Recognition</SectionTitle>
            {data.awards.map((a) => <div key={a.id} style={{ color: '#444', marginBottom: '4px' }}>• {a.title} — {a.issuer}</div>)}
          </div>
        ) : null;
      default: {
        const cs = data.customSections.find((s) => s.id === id);
        return cs && cs.items.length > 0 ? (
          <div key={id} style={{ marginBottom: `${theme.sectionSpacing + 8}px` }}><SectionTitle>{cs.title}</SectionTitle>
            {cs.items.map((item) => <div key={item.id} style={{ marginBottom: '4px', color: '#444' }}>• {item.title}{item.subtitle ? ` — ${item.subtitle}` : ''}</div>)}</div>
        ) : null;
      }
    }
  };

  return (
    <PageWrapper theme={theme}>
      <div style={{ textAlign: 'center', marginBottom: `${theme.sectionSpacing + 12}px`, borderBottom: `1px solid ${primary}25`, paddingBottom: '20px' }}>
        <h1 style={{ fontSize: `${theme.fontSize * 3}pt`, fontWeight: 300, color: primary, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{data.personal.name || 'YOUR NAME'}</h1>
        {data.personal.title && <p style={{ fontSize: `${theme.fontSize * 1.2}pt`, color: '#666', letterSpacing: '0.1em', fontWeight: 400 }}>{data.personal.title}</p>}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginTop: '10px', fontSize: `${theme.fontSize * 0.85}pt`, color: '#888', letterSpacing: '0.02em' }}>
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin].filter(Boolean).map((item, i, arr) => (
            <span key={i}>{item}{i < arr.length - 1 ? ' ·' : ''}</span>
          ))}
        </div>
      </div>
      {enabledSections.map(renderSection)}
    </PageWrapper>
  );
}
