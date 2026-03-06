import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { TechStack } from '@/components/sections/tech-stack';
import { Projects } from '@/components/sections/projects';
import { Experience } from '@/components/sections/experience';
import { Achievements } from '@/components/sections/achievements';
import { Contact } from '@/components/sections/contact';
import { CanvasBg } from '@/components/canvas/canvas-bg';
import { CustomCursor } from '@/components/ui/custom-cursor';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <CanvasBg />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
