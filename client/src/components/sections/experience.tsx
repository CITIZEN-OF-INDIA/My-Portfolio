import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';
import { Briefcase } from 'lucide-react';

export function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="experience" ref={containerRef} className="py-24 relative z-10">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">04.</span> Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto md:mx-0" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-primary/30 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0 md:border-t-2 md:border-primary/30 md:pt-12 md:flex md:gap-8 mt-12 md:mt-24">
            
            {/* Timeline Dot */}
            <div className="absolute w-10 h-10 rounded-full bg-background border-4 border-primary flex items-center justify-center -left-[1.3rem] top-0 md:-top-[1.3rem] md:left-0 text-primary shadow-[0_0_15px_rgba(139,92,246,0.5)] z-20">
              <Briefcase size={16} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-[600px]"
            >
              <TiltCard className="p-8 relative" glowColor="var(--primary)">
                {/* Decoration */}
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <span className="text-8xl font-display font-black">"</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-bold font-display text-white">Technical Member</h3>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30 w-fit">
                    2023 — Present
                  </span>
                </div>
                
                <h4 className="text-xl text-accent font-medium mb-6">Google Developer Group on Campus</h4>
                
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1.5">▹</span>
                    <span>Organized and led technical workshops and study jams focusing on modern web development practices.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1.5">▹</span>
                    <span>Collaborated with a passionate team to build community-driven open-source projects.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1.5">▹</span>
                    <span>Mentored peers in understanding full-stack architectures and complex technical concepts.</span>
                  </li>
                </ul>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
