import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Phone, MapPin, Share2, Heart, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#030810] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Compass className="w-6 h-6 text-[#050a1a]" />
              </div>
              <div>
                <div className="font-bold text-white text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Chandrakantham Expeditions
                </div>
                <div className="text-amber-400/70 text-xs tracking-[0.2em] uppercase font-sans">
                  Turning journeys into memories
                </div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed font-sans mb-6 max-w-sm">
              We are dedicated to creating unforgettable travel experiences across Kerala and South India. 
              Your comfort, safety, and joy are our top priority.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/chandrakantham_expeditions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="tel:9947470491"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:chandrakanthamexpeditions@gmail.com"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.15em] mb-5 font-sans">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/packages', label: 'Our Packages' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
                { to: '/booking', label: 'Book Now' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 hover:text-amber-400 text-sm font-sans transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-500/50 group-hover:bg-amber-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.15em] mb-5 font-sans">
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-sans">Thalassery, Kannur</p>
                  <p className="text-slate-400 text-xs font-sans">Kerala, India</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="tel:9947470491" className="block text-sm font-sans text-slate-300 hover:text-amber-400 transition-colors">
                    +91 9947470491
                  </a>
                  <a href="tel:8606198498" className="block text-sm font-sans text-slate-300 hover:text-amber-400 transition-colors">
                    +91 8606198498
                  </a>
                  <a href="tel:7591912874" className="block text-sm font-sans text-slate-300 hover:text-amber-400 transition-colors">
                    +91 7591912874
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Share2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a
                  href="https://instagram.com/chandrakantham_expeditions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-sans text-slate-300 hover:text-amber-400 transition-colors"
                >
                  chandrakantham_expeditions
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="divider-gold mt-12 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-sans">
            © {year} Chandrakantham Expeditions. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs font-sans flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-amber-500 fill-amber-500" /> in Thalassery, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
