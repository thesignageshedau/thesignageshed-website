/**
 * Lightweight scroll-progress observer for pinned product story sections.
 * Dynamically imported on the client; skipped entirely under prefers-reduced-motion.
 */
export function attachScrollStory(
  el: HTMLElement,
  onProgress: (progress: number) => void,
): () => void {
  let rafId = 0;

  const update = () => {
    rafId = 0;
    const rect = el.getBoundingClientRect();
    const total = el.offsetHeight - window.innerHeight;
    if (total <= 0) {
      onProgress(0);
      return;
    }
    const raw = -rect.top / total;
    const clamped = Math.max(0, Math.min(1, raw));
    onProgress(clamped);
  };

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}
