import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { num: '01', title: 'Write', desc: 'Fill in your experience, education, and skills' },
  { num: '02', title: 'Organize', desc: 'Arrange sections, dates, skills, and achievements clearly' },
  { num: '03', title: 'Refine', desc: 'Choose the template, alignment, and typography that fits your resume' },
  { num: '04', title: 'Export', desc: 'Download your finished resume as PDF or DOCX' },
];

export default function WorkflowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-16 md:py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-muted text-[13px] tracking-[0.15em] uppercase mb-6">How it works</p>
          <h2 className="text-display text-primary">
            Four steps.
            <br />
            Zero friction.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[60%] w-full h-px bg-white/[0.06]" />
              )}
              <div className="relative z-10">
                <span className="text-muted text-[12px] tracking-[0.1em]">{step.num}</span>
                <h3 className="text-primary text-2xl font-light mt-3 mb-3">{step.title}</h3>
                <p className="text-muted text-[14px] leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
