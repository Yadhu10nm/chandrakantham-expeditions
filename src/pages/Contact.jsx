import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Share2, Send, Clock, MessageSquare, User, CheckCircle } from 'lucide-react';

const INITIAL = { name: '', phone: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Enter a valid 10-digit phone number';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('cx_contacts') || '[]');
    localStorage.setItem('cx_contacts', JSON.stringify([
      ...existing,
      { ...form, createdAt: new Date().toISOString() }
    ]));
    setLoading(false);
    setSubmitted(true);
    setForm(INITIAL);
  };

  return (
    <div className="bg-[#050a1a] pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/80 to-[#050a1a]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">
              Get In Touch
            </p>
            <h1
              className="text-white text-5xl sm:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Contact <span className="gold-text">Us</span>
            </h1>
            <p
              className="text-slate-400 font-sans italic"
              style={{ fontFamily: 'Crimson Pro, serif', fontSize: '1.1rem' }}
            >
              We're available 24/7 — reach out anytime
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h2
                  className="text-white text-3xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  We'd Love to Hear
                  <br />
                  <span className="gold-text">From You</span>
                </h2>
                <p className="text-slate-400 font-sans mt-3 leading-relaxed">
                  Whether you have a question about packages, want to book a custom tour, or simply
                  want to chat about travel — we're always happy to help.
                </p>
              </div>

              {/* Cards */}
              <div className="space-y-4">
                {/* Location */}
                <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold font-sans mb-1">Our Location</h3>
                    <p className="text-slate-400 text-sm font-sans">Thalassery, Kannur</p>
                    <p className="text-slate-400 text-sm font-sans">Kerala, India</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold font-sans mb-2">Phone Numbers</h3>
                    <div className="space-y-1.5">
                      {['9947470491', '8606198498', '7591912874'].map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="flex items-center gap-2 text-slate-300 hover:text-amber-400 transition-colors text-sm font-sans"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/50" />
                          +91 {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Support hours */}
                <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold font-sans mb-1">Support Hours</h3>
                    <p className="text-slate-400 text-sm font-sans">Available 24 hours, 7 days a week</p>
                    <p className="text-amber-400/80 text-xs font-sans mt-1">
                      Feel free to contact us anytime!
                    </p>
                  </div>
                </div>

                {/* Share2 */}
                <a
                  href="https://instagram.com/chandrakantham_expeditions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4 block"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/10 border border-pink-400/20 flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold font-sans mb-1">Share2</h3>
                    <p className="text-slate-400 text-sm font-sans">@chandrakantham_expeditions</p>
                    <p className="text-pink-400/70 text-xs font-sans mt-1">Follow for travel inspiration ✨</p>
                  </div>
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-white/10 relative h-56 bg-[#0a1628]">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold font-sans text-sm">Thalassery, Kannur</p>
                    <p className="text-slate-500 text-xs font-sans">Kerala, India</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Thalassery,Kannur,Kerala"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 text-xs font-sans hover:text-amber-300 transition-colors underline underline-offset-2 mt-1"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                {/* decorative grid */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="glass-card rounded-3xl p-8 border border-white/5 h-full">
                <h2
                  className="text-white text-2xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Send Us a Message
                </h2>
                <p className="text-slate-400 text-sm font-sans mb-8">
                  We usually respond within a few hours
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 gap-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-amber-400" />
                    </div>
                    <h3
                      className="text-white text-2xl font-bold"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      Message Sent!
                    </h3>
                    <p className="text-slate-400 font-sans text-sm max-w-xs">
                      Thank you for reaching out! Our team will get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline text-sm mt-2"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                        <User className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                        Your Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="input-field"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1 font-sans">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                        <Phone className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                        Phone Number <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="input-field"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1 font-sans">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                        <MessageSquare className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                        Message <span className="text-amber-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your travel plans, questions, or anything else..."
                        rows={6}
                        className="input-field resize-none"
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1 font-sans">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-[#050a1a] border-t-transparent rounded-full"
                          />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="text-slate-500 text-xs font-sans text-center">
                      Or call us directly — we're available 24/7
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      {['9947470491', '8606198498', '7591912874'].map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="text-amber-400 text-xs font-sans hover:text-amber-300 transition-colors"
                        >
                          📞 {num}
                        </a>
                      ))}
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
