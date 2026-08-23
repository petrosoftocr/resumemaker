import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function CTASection() {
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
          <h2 className="text-display text-primary mb-8">
            Ready when
            <br />
            you are.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              to="/templates?new=1"
              className="bg-primary text-black px-10 py-4 rounded-full text-[16px] font-medium hover:bg-white transition-all duration-200 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
            >
              Create your resume →
            </Link>
          </div>
          <p className="text-muted text-[14px]">
            No sign up · No account · Just start
          </p>
        </motion.div>
      </div>
    </section>
  );
}
