import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative flex min-h-[520px] md:min-h-[600px] flex-col items-center justify-center overflow-hidden px-6 pt-16 pb-10">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.03] blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-secondary text-[13px] tracking-[0.2em] uppercase mb-6"
        >
          Resume Intelligence for Humans
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-hero text-primary mb-6"
        >
          Your next
          <br />
          resume starts
          <br />
          here.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-secondary text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Build a resume that looks as good as your work.
          <br />
          <span className="text-muted">Create. Improve. Refine. Export.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/templates?new=1"
            className="bg-primary text-black px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-white transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            Create your resume →
          </Link>
          <Link
            to="/templates"
            className="border border-white/[0.15] text-primary px-8 py-3.5 rounded-full text-[15px] hover:border-white/[0.3] transition-all duration-200"
          >
            Explore templates
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-10 text-muted text-[12px] tracking-wide"
        >
          No account · No database · Your resume stays yours
        </motion.p>
      </div>
    </section>
  );
}
