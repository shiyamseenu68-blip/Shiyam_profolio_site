import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { Mail, Phone, Send, MapPin, User, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-28 px-6 section-alt noise overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">Let's connect</div>
          <h2 className="section-title gradient-text">Contact Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="glass-card p-6 flex items-center gap-4 hover:border-blue-400/30 transition-all">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <User size={20} className="text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">Name</p>
                <p className="text-white font-medium">Shiyam</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-center gap-4 hover:border-yellow-400/30 transition-all">
              <div className="p-3 rounded-xl bg-yellow-400/10">
                <Mail size={20} className="text-yellow-400" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">Email</p>
                <a href="mailto:shiyamdev@gmail.com" className="text-white font-medium hover:text-blue-400 transition-colors block">shiyamdev@gmail.com</a>
                <a href="mailto:shiyamseenu@gmail.com" className="text-white/50 text-sm hover:text-blue-400 transition-colors block">shiyamseenu@gmail.com</a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-center gap-4 hover:border-blue-400/30 transition-all">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Phone size={20} className="text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">Phone</p>
                <p className="text-white font-medium">+91 8668098302</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-center gap-4 hover:border-yellow-400/30 transition-all">
              <div className="p-3 rounded-xl bg-yellow-400/10">
                <MapPin size={20} className="text-yellow-400" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">Location</p>
                <p className="text-white font-medium">India</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="form-input"
              />
            </div>
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="form-input"
              />
            </div>
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message..."
                className="form-input resize-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center inline-flex items-center gap-2">
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Message Sent!
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
