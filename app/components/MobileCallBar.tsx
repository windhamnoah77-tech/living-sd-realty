import Link from "next/link";

/** Call bar pinned to the bottom of the screen on phones and small tablets only. */
export default function MobileCallBar() {
  return (
    <>
      {/* Spacer so the bar never covers the footer */}
      <div className="h-20 md:hidden" aria-hidden="true" />
      <div
        className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200/80 bg-white/95 backdrop-blur md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="container flex gap-3 py-3">
          <a
            href="tel:+17073056499"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-gold bg-gold px-4 py-3 text-sm font-medium text-black transition hover:bg-gold-dark hover:border-gold-dark"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.19a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
            </svg>
            Call Noah
          </a>
          <Link
            href="/contact"
            className="flex-1 inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 transition hover:border-black"
          >
            Free Home Value
          </Link>
        </div>
      </div>
    </>
  );
}
