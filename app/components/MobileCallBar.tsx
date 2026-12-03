/** Small round call button floating in the bottom-right corner on phones and small tablets only. */
export default function MobileCallBar() {
  return (
    <a
      href="tel:+17073056499"
      aria-label="Call Noah at (707) 305-6499"
      className="fixed right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-gold text-black shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition hover:bg-gold-dark hover:border-gold-dark md:hidden"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.19a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
      </svg>
    </a>
  );
}
