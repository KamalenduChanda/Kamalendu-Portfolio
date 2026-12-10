/**
 * Navbar.js
 * Sticky capsule state, mobile menu drawer toggle, audio SFX toggle & dynamic manifest counter.
 */

import { isSoundEnabled, toggleSound, playSound } from '../hooks/useSoundFx.js';
import { showToast } from './Toast.js';
import { subscribeManifest } from '../hooks/useAssetManifest.js';

export function initNavbar() {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const soundToggleBtn = document.getElementById('navSoundToggleBtn');
  const navAssetCount = document.getElementById('navAssetCount');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      playSound('open');
    });

    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  if (soundToggleBtn) {
    const updateIcon = () => {
      const active = isSoundEnabled();
      const img = soundToggleBtn.querySelector('img');
      if (img) {
        img.src = active ? 'public/assets/icons/volume-2.svg' : 'public/assets/icons/volume-x.svg';
      }
      soundToggleBtn.title = active ? 'UI SFX Enabled (CC0 Kenney) — Click to Mute' : 'Enable Subtle UI SFX (CC0 Kenney)';
      soundToggleBtn.style.borderColor = active ? 'var(--lime)' : '';
    };
    updateIcon();
    soundToggleBtn.addEventListener('click', () => {
      const active = toggleSound();
      updateIcon();
      showToast(active ? 'Studio Audio Active' : 'Studio Audio Muted', active ? 'Kenney CC0 interface SFX enabled.' : 'Interface SFX muted.');
    });
  }

  if (navAssetCount) {
    subscribeManifest((list) => {
      navAssetCount.textContent = String(list.length);
    });
  }
}
