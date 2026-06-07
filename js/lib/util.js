// util.js — small reusable helpers (timing, animation, formatting).

/**
 * debounce(fn, wait) — returns a debounced version of fn.
 * Uses a closure to remember the pending timer between calls.
 * Used by the blog search box so we don't re-render on every keystroke.
 */
export function debounce(fn, wait = 200) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/** "2026-05-28" → "2026.05.28" */
export function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * animateCount(node, to, duration) — count a number up from 0 to `to`
 * using requestAnimationFrame with an ease-out curve. (Mypage stats.)
 */
export function animateCount(node, to, duration = 900) {
  if (prefersReducedMotion()) {
    node.textContent = String(to);
    return;
  }
  const start = performance.now();
  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
    node.textContent = String(Math.round(eased * to));
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
