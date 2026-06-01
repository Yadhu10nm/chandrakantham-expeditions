import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import packages from '../data/packages.json';
import PackageCard from '../components/ui/PackageCard';
import SectionHeader from '../components/ui/SectionHeader';

export default function Packages() {
  const featured = packages.filter((p) => p.category === 'featured');
  const custom = packages.filter((p) => p.category === 'custom');

  return (
    <div className="bg-[#050a1a] pt-20">
      {/* Page Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/80 via-[#050a1a]/70 to-[#050a1a]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">
              <Compass className="w-4 h-4 inline mr-2" />
              Our Packages
            </p>
            <h1 className="text-white text-5xl sm:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Choose Your
              <span className="block gold-text">Journey</span>
            </h1>
            <p className="text-slate-400 font-sans text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Carefully crafted travel experiences for every kind of explorer
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Popular Picks"
            title="Featured Packages"
            subtitle="Our most loved destinations — perfectly planned for an unforgettable trip"
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Tour */}
      <section className="py-16 bg-[#0a1628]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Go Your Way"
            title="Plan Your Own Adventure"
            subtitle="Tell us your dream destination and we'll make it happen"
            className="mb-12"
          />
          <div className="max-w-2xl mx-auto">
            {custom.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Book CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 border border-amber-400/10"
          >
            <h3 className="text-white text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Not Sure Which Package?
            </h3>
            <p className="text-slate-400 font-sans mb-6">
              Call us and we'll help you choose the perfect journey based on your dates, budget, and preferences.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['9947470491', '8606198498', '7591912874'].map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="btn-outline text-sm"
                >
                  📞 {num}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
