import { useState } from 'react';
import { animate } from 'motion/react';
import { siteConfig } from '../siteConfig';
import { HeroRobot } from './HeroRobot';
import { heroBio, heroLinks } from './heroContent';
import CloudLedgeHero from './ui/cloud-ledge-hero';
import { EmailModal } from './ui/email-modal';

// Scrolls to About slowly enough to see the scene fade. Any scroll, touch or key press takes over.
function scrollThroughScene() {
  const about = document.getElementById('about');
  if (!about) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    about.scrollIntoView();
    return;
  }
  const controls = animate(window.scrollY, about.getBoundingClientRect().top + window.scrollY - 56, {
    duration: 2.5,
    ease: [0.3, 0, 0.6, 1],
    onUpdate: (top) => window.scrollTo({ top, behavior: 'instant' }),
  });
  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const stop = () => {
    controls.stop();
    events.forEach((name) => window.removeEventListener(name, stop));
  };
  events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  controls.then(stop);
}

// The hero style is chosen by `hero` in site.config.yaml.
export function Hero({ introPlaying = false }: { introPlaying?: boolean }) {
  const [isEmailOpen, setIsEmailOpen] = useState(false);

  if (siteConfig.hero === 'mini-ascii-robot') return <HeroRobot introPlaying={introPlaying} />;

  return (
    <>
      <CloudLedgeHero
        id="home"
        eyebrow="Software Engineer · open to Summer 2027 internships"
        word="Chloe Hallaert"
        blurb={heroBio}
        ctaLabel="Email me"
        onCta={() => setIsEmailOpen(true)}
        onScrollDown={scrollThroughScene}
        links={heroLinks}
        start={!introPlaying}
      />
      <EmailModal isOpen={isEmailOpen} onClose={() => setIsEmailOpen(false)} />
    </>
  );
}
