import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowDown, Github, Linkedin, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="px-4 py-1.5 rounded-full glass-panel text-sm font-medium text-accent border-accent/20">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter leading-none mb-6"
          >
            RITVIK <br className="md:hidden" />
            <span className="text-gradient">ARORA</span>
          </motion.h1>

          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-3xl font-medium text-white/80 mb-6 h-10"
          >
            <span className="mr-2">&gt;</span>
            <Typewriter 
              words={[
                'Full Stack Developer',
                'Computer Science Student',
                'Building scalable systems',
                'Crafting real-time applications'
              ]}
              loop={true}
              cursor
              cursorStyle='_'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={1500}
            />
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
          >
            I specialize in building exceptional digital experiences, focusing on performance, elegant design, and robust architecture.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button 
              size="lg" 
              onClick={() => scrollTo('projects')}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base font-semibold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:scale-105"
            >
              View Projects
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="glass-panel hover:bg-white/10 rounded-full px-8 h-14 text-base font-semibold transition-all hover:scale-105 gap-2"
              onClick={() => window.open('#', '_blank')}
            >
              <FileText size={18} />
              Resume
            </Button>

            <div className="flex gap-2 ml-2">
              <Button size="icon" variant="ghost" className="rounded-full h-14 w-14 glass-panel hover:bg-white/10 hover:text-accent hover:scale-110 transition-all" asChild>
                <a href="https://github.com" target="_blank" rel="noreferrer"><Github /></a>
              </Button>
              <Button size="icon" variant="ghost" className="rounded-full h-14 w-14 glass-panel hover:bg-white/10 hover:text-primary hover:scale-110 transition-all" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin /></a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
