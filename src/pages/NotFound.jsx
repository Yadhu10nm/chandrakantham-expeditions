import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-[#050a1a] min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated compass */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-8"
          >
            <Compass className="w-12 h-12 text-amber-400" />
          </motion.div>

          <h1
            className="text-amber-400 text-8xl font-bold mb-4 font-sans"
          >
            404
          </h1>
          <h2
            className="text-white text-3xl font-bold mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Lost in the Journey?
          </h2>
          <p className="text-slate-400 font-sans mb-8 leading-relaxed">
            The page you're looking for seems to have wandered off the map.
            Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link to="/packages" className="btn-outline">
              Explore Packages
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
