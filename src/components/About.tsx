import { useReveal } from '../hooks/useReveal';

const skills = ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Git', 'GitHub', 'DSA', 'VS Code'];

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative py-28 px-6 section-alt noise overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-6xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">Get to know me</div>
          <h2 className="section-title gradient-text">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Hi, I'm <span className="neon-gold">Shiyam</span>.
            </h3>
            <p className="text-white/60 leading-relaxed text-lg">
              I am a passionate web developer from India who enjoys building modern websites, web applications, and creative digital experiences.
            </p>
            <p className="text-white/50 leading-relaxed">
              I continuously improve my skills every day and regularly update my projects and portfolio with new ideas and technologies.
            </p>

            <div>
              <p className="text-white/70 mb-4 font-medium">I work mainly with</p>
              <div className="flex flex-wrap gap-3">
                {skills.map((s, i) => (
                  <span
                    key={s}
                    className="px-4 py-2 rounded-full glass-card text-sm text-white/80 hover:border-blue-400/40 hover:text-blue-300 transition-all"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-10 relative">
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-blue-400" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-yellow-400" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-yellow-400" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-blue-400" />

            <div className="text-center space-y-3">
              <p className="text-3xl md:text-4xl font-extrabold gradient-text-gold">Dream.</p>
              <p className="text-3xl md:text-4xl font-extrabold neon-blue">Code.</p>
              <p className="text-3xl md:text-4xl font-extrabold gradient-text-gold">Learn.</p>
              <p className="text-3xl md:text-4xl font-extrabold neon-blue">Build.</p>
              <p className="text-3xl md:text-4xl font-extrabold gradient-text-gold">Repeat.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
