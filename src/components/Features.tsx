import { useReveal } from '../hooks/useReveal';
import { Award, Code2, Trophy } from 'lucide-react';

const features = [
  { title: '20+ Personal Projects', icon: Trophy },
  { title: 'Responsive Websites', icon: Code2 },
  { title: 'Modern UI', icon: Award },
  { title: 'JavaScript Applications', icon: Code2 },
  { title: 'AI Learning', icon: Award },
  { title: 'Daily Practice', icon: Trophy },
  { title: 'Creative Thinking', icon: Award },
  { title: 'Continuous Improvement', icon: Trophy },
];

export default function Features() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-28 px-6 section-alt noise overflow-hidden">
      <div ref={ref} className={`relative z-10 max-w-6xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">What sets me apart</div>
          <h2 className="section-title gradient-text">Highlights</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass-card p-6 text-center hover:border-yellow-400/30 hover:bg-yellow-400/5 transition-all group"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-yellow-400/10 to-blue-500/10 mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-yellow-400" />
                </div>
                <h3 className="text-sm font-semibold text-white/90 leading-snug">{f.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
