import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import gallery from '../data/gallery.json';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import SectionHeader from '../components/ui/SectionHeader';

const CATS = ['all', 'destinations', 'vehicles', 'tours'];
const CAT_LABELS = { all: 'All Photos', destinations: 'Destinations', vehicles: 'Our Vehicles', tours: 'Tour Moments' };

export default function Gallery() {
  const [cat, setCat] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = cat === 'all' ? gallery : gallery.filter((g) => g.category === cat);
  const slides = filtered.map((img) => ({ src: img.src, title: img.title, description: img.location }));

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-[#050a1a] pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/80 to-[#050a1a]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">
              <Camera className="w-4 h-4 inline mr-2" />
              Photo Gallery
            </p>
            <h1 className="text-white text-5xl sm:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Moments <span className="gold-text">Captured</span>
            </h1>
            <p className="text-slate-400 font-sans italic" style={{ fontFamily: 'Crimson Pro, serif', fontSize: '1.1rem' }}>
              A visual journey through our travels and experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {CATS.map((c) => (
              <motion.button
                key={c}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCat(c)}
                className={`px-5 py-2.5 rounded-xl text-sm font-sans font-medium tracking-wide transition-all duration-300 ${
                  cat === c
                    ? 'bg-amber-400 text-[#050a1a] shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                    : 'glass-card text-slate-400 hover:text-white hover:border-amber-400/20'
                }`}
              >
                {CAT_LABELS[c]}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => openLightbox(i)}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                style={{ aspectRatio: i === 0 ? '1' : '1' }}
              >
                <img
                  src={img.thumb}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a1a]/80 via-[#050a1a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-semibold text-sm font-sans leading-tight">{img.title}</h3>
                  <p className="text-amber-400 text-xs font-sans mt-0.5">{img.location}</p>
                </div>
                {/* Camera overlay icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <Camera className="w-4 h-4 text-white" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-slate-400 font-sans">No photos in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
      />
    </div>
  );
}
