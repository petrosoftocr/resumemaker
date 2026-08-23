import { motion } from 'framer-motion';

const items = [
  'Live Preview', 'Smart Templates', 'PDF Export', 'DOCX Export',
  'Auto Save', 'Local First', 'Privacy Focused', 'Professional Fonts',
  'Drag & Drop', 'Real-time Editing', '50 Templates', 'No Account',
];

export default function FeatureStrip() {
  return (
    <div className="relative py-5 border-y border-white/[0.06] overflow-hidden">
      <div className="flex">
        <motion.div
          className="flex shrink-0 gap-8 items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...items, ...items].map((item, i) => (
            <span key={i} className="text-muted text-[13px] tracking-[0.15em] uppercase whitespace-nowrap flex items-center gap-8">
              {item}
              <span className="text-white/[0.15]">/</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
