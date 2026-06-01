import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Phone, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SuccessModal({ isOpen, onClose, bookingRef }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="glass-card rounded-3xl p-8 max-w-md w-full text-center relative border border-amber-400/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-amber-400" />
            </motion.div>

            <h2 className="text-white text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Booking Confirmed!
            </h2>
            <p className="text-amber-400/80 text-sm font-sans italic mb-1">Turning journeys into memories</p>

            {bookingRef && (
              <div className="mt-4 px-4 py-2 rounded-xl bg-amber-400/10 border border-amber-400/20 inline-block">
                <span className="text-slate-400 text-xs font-sans">Booking Reference: </span>
                <span className="text-amber-400 font-bold text-sm font-sans">{bookingRef}</span>
              </div>
            )}

            <p className="text-slate-400 text-sm font-sans mt-4 leading-relaxed">
              Thank you for choosing Chandrakantham Expeditions! Our team will reach out to you shortly to confirm your booking details.
            </p>

            <div className="divider-gold my-6" />

            <p className="text-slate-400 text-xs font-sans mb-4">For immediate assistance, contact us:</p>
            <div className="flex flex-col gap-2 mb-6">
              {['9947470491', '8606198498', '7591912874'].map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="flex items-center justify-center gap-2 text-amber-400 text-sm font-sans hover:text-amber-300 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {num}
                </a>
              ))}
            </div>

            <Link
              to="/"
              onClick={onClose}
              className="btn-primary w-full justify-center text-sm"
            >
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
