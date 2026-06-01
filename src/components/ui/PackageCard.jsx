import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Tag, ArrowRight, Sparkles } from 'lucide-react';

export default function PackageCard({ pkg, index = 0 }) {
  const isCustom = pkg.id === 'custom';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden group h-full flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050a1a] via-[#050a1a]/30 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-widest uppercase bg-amber-400/20 border border-amber-400/30 text-amber-400 backdrop-blur-sm">
            {isCustom ? '✨ Custom' : '❤️ Popular'}
          </span>
        </div>

        {/* Duration badge */}
        <div className="absolute top-4 right-4">
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-sans bg-black/40 border border-white/10 text-white backdrop-blur-sm">
            <Clock className="w-3 h-3" />
            {pkg.duration}
          </span>
        </div>

        {/* Destination name on image */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
            {pkg.name}
          </h3>
          <p className="text-amber-400/80 text-xs font-sans tracking-wider uppercase">
            {pkg.tagline}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-slate-400 text-sm font-sans leading-relaxed mb-4 flex-1">
          {pkg.shortDescription}
        </p>

        <div className="divider-gold mb-4" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-amber-400" />
            <div>
              <div className="text-amber-400 font-bold text-lg font-sans">
                {pkg.price}
              </div>
              {!isCustom && (
                <div className="text-slate-500 text-xs font-sans">per person</div>
              )}
            </div>
          </div>

          <Link
            to={isCustom ? '/contact' : `/packages/${pkg.id}`}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-sans font-semibold transition-all duration-300 ${
              isCustom
                ? 'btn-outline'
                : 'btn-primary'
            }`}
          >
            {isCustom ? (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                Enquire
              </>
            ) : (
              <>
                View Details
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
