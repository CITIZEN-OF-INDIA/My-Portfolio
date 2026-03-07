import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';
import { Trophy, Medal, Star } from 'lucide-react';

const ACHIEVEMENTS = [
  
  {
    icon: Star,
    title: "2nd in Mental Math",
    desc: "Awarded 2nd prize at a prestigious state-level Mental Math competition, showcasing rapid problem-solving capabilities.",
    color: "var(--accent)"
  },
  {
    icon: Medal,
    title: "8th Rank CET Delhi",
    desc: "Achieved an outstanding 8th rank in the Common Entrance Test Delhi among thousands of competitive candidates.",
    color: "var(--destructive)"
  },
  {
    icon: Trophy,
    title: "Rank 124 - TES-53",
    desc: "Secured All India Rank 124 in the highly competitive Technical Entry Scheme, demonstrating strong analytical skills and leadership.",
    color: "var(--primary)"
  },
];

export function Achievements() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="achievements" ref={containerRef} className="py-24 relative z-10">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-destructive">05.</span> Achievements
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Milestones that represent dedication, logical excellence, and the pursuit of mastery.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <TiltCard className="p-8 h-full flex flex-col items-center text-center text-center group" glowColor={item.color}>
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform transition-transform group-hover:scale-110 group-hover:-rotate-6"
                  style={{ background: `linear-gradient(135deg, ${item.color}40, transparent)`, border: `1px solid ${item.color}80` }}
                >
                  <item.icon size={36} style={{ color: item.color }} />
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
