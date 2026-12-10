/**
 * WorksGallery.js
 * Renders Kamalendu's 15 real projects with:
 *  - Software filter pills (All 15, Ae, Pr, Ps, Ai, Generative AI)
 *  - Organized Discipline Grid Mode AND Sidewise Filmstrip Slider Mode (Wheel/Drag/Arrows + Index Counter)
 *  - Zero overlapping chrome and clean top-right 100% Quick Zoom trigger.
 */

import { PROJECTS_CONFIG, SOFTWARE_CONFIG, DISCIPLINES } from '../data/projects.js';
import { playSound } from '../hooks/useSoundFx.js';

export function initWorksGallery() {
  const stage = document.getElementById('worksStage');
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const modeBtns = document.querySelectorAll('.view-mode-btn[data-mode]');
  const sliderBar = document.getElementById('sliderNavBar');
  const prevBtn = document.getElementById('sliderPrevBtn');
  const nextBtn = document.getElementById('sliderNextBtn');
  const readoutEl = document.getElementById('sliderReadout');
  const fillEl = document.getElementById('sliderProgressFill');

  if (!stage) return;

  let currentFilter = 'all';
  let currentMode = 'slider'; // Default sidewise slider as requested; instant switch to Organized Grid

  // Update dynamic filter counts
  const counts = { all: PROJECTS_CONFIG.length, ae: 0, pr: 0, ps: 0, ai: 0, genai: 0 };
  PROJECTS_CONFIG.forEach(p => p.software.forEach(s => { counts[s] = (counts[s] || 0) + 1; }));
  Object.entries(counts).forEach(([k, val]) => {
    const el = document.querySelector(`[data-count-for="${k}"]`);
    if (el) el.textContent = String(val);
  });

  function buildCardHtml(project, idxInView, totalInView) {
    const badges = project.software.map(softId => {
      const s = SOFTWARE_CONFIG.find(x => x.id === softId);
      const color = s ? s.color : '#c7ff48';
      const short = s ? s.short : softId.toUpperCase();
      return `<span class="project-badge" style="color:${color};">${short}</span>`;
    }).join('');

    const videoTag = project.youtubeId
      ? `<span class="project-badge project-badge-video">▶ 4K Video Reel</span>`
      : '';

    return `
      <article class="project-card" data-id="${project.id}">
        <div class="project-thumb-wrap">
          <img src="${project.thumb}" alt="${project.title}" class="project-thumb-img" loading="lazy">
          <div class="project-top-overlay">
            <div class="project-badges">${videoTag}${badges}</div>
            <button type="button" class="card-zoom-pill" data-zoom-id="${project.id}" title="Inspect 100% Master Artwork">
              <span>🔍 100%</span>
            </button>
          </div>
          <span class="project-index-chip">${String(idxInView + 1).padStart(2, '0')} / ${String(totalInView).padStart(2, '0')}</span>
        </div>
        <div class="project-body">
          <div>
            <div class="card-category">${project.subtitle}</div>
            <h3 class="card-title">${project.title}</h3>
            <p class="card-desc">${project.desc}</p>
          </div>
          <div class="card-footer-row">
            <span>${project.youtubeId ? 'Watch Reel & Case Study' : 'View Case Study'}</span>
            <span>↗</span>
          </div>
        </div>
      </article>
    `;
  }

  function updateSliderMetrics(filteredList) {
    if (!readoutEl || !fillEl || currentMode !== 'slider') return;
    const total = filteredList.length || 1;
    const cards = stage.querySelectorAll('.project-card');
    if (!cards.length) return;
    const cardW = cards[0].offsetWidth + 20;
    const activeIdx = Math.min(total - 1, Math.max(0, Math.round(stage.scrollLeft / cardW)));
    readoutEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    const maxScroll = Math.max(1, stage.scrollWidth - stage.clientWidth);
    const pct = Math.max(12, Math.min(100, ((stage.scrollLeft / maxScroll) * 88) + 12));
    fillEl.style.width = `${pct.toFixed(0)}%`;
  }

  function render() {
    const filtered = PROJECTS_CONFIG.filter(p => currentFilter === 'all' || p.software.includes(currentFilter));

    stage.classList.remove('mode-slider', 'mode-grid');
    stage.classList.add(currentMode === 'slider' ? 'mode-slider' : 'mode-grid');

    if (sliderBar) {
      sliderBar.dataset.mode = currentMode;
      const hint = document.getElementById('sliderHintPill');
      if (hint) {
        hint.textContent = currentMode === 'slider'
          ? 'Scroll Wheel or Drag to Slide Sideways'
          : `Showing ${filtered.length} Organized Works Across Disciplines`;
      }
    }

    if (currentMode === 'slider') {
      stage.innerHTML = filtered.map((p, i) => buildCardHtml(p, i, filtered.length)).join('');
      stage.scrollLeft = 0;
      requestAnimationFrame(() => updateSliderMetrics(filtered));
    } else {
      // Group cleanly by discipline (Motion first -> Brand Identity -> Packaging -> Photoshop Posters)
      const sectionsHtml = DISCIPLINES.map(disc => {
        const items = filtered.filter(p => p.discipline === disc.id);
        if (!items.length) return '';
        return `
          <div class="discipline-group-block">
            <div class="discipline-divider">
              <div class="discipline-title">
                <img src="${disc.icon}" alt="" class="icon-svg" style="filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);">
                <span>${disc.label}</span>
              </div>
              <span class="nav-pill-count">${items.length} Works</span>
            </div>
            <div class="discipline-grid">
              ${items.map((p, i) => buildCardHtml(p, i, items.length)).join('')}
            </div>
          </div>
        `;
      }).join('');
      stage.innerHTML = sectionsHtml;
      if (readoutEl) readoutEl.textContent = `${String(filtered.length).padStart(2, '0')} / ${PROJECTS_CONFIG.length}`;
      if (fillEl) fillEl.style.width = '100%';
    }

    // Bind card click & zoom pill events cleanly
    stage.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (window._justSlid) return;
        const zoomTarget = e.target.closest('.card-zoom-pill');
        const id = Number(card.dataset.id);
        const proj = PROJECTS_CONFIG.find(x => x.id === id);
        if (!proj) return;

        if (zoomTarget) {
          e.stopPropagation();
          window.openArtworkLightbox?.(proj, 0);
        } else {
          window.openProjectModal?.(id);
        }
      });
    });
  }

  // Filter Pills
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('switch');
      currentFilter = btn.dataset.filter || 'all';
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // Quick Filter Links from Hero Skill Chips
  document.querySelectorAll('[data-jump-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.jumpFilter || 'all';
      playSound('switch');
      currentFilter = f;
      filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === f));
      render();
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Slider vs Discipline Grid Mode Switcher
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('click');
      currentMode = btn.dataset.mode === 'grid' ? 'grid' : 'slider';
      modeBtns.forEach(b => b.classList.toggle('active', b === btn));
      if (prevBtn) prevBtn.style.display = currentMode === 'slider' ? 'inline-flex' : 'none';
      if (nextBtn) nextBtn.style.display = currentMode === 'slider' ? 'inline-flex' : 'none';
      render();
    });
  });

  // Mousewheel Horizontal Scrolling + Drag-to-Slide
  stage.addEventListener('wheel', (e) => {
    if (currentMode !== 'slider') return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const atStart = stage.scrollLeft <= 2 && e.deltaY < 0;
      const atEnd = stage.scrollLeft + stage.clientWidth >= stage.scrollWidth - 2 && e.deltaY > 0;
      if (!atStart && !atEnd) {
        e.preventDefault();
        stage.scrollLeft += e.deltaY * 1.15;
      }
    }
  }, { passive: false });

  stage.addEventListener('scroll', () => {
    const filtered = PROJECTS_CONFIG.filter(p => currentFilter === 'all' || p.software.includes(currentFilter));
    updateSliderMetrics(filtered);
  }, { passive: true });

  let isDown = false;
  let startX = 0;
  let startScroll = 0;
  stage.addEventListener('mousedown', (e) => {
    if (currentMode !== 'slider') return;
    isDown = true;
    window._justSlid = false;
    startX = e.pageX;
    startScroll = stage.scrollLeft;
  });
  window.addEventListener('mouseup', () => {
    isDown = false;
    setTimeout(() => { window._justSlid = false; }, 60);
  });
  stage.addEventListener('mousemove', (e) => {
    if (!isDown || currentMode !== 'slider') return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) window._justSlid = true;
    stage.scrollLeft = startScroll - dx * 1.2;
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      playSound('click');
      stage.scrollBy({ left: -440, behavior: 'smooth' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      playSound('click');
      stage.scrollBy({ left: 440, behavior: 'smooth' });
    });
  }

  render();
}
