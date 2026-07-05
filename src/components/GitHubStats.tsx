import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { Github, Star, GitFork, Users, Code2, ExternalLink, FolderGit2 } from 'lucide-react';

function useCounter(target: number, start: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}

const languages = [
  { name: 'HTML', pct: 38, color: '#e34c26' },
  { name: 'JavaScript', pct: 32, color: '#f1e05a' },
  { name: 'CSS', pct: 25, color: '#563d7c' },
  { name: 'Other', pct: 5, color: '#38bdf8' },
];

export default function GitHubStats() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const repos = useCounter(20, visible);
  const stars = useCounter(15, visible);
  const contributions = useCounter(180, visible);

  return (
    <section id="github" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">Open source activity</div>
          <h2 className="section-title gradient-text">GitHub Stats</h2>
        </div>

        <div className="glass-card p-8 md:p-10 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-yellow-400/20 flex items-center justify-center border-2 border-white/10">
              <Github size={40} className="text-white" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white">shiyamseenu68-blip</h3>
              <p className="text-white/50 text-sm">Passionate developer building creative web experiences</p>
              <a
                href="https://github.com/shiyamseenu68-blip/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-yellow-400 transition-colors mt-2"
              >
                View Profile <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat-card">
              <FolderGit2 size={24} className="text-blue-400 mx-auto mb-2" />
              <div className="text-3xl font-extrabold gradient-text">{repos}+</div>
              <div className="text-xs text-white/40 mt-1 tracking-wider uppercase">Repositories</div>
            </div>
            <div className="stat-card">
              <Star size={24} className="text-yellow-400 mx-auto mb-2" />
              <div className="text-3xl font-extrabold gradient-text-gold">{stars}+</div>
              <div className="text-xs text-white/40 mt-1 tracking-wider uppercase">Stars</div>
            </div>
            <div className="stat-card">
              <GitFork size={24} className="text-blue-400 mx-auto mb-2" />
              <div className="text-3xl font-extrabold gradient-text">{contributions}+</div>
              <div className="text-xs text-white/40 mt-1 tracking-wider uppercase">Contributions</div>
            </div>
            <div className="stat-card">
              <Users size={24} className="text-yellow-400 mx-auto mb-2" />
              <div className="text-3xl font-extrabold gradient-text-gold">∞</div>
              <div className="text-xs text-white/40 mt-1 tracking-wider uppercase">Always Learning</div>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Code2 size={20} className="text-blue-400" />
            <h3 className="text-lg font-bold text-white">Languages</h3>
          </div>
          <div className="flex h-3 rounded-full overflow-hidden mb-6">
            {languages.map((l) => (
              <div
                key={l.name}
                style={{ width: `${l.pct}%`, backgroundColor: l.color, transition: 'width 1s ease' }}
                className="transition-all"
              />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {languages.map((l) => (
              <div key={l.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color }} />
                <span className="text-sm text-white/70">{l.name}</span>
                <span className="text-xs text-white/40 ml-auto">{l.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution graph placeholder */}
        <div className="glass-card p-8 mt-6">
          <h3 className="text-lg font-bold text-white mb-4">Contribution Activity</h3>
          <div className="grid grid-cols-[repeat(26,1fr)] gap-1">
            {Array.from({ length: 26 * 7 }).map((_, i) => {
              const intensity = Math.random();
              const bg = intensity > 0.8 ? 'rgba(56,189,248,0.8)' : intensity > 0.5 ? 'rgba(56,189,248,0.4)' : intensity > 0.25 ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.03)';
              return <div key={i} className="aspect-square rounded-sm" style={{ backgroundColor: bg }} />;
            })}
          </div>
          <div className="flex items-center justify-end gap-2 mt-4 text-xs text-white/40">
            <span>Less</span>
            <span className="w-3 h-3 rounded-sm bg-white/5" />
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(56,189,248,0.15)' }} />
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(56,189,248,0.4)' }} />
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(56,189,248,0.8)' }} />
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
