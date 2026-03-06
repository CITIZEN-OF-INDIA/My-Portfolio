import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';
import { Code2, Terminal, Cpu } from 'lucide-react';

export function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section id="about" ref={containerRef} className="py-24 relative z-10">
      <motion.div style={{ opacity, y }} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">01.</span> About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <TiltCard className="p-8 md:p-10 h-full" glowColor="var(--primary)">
              <div className="flex flex-col h-full justify-center">
                <h3 className="text-2xl font-display font-semibold mb-6">Hello! I'm Ritvik.</h3>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    I am a second-year Computer Science student passionate about transforming complex problems into elegant, scalable solutions.
                  </p>
                  <p>
                    My journey started with an intense curiosity about how the web works, which quickly evolved into a deep dive across the entire stack. From building real-time collaboration tools to architecting offline-first applications, I thrive at the intersection of design and robust engineering.
                  </p>
                  <p>
                    Currently, I'm part of the Technical Team at <span className="text-primary font-medium">Google Developer Group on Campus</span>, where I collaborate with brilliant minds, organize technical workshops, and constantly push the boundaries of what I can build.
                  </p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 grid grid-cols-1 gap-6"
          >
            {[
              { icon: Code2, title: 'Clean Architecture', desc: 'Writing scalable, maintainable, and well-documented code.' },
              { icon: Terminal, title: 'Real-time Systems', desc: 'WebSockets, SSE, and complex state synchronization.' },
              { icon: Cpu, title: 'Full Stack Proficiency', desc: 'From pixel-perfect UIs to robust database schemas.' }
            ].map((feature, idx) => (
              <TiltCard key={idx} className="p-6 flex items-center gap-4" glowColor="var(--accent)">
                <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <feature.icon size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-display">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
