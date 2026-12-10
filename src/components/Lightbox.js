/**
 * Lightbox.js
 * Fullscreen 100% scale zoom viewer + dynamic canvas watermarked JPEG download.
 */

import { showToast } from './Toast.js';
import { playSound } from '../hooks/useSoundFx.js';

export function downloadWatermarkedImage(imageUrl, artworkTitle) {
  if (!imageUrl) return;
  if (imageUrl.toLowerCase().endsWith('.pdf')) {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `${(artworkTitle || 'Credential').replace(/[^a-z0-9_-]/gi, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Document Exported', 'Saved official PDF document.');
    return;
  }

  showToast('Applying Watermark...', 'Generating official © KC_Din watermarked artwork export...');
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const scale = Math.max(1, Math.min(w, h) / 1000);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-26 * Math.PI / 180);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 8 * scale;
      ctx.font = `800 ${Math.round(42 * scale)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillText('KC_DIN • KAMALENDU CHANDA', 0, -16 * scale);
      ctx.font = `700 ${Math.round(16 * scale)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(199,255,72,0.32)';
      ctx.fillText('OFFICIAL PORTFOLIO PREVIEW • © KC_DIN', 0, 22 * scale);
      ctx.restore();

      canvas.toBlob((blob) => {
        if (!blob) throw new Error('Blob failed');
        const url = URL.createObjectURL(blob);
        const slug = (artworkTitle || 'artwork').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const a = document.createElement('a');
        a.href = url;
        a.download = `${slug}-watermarked-KC_Din.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        showToast('Download Complete', `Saved ${slug}-watermarked-KC_Din.jpg`);
      }, 'image/jpeg', 0.94);
    } catch {
      const a = document.createElement('a');
      a.href = imageUrl;
      a.download = 'KC_Din-Artwork.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };
  img.src = imageUrl;
}

export function initLightbox() {
  const overlay = document.getElementById('artworkLightbox');
  const stage = document.getElementById('lightboxStage');
  const imgEl = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const captionEl = document.getElementById('lightboxCaption');
  const counterEl = document.getElementById('lightboxCounter');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const zoomBtn = document.getElementById('lightboxZoomBtn');
  const closeBtn = document.getElementById('lightboxCloseBtn');
  const dlBtn = document.getElementById('lightboxWatermarkBtn');

  if (!overlay || !imgEl) return;

  let currentProject = null;
  let items = [];
  let idx = 0;
  let zoomed = false;

  function setZoom(z) {
    zoomed = Boolean(z);
    imgEl.classList.toggle('zoomed-100', zoomed);
    if (zoomBtn) zoomBtn.textContent = zoomed ? 'Fit Screen' : '100% Scale';
  }

  function render() {
    if (!items.length) return;
    const item = items[idx];
    setZoom(false);
    imgEl.src = item.url;
    imgEl.alt = item.label || 'Artwork';
    if (titleEl) titleEl.textContent = currentProject ? currentProject.title : 'Artwork Inspector';
    if (captionEl) captionEl.textContent = item.label || '';
    if (counterEl) counterEl.textContent = `${idx + 1} / ${items.length}`;
    if (prevBtn) prevBtn.style.display = items.length > 1 ? 'grid' : 'none';
    if (nextBtn) nextBtn.style.display = items.length > 1 ? 'grid' : 'none';
    if (dlBtn) {
      dlBtn.onclick = () => downloadWatermarkedImage(item.url, currentProject?.title || 'KC_Din');
    }
  }

  function openLightbox(project, initialIndex = 0) {
    if (!project) return;
    currentProject = project;
    items = [];
    if (Array.isArray(project.gallery) && project.gallery.length) {
      items = project.gallery.map(g => ({ url: g.url, label: g.label || project.title }));
    } else if (project.image) {
      items = [{ url: project.image, label: project.title }];
    }
    idx = Math.max(0, Math.min(initialIndex, items.length - 1));
    render();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    playSound('open');
  }

  function closeLightbox() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    setZoom(false);
    const modal = document.getElementById('projectModal');
    if (!modal || !modal.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); idx = (idx - 1 + items.length) % items.length; render(); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); idx = (idx + 1) % items.length; render(); });
  if (zoomBtn) zoomBtn.addEventListener('click', () => setZoom(!zoomed));
  imgEl.addEventListener('click', (e) => { e.stopPropagation(); setZoom(!zoomed); });
  if (stage) {
    stage.addEventListener('click', (e) => {
      if (e.target === stage) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft' && items.length > 1) { idx = (idx - 1 + items.length) % items.length; render(); }
    else if (e.key === 'ArrowRight' && items.length > 1) { idx = (idx + 1) % items.length; render(); }
  });

  window.openArtworkLightbox = openLightbox;
  window.downloadWatermarkedImage = downloadWatermarkedImage;
}
