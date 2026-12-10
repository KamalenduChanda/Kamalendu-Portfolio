/**
 * main.js
 * Clean, distraction-free entry point showcasing exclusively Kamalendu Chanda's work.
 */

import { initNavbar } from './components/Navbar.js';
import { initPortfolioScroll3D } from './scenes/PortfolioScroll3D.js';
import { initWorksGallery } from './components/WorksGallery.js';
import { initProjectModal } from './components/ProjectModal.js';
import { initLightbox } from './components/Lightbox.js';
import { initShowreelAndCert } from './components/ShowreelPlayer.js';
import { initPdfAndContactModals } from './components/PdfPasscodeModal.js';
import { initGsapChoreography } from './animations/gsapChoreography.js';
import { mountLottiePlayer } from './animations/lottieRiveController.js';

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioScroll3D();
  initNavbar();
  initWorksGallery();
  initProjectModal();
  initLightbox();
  initShowreelAndCert();
  initPdfAndContactModals();
  initGsapChoreography();

  const heroScrollLottie = document.getElementById('heroScrollLottie');
  if (heroScrollLottie) {
    mountLottiePlayer(heroScrollLottie, 'public/assets/animations/lottie/nav_pulse_indicator.json', true);
  }

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
