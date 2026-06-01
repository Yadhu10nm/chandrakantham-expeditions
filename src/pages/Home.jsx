import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  ArrowRight, MapPin, Shield, Star, Clock, Users, Phone,
  Share2, ChevronDown, Award, Compass, Zap
} from 'lucide-react';
import packages from '../data/packages.json';
import reviews from '../data/reviews.json';
import PackageCard from '../components/ui/PackageCard';
import ReviewCard from '../components/ui/ReviewCard';
import SectionHeader from '../components/ui/SectionHeader';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: { transition: { staggerChildren: 0.15 } }
};

// Animated star particles
function StarField() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.1, 0.8, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function FloatingBadge({ icon: Icon, label, value, className }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute hidden lg:flex items-center gap-2.5 glass-card px-4 py-3 rounded-2xl border border-amber-400/20 shadow-[0_8px_30px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="w-8 h-8 rounded-lg bg-amber-400/20 flex items-center justify-center">
        <Icon className="w-4 h-4 text-amber-400" />
      </div>
      <div>
        <div className="text-white font-bold text-sm font-sans">{value}</div>
        <div className="text-slate-400 text-xs font-sans">{label}</div>
      </div>
    </motion.div>
  );
}

const WHY_CHOOSE = [
  {
    icon: Shield,
    title: 'Safe & Reliable',
    desc: 'Professionally maintained vehicles with experienced, licensed drivers for every journey.',
  },
  {
    icon: Award,
    title: 'Premium Experience',
    desc: 'Handpicked hotels, curated itineraries, and attention to every detail of your trip.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    desc: 'Our team is always available — before, during, and after your journey.',
  },
  {
    icon: Users,
    title: 'Personalised Tours',
    desc: 'Group, family, honeymoon, or solo — we tailor every trip to your unique needs.',
  },
  {
    icon: MapPin,
    title: 'Local Expertise',
    desc: 'Born and raised in Kannur, we know every hidden gem across Kerala and South India.',
  },
  {
    icon: Zap,
    title: 'Transparent Pricing',
    desc: 'No hidden charges. What we quote is what you pay. Always honest, always fair.',
  },
];

