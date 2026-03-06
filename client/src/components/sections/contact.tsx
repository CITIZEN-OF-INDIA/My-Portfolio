import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from '@/components/ui/tilt-card';
import { Button } from '@/components/ui/button';
import { Mail, ArrowRight } from 'lucide-react';

export function Contact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="contact" ref={containerRef} className="py-32 relative z-10">
      <motion.div style={{ scale, opacity }} className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <TiltCard className="p-12 md:p-20 relative overflow-hidden" glowColor="var(--primary)">
            {/* Background embellishments */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            
            <h2 className="text-5xl md:text-7xl font-display font-black mb-6 text-white tracking-tighter">
              Let's <span className="text-gradient">Connect.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>

            <Button 
              size="lg" 
              className="h-16 px-10 rounded-full bg-white text-black hover:bg-white/90 text-lg font-bold group shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all hover:scale-105"
              asChild
            >
              <a href="mailto:contact@ritvikarora.com">
                <Mail className="mr-3" />
                Say Hello
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
          </TiltCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
