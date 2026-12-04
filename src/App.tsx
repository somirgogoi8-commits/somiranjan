import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CinematicScrollSection } from './components/CinematicScrollSection';
import { AboutSection } from './components/AboutSection';
import { ProgressSection } from './components/ProgressSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { PhilosophySection } from './components/PhilosophySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  LiquidCursorAura,
  LiquidSectionTransition,
  LiquidSvgFilters,
} from './components/LiquidMotionSystem';

const TRACKED_SECTIONS = [
  'home',
  'experience',
  'about',
  'progress',
  'projects',
  'skills',
  'journey',
  'philosophy',
  'contact',
] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      const probeY = window.innerHeight * 0.36;
      let current: string = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY * 0.5) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-[#F5F5F7]">
      <LiquidSvgFilters />
      <LiquidCursorAura />
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <LiquidSectionTransition />
        <CinematicScrollSection />
        <LiquidSectionTransition flip />
        <AboutSection />
        <LiquidSectionTransition />
        <ProgressSection />
        <LiquidSectionTransition flip />
        <ProjectsSection />
        <LiquidSectionTransition />
        <SkillsSection />
        <LiquidSectionTransition flip />
        <JourneySection />
        <LiquidSectionTransition />
        <PhilosophySection />
        <LiquidSectionTransition flip />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
