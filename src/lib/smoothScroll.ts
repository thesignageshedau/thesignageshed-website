import { useEffect } from "react";

/**
 * Lazy-loads Lenis smooth scrolling when the user has not requested reduced motion.
 * Cleans up cleanly on unmount or media query change.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;
    let cancelled = false;
    let destroyLenis: (() => void) | null = null;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled || mq.matches) return;
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      const raf = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      destroyLenis = () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
      };
    }).catch(() => {});

    const onReduceChange = (e: MediaQueryListEvent) => {
      if (e.matches && destroyLenis) {
        destroyLenis();
        destroyLenis = null;
      }
    };
    mq.addEventListener("change", onReduceChange);

    return () => {
      cancelled = true;
      mq.removeEventListener("change", onReduceChange);
      if (destroyLenis) destroyLenis();
    };
  }, []);
}