const DESTINATIONS = [
  { name: 'Wayanad', img: 'https://images.unsplash.com/photo-1695653422543-7da6d6744364?w=600&q=80', id: 'wayanad' },
  { name: 'Munnar', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80', id: 'munnar' },
  { name: 'Kodaikanal', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80', id: 'kodai' },
  { name: 'Coorg', img: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=600&q=80', id: 'custom' },
  { name: 'Ooty', img: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=600&q=80', id: 'custom' },
  { name: 'Alleppey', img: 'https://images.unsplash.com/photo-1625736302081-3ba8d1c52dad?w=600&q=80', id: 'custom' },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="bg-[#050a1a]">
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background image with parallax */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80"
            alt="Kerala Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/70 via-[#050a1a]/60 to-[#050a1a]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050a1a]/50 via-transparent to-[#050a1a]/30" />
        </motion.div>

        <StarField />

        {/* Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/10 blur-[120px] pointer-events-none z-10" />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] pointer-events-none z-10" />

        {/* Floating badges */}
        <FloatingBadge
          icon={Star}
          label="Customer Rating"
          value="5.0 ★★★★★"
          className="top-1/3 left-8 z-20"
        />
        <FloatingBadge
          icon={Users}
          label="Happy Travelers"
          value="500+"
          className="top-1/2 right-8 z-20"
          style={{ animationDelay: '1s' }}
        />

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-20 text-center px-4 sm:px-6 max-w-5xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-amber-400 text-xs sm:text-sm font-sans font-semibold tracking-[0.4em] uppercase mb-5 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-px bg-amber-400/50" />
            Thalassery, Kannur, Kerala
            <span className="w-8 h-px bg-amber-400/50" />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-white mb-3"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 8vw, 6rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Chandrakantham
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mb-6"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              fontWeight: 400,
              color: 'transparent',
              background: 'linear-gradient(135deg, #f59e0b, #fbbf24, #f59e0b)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 3s linear infinite',
              fontStyle: 'italic',
            }}
          >
            Expeditions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-slate-300 text-lg sm:text-xl font-body italic mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: 'Crimson Pro, serif' }}
          >
            Turning journeys into memories — one destination at a time
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/booking" className="btn-primary text-base px-8 py-4 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
              Book Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/packages" className="btn-outline text-base px-8 py-4">
              Explore Packages
              <Compass className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-14 flex flex-wrap justify-center gap-8 sm:gap-16"
          >
            {[
              { val: '500+', label: 'Happy Travelers' },
              { val: '3+', label: 'Years Experience' },
              { val: '15+', label: 'Destinations' },
              { val: '5★', label: 'Avg. Rating' },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="text-amber-400 font-bold text-2xl font-sans">{val}</div>
                <div className="text-slate-500 text-xs font-sans tracking-wider uppercase">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-slate-500 text-[10px] font-sans tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-amber-400/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a] via-[#0a1628] to-[#050a1a] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            eyebrow="Why Travel With Us"
            title="The Chandrakantham Difference"
            subtitle="We don't just take you to places — we craft experiences that stay with you forever"
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-white font-bold mb-2 font-sans">{item.title}</h3>
                <p className="text-slate-400 text-sm font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POPULAR PACKAGES ─── */}
      <section className="py-24 bg-[#0a1628]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Packages"
            title="Popular Destinations"
            subtitle="Handpicked journeys through Kerala's most stunning landscapes"
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/packages" className="btn-outline text-sm">
              View All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── DESTINATIONS GRID ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore More"
            title="Destinations We Cover"
            subtitle="From Kerala's backwaters to Tamil Nadu's hill stations — we go everywhere"
            className="mb-14"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {DESTINATIONS.map((dest, i) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer"
              >
                <Link to={`/packages/${dest.id}`}>
                  <img
                    src={dest.img}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a1a]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold font-sans">{dest.name}</h3>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-sans opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore</span> <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section className="py-24 bg-[#0a1628]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Testimonials"
            title="What Our Travelers Say"
            subtitle="Real stories from real journeys — the best compliment is your trust"
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── GALLERY PREVIEW ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Gallery"
            title="Moments Captured"
            subtitle="A glimpse into the unforgettable journeys we've crafted"
            className="mb-14"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', span: 'md:col-span-2 md:row-span-2' },
              { src: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80', span: '' },
              { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80', span: '' },
              { src: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80', span: '' },
              { src: 'https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?w=600&q=80', span: '' },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl overflow-hidden group ${img.span} ${i === 0 ? 'aspect-square' : 'aspect-square'}`}
              >
                <img
                  src={img.src}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#050a1a]/0 group-hover:bg-[#050a1a]/30 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-outline text-sm">
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#0d1f3c] to-[#0a1628]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=50')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050a1a]/90 via-transparent to-[#050a1a]/90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-amber-500/10 blur-[100px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-amber-400/70 text-sm font-sans tracking-[0.3em] uppercase mb-4">Ready to Explore?</p>
            <h2 className="text-white text-4xl sm:text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Your Next Adventure<br />
              <span className="gold-text">Awaits You</span>
            </h2>
            <p className="text-slate-400 font-sans mb-8 max-w-xl mx-auto">
              Book your dream journey with Chandrakantham Expeditions today. We're available 24/7 to plan the perfect trip.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="btn-primary px-8 py-4">
                Book Your Journey <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="tel:9947470491" className="btn-outline px-8 py-4">
                <Phone className="w-5 h-5" /> Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT STRIP ─── */}
      <section className="py-10 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-amber-400" />
              <span className="text-slate-300 font-sans">Thalassery, Kannur, Kerala</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {['9947470491', '8606198498', '7591912874'].map((num) => (
                <a key={num} href={`tel:${num}`} className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors font-sans text-sm">
                  <Phone className="w-4 h-4" /> {num}
                </a>
              ))}
            </div>
            <a
              href="https://instagram.com/chandrakantham_expeditions"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors font-sans text-sm"
            >
              <Share2 className="w-4 h-4" /> chandrakantham_expeditions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
