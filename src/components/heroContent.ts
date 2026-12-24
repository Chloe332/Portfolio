// Text and links shared by the intro and every hero style.
const RESUME_CACHE_BUST = '2026-11-08'; // keep in sync with About.tsx

export const heroBio =
  'Software engineering student at the University of Waterloo, working on robotics, ML and backend systems. Currently a robotics software engineer at Mara in San Francisco.';

export const heroLinks = [
  { label: 'GitHub', href: 'https://github.com/Chloe332' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chloehallaert/' },
  { label: 'Resume (PDF)', href: `${import.meta.env.BASE_URL}images/resume/Chloe_Hallaert_Resume.pdf?v=${RESUME_CACHE_BUST}` },
];
