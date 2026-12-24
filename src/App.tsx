import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Intro } from './components/Intro';
import { siteConfig } from './siteConfig';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import VolunteeringSection from './components/Volunteer';

export default function App() {
  // The intro is skipped for visitors who ask for reduced motion.
  const [showIntro, setShowIntro] = useState(
    () => siteConfig.intro && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  // Stays true until the intro has fully faded, so the hero's opening animation starts once it can be seen.
  const [introVisible, setIntroVisible] = useState(showIntro);
  const endIntro = useCallback(() => setShowIntro(false), []);

  return (
    // reducedMotion="user" turns off motion animations for visitors who ask for it.
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setIntroVisible(false)}>
        {showIntro && <Intro key="intro" onDone={endIntro} />}
      </AnimatePresence>
      <div className="relative min-h-screen overflow-x-clip">
        <Navigation overDark={siteConfig.hero === 'cloud-ledge'} />
        <main>
          <Hero introPlaying={introVisible} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <VolunteeringSection />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}
