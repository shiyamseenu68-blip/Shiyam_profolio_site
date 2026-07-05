import { useReveal } from '../hooks/useReveal';
import { Award, GraduationCap, Sparkles } from 'lucide-react';

const certifications = [
  { title: 'Web Development Fundamentals', issuer: 'Self-Taught', year: '2024', icon: GraduationCap },
  { title: 'JavaScript Programming', issuer: 'Self-Taught', year: '2024', icon: Award },
  { title: 'Responsive Web Design', issuer: 'Self-Taught', year: '2024', icon: Award },
  { title: 'Git & Version Control', issuer: 'Self-Taught', year: '2024', icon: Award },
];

export default function Certifications() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="certifications" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">Achievements</div>
          <h2 className="section-title gradient-text">Certifications</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="glass-card p-6 flex items-center gap-5 hover:border-yellow-400/30 transition-all group"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <div className="flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br from-yellow-400/15 to-blue-500/10 group-hover:scale-110 transition-transform">
                  <Icon size={28} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{c.title}</h3>
                  <p className="text-sm text-white/50">{c.issuer} · {c.year}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <p className="inline-flex items-center gap-2 text-white/40 text-sm">
            <Sparkles size={16} className="text-yellow-400" /> More certifications coming soon...
          </p>
        </div>
      </div>
    </section>
  );
}
