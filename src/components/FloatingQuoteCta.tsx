import { useEffect, useState } from "react";
import { quoteHref } from "../data/quoteProducts";

/**
 * Floating pill CTA that appears cleanly after scrolling past the hero.
 * Compact right-aligned pill on mobile and desktop so it never obscures full-width content.
 */
export default function FloatingQuoteCta({ slug, hideOnMobile = false }: { slug?: string; hideOnMobile?: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-30 pb-[env(safe-area-inset-bottom)] transition-all duration-300 ${
        hideOnMobile ? "hidden md:block" : ""
      } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <a
        href={quoteHref(slug)}
        data-track="quote-floating"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#0071e3]/95 px-5 py-2.5 text-sm font-medium text-white shadow-[0_12px_32px_-8px_rgba(0,113,227,0.75)] backdrop-blur-xl transition-all hover:bg-[#0077ed] active:scale-[0.97]"
      >
        <span>Get a quote</span>
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </a>
    </div>
  );
}
