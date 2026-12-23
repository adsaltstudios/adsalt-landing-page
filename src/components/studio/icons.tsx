export const ArrowIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M1.5 8.5 8.5 1.5M3 1.4l5.5.1.1 5.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UpArrowIcon = () => (
  <svg viewBox="0 0 15 18" fill="none" aria-hidden="true">
    <path d="M7.5 16.5v-15M1.5 7l6-5.5 6 5.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CloseIcon = () => (
  <svg viewBox="0 0 8 8" fill="none" aria-hidden="true">
    <path d="M7 .8.8 7M7 7 .8.8" stroke="currentColor" strokeLinecap="round" />
  </svg>
);
