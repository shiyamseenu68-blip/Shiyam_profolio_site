import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';

const titles = [
  'Web Developer',
  'JavaScript Developer',
  'Frontend Developer',
  'Creative Programmer',
  'AI Enthusiast',
  'Problem Solver',
  'Future Builder',
  'Always Learning',
  'DSA Learner',
  'GitHub Explorer',
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = titles[titleIdx];
    let timeout: number;

    if (!deleting && displayed.length < current.length) {
      timeout = window.setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = window.setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIdx((i) => (i + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIdx]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.left = e.clientX - 300 + 'px';
        spotlightRef.current.style.top = e.clientY - 300 + 'px';
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg noise">
      <ParticleField />
      <div ref={spotlightRef} className="hero-spotlight" />

      {/* Floating sparkles */}
      <div className="sparkle" style={{ top: '15%', left: '10%', animationDelay: '0s' }} />
      <div className="sparkle" style={{ top: '70%', left: '85%', animationDelay: '0.5s' }} />
      <div className="sparkle" style={{ top: '40%', left: '92%', animationDelay: '1s' }} />
      <div className="sparkle" style={{ top: '85%', left: '15%', animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pt-24 pb-16">
        {/* Text */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-sm text-white/70">
            <Sparkles size={14} className="text-yellow-400" />
            <span className="tracking-wider">Welcome to my world</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            <span className="text-white/60 text-2xl md:text-3xl block mb-2 font-light tracking-wide">Hello, I'm</span>
            <span className="gradient-text">SHIYAM</span>
          </h1>

          <div className="mt-6 h-10 flex items-center justify-center lg:justify-start">
            <span className="text-xl md:text-2xl font-medium neon-blue">
              {displayed}
              <span className="typing-cursor" />
            </span>
          </div>

          <p className="mt-6 text-white/50 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Crafting modern, premium digital experiences with clean code and creative design. Always learning, always building.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a href="#projects" className="btn-primary btn-glow">
              Explore My Projects
            </a>
            <a href="#resume" className="btn-gold">
              <span className="inline-flex items-center gap-2">
                <Download size={16} /> Download Resume
              </span>
            </a>
            <a href="#contact" className="btn-outline">
              <span className="inline-flex items-center gap-2">
                <Mail size={16} /> Contact Me
              </span>
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-blue-500/20 via-transparent to-yellow-400/20 blur-3xl float-slow" />
            <div className="absolute -inset-4 rounded-full border border-white/5 float-anim" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10 profile-glow">
              <img
                src="/images/ChatGPT_Image_Jun_26,_2026,_05_08_06_PM.png"
                alt="Shiyam - Web Developer"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Orbiting dots */}
            <div className="absolute inset-0 -m-6 animate-spin" style={{ animationDuration: '20s' }}>
              <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
              <div className="absolute bottom-0 left-1/2 w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(245,200,66,0.8)]" />
              <div className="absolute top-1/2 right-0 w-2 h-2 rounded-full bg-blue-300" />
              <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-yellow-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <ArrowDown size={14} />
      </div>
    </section>
  );
}
