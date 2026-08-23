import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { templates } from '../../data/templateData';
import { useResume } from '../../hooks/useResume';
import { templatePreviewResume } from '../../data/templatePreviewResume';
import LiveTemplatePreview from '../ResumePreview/LiveTemplatePreview';
import type { TemplateId } from '../../types/resume';

export default function TemplateShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { theme } = useResume();
  const showcaseTemplates = templates.slice(0, 4);

  return (
    <section ref={ref} className="py-16 md:py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-12"
        >
          <h2 className="text-display text-primary mb-6">
            Resumes designed
            <br />
            to let your work speak.
          </h2>
          <p className="text-secondary text-lg max-w-2xl leading-relaxed">
            A broad collection of professionally crafted templates. Each one is designed for readability,
            clean structure, and visual impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {showcaseTemplates.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link to={`/templates?new=1&template=${template.id}`} className="group block">
                <div className="relative aspect-[210/297] rounded-xl border border-white/[0.08] overflow-hidden bg-bg-elevated p-3 group-hover:border-white/[0.2] transition-all duration-300">
                  <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-[0_12px_40px_rgba(0,0,0,0.28)] transform group-hover:scale-[1.015] transition-transform duration-300">
                    <LiveTemplatePreview
                      data={templatePreviewResume}
                      theme={theme}
                      templateId={template.id as TemplateId}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-primary text-[15px] font-medium">{template.name}</h3>
                  <p className="text-muted text-[13px] mt-1">{template.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Link
            to="/templates"
            className="inline-block border border-white/[0.15] text-primary px-8 py-3 rounded-full text-[14px] hover:border-white/[0.3] transition-all"
          >
            View all templates →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
