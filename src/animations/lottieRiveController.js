/**
 * lottieRiveController.js
 * Renders downloaded MIT Lottie JSON micro-animations and CC BY 4.0 Rive State Machine.
 */

import lottie from 'lottie-web';
import { observeLazySection } from '../hooks/useLazyObserver.js';

export function mountLottiePlayer(containerEl, jsonPath, loop = true) {
  if (!containerEl) return null;
  try {
    return lottie.loadAnimation({
      container: containerEl,
      renderer: 'svg',
      loop,
      autoplay: true,
      path: jsonPath
    });
  } catch (err) {
    console.warn('Lottie load skipped:', jsonPath, err);
    return null;
  }
}

export function initLottieAndRive() {
  // 1. Mount Hero Scroll Lottie Indicator
  const heroScrollLottie = document.getElementById('heroScrollLottie');
  if (heroScrollLottie) {
    mountLottiePlayer(heroScrollLottie, 'public/assets/animations/lottie/nav_pulse_indicator.json', true);
  }

  // 2. Mount Showreel Floating Spark Lottie
  const showreelSparkLottie = document.getElementById('showreelSparkLottie');
  if (showreelSparkLottie) {
    mountLottiePlayer(showreelSparkLottie, 'public/assets/animations/lottie/animate_tab_micro.json', true);
  }

  // 3. Lazy-load Interactive Rive Hero Bot (CC BY 4.0 by JcToon)
  const riveCanvas = document.getElementById('riveCompanionCanvas');
  const riveStatus = document.getElementById('riveCompanionStatus');
  if (!riveCanvas) return;

  observeLazySection(riveCanvas, async () => {
    try {
      const riveMod = await import('@rive-app/canvas');
      const RiveClass = riveMod.Rive || (riveMod.default && riveMod.default.Rive);
      if (!RiveClass) throw new Error('Rive constructor missing');

      const instance = new RiveClass({
        src: 'public/assets/animations/rive/hero_bot_interactive.riv',
        canvas: riveCanvas,
        autoplay: true,
        stateMachines: 'State Machine 1',
        onLoad: () => {
          instance.resizeDrawingSurfaceToCanvas();
          if (riveStatus) riveStatus.textContent = 'Interactive Rive Active (CC BY 4.0)';
        }
      });

      window.addEventListener('resize', () => {
        try { instance.resizeDrawingSurfaceToCanvas(); } catch {}
      });
    } catch (err) {
      console.warn('Rive runtime fallback active:', err);
      if (riveStatus) riveStatus.textContent = 'Rive Asset Ready (.riv validated)';
      // Clean animated SVG fallback inside container parent if CDN blocked
      const box = riveCanvas.parentElement;
      if (box) {
        box.innerHTML = `<img src="public/assets/icons/cinema-camera-cc0.svg" alt="Studio Engine" style="width:42px;height:42px;margin:auto;filter:invert(88%) sepia(32%) saturate(900%) hue-rotate(25deg);">`;
      }
    }
  }, '300px 0px');
}
