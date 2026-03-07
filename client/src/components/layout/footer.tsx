import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-background/50 backdrop-blur-xl py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <h2 className="font-display font-bold text-2xl mb-2 group">
            RITVIK <span className="text-primary group-hover:text-accent transition-colors">ARORA</span>
          </h2>
          <p className="text-muted-foreground text-sm">Building scalable systems & real-time applications.</p>
        </div>

        <div className="flex gap-4">
          {[
            { icon: Github, href: 'https://github.com/CITIZEN-OF-INDIA' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/ritvik-arora-a94913361' },
            { icon: Mail, href: 'mailto:citizen.of.india.18260607@gmail.com' }
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-colors"
            >
              <social.icon size={18} />
            </motion.a>
          ))}
        </div>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-primary/20 text-primary border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
        >
          <ArrowUp size={20} />
        </motion.button>
        
      </div>
      
      <div className="mt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Ritvik Arora. Designed & Built with precision.
      </div>
    </footer>
  );
}
