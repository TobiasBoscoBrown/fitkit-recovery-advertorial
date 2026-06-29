type P = { className?: string };
const base = "stroke-teal-dark";

export const IconBolt = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);
export const IconMuscle = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
    <path d="M4 20c0-5 2-7 5-8m0 0c-2-1-2-4 0-5s4 0 5 2m-5 3c3 1 5 0 7-2m4 10c0-6-3-9-6-11" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconClock = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
    <path d="M12 7v5l3 2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconLeaf = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
    <path d="M5 19c0-8 6-13 14-13 0 8-5 14-13 14m-1-1l9-9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconHeart = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
    <path d="M12 20s-7-4.5-9-9c-1.3-3 .5-6 3.3-6 1.9 0 3 1 3.7 2 .7-1 1.8-2 3.7-2 2.8 0 4.6 3 3.3 6-2 4.5-9 9-9 9z" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);
export const IconCheck = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconTruck = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M2 7h11v9H2zM13 10h4l3 3v3h-7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="6" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
