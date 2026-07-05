import { useReveal } from '../hooks/useReveal';
import { Download, GraduationCap, Code2, FolderGit2, Award, User } from 'lucide-react';

export default function Resume() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="resume" className="relative py-28 px-6 section-alt noise overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-5xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">My background</div>
          <h2 className="section-title gradient-text">Resume</h2>
        </div>

        <div className="glass-card p-8 md:p-12 relative">
          <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-blue-400" />
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-yellow-400" />
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-yellow-400" />
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-blue-400" />

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-500/10">
                  <User size={20} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Summary</h3>
              </div>
              <p className="text-white/60 leading-relaxed text-sm mb-8">
                Passionate web developer from India specializing in HTML, CSS, JavaScript, and responsive design. Continuously learning and building creative digital experiences with a focus on modern UI and clean code.
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-yellow-400/10">
                  <GraduationCap size={20} className="text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-white font-medium text-sm">Self-Taught Web Development</p>
                  <p className="text-white/40 text-xs">Continuous learning through practice and projects</p>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">DSA Learning Path</p>
                  <p className="text-white/40 text-xs">Data Structures & Algorithms — In progress</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-500/10">
                  <Code2 size={20} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Technical Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Responsive Design', 'DSA', 'VS Code', 'UI Design'].map((s) => (
                  <span key={s} className="text-xs px-3 py-1.5 rounded-full glass-card text-white/70">{s}</span>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-yellow-400/10">
                  <FolderGit2 size={20} className="text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Projects</h3>
              </div>
              <ul className="space-y-2 text-sm text-white/60 mb-8">
                <li>• Premium Portfolio Website</li>
                <li>• JavaScript Compilers & Code Editors</li>
                <li>• Browser Games (Fruit Frenzy, Tic Tac Toe)</li>
                <li>• Story Hub & Song Converter</li>
              </ul>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-500/10">
                  <Award size={20} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Certifications</h3>
              </div>
              <p className="text-sm text-white/50">Web Development, JavaScript, Responsive Design, Git — Self-taught & continuously expanding.</p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a href="#contact" className="btn-gold inline-flex items-center gap-2">
              <Download size={16} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
