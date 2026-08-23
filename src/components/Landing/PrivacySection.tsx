import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function PrivacySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-16 md:py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-[900px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-muted text-[13px] tracking-[0.15em] uppercase mb-6">Privacy</p>
          <h2 className="text-display text-primary mb-8">
            Your resume.
            <br />
            Your browser.
            <br />
            Your control.
          </h2>
          <p className="text-secondary text-lg max-w-xl mx-auto leading-relaxed mb-12">
            Your resume content stays in your browser and no account is required.
            Google advertising and measurement services may process browser or device data when enabled.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { icon: '◇', title: 'No account', desc: 'Start building immediately' },
              { icon: '◆', title: 'No database', desc: 'Data stays in your browser' },
              { icon: '◈', title: 'Ad-supported export', desc: 'Rewarded ad unlocks PDF or DOCX' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-primary/40 text-2xl mb-3">{item.icon}</div>
                <h3 className="text-primary text-[15px] font-medium mb-1">{item.title}</h3>
                <p className="text-muted text-[13px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
