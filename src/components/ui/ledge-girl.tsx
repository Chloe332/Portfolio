import * as React from 'react';

/**
 * The girl on the clifftop, in the painting's own pixel coordinates (1536 x 1024).
 * She sits where the original painted figure was; grass copied from elsewhere in the
 * painting hides that figure. Scrolling fades the night scene to the page behind it.
 */

const ART_W = 1536;
const ART_H = 1024;
const IMG = `${import.meta.env.BASE_URL}images/hero/`;

/** When the scene fades, as a fraction of the pinned scroll. */
const FADE = [0.08, 0.8];

const clamp = (v: number) => Math.max(0, Math.min(1, v));

interface Props {
  height: number;
  cliffSrc: string;
  /** The tall element whose scroll drives the fade. */
  trackRef: React.RefObject<HTMLDivElement | null>;
  /** The whole night scene. */
  sceneRef: React.RefObject<HTMLDivElement | null>;
}

export function LedgeGirl({ height, cliffSrc, trackRef, sceneRef }: Props) {
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let prev = performance.now();
    let p = -1;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const track = trackRef.current;
      const scene = sceneRef.current;
      if (!track || !scene) return;
      const dt = Math.min(now - prev, 64);
      prev = now;
      const r = track.getBoundingClientRect();
      const goal = clamp(-r.top / Math.max(1, r.height - height));
      // ease towards the scroll position, so wheel steps don't show
      p = p < 0 || Math.abs(goal - p) < 0.0002 ? goal : p + (goal - p) * (1 - Math.pow(0.88, dt / 16.67));
      const t = clamp((p - FADE[0]) / (FADE[1] - FADE[0]));
      const fade = t * t * (3 - 2 * t);
      scene.style.opacity = String(1 - fade);
      scene.style.visibility = fade >= 1 ? 'hidden' : '';
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [height]);

  const layer: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' };

  return (
    <>
      {/* grass over the original painted figure */}
      <svg style={layer} viewBox={`0 0 ${ART_W} ${ART_H}`} preserveAspectRatio="none">
        <defs>
          <filter id="lg-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
          <mask id="lg-left" maskUnits="userSpaceOnUse" x="500" y="590" width="190" height="180">
            <path d="M532 660 Q560 606 612 608 V752 H540 Q526 730 532 660 Z" fill="#fff" filter="url(#lg-soft)" />
          </mask>
          <mask id="lg-right" maskUnits="userSpaceOnUse" x="500" y="590" width="190" height="180">
            <path d="M596 606 Q628 608 640 656 L668 660 V712 L654 744 H596 Z" fill="#fff" filter="url(#lg-soft)" />
          </mask>
        </defs>
        <g mask="url(#lg-left)">
          <image href={cliffSrc} width={ART_W} height={ART_H} preserveAspectRatio="none" transform="translate(1252 0) scale(-1 1)" />
        </g>
        <g mask="url(#lg-right)">
          <image href={cliffSrc} width={ART_W} height={ART_H} preserveAspectRatio="none" transform="translate(-58 0)" />
        </g>
      </svg>
      <svg style={layer} viewBox={`0 0 ${ART_W} ${ART_H}`} preserveAspectRatio="none">
        <defs>
          <radialGradient id="lg-shadow">
            <stop offset="0" stopColor="#0a0b0c" stopOpacity=".6" />
            <stop offset="1" stopColor="#0a0b0c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="600" cy="737" rx="70" ry="11" fill="url(#lg-shadow)" />
        <image href={IMG + 'girl-sitting.webp'} x="537" y="597" width="122" height="144" />
      </svg>
    </>
  );
}
