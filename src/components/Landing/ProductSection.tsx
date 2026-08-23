import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { templatePreviewResume } from '../../data/templatePreviewResume';
import { defaultTheme } from '../../data/defaultResume';
import LiveTemplatePreview from '../ResumePreview/LiveTemplatePreview';

export default function ProductSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const demoResume = templatePreviewResume;
  const demoTheme = { ...defaultTheme, templateId: 'minimal' as const, hasChosenTemplate: true };
  const firstExperience = demoResume.experience[0];

  return (
    <section ref={ref} className="py-16 md:py-20 px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-display text-primary mb-6">
            A better way
            <br />
            to build a resume.
          </h2>
          <p className="text-secondary text-lg max-w-2xl leading-relaxed">
            Everything you need to turn your experience into a professional,
            polished resume. No templates that look like everyone else's.
          </p>
        </motion.div>

        {/* Editor mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl border border-white/[0.08] overflow-hidden bg-bg-elevated"
        >
          {/* Mock header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
                <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
                <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
              </div>
              <span className="text-muted text-[13px] ml-3">My Resume</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-muted text-[12px]">Saved locally ✓</span>
              <div className="px-3 py-1.5 rounded-full bg-white/[0.06] text-[12px] text-secondary">Preview</div>
              <div className="px-3 py-1.5 rounded-full bg-primary text-black text-[12px] font-medium">Download PDF</div>
            </div>
          </div>

          {/* Mock editor layout */}
          <div className="flex min-h-[420px]">
            {/* Sidebar */}
            <div className="w-[200px] border-r border-white/[0.06] p-4 hidden md:block">
              {['Personal', 'Summary', 'Experience', 'Education', 'Skills', 'Projects'].map((s, i) => (
                <div key={s} className={`flex items-center gap-3 py-2.5 px-3 rounded-lg text-[13px] ${
                  i === 2 ? 'bg-white/[0.06] text-primary' : 'text-secondary'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${i < 3 ? 'bg-primary' : 'bg-white/[0.15]'}`} />
                  {s}
                </div>
              ))}
            </div>

            {/* Editor */}
            <div className="flex-1 p-6 border-r border-white/[0.06]">
              <div className="space-y-4">
                <div className="text-muted text-[12px] uppercase tracking-[0.1em] mb-4">Experience</div>
                <div className="border border-white/[0.08] rounded-xl p-5 space-y-3">
                  <div className="text-primary text-[15px] font-medium">{firstExperience?.position || demoResume.personal.title || 'Your experience'}</div>
                  <div className="text-secondary text-[13px]">{firstExperience ? [firstExperience.company, firstExperience.startDate && `${firstExperience.startDate} — ${firstExperience.current ? 'Present' : firstExperience.endDate}`].filter(Boolean).join(' · ') : 'Open Builder and add your experience'}</div>
                  <div className="space-y-2 pt-2">
                    {(firstExperience?.bullets?.filter(Boolean).slice(0, 3) || []).map((b, i) => (
                      <div key={i} className="flex items-start gap-2 text-[13px] text-secondary/80">
                        <span className="text-muted mt-1">•</span>
                        <span>{b}</span>
                      </div>
                    ))}
                    {!firstExperience?.bullets?.filter(Boolean).length && (
                      <div className="text-[13px] text-muted">Your entries appear here in real time as you build your resume.</div>
                    )}
                  </div>
                  <div className="mt-2 text-[12px] text-secondary/60">Live changes appear in the preview instantly.</div>
                </div>
              </div>
            </div>

            {/* Fixed landing-page demo. It never reads the user's saved resume. */}
            <div className="flex-1 p-6 bg-white/[0.02] hidden lg:flex items-start justify-center">
              <div className="relative w-[250px] aspect-[210/297] rounded-lg overflow-hidden bg-white shadow-2xl">
                <LiveTemplatePreview data={demoResume} theme={demoTheme} templateId={demoTheme.templateId} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
