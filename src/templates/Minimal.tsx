import { TemplateProps, PageWrapper, formatDate, getColors } from './shared';

export default function MinimalTemplate({ data, theme }: TemplateProps) {
  const { primary } = getColors(theme);
  const enabledSections = data.sectionOrder.filter((s) => s.enabled).map((s) => s.id);

  return (
    <PageWrapper theme={theme}>
      {/* Header */}
      <div className="text-center mb-6" style={{ borderBottom: `1px solid ${primary}20`, paddingBottom: `${theme.sectionSpacing}px` }}>
        <h1 style={{ fontSize: `${theme.fontSize * 2.4}pt`, fontWeight: 600, letterSpacing: '-0.02em', color: primary, marginBottom: '4px' }}>
          {data.personal.name || 'Your Name'}
        </h1>
        {data.personal.title && (
          <p style={{ fontSize: `${theme.fontSize * 1.2}pt`, color: '#666', fontWeight: 400, marginBottom: '8px' }}>
            {data.personal.title}
          </p>
        )}
        <div style={{ fontSize: `${theme.fontSize * 0.9}pt`, color: '#888', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
          {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
          {data.personal.github && <span>{data.personal.github}</span>}
        </div>
      </div>

      {enabledSections.map((sectionId) => {
        switch (sectionId) {
          case 'personal': return null;
          case 'summary':
            return data.summary ? (
              <div key="summary" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <p style={{ color: '#444', lineHeight: 1.6 }}>{data.summary}</p>
              </div>
            ) : null;
          case 'experience':
            return data.experience.length > 0 ? (
              <div key="experience" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Experience
                </h2>
                {data.experience.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div>
                        <strong style={{ color: primary }}>{exp.position}</strong>
                        <span style={{ color: '#666' }}> — {exp.company}</span>
                        {exp.location && <span style={{ color: '#888' }}>, {exp.location}</span>}
                      </div>
                      <span style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#888', whiteSpace: 'nowrap' }}>
                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.bullets.length > 0 && (
                      <ul style={{ marginTop: '4px', paddingLeft: '16px' }}>
                        {exp.bullets.filter(Boolean).map((b, i) => (
                          <li key={i} style={{ color: '#444', marginBottom: '2px' }}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : null;
          case 'education':
            return data.education.length > 0 ? (
              <div key="education" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Education
                </h2>
                {data.education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div>
                        <strong style={{ color: primary }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</strong>
                        <span style={{ color: '#666' }}> — {edu.institution}</span>
                      </div>
                      <span style={{ fontSize: `${theme.fontSize * 0.85}pt`, color: '#888', whiteSpace: 'nowrap' }}>
                        {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                      </span>
                    </div>
                    {edu.gpa && <span style={{ fontSize: `${theme.fontSize * 0.9}pt`, color: '#888' }}>GPA: {edu.gpa}</span>}
                    {edu.description && <p style={{ color: '#666', marginTop: '2px', fontSize: `${theme.fontSize * 0.9}pt` }}>{edu.description}</p>}
                  </div>
                ))}
              </div>
            ) : null;
          case 'skills':
            return data.skills.length > 0 ? (
              <div key="skills" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Skills
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {data.skills.map((skill) => (
                    <span key={skill.id} style={{ fontSize: `${theme.fontSize * 0.9}pt`, color: '#444', background: '#f5f5f5', padding: '2px 8px', borderRadius: '3px' }}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ) : null;
          case 'projects':
            return data.projects.length > 0 ? (
              <div key="projects" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Projects
                </h2>
                {data.projects.map((proj) => (
                  <div key={proj.id} style={{ marginBottom: '10px' }}>
                    <strong style={{ color: primary }}>{proj.name}</strong>
                    {proj.technologies.length > 0 && (
                      <span style={{ color: '#888', fontSize: `${theme.fontSize * 0.85}pt` }}> — {proj.technologies.join(', ')}</span>
                    )}
                    {proj.description && <p style={{ color: '#444', marginTop: '2px' }}>{proj.description}</p>}
                  </div>
                ))}
              </div>
            ) : null;
          case 'certifications':
            return data.certifications.length > 0 ? (
              <div key="certifications" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Certifications
                </h2>
                {data.certifications.map((cert) => (
                  <div key={cert.id} style={{ marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
                    <span><strong style={{ color: primary }}>{cert.name}</strong> — <span style={{ color: '#666' }}>{cert.issuer}</span></span>
                    <span style={{ color: '#888', fontSize: `${theme.fontSize * 0.85}pt` }}>{formatDate(cert.date)}</span>
                  </div>
                ))}
              </div>
            ) : null;
          case 'languages':
            return data.languages.length > 0 ? (
              <div key="languages" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Languages
                </h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  {data.languages.map((lang) => (
                    <span key={lang.id} style={{ color: '#444' }}>
                      <strong>{lang.name}</strong> — <span style={{ color: '#888' }}>{lang.proficiency}</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : null;
          case 'awards':
            return data.awards.length > 0 ? (
              <div key="awards" style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  Awards
                </h2>
                {data.awards.map((award) => (
                  <div key={award.id} style={{ marginBottom: '6px' }}>
                    <strong style={{ color: primary }}>{award.title}</strong> — <span style={{ color: '#666' }}>{award.issuer}</span>
                    {award.description && <p style={{ color: '#666', fontSize: `${theme.fontSize * 0.9}pt` }}>{award.description}</p>}
                  </div>
                ))}
              </div>
            ) : null;
          default:
            // Custom sections
            const customSection = data.customSections.find((s) => s.id === sectionId);
            return customSection && customSection.items.length > 0 ? (
              <div key={sectionId} style={{ marginBottom: `${theme.sectionSpacing}px` }}>
                <h2 style={{ fontSize: `${theme.fontSize * 1.1}pt`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: primary, borderBottom: `1px solid ${primary}20`, paddingBottom: '4px', marginBottom: '12px' }}>
                  {customSection.title}
                </h2>
                {customSection.items.map((item) => (
                  <div key={item.id} style={{ marginBottom: '6px' }}>
                    <strong style={{ color: primary }}>{item.title}</strong>
                    {item.subtitle && <span style={{ color: '#666' }}> — {item.subtitle}</span>}
                    {item.description && <p style={{ color: '#666', fontSize: `${theme.fontSize * 0.9}pt` }}>{item.description}</p>}
                  </div>
                ))}
              </div>
            ) : null;
        }
      })}
    </PageWrapper>
  );
}
