import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, subtitle, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`text-center ${className}`}
    >
      {eyebrow && (
        <p className="text-amber-400 text-xs font-sans font-semibold tracking-[0.3em] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="section-title text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-5" />
    </motion.div>
  );
}
