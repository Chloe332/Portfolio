import { useEffect } from 'react';
import { motion } from 'motion/react';
import { heroBio } from './heroContent';
import { siteConfig } from '../siteConfig';
import { ShaderBackground } from './ui/shader-background';

const INTRO_MS = siteConfig.introSeconds * 1000;

// Full-screen opening shown while the site starts. Turn it on or off in site.config.yaml. Any click or key press skips it.
export function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, INTRO_MS);
    window.addEventListener('keydown', onDone);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onDone);
      document.body.style.overflow = previousOverflow;
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black pb-[10vh]"
      onClick={onDone}
      // The name drifts away first, then the sky dissolves into the page.
      exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: 1.8, delay: 0.25, ease: [0.45, 0, 0.25, 1] } }}
    >
      <motion.div
        className="absolute inset-0"
        exit={{ scale: 1.12, transition: { duration: 2.05, ease: 'easeInOut' } }}
      >
        <ShaderBackground className="h-full w-full" />
      </motion.div>
      <motion.p
        className="relative px-5 text-center font-serif leading-none tracking-[-0.02em] text-white text-[clamp(3.25rem,11vw,9rem)]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16, transition: { duration: 0.9, ease: 'easeInOut' } }}
        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
      >
        Chloe Hallaert
      </motion.p>
      <motion.p
        className="relative mt-6 sm:mt-8 max-w-2xl px-6 text-center text-balance font-serif text-lg sm:text-xl leading-snug text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
        transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
      >
        {heroBio}
      </motion.p>
      <button
        type="button"
        className="absolute top-5 right-5 px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-white/80 hover:text-white transition-colors"
      >
        Skip
      </button>
    </motion.div>
  );
}
