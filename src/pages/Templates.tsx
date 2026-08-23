import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { templates } from '../data/templateData';
import { useResume } from '../hooks/useResume';
import type { TemplateId } from '../types/resume';
import LiveTemplatePreview from '../components/ResumePreview/LiveTemplatePreview';
import { templatePreviewResume } from '../data/templatePreviewResume';
import DisplayAd from '../components/Ads/DisplayAd';
import { ADSENSE_TEMPLATES_SLOT } from '../services/ads';

export default function Templates() {
  const { theme, startNewResume, switchTemplate, hasActiveSession } = useResume();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const requestedTemplate = searchParams.get('template') as TemplateId | null;
  const isNewResumeFlow = searchParams.get('new') === '1';

  const handleSelectTemplate = async (templateId: TemplateId) => {
    if (isNewResumeFlow || !hasActiveSession) {
      await startNewResume(templateId);
    } else {
      switchTemplate(templateId);
    }
    navigate('/builder');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-bg pt-24 px-6 pb-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-display text-primary mb-4">Templates</h1>
          <p className="text-secondary text-lg mb-12 max-w-xl">
            Professionally crafted resume templates. First choose a template, then continue to the builder.
          </p>
        </motion.div>

        <DisplayAd slot={ADSENSE_TEMPLATES_SLOT} className="mb-10 rounded-xl border border-white/[0.06] bg-white/[0.01]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.map((template, i) => {
            const isActive = (requestedTemplate || theme.templateId) === template.id;
            const templateId = template.id as TemplateId;

            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  aria-label={`Use ${template.name} template`}
                  className={`group text-left rounded-xl border overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
                    isActive
                      ? 'border-white/[0.35] bg-white/[0.05]'
                      : 'border-white/[0.08] hover:border-white/[0.22] hover:bg-white/[0.02]'
                  }`}
                  onClick={() => handleSelectTemplate(templateId)}
                >
                  <div className="aspect-[210/297] bg-bg-elevated p-3 relative overflow-hidden">
                    <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-[1.015]">
                      <LiveTemplatePreview data={templatePreviewResume} theme={theme} templateId={templateId} />
                    </div>

                    {isActive && (
                      <div className="absolute top-2 right-2 z-10 bg-primary text-black text-[10px] font-medium px-2 py-0.5 rounded-full shadow-sm">
                        Active
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-primary text-[15px] font-medium">{template.name}</h3>
                      <span className="text-[10px] text-muted opacity-0 group-hover:opacity-100 transition-opacity">Use template →</span>
                    </div>
                    <p className="text-muted text-[12px] mt-1 mb-3 min-h-[36px]">{template.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {template.features.map((feature) => (
                        <span key={feature} className="text-[10px] text-muted bg-white/[0.04] px-2 py-0.5 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>

                {isActive && (
                  <button
                    type="button"
                    onClick={() => handleSelectTemplate(templateId)}
                    className="block w-full text-center mt-3 text-[13px] text-primary border border-white/[0.15] px-4 py-2 rounded-full hover:bg-white/[0.05] transition-colors"
                  >
                    Continue to builder →
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
