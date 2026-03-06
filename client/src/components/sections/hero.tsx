import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowDown, Github, Linkedin, FileText, Monitor, Cpu, Code2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, PresentationControls } from '@react-three/drei';

function WorkspaceScene() {
  return (
    <Canvas className="w-full h-full min-h-[400px]">
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8B5CF6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#EC4899" />
      
      <PresentationControls
        global
        config={{ mass: 2, tension: 500 }}
        snap={{ mass: 4, tension: 1500 }}
        rotation={[0, 0.3, 0]}
        polar={[-Math.PI / 3, Math.PI / 3]}
        azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
      >
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          {/* Main "Core" Sphere */}
          <Sphere args={[1, 64, 64]}>
            <MeshDistortMaterial
              color="#8B5CF6"
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
          
          {/* Floating Orbiting Icons/Shapes */}
          <group>
             <Float speed={5} position={[2, 1, 0]}>
                <mesh>
                  <boxGeometry args={[0.4, 0.4, 0.4]} />
                  <meshStandardMaterial color="#EC4899" emissive="#EC4899" emissiveIntensity={2} />
                </mesh>
             </Float>
             <Float speed={4} position={[-2, -1, 1]}>
                <mesh>
                  <octahedronGeometry args={[0.3]} />
                  <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={2} />
                </mesh>
             </Float>
             <Float speed={6} position={[0, -2, -1]}>
                <mesh>
                  <torusGeometry args={[0.3, 0.1, 16, 100]} />
                  <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={2} />
                </mesh>
             </Float>
          </group>
        </Float>
      </PresentationControls>
    </Canvas>
  );
}

export function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <motion.div style={{ y, opacity, scale }} className="max-w-7xl mx-auto px-6 w-full z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="px-4 py-1.5 rounded-full glass-panel text-sm font-medium text-accent border-accent/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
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
            className="text-xl md:text-3xl font-medium text-white/80 mb-6 h-10 flex items-center gap-3"
          >
            <Code2 className="text-primary" />
            <Typewriter 
              words={[
                'Full Stack Developer',
                'Computer Science Student',
                'Building scalable systems',
                'Crafting real-time applications'
              ]}
              loop={true}
              cursor
              cursorStyle='|'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={1500}
            />
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-muted-foreground text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
          >
            I build high-performance systems and elegant digital experiences. Focused on robust architecture and premium user interfaces.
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
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base font-semibold shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all hover:scale-105 active:scale-95"
            >
              View Projects
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="glass-panel hover:bg-white/10 rounded-full px-8 h-14 text-base font-semibold transition-all hover:scale-105 active:scale-95 gap-2"
              onClick={() => window.open('#', '_blank')}
            >
              <FileText size={18} />
              Resume
            </Button>

            <div className="flex gap-3 ml-2">
              <Button size="icon" variant="ghost" className="rounded-full h-14 w-14 glass-panel hover:bg-white/10 hover:text-accent hover:scale-110 active:scale-90 transition-all" asChild>
                <a href="https://github.com" target="_blank" rel="noreferrer"><Github /></a>
              </Button>
              <Button size="icon" variant="ghost" className="rounded-full h-14 w-14 glass-panel hover:bg-white/10 hover:text-primary hover:scale-110 active:scale-90 transition-all" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin /></a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="hidden lg:block h-[600px] w-full relative"
        >
          <WorkspaceScene />
          
          {/* Floating badges around the scene */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-1/4 -left-10 glass-panel p-4 rounded-2xl flex items-center gap-3 backdrop-blur-xl border-white/10"
          >
            <div className="p-2 bg-primary/20 rounded-lg"><Monitor size={20} className="text-primary" /></div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-wider font-bold">Frontend</p>
              <p className="text-sm font-bold">React & Three.js</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 -right-10 glass-panel p-4 rounded-2xl flex items-center gap-3 backdrop-blur-xl border-white/10"
          >
            <div className="p-2 bg-accent/20 rounded-lg"><Cpu size={20} className="text-accent" /></div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-wider font-bold">Backend</p>
              <p className="text-sm font-bold">Node.js & Scalability</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-muted-foreground font-bold">Discover</span>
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
