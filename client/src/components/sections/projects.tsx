import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';
import { Github, ExternalLink, Activity, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PROJECTS = [
  {
    title: "GPT 5.0 - Offline Chat App",
    description: "An advanced offline-first real-time chat application. Built with complex local state synchronization, seamless conflict resolution, and beautiful UI to ensure users can communicate effectively even without an active internet connection.",
    tech: ["React", "TypeScript", "WebSockets", "IndexedDB", "Tailwind CSS"],
    github: "#",
    live: "#",
    icon: Activity,
    /* projects chat app screen interface */
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"
  },
  {
    title: "App Blocker - Android",
    description: "A comprehensive productivity application for Android designed to minimize digital distractions. Features strict lock modes, deep OS integration, usage analytics, and a polished native interface to boost focus.",
    tech: ["Java", "Android SDK", "Room Database", "Material Design"],
    github: "#",
    live: "#",
    icon: Smartphone,
    /* projects analytics phone interface */
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
  }
];

export function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="projects" ref={containerRef} className="py-24 relative z-10">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-destructive to-primary">03.</span> Featured Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-destructive to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <TiltCard className="flex flex-col h-full group" glowColor="var(--primary)">
                
                {/* Image Header */}
                <div className="relative h-64 overflow-hidden rounded-t-3xl">
                  <div className="absolute inset-0 bg-background/40 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-20" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-30 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary">
                    <project.icon size={24} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col relative z-30 -mt-6">
                  <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-medium text-accent font-display tracking-wider uppercase">
                        {t}{i !== project.tech.length - 1 && <span className="text-white/20 mx-2">|</span>}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <Button variant="outline" className="glass-panel border-white/20 hover:bg-white/10 transition-colors" asChild>
                      <a href={project.live} target="_blank" rel="noreferrer">
                        <ExternalLink size={16} className="mr-2" /> Live Demo
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" className="glass-panel hover:bg-white/10" asChild>
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Github size={20} />
                      </a>
                    </Button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
