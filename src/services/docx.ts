import { AlignmentType, Document, Packer, Paragraph, TextRun } from 'docx';
import type { ResumeData, TextAlignment, ThemeSettings } from '../types/resume';
import { formatDate } from '../templates/shared';

const toDocxAlignment = (value?: TextAlignment) => value === 'center'
  ? AlignmentType.CENTER
  : value === 'right'
    ? AlignmentType.RIGHT
    : AlignmentType.LEFT;

const SERIF_TEMPLATES = new Set([
  'classic', 'professional', 'academic', 'elegant', 'executive', 'formal', 'finance',
  'magazine', 'artistic', 'retro', 'watercolor', 'luxe', 'rose', 'legal',
]);

export async function generateDOCX(data: ResumeData, filename = 'resume.docx', theme?: ThemeSettings) {
  const alignmentFor = (sectionId: string) => toDocxAlignment(theme?.sectionAlignments?.[sectionId] || 'left');
  const font = SERIF_TEMPLATES.has(theme?.templateId || '') ? 'Georgia' : 'Arial';

  const heading = (text: string, sectionId: string) => new Paragraph({
    alignment: alignmentFor(sectionId),
    children: [new TextRun({ text, bold: true, size: 25, font, color: '222222' })],
    spacing: { before: 220, after: 90 },
  });

  const detail = (parts: string[], sectionId: string) => new Paragraph({
    alignment: alignmentFor(sectionId),
    children: [new TextRun({ text: parts.filter(Boolean).join('  |  '), color: '555555', size: 19, font })],
    spacing: { after: 80 },
  });

  const range = (start: string, end: string, current = false) => {
    const startText = formatDate(start);
    const endText = current ? 'Present' : formatDate(end);
    return [startText, endText].filter(Boolean).join(' - ');
  };

  const p: Paragraph[] = [];
  const x = data.personal;
  const personalAlignment = alignmentFor('personal');

  p.push(new Paragraph({
    alignment: personalAlignment,
    children: [new TextRun({ text: x.name || 'Resume', bold: true, size: 36, font })],
    spacing: { after: 70 },
  }));
  if (x.title) {
    p.push(new Paragraph({
      alignment: personalAlignment,
      children: [new TextRun({ text: x.title, size: 23, color: '444444', font })],
      spacing: { after: 70 },
    }));
  }
  const contact = [x.email, x.phone, x.location, x.linkedin, x.website, x.github, x.portfolio].filter(Boolean);
  if (contact.length) {
    p.push(new Paragraph({
      alignment: personalAlignment,
      children: [new TextRun({ text: contact.join('  |  '), size: 19, color: '555555', font })],
      spacing: { after: 180 },
    }));
  }

  if (data.summary.trim()) {
    p.push(heading('Professional Summary', 'summary'));
    p.push(new Paragraph({
      alignment: alignmentFor('summary'),
      children: [new TextRun({ text: data.summary.trim(), size: 21, font })],
      spacing: { after: 100, line: 300 },
    }));
  }

  if (data.experience.length) {
    p.push(heading('Experience', 'experience'));
    for (const item of data.experience) {
      const alignment = alignmentFor('experience');
      p.push(new Paragraph({
        alignment,
        children: [
          new TextRun({ text: item.position || 'Position', bold: true, size: 22, font }),
          new TextRun({ text: item.company ? `  |  ${item.company}` : '', bold: true, size: 22, color: '444444', font }),
        ],
        spacing: { before: 80, after: 35 },
      }));
      p.push(detail([item.location, range(item.startDate, item.endDate, item.current)], 'experience'));
      if (item.description.trim()) {
        p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), size: 21, font })], spacing: { after: 60, line: 300 } }));
      }
      item.bullets.filter(Boolean).forEach((b) => p.push(new Paragraph({
        alignment,
        children: [new TextRun({ text: b.trim(), size: 21, font })],
        bullet: { level: 0 },
        spacing: { after: 35, line: 300 },
      })));
    }
  }

  if (data.education.length) {
    p.push(heading('Education', 'education'));
    for (const item of data.education) {
      const alignment = alignmentFor('education');
      const degree = [item.degree, item.field].filter(Boolean).join(' in ');
      p.push(new Paragraph({
        alignment,
        children: [
          new TextRun({ text: degree || 'Education', bold: true, size: 22, font }),
          new TextRun({ text: item.institution ? `  |  ${item.institution}` : '', bold: true, size: 22, color: '444444', font }),
        ],
        spacing: { before: 80, after: 35 },
      }));
      p.push(detail([item.location, range(item.startDate, item.endDate), item.gpa ? `GPA: ${item.gpa}` : ''], 'education'));
      if (item.description.trim()) {
        p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), size: 21, font })], spacing: { line: 300 } }));
      }
    }
  }

  if (data.skills.length) {
    p.push(heading('Skills', 'skills'));
    const grouped = data.skills.reduce<Record<string, string[]>>((acc, s) => { (acc[s.category] ||= []).push(s.name); return acc; }, {});
    Object.entries(grouped).forEach(([category, skills]) => p.push(new Paragraph({
      alignment: alignmentFor('skills'),
      children: [
        new TextRun({ text: `${category.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}: `, bold: true, font, size: 21 }),
        new TextRun({ text: skills.join(', '), font, size: 21 }),
      ],
      spacing: { after: 55 },
    })));
  }

  if (data.projects.length) {
    p.push(heading('Projects', 'projects'));
    for (const item of data.projects) {
      const alignment = alignmentFor('projects');
      p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.name || 'Project', bold: true, size: 22, font })], spacing: { before: 70, after: 30 } }));
      p.push(detail([range(item.startDate, item.endDate), item.url, item.github], 'projects'));
      if (item.description.trim()) p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), size: 21, font })], spacing: { after: 45, line: 300 } }));
      if (item.technologies.length) p.push(new Paragraph({ alignment, children: [new TextRun({ text: 'Technologies: ', bold: true, font, size: 21 }), new TextRun({ text: item.technologies.join(', '), font, size: 21 })] }));
    }
  }

  if (data.certifications.length) {
    p.push(heading('Certifications', 'certifications'));
    data.certifications.forEach((item) => {
      const alignment = alignmentFor('certifications');
      p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.name || 'Certification', bold: true, font, size: 21 }), new TextRun({ text: item.issuer ? ` - ${item.issuer}` : '', font, size: 21 })] }));
      p.push(detail([formatDate(item.date), item.url], 'certifications'));
      if (item.description.trim()) p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), font, size: 21 })], spacing: { line: 300 } }));
    });
  }

  if (data.languages.length) {
    p.push(heading('Languages', 'languages'));
    p.push(new Paragraph({
      alignment: alignmentFor('languages'),
      children: [new TextRun({ text: data.languages.map((i) => `${i.name} (${i.proficiency})`).join('  |  '), font, size: 21 })],
    }));
  }

  if (data.awards.length) {
    p.push(heading('Awards', 'awards'));
    data.awards.forEach((item) => {
      const alignment = alignmentFor('awards');
      p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.title || 'Award', bold: true, font, size: 21 }), new TextRun({ text: item.issuer ? ` - ${item.issuer}` : '', font, size: 21 })] }));
      p.push(detail([formatDate(item.date)], 'awards'));
      if (item.description.trim()) p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), font, size: 21 })], spacing: { line: 300 } }));
    });
  }

  data.customSections.forEach((section) => {
    if (!section.items.length) return;
    p.push(heading(section.title || 'Additional Information', section.id));
    section.items.forEach((item) => {
      const alignment = alignmentFor(section.id);
      p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.title || 'Item', bold: true, font, size: 21 }), new TextRun({ text: item.subtitle ? ` - ${item.subtitle}` : '', font, size: 21 })] }));
      p.push(detail([formatDate(item.date)], section.id));
      if (item.description.trim()) p.push(new Paragraph({ alignment, children: [new TextRun({ text: item.description.trim(), font, size: 21 })], spacing: { line: 300 } }));
    });
  });

  const doc = new Document({
    creator: 'Resume Maker',
    title: x.name ? `${x.name} Resume` : 'Resume',
    styles: {
      default: {
        document: {
          run: { font, size: 21, color: '222222' },
          paragraph: { spacing: { line: 300, after: 30 } },
        },
      },
    },
    sections: [{ properties: { page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } } }, children: p }],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
