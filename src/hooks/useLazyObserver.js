/**
 * useLazyObserver.js
 * Lazy-loads heavy 3D WebGL viewports and Rive runtimes when scrolled near viewport.
 */

export function observeLazySection(element, onVisible, rootMargin = '320px 0px') {
  if (!element) return;
  if (!('IntersectionObserver' in window)) {
    onVisible();
    return;
  }

  let triggered = false;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        observer.unobserve(element);
        observer.disconnect();
        onVisible();
        break;
      }
    }
  }, { rootMargin });

  observer.observe(element);
}
