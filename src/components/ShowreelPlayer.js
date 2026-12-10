/**
 * ShowreelPlayer.js
 * Dual-reel YouTube commercial showcase switcher + experience certificate modal trigger.
 */

import { YOUTUBE_CONFIG } from '../data/projects.js';
import { playSound } from '../hooks/useSoundFx.js';

export function initShowreelAndCert() {
  const iframe = document.getElementById('showreelIframe');
  const watchLink = document.getElementById('showreelWatchLink');
  const titleEl = document.getElementById('showreelTitle');
  const tabs = document.querySelectorAll('.reel-tab-btn');

  function loadVideo(videoId, label, url) {
    if (!videoId || !iframe) return;
    iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0`;
    if (titleEl && label) titleEl.textContent = label;
    if (watchLink) watchLink.href = url || `https://youtu.be/${videoId}`;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      playSound('switch');
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      loadVideo(tab.dataset.videoid, tab.dataset.title, tab.dataset.url);
    });
  });

  loadVideo(
    YOUTUBE_CONFIG.defaultVideoId,
    'Unimate & Balance — 3D Product Motion Reel • by KC_Din',
    'https://youtube.com/shorts/s3BlFzT4MIk?feature=share'
  );

  // Internship Certificate Lightbox (Signature & Stamp Privacy Masked)
  const certData = {
    title: 'MoreTasks Business Solution — Internship Certificate',
    image: 'assets/moretasks-certificate.jpg',
    gallery: [
      {
        url: 'assets/moretasks-certificate.jpg',
        label: 'Verified Certificate • Kamalendu Chanda • Graphic Design Intern (Dec 2024 – Feb 2025) • Signature & Stamp Privacy Masked'
      }
    ]
  };
  document.getElementById('viewCertBtn')?.addEventListener('click', () => window.openArtworkLightbox?.(certData, 0));
  document.getElementById('certPreviewBox')?.addEventListener('click', () => window.openArtworkLightbox?.(certData, 0));
}
