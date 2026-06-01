import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Shield, Star, Users, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const VALUES = [
  { icon: Shield, title: 'Safety First', desc: 'Every journey begins and ends safely. We never compromise on your security.' },
  { icon: Heart, title: 'Passion for Travel', desc: 'Travel is not just our business — it is our passion, our way of life.' },
  { icon: Star, title: 'Excellence Always', desc: 'We strive for excellence in every detail, from the route to the room.' },
  { icon: Users, title: 'People First', desc: 'Our travelers are our family. Your happiness is our greatest achievement.' },
];

const TEAM = [
  {
    name: 'Chandrakantham Expeditions Team',
    role: 'Your Travel Companions',
    desc: 'A dedicated team of travel enthusiasts based in Thalassery, Kannur, committed to making every journey extraordinary.',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
  },
];

export default function About() {
  return (
    <div className="bg-[#050a1a] pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/80 to-[#050a1a]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h1 className="text-white text-5xl sm:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              About <span className="gold-text">Us</span>
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif', fontStyle: 'italic' }}>
              Turning journeys into memories — one destination at a time
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">Who We Are</p>
              <h2 className="text-white text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Chandrakantham<br />
                <span className="gold-text">Expeditions</span>
              </h2>
              <div className="space-y-4 text-slate-300 font-sans leading-relaxed">
                <p>
                  We are <strong className="text-white">Chandrakantham Expeditions</strong>, a travel company proudly based in 
                  <strong className="text-amber-400"> Thalassery, Kannur, Kerala</strong>. Born from a deep love for exploration and 
                  a passion for creating unforgettable experiences, we specialise in curated travel packages across Kerala and South India.
                </p>
                <p>
                  We are dedicated to creating unforgettable travel experiences across Kerala and South India. Our goal is to provide 
                  comfortable, safe, and memorable journeys for every traveler — whether you're a family seeking adventure, a couple 
                  celebrating a milestone, or a group of friends ready to explore.
                </p>
                <p>
                  From the misty peaks of Munnar to the lush forests of Wayanad, from the hill stations of Kodaikanal to custom 
                  itineraries crafted just for you — every trip we plan carries the spirit of our tagline: 
                  <em className="text-amber-400"> "Turning journeys into memories."</em>
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"
                  alt="Munnar Tea Gardens"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a1a]/50 to-transparent" />
              </div>
              {/* Floating stat cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 border border-amber-400/20"
              >
                <div className="text-amber-400 font-bold text-2xl font-sans">500+</div>
                <div className="text-slate-400 text-xs font-sans">Happy Travelers</div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 border border-amber-400/20"
              >
                <div className="text-amber-400 font-bold text-2xl font-sans">5★</div>
                <div className="text-slate-400 text-xs font-sans">Average Rating</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-16 bg-[#0a1628]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What Drives Us"
            title="Mission, Vision & Values"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Target,
                label: 'Our Mission',
                text: 'To create safe, comfortable, and memorable travel experiences across Kerala and South India — turning every journey into a story worth telling.',
                color: 'from-blue-500/20 to-blue-600/10',
                border: 'border-blue-400/20',
                iconColor: 'text-blue-400',
              },
              {
                icon: Eye,
                label: 'Our Vision',
                text: 'To be the most trusted travel partner in North Kerala — known for our warmth, reliability, and commitment to crafting journeys that create lifelong memories.',
                color: 'from-amber-500/20 to-amber-600/10',
                border: 'border-amber-400/20',
                iconColor: 'text-amber-400',
              },
              {
                icon: Heart,
                label: 'Our Promise',
                text: 'Every traveler who trusts Chandrakantham Expeditions returns home with a heart full of memories, a plan to return, and a recommendation for everyone they know.',
                color: 'from-rose-500/20 to-rose-600/10',
                border: 'border-rose-400/20',
                iconColor: 'text-rose-400',
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`glass-card rounded-2xl p-7 border ${item.border}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} border ${item.border} flex items-center justify-center mb-5`}>
                  <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3 font-sans">{item.label}</h3>
                <p className="text-slate-400 text-sm font-sans leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Values Grid */}
          <SectionHeader eyebrow="Core Values" title="What We Stand For" className="mb-10" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-5 text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4">
                  <val.icon className="w-5 h-5 text-amber-400" />
                </div>
                <h4 className="text-white font-semibold text-sm mb-2 font-sans">{val.title}</h4>
                <p className="text-slate-400 text-xs font-sans leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: '500+', label: 'Happy Travelers' },
              { val: '3+', label: 'Years of Service' },
              { val: '15+', label: 'Destinations' },
              { val: '24/7', label: 'Support Available' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="text-amber-400 font-bold text-3xl font-sans mb-1">{stat.val}</div>
                <div className="text-slate-400 text-sm font-sans">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0a1628]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 border border-amber-400/10"
          >
            <h3 className="text-white text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Ready for Your Journey?
            </h3>
            <p className="text-slate-400 font-sans mb-6">
              Let us craft the perfect trip for you. Based in Thalassery, Kannur — serving all of Kerala.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="btn-primary">
                Book Your Trip <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/packages" className="btn-outline">
                View Packages
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
