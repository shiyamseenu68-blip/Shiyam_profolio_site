import { Github, Linkedin, Instagram, Heart } from 'lucide-react';

const socials = [
  { name: 'GitHub', url: 'https://github.com/shiyamseenu68-blip/', icon: Github },
  { name: 'LinkedIn', url: 'http://www.linkedin.com/in/shiyam-s/', icon: Linkedin },
  { name: 'Instagram', url: 'https://www.instagram.com/the_invisible_paradox?igsh=dHV6dHNxdHlhdnF2', icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

      <div className="max-w-5xl mx-auto text-center">
        <div className="text-3xl font-extrabold gradient-text tracking-widest mb-6">SHIYAM</div>

        <div className="flex justify-center gap-4 mb-8">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="p-3 rounded-full glass-card hover:border-blue-400/40 hover:bg-blue-400/5 transition-all group"
              >
                <Icon size={20} className="text-white/60 group-hover:text-blue-400 transition-colors" />
              </a>
            );
          })}
        </div>

        <p className="text-white/60 text-sm mb-2 inline-flex items-center gap-2">
          Made with <Heart size={14} className="text-red-400 fill-red-400" /> by Shiyam
        </p>
        <p className="text-white/30 text-xs tracking-wider">© 2026 Shiyam</p>
        <p className="text-white/40 text-sm mt-3 font-medium">
          Always Learning. <span className="neon-gold">Always Building.</span>
        </p>
      </div>
    </footer>
  );
}
