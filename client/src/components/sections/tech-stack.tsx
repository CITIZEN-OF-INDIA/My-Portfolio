import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';

const CATEGORIES = [
  { name: "Languages", items: ["C++", "Java", "JavaScript", "TypeScript", "Python"] },
  { name: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"] },
  { name: "Backend", items: ["Node.js", "Express", "Spring Boot", "REST APIs", "GraphQL"] },
  { name: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { name: "Tools & DevOps", items: ["Git", "Docker", "Postman", "Linux", "Vite"] },
  { name: "Core Concepts", items: ["Data Structures", "Algorithms", "OOP", "System Design", "OS"] }
];

export function TechStack() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="tech" ref={containerRef} className="py-24 relative z-10">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">02.</span> Tech Stack
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="p-8 h-full" glowColor={idx % 2 === 0 ? 'var(--primary)' : 'var(--accent)'}>
                <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${idx % 2 === 0 ? 'bg-primary' : 'bg-accent'}`} />
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1.5 text-sm rounded-md bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 hover:border-white/20 transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
