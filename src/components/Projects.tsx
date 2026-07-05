import { useReveal } from '../hooks/useReveal';
import { ExternalLink, Lock, Wrench, Star, ArrowRight } from 'lucide-react';

interface Project {
  title: string;
  url?: string;
  description: string;
  status?: 'maintenance' | 'private';
}

const featuredProject = {
  title: 'Shiyam Premium Portfolio',
  url: 'https://shiyam-site.vercel.app/#',
  description: 'This is my latest premium personal portfolio website showcasing my skills, projects, achievements, and modern web development techniques.',
  features: ['Modern Premium UI', 'Responsive Design', 'Smooth Animations', 'Interactive Sections', 'Glassmorphism Effects', 'Dark Theme'],
};

const projects: Project[] = [
  { title: 'Personal Portfolio', url: 'https://shiyam-persnal-webcom.netlify.app/', description: 'My first modern portfolio website built using HTML, CSS and JavaScript.' },
  { title: 'Graphic Design Portfolio', url: 'https://mr-path.my.canva.site/design-graphic-design-portfolio-website-in-black-white-dark-classic-minimal-style', description: 'A creative portfolio showcasing my design work.' },
  { title: 'Fruit Frenzy Game', url: 'https://huggingface.co/spaces/shiyam09879/fruit-frenzy', description: 'A fun browser game created using JavaScript.' },
  { title: 'Tik Tac Toe', description: 'Classic Tic Tac Toe game created by me. Contact Shiyam for permission or source.', status: 'private' },
  { title: 'SMS Boom', description: 'A project currently under maintenance.', status: 'maintenance' },
  { title: 'Song Converter', url: 'https://songsconvater.tiiny.site/', description: 'A simple online song conversion experiment.' },
  { title: 'Story Hub', url: 'https://darkstoryworld.tiiny.site/', description: 'A website to explore creative stories.' },
  { title: 'Pen Code', url: 'https://paradaxexe-commits.github.io/Pen-code.shiyam./', description: 'An online HTML CSS JavaScript playground inspired by CodePen.' },
  { title: 'JavaScript Compiler', url: 'https://compliers.vercel.app/', description: 'Run JavaScript directly in the browser.' },
  { title: 'Advanced JavaScript Compiler', url: 'https://complier-java.vercel.app/', description: 'A powerful advanced JavaScript compiler with improved execution.' },
  { title: 'My First HTML Website', url: 'https://firsttime-own-html-jc25.vercel.app/', description: 'The first website I ever built using only HTML.' },
  { title: 'Second HTML Website', url: 'https://firsttime-own-html-jc25.vercel.app/', description: 'Another practice website developed using pure HTML.' },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`project-card reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
    >
      <div className="h-40 bg-gradient-to-br from-blue-500/10 via-transparent to-yellow-400/10 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        {project.status === 'maintenance' ? (
          <div className="text-center z-10">
            <Wrench size={32} className="text-orange-400 mx-auto mb-2 animate-pulse" />
            <span className="maintenance-badge">Under Maintenance</span>
          </div>
        ) : project.status === 'private' ? (
          <div className="text-center z-10">
            <Lock size={32} className="text-white/40 mx-auto mb-2" />
            <span className="text-xs text-white/40 tracking-wider uppercase">Private Project</span>
          </div>
        ) : (
          <div className="text-5xl font-extrabold text-white/5 z-10">{String(index + 1).padStart(2, '0')}</div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-white/50 leading-relaxed mb-4 min-h-[40px]">{project.description}</p>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-yellow-400 transition-colors font-medium"
          >
            Visit Site <ExternalLink size={14} />
          </a>
        ) : project.status === 'maintenance' ? (
          <span className="inline-flex items-center gap-2 text-sm text-orange-400 font-medium">
            <Wrench size={14} /> Coming Back Soon
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 text-sm text-white/40 font-medium">
            <Lock size={14} /> Contact for Source
          </span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="projects" className="relative py-28 px-6 section-alt noise overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="text-sm tracking-[0.3em] text-blue-400 uppercase mb-3">Things I've built</div>
          <h2 className="section-title gradient-text">My Projects</h2>
        </div>

        {/* Featured project */}
        <div className="mb-16">
          <div className="featured-card glow-pulse">
            <div className="featured-card-inner p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="glow-badge">
                  <Star size={14} fill="currentColor" /> Featured Project
                </span>
                <span className="text-xs text-white/40 tracking-wider uppercase">Latest & Greatest</span>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{featuredProject.title}</h3>
                  <p className="text-white/60 leading-relaxed mb-6">{featuredProject.description}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredProject.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1.5 rounded-full glass-card text-white/70">
                        {f}
                      </span>
                    ))}
                  </div>

                  <a href={featuredProject.url} target="_blank" rel="noopener noreferrer" className="visit-live-btn glow-pulse">
                    Visit Live Site <ArrowRight size={18} />
                  </a>
                </div>

                <div className="relative">
                  <div className="glass-card p-2 rounded-xl overflow-hidden">
                    <div className="rounded-lg overflow-hidden bg-[#0a0f1e] aspect-video relative">
                      <img
                        src="/images/Screenshot_2026-06-30_165012.png"
                        alt="Shiyam Premium Portfolio preview"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0a0f1e]/60 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="absolute -top-3 -right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-400/40 text-xs text-green-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Live
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
