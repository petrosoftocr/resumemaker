import { useResume } from '../../hooks/useResume';
import { motion, AnimatePresence } from 'framer-motion';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import type { TextAlignment } from '../../types/resume';
import PersonalInfo from './sections/PersonalInfo';
import Summary from './sections/Summary';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Languages from './sections/Languages';
import Awards from './sections/Awards';
import CustomSectionEditor from './sections/CustomSection';

export default function EditorPanel() {
  const { editor, theme, setTheme, resume } = useResume();

  const alignmentOptions: Array<{ value: TextAlignment; label: string; Icon: typeof AlignLeft }> = [
    { value: 'left', label: 'Left', Icon: AlignLeft },
    { value: 'center', label: 'Center', Icon: AlignCenter },
    { value: 'right', label: 'Right', Icon: AlignRight },
  ];

  const activeSectionId = editor.activeSection;
  const activeSectionLabel = resume.sectionOrder.find((section) => section.id === activeSectionId)?.label || 'Section';
  const activeAlignment = theme.sectionAlignments?.[activeSectionId] || 'left';

  const setSectionAlignment = (alignment: TextAlignment) => {
    setTheme({ sectionAlignments: { [activeSectionId]: alignment } });
  };

  const renderSection = () => {
    switch (editor.activeSection) {
      case 'personal': return <PersonalInfo />;
      case 'summary': return <Summary />;
      case 'experience': return <Experience />;
      case 'education': return <Education />;
      case 'skills': return <Skills />;
      case 'projects': return <Projects />;
      case 'certifications': return <Certifications />;
      case 'languages': return <Languages />;
      case 'awards': return <Awards />;
      default:
        if (editor.activeSection.startsWith('custom-')) {
          return <CustomSectionEditor sectionId={editor.activeSection} />;
        }
        return <PersonalInfo />;
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/[0.06] pb-5">
        <div>
          <p className="text-muted text-[10px] tracking-[0.15em] uppercase">{activeSectionLabel} alignment</p>
          <p className="text-secondary text-[12px] mt-1">Alignment applies only to this section.</p>
        </div>
        <div className="flex items-center rounded-lg border border-white/[0.1] bg-white/[0.02] p-1" role="group" aria-label={`${activeSectionLabel} text alignment`}>
          {alignmentOptions.map(({ value, label, Icon }) => {
            const active = activeAlignment === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setSectionAlignment(value)}
                title={`${label} align ${activeSectionLabel}`}
                aria-label={`${label} align ${activeSectionLabel}`}
                aria-pressed={active}
                className={`flex h-8 w-9 items-center justify-center rounded-md transition-colors ${active ? 'bg-white/[0.12] text-primary' : 'text-muted hover:bg-white/[0.06] hover:text-primary'}`}
              >
                <Icon size={15} />
              </button>
            );
          })}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={editor.activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
