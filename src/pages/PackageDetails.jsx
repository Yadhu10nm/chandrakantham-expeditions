import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  ArrowLeft, Clock, Tag, CheckCircle, XCircle,
  MapPin, Calendar, Users, ChevronRight, Phone
} from 'lucide-react';
import packages from '../data/packages.json';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

export default function PackageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pkg = packages.find((p) => p.id === id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#050a1a] flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-white text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Package Not Found
          </h2>
          <Link to="/packages" className="btn-primary">
            View All Packages
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [pkg.image, ...pkg.gallery];
  const slides = allImages.map((src) => ({ src }));

  return (
    <div className="bg-[#050a1a] pt-20 min-h-screen">
      {/* Hero Image */}
      <section className="relative h-[50vh] sm:h-[65vh] overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/50 via-transparent to-[#050a1a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050a1a]/50 to-transparent" />

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 glass-card px-4 py-2 rounded-xl text-white text-sm font-sans hover:border-amber-400/30 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        {/* Hero text */}
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase">
              {pkg.emoji} {pkg.category === 'featured' ? 'Popular Package' : 'Custom Tour'}
            </span>
            <h1 className="text-white mt-1" style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              fontWeight: 800,
            }}>
              {pkg.name}
            </h1>
            <p className="text-slate-300 text-lg" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              {pkg.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-6 flex flex-wrap gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs font-sans">Duration</div>
                  <div className="text-white font-semibold font-sans">{pkg.duration}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs font-sans">Price</div>
                  <div className="text-amber-400 font-bold font-sans">{pkg.price}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs font-sans">Pickup</div>
                  <div className="text-white font-semibold font-sans text-sm">{pkg.pickup}</div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                About This Package
              </h2>
              <p className="text-slate-300 font-sans leading-relaxed">{pkg.description}</p>
            </motion.div>

            {/* Highlights */}
            {pkg.highlights?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <h2 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Trip Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-3 glass-card rounded-xl p-3">
                      <ChevronRight className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm font-sans">{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Itinerary */}
            {pkg.itinerary?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-white text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Travel Schedule
                </h2>
                <div className="space-y-4">
                  {pkg.itinerary.map((day, i) => (
                    <div key={day.day} className="relative">
                      {i < pkg.itinerary.length - 1 && (
                        <div className="absolute left-5 top-12 bottom-0 w-px bg-gradient-to-b from-amber-400/30 to-transparent" />
                      )}
                      <div className="glass-card rounded-2xl p-5 flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0 text-[#050a1a] font-bold text-sm font-sans">
                          D{day.day}
                        </div>
                        <div>
                          <h4 className="text-white font-semibold font-sans mb-1">{day.title}</h4>
                          <p className="text-slate-400 text-sm font-sans leading-relaxed">{day.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Inclusions / Exclusions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {pkg.inclusions?.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4 font-sans flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Inclusions
                  </h3>
                  <ul className="space-y-2">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-300 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {pkg.exclusions?.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4 font-sans flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-400" />
                    Exclusions
                  </h3>
                  <ul className="space-y-2">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-300 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>

            {/* Gallery */}
            {pkg.gallery?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Destination Gallery
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {[pkg.image, ...pkg.gallery].map((src, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-xl overflow-hidden cursor-pointer group"
                      onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
                    >
                      <img
                        src={src}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-6 border border-amber-400/10 sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="text-slate-400 text-sm font-sans mb-1">Starting from</div>
                <div className="text-amber-400 font-bold text-3xl font-sans">{pkg.price}</div>
                {pkg.category !== 'custom' && (
                  <div className="text-slate-500 text-xs font-sans">per person</div>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm font-sans">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-300">{pkg.duration}</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-sans">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-300">Pickup: Thalassery, Kannur</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-sans">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-300">Group & Family packages available</span>
                </div>
              </div>

              <div className="divider-gold mb-5" />

              <Link
                to={`/booking?package=${pkg.id}`}
                className="btn-primary w-full justify-center text-sm mb-3"
              >
                Book This Package
              </Link>
              <a
                href="tel:9947470491"
                className="btn-outline w-full justify-center text-sm"
              >
                <Phone className="w-4 h-4" />
                Call to Enquire
              </a>

              <p className="text-slate-500 text-xs font-sans text-center mt-4">
                Free cancellation • No hidden charges
              </p>
            </motion.div>

            {/* Contact card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-2xl p-5"
            >
              <h4 className="text-white font-semibold font-sans mb-3 text-sm">Need Help?</h4>
              <p className="text-slate-400 text-xs font-sans mb-4">Our team is available 24/7 to assist you</p>
              <div className="space-y-2">
                {['9947470491', '8606198498', '7591912874'].map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className="flex items-center gap-2 text-amber-400/70 hover:text-amber-400 text-sm font-sans transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {num}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
      />
    </div>
  );
}
