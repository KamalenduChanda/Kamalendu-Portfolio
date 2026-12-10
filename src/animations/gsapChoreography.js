/**
 * gsapChoreography.js
 * Clean GSAP 3 + ScrollTrigger staggered entrances & subtle 3D card hover tilt.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initGsapChoreography() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.from('.hero-copy > *', {
    y: 16,
    opacity: 0,
    duration: 0.65,
    stagger: 0.07,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  gsap.from('#heroPortraitFrame', {
    scale: 0.96,
    y: 20,
    opacity: 0,
    duration: 0.75,
    delay: 0.1,
    ease: 'power3.out',
    clearProps: 'opacity,scale'
  });

  document.querySelectorAll('.bento-card, .showreel-box, .contact-form-panel').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true
      },
      y: 20,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });
  });

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn-lime, .btn-nav-cta').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.12;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
      });
      btn.addEventListener('pointerleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }
}
