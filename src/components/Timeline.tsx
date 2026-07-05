import { useReveal } from '../hooks/useReveal';
import { Code2, Palette, GitBranch, Gamepad2, Terminal, Cpu, Brain, Rocket } from 'lucide-react';

const timeline = [
  { title: 'Started Learning HTML', icon: Code2, desc: 'My first step into web development.' },
  { title: 'Learned CSS', icon: Palette, desc: 'Bringing designs to life with styling.' },
  { title: 'JavaScript', icon: Terminal, desc: 'Adding interactivity and logic.' },
  { title: 'Git & GitHub', icon: GitBranch, desc: 'Version control and collaboration.' },
  { title: 'Built Portfolio', icon: Rocket, desc: 'Created my first personal portfolio.' },
  { title: 'Created Games', icon: Gamepad2, desc: 'Built fun browser-based games.' },
  { title: 'Created Code Editors', icon: Cpu, desc: 'Built online code playgrounds and compilers.' },
  { title: 'Building AI Projects', icon: Brain, desc: 'Exploring artificial intelligence.' },
  { title: 'Future Full Stack Developer', icon: Rocket, desc: 'The journey continues.' },
];

export default function Timeline() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="timeline" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-3xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">My journey</div>
          <h2 className="section-title gradient-text">Timeline</h2>
        </div>

        <div className="space-y-8">
          {timeline.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="timeline-item"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-30px)',
                  transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <div className="timeline-dot">
                  <Icon size={14} className="text-white" />
                </div>
                <div className="glass-card p-5 hover:border-blue-400/30 transition-all">
                  <h3 className="font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-white/50">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
