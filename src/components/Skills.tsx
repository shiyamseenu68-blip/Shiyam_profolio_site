import { useReveal } from '../hooks/useReveal';
import { Code2, Palette, GitBranch, Brain, Smartphone, Zap, Layers, Cpu, Terminal, Github, Boxes, Lightbulb } from 'lucide-react';

const skills = [
  { name: 'HTML', icon: Code2, level: 95 },
  { name: 'CSS', icon: Palette, level: 90 },
  { name: 'JavaScript', icon: Terminal, level: 88 },
  { name: 'Responsive Design', icon: Smartphone, level: 92 },
  { name: 'Git', icon: GitBranch, level: 85 },
  { name: 'GitHub', icon: Github, level: 88 },
  { name: 'DSA', icon: Brain, level: 75 },
  { name: 'VS Code', icon: Cpu, level: 95 },
  { name: 'Frontend Development', icon: Layers, level: 90 },
  { name: 'Problem Solving', icon: Lightbulb, level: 85 },
  { name: 'Animations', icon: Zap, level: 82 },
  { name: 'UI Design', icon: Boxes, level: 80 },
];

export default function Skills() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-6xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">What I bring to the table</div>
          <h2 className="section-title gradient-text">My Skills</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="skill-card group"
                style={{
                  transitionDelay: `${i * 60}ms`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                }}
              >
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-yellow-400/10 mb-3 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-blue-400 group-hover:text-yellow-400 transition-colors" />
                </div>
                <h3 className="font-semibold text-white mb-3">{skill.name}</h3>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-yellow-400 rounded-full transition-all duration-1000"
                    style={{ width: visible ? `${skill.level}%` : '0%', transitionDelay: `${i * 80}ms` }}
                  />
                </div>
                <span className="text-xs text-white/40 mt-2 block">{skill.level}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
