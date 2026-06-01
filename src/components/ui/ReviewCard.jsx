import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function ReviewCard({ review, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glass-card-hover rounded-2xl p-6 h-full flex flex-col relative overflow-hidden"
    >
      {/* Quote icon */}
      <Quote className="absolute top-4 right-5 w-8 h-8 text-amber-400/10" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < review.rating
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-600'
            }`}
          />
        ))}
      </div>

      {/* Review text */}
      <p className="text-slate-300 text-sm font-sans leading-relaxed flex-1 mb-5 italic">
        "{review.review}"
      </p>

      <div className="divider-gold mb-4" />

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[#050a1a] font-bold text-sm font-sans flex-shrink-0">
          {review.avatar}
        </div>
        <div>
          <div className="text-white font-semibold text-sm font-sans">{review.name}</div>
          <div className="text-slate-500 text-xs font-sans">{review.location} • {review.package}</div>
        </div>
      </div>
    </motion.div>
  );
}
