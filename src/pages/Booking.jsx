import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Phone, Mail, Users, MessageSquare, Package, Send } from 'lucide-react';
import packages from '../data/packages.json';
import SuccessModal from '../components/ui/SuccessModal';

const INITIAL = {
  fullName: '',
  phone: '',
  email: '',
  travelers: '1',
  travelDate: '',
  package: '',
  specialRequests: '',
};

export default function Booking() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ ...INITIAL, package: searchParams.get('package') || '' });
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.travelDate) e.travelDate = 'Please select a travel date';
    if (!form.package) e.package = 'Please select a package';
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
    await new Promise((r) => setTimeout(r, 1200));

    const ref = `CX${Date.now().toString().slice(-6).toUpperCase()}`;
    const booking = { ...form, bookingRef: ref, createdAt: new Date().toISOString() };

    const existing = JSON.parse(localStorage.getItem('cx_bookings') || '[]');
    localStorage.setItem('cx_bookings', JSON.stringify([...existing, booking]));

    setBookingRef(ref);
    setLoading(false);
    setSuccessOpen(true);
    setForm({ ...INITIAL });
    setErrors({});
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 2);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <div className="bg-[#050a1a] pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a1a]/80 to-[#050a1a]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-amber-400 text-xs font-sans tracking-[0.3em] uppercase mb-4">Begin Your Journey</p>
            <h1 className="text-white text-5xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Book Your Trip
            </h1>
            <p className="text-slate-400 font-sans italic" style={{ fontFamily: 'Crimson Pro, serif' }}>
              Fill in the details below and our team will confirm your booking
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-6 sm:p-10 border border-white/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                    <User className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="input-field"
                  />
                  {errors.fullName && <p className="text-red-400 text-xs mt-1 font-sans">{errors.fullName}</p>}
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
                  {errors.phone && <p className="text-red-400 text-xs mt-1 font-sans">{errors.phone}</p>}
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                    <Mail className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com (optional)"
                    className="input-field"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1 font-sans">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                    <Users className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                    Number of Travelers <span className="text-amber-400">*</span>
                  </label>
                  <select name="travelers" value={form.travelers} onChange={handleChange} className="input-field">
                    {[1,2,3,4,5,6,7,8,9,10,15,20].map((n) => (
                      <option key={n} value={n} className="bg-[#0a1628]">{n} {n === 1 ? 'Person' : 'People'}</option>
                    ))}
                    <option value="20+" className="bg-[#0a1628]">More than 20</option>
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                    <Calendar className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                    Travel Date <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="date"
                    name="travelDate"
                    value={form.travelDate}
                    onChange={handleChange}
                    min={minDateStr}
                    className="input-field"
                    style={{ colorScheme: 'dark' }}
                  />
                  {errors.travelDate && <p className="text-red-400 text-xs mt-1 font-sans">{errors.travelDate}</p>}
                </div>
                <div>
                  <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                    <Package className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                    Package Selection <span className="text-amber-400">*</span>
                  </label>
                  <select name="package" value={form.package} onChange={handleChange} className="input-field">
                    <option value="" className="bg-[#0a1628]">-- Select a Package --</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#0a1628]">
                        {p.name} {p.category !== 'custom' ? `(${p.price})` : '(Custom)'}
                      </option>
                    ))}
                  </select>
                  {errors.package && <p className="text-red-400 text-xs mt-1 font-sans">{errors.package}</p>}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-sm font-sans font-medium text-slate-300 mb-2">
                  <MessageSquare className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                  Special Requests
                </label>
                <textarea
                  name="specialRequests"
                  value={form.specialRequests}
                  onChange={handleChange}
                  placeholder="Any special requirements, dietary needs, accessibility needs, or custom destination preferences..."
                  rows={4}
                  className="input-field resize-none"
                />
              </div>

              {/* Info box */}
              <div className="glass-card rounded-xl p-4 border border-amber-400/10">
                <p className="text-slate-400 text-xs font-sans leading-relaxed">
                  <span className="text-amber-400 font-semibold">📋 What happens next?</span> After submitting, our team will call you within 24 hours to confirm the booking, discuss the itinerary, and arrange payment. Feel free to call us anytime at <a href="tel:9947470491" className="text-amber-400 hover:underline">9947470491</a>.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center text-base py-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-[#050a1a] border-t-transparent rounded-full"
                    />
                    Confirming Booking...
                  </span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Confirm Booking
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <SuccessModal
        isOpen={successOpen}
        onClose={() => setSuccessOpen(false)}
        bookingRef={bookingRef}
      />
    </div>
  );
}
