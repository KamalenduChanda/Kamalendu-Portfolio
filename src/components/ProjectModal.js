/**
 * ProjectModal.js
 * Case Study Deep-Dive modal with multi-artwork gallery, YouTube embed, pipeline breakdown,
 * and direct trigger into 100% Lightbox & Watermarked Download.
 */

import { PROJECTS_CONFIG, SOFTWARE_CONFIG } from '../data/projects.js';
import { playSound } from '../hooks/useSoundFx.js';
import { downloadWatermarkedImage } from './Lightbox.js';

export function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('projectModalContent');
  const closeBtn = document.getElementById('projectModalClose');
  if (!modal || !content) return;

  function openProject(projectId) {
    const project = PROJECTS_CONFIG.find(p => p.id === Number(projectId));
    if (!project) return;
    playSound('open');

    const badgesHtml = project.software.map(id => {
      const s = SOFTWARE_CONFIG.find(x => x.id === id) || { short: id.toUpperCase(), name: id, color: '#c7ff48' };
      return `
        <span class="skill-chip" style="border-color:${s.color}40;cursor:default;">
          <span class="skill-chip-badge" style="background:${s.color}">${s.short}</span>
          <span>${s.name}</span>
        </span>
      `;
    }).join('');

    const galleryHtml = project.gallery?.length
      ? `
        <div style="margin-top:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="font-size:0.9rem;color:var(--mint);font-family:var(--font-mono);">PRODUCTION ARTWORKS &amp; MODELS (${project.gallery.length})</strong>
            <span style="font-size:0.75rem;color:var(--text-muted);">Tap any frame for 100% zoom</span>
          </div>
          <div class="modal-gallery-grid">
            ${project.gallery.map((g, i) => `
              <div class="modal-gallery-card" data-gidx="${i}" role="button" tabindex="0">
                <img src="${g.url}" alt="${g.label}" loading="lazy">
                <div class="modal-gallery-cap">${g.label}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const videoHtml = project.youtubeId
      ? `
        <div class="reel-frame-wrap" style="margin:18px 0;max-height:380px;">
          <iframe src="https://www.youtube.com/embed/${project.youtubeId}?rel=0" title="${project.title}" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
        </div>
      `
      : '';

    content.innerHTML = `
      <div class="modal-hero-preview" id="modalHeroPreview">
        <img src="${project.image}" alt="${project.title}">
      </div>
      <div class="modal-content-pad">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">${badgesHtml}</div>
        <div class="card-category">${project.category} &bull; ${project.spec}</div>
        <h3 style="font-size:clamp(1.45rem,2.6vw,2rem);font-weight:800;margin:6px 0 12px;color:var(--text-primary);">${project.title}</h3>
        <p style="color:var(--text-secondary);font-size:0.95rem;line-height:1.65;">${project.desc}</p>

        ${videoHtml}
        ${galleryHtml}

        <div class="modal-pipeline-box">
          <strong style="font-family:var(--font-mono);font-size:0.78rem;color:var(--lime);text-transform:uppercase;">Technical Pipeline &amp; Execution</strong>
          <ul>
            ${project.pipeline.map(step => `<li>${step}</li>`).join('')}
          </ul>
          <p style="margin-top:12px;font-family:var(--font-mono);font-size:0.76rem;color:var(--mint);">Deliverables: ${project.deliverables}</p>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
          ${project.youtubeUrl ? `
            <a href="${project.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-lime">
              <img src="public/assets/icons/play.svg" alt="" class="icon-svg">
              <span>Watch on YouTube</span>
            </a>
          ` : ''}
          <button type="button" class="btn ${project.youtubeUrl ? 'btn-glass' : 'btn-lime'}" id="modalInspect100Btn">
            <img src="public/assets/icons/maximize-2.svg" alt="" class="icon-svg" style="filter:${project.youtubeUrl ? 'invert(1)' : 'none'}">
            <span>Inspect 100% Master Artworks</span>
          </button>
          <button type="button" class="btn btn-glass" id="modalWatermarkDlBtn">
            <img src="public/assets/icons/download.svg" alt="" class="icon-svg" style="filter:invert(1)">
            <span>Download (© KC_Din Preview)</span>
          </button>
        </div>
      </div>
    `;

    const preview = document.getElementById('modalHeroPreview');
    if (preview) preview.addEventListener('click', () => window.openArtworkLightbox?.(project, 0));

    const inspectBtn = document.getElementById('modalInspect100Btn');
    if (inspectBtn) inspectBtn.addEventListener('click', () => window.openArtworkLightbox?.(project, 0));

    const dlBtn = document.getElementById('modalWatermarkDlBtn');
    if (dlBtn) dlBtn.addEventListener('click', () => downloadWatermarkedImage(project.image, project.title));

    content.querySelectorAll('.modal-gallery-card').forEach(el => {
      el.addEventListener('click', () => {
        window.openArtworkLightbox?.(project, Number(el.dataset.gidx) || 0);
      });
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    const lb = document.getElementById('artworkLightbox');
    if (!lb || !lb.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      const lb = document.getElementById('artworkLightbox');
      if (!lb || !lb.classList.contains('open')) closeModal();
    }
  });

  window.openProjectModal = openProject;
  window.closeProjectModal = closeModal;
}
