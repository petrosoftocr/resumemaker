import Hero from '../components/Hero/Hero';
import FeatureStrip from '../components/Landing/FeatureStrip';
import ProductSection from '../components/Landing/ProductSection';
import TemplateShowcase from '../components/Landing/TemplateShowcase';
import WorkflowSection from '../components/Landing/WorkflowSection';
import PrivacySection from '../components/Landing/PrivacySection';
import CTASection from '../components/Landing/CTASection';
import DisplayAd from '../components/Ads/DisplayAd';
import { ADSENSE_HOME_SLOT } from '../services/ads';

export default function Home() {
  return (
    <main>
      <Hero />
      <DisplayAd slot={ADSENSE_HOME_SLOT} className="border-y border-white/[0.06]" />
      <FeatureStrip />
      <ProductSection />
      <TemplateShowcase />
      <WorkflowSection />
      <PrivacySection />
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-white/[0.06] flex items-center justify-center">
              <span className="text-primary text-[10px]">◆</span>
            </div>
            <span className="text-muted text-[13px]">Resumé — Build resumes worth reading.</span>
          </div>
          <p className="text-muted text-[12px]">
            Resume data stays local · Ad services may use cookies/identifiers · Open-source friendly
          </p>
        </div>
      </footer>
    </main>
  );
}
