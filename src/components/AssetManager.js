/**
 * AssetManager.js
 * Complete Local Asset Management Dashboard (Section 7 Specification).
 * Renders live previews, file sizes, sources, licenses, usage status,
 * Replace / Remove controls, Manual Add modal, Reset & JSON Export.
 */

import {
  loadManifest,
  getAssetsSnapshot,
  subscribeManifest,
  replaceAsset,
  removeAsset,
  addManualAsset,
  resetManifestOverrides,
  formatBytes
} from '../hooks/useAssetManifest.js';
import { mountLottiePlayer } from '../animations/lottieRiveController.js';
import { previewAudioFile, playSound } from '../hooks/useSoundFx.js';
import { showToast } from './Toast.js';

function getFilterGroup(category = '') {
  const c = category.toLowerCase();
  if (c.includes('3d')) return 'models';
  if (c.includes('hdri') || c.includes('pbr') || c.includes('texture')) return 'textures';
  if (c.includes('lottie') || c.includes('rive')) return 'animations';
  if (c.includes('font')) return 'fonts';
  if (c.includes('icon')) return 'icons';
  if (c.includes('audio')) return 'audio';
  return 'images';
}

function getModelKeyForStudio(assetId) {
  if (assetId.includes('camera')) return 'camera';
  if (assetId.includes('lamp')) return 'lamp';
  if (assetId.includes('laptop')) return 'laptop';
  if (assetId.includes('desk') || assetId.includes('monitor')) return 'desk';
  if (assetId.includes('character')) return 'character';
  return null;
}

export function initAssetManager(rootContainerId = 'assetManagerRoot') {
  const root = document.getElementById(rootContainerId);
  if (!root) return;

  let activeCat = 'all';
  let searchQuery = '';
  let activeAudioClip = null;

  // Build shell HTML cleanly once
  root.innerHTML = `
    <div class="asset-manager-header">
      <div>
        <div class="section-eyebrow">AUTONOMOUS ASSET PIPELINE &bull; INVENTORY LEDGER</div>
        <h2 class="section-heading">Asset <em>Manager</em> Studio</h2>
        <p class="section-lead">Inspect every downloaded CC0, MIT, ISC, OFL &amp; CC BY 3D model, HDRI, PBR texture, Lottie/Rive file, font, icon, and audio clip—or manually add and swap assets live.</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn btn-lime btn-sm" id="amAddAssetBtn">
          <img src="public/assets/icons/upload.svg" alt="" class="icon-svg">
          <span>+ Manually Add Asset</span>
        </button>
        <button type="button" class="btn btn-glass btn-sm" id="amExportManifestBtn">
          <img src="public/assets/icons/download.svg" alt="" class="icon-svg" style="filter:invert(1)">
          <span>Export manifest.json</span>
        </button>
        <button type="button" class="btn btn-outline btn-sm" id="amResetBtn">
          <img src="public/assets/icons/refresh-cw.svg" alt="" class="icon-svg" style="filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg)">
          <span>Reset Defaults</span>
        </button>
      </div>
    </div>

    <div class="asset-kpi-strip" id="amKpiStrip"></div>

    <div class="asset-toolbar">
      <div class="filter-pills-row" id="amFilterPills">
        <button type="button" class="filter-btn active" data-amcat="all">All Assets</button>
        <button type="button" class="filter-btn" data-amcat="models">3D Models</button>
        <button type="button" class="filter-btn" data-amcat="textures">HDRI &amp; PBR</button>
        <button type="button" class="filter-btn" data-amcat="animations">Lottie &amp; Rive</button>
        <button type="button" class="filter-btn" data-amcat="fonts">Fonts</button>
        <button type="button" class="filter-btn" data-amcat="icons">Icons</button>
        <button type="button" class="filter-btn" data-amcat="images">Images &amp; WebP</button>
        <button type="button" class="filter-btn" data-amcat="audio">Audio</button>
      </div>
      <input type="search" id="amSearchInput" class="asset-search-input" placeholder="Search asset name, source, license..." aria-label="Search assets">
    </div>

    <div class="asset-cards-grid" id="amCardsGrid">
      <div style="color:var(--text-muted);font-family:var(--font-mono);font-size:0.85rem;">Loading verified asset manifest...</div>
    </div>

    <!-- Replace Asset Hidden Input -->
    <input type="file" id="amReplaceFileInput" class="sr-only">

    <!-- Manual Add Asset Modal -->
    <div class="modal-backdrop" id="amAddModal" aria-hidden="true">
      <div class="modal-dialog modal-dialog--narrow">
        <button type="button" class="modal-close-btn" id="amAddCloseBtn" aria-label="Close Add Asset modal">✕</button>
        <div class="section-eyebrow" style="margin-bottom:8px;">CUSTOM ASSET IMPORT</div>
        <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:14px;">Manually Add Local or Remote Asset</h3>
        <form id="amAddForm">
          <div class="field-group">
            <label for="amFileDrop">Upload Local File (Optional — reads real size &amp; preview)</label>
            <input type="file" id="amFileDrop" class="field-input">
          </div>
          <div class="form-grid-row">
            <div class="field-group">
              <label for="amInputName">Asset Name *</label>
              <input type="text" id="amInputName" class="field-input" placeholder="e.g. Custom Studio Prop" required>
            </div>
            <div class="field-group">
              <label for="amInputType">Category *</label>
              <select id="amInputType" class="field-input">
                <option value="3D Model (GLB)">3D Model (GLB/glTF)</option>
                <option value="PBR Texture (WebP)">PBR Texture</option>
                <option value="HDRI Environment (.hdr)">HDRI Environment</option>
                <option value="Lottie Animation (JSON)">Lottie / Rive Animation</option>
                <option value="Font (WOFF2)">Font</option>
                <option value="Vector Icon (SVG)">Vector Icon (SVG)</option>
                <option value="Portfolio Artwork (WebP)" selected>Image / Artwork</option>
                <option value="Audio (OGG Vorbis)">Audio Clip</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label for="amInputUrl">Asset Path or URL *</label>
            <input type="text" id="amInputUrl" class="field-input" placeholder="public/assets/images/... or https://..." required>
          </div>
          <div class="form-grid-row">
            <div class="field-group">
              <label for="amInputSource">Source Website</label>
              <input type="text" id="amInputSource" class="field-input" value="Manual Local Upload">
            </div>
            <div class="field-group">
              <label for="amInputLicense">License</label>
              <input type="text" id="amInputLicense" class="field-input" value="CC0 1.0 Public Domain">
            </div>
          </div>
          <div class="field-group">
            <label for="amInputUsage">Project Usage Status</label>
            <input type="text" id="amInputUsage" class="field-input" value="Custom Asset Registered in Local Manifest">
          </div>
          <button type="submit" class="btn btn-lime" style="width:100%;margin-top:6px;">Save to Asset Manager</button>
        </form>
      </div>
    </div>
  `;

  const kpiEl = document.getElementById('amKpiStrip');
  const gridEl = document.getElementById('amCardsGrid');
  const searchEl = document.getElementById('amSearchInput');
  const replaceFileInput = document.getElementById('amReplaceFileInput');
  let pendingReplaceId = null;

  function renderPreviewStage(asset, idx) {
    const grp = getFilterGroup(asset.category);
    const src = asset.previewDataUrl || asset.localPath;

    if (grp === 'images' || (grp === 'textures' && !asset.category.includes('HDRI'))) {
      return `<img src="${src}" alt="${asset.name}" loading="lazy">`;
    }
    if (grp === 'textures' && asset.category.includes('HDRI')) {
      return `
        <div style="text-align:center;">
          <div style="width:68px;height:68px;border-radius:50%;margin:0 auto 8px;background:radial-gradient(circle at 30% 30%, #c7ff48, #195f44 55%, #050a07 92%);border:1px solid var(--border-lime);box-shadow:0 0 24px rgba(199,255,72,0.28);"></div>
          <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--mint);">32-bit Radiance IBL (.hdr)</span>
        </div>
      `;
    }
    if (grp === 'models') {
      const studioKey = getModelKeyForStudio(asset.id);
      return `
        <div style="text-align:center;">
          <img src="public/assets/icons/geometry-cube-cc0.svg" alt="3D Model" class="asset-preview-icon" style="margin:0 auto 8px;filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);">
          ${studioKey ? `<button type="button" class="btn btn-outline btn-sm" data-inspect-3d="${studioKey}" style="padding:3px 9px;font-size:0.68rem;">Open in 3D Viewport ↗</button>` : '<span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--mint);">3D Mesh Binary</span>'}
        </div>
      `;
    }
    if (grp === 'animations') {
      if (asset.localPath.endsWith('.json')) {
        return `<div class="am-lottie-slot" data-lottie-src="${asset.localPath}" style="width:76px;height:76px;filter:invert(82%) sepia(50%) saturate(750%) hue-rotate(30deg);"></div>`;
      }
      return `
        <div style="text-align:center;">
          <img src="public/assets/icons/sparkles.svg" alt="Rive" class="asset-preview-icon" style="margin:0 auto 6px;filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);">
          <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--lime);">Rive State Machine (.riv)</span>
        </div>
      `;
    }
    if (grp === 'fonts') {
      const isMono = asset.name.toLowerCase().includes('mono');
      const isSerif = asset.name.toLowerCase().includes('serif');
      const ff = isMono ? 'var(--font-mono)' : isSerif ? 'var(--font-serif)' : 'var(--font-sans)';
      const fs = isSerif ? 'italic' : 'normal';
      return `
        <div style="text-align:center;">
          <div style="font-family:${ff};font-style:${fs};font-size:2.3rem;font-weight:700;color:var(--lime);line-height:1;">Aa Bb 01</div>
          <span style="font-family:var(--font-mono);font-size:0.66rem;color:var(--text-muted);">${asset.localPath.split('/').pop()}</span>
        </div>
      `;
    }
    if (grp === 'icons') {
      return `<img src="${src}" alt="${asset.name}" class="asset-preview-icon" style="filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);">`;
    }
    if (grp === 'audio') {
      return `
        <button type="button" class="btn btn-glass btn-sm" data-play-audio="${src}">
          <img src="public/assets/icons/play.svg" alt="" class="icon-svg" style="filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);">
          <span>Audition SFX</span>
        </button>
      `;
    }
    return `<span style="font-family:var(--font-mono);font-size:0.75rem;">${asset.category}</span>`;
  }

  function renderAssets(assets) {
    const totalBytes = assets.reduce((sum, a) => sum + (Number(a.sizeBytes) || 0), 0);
    const modelsCount = assets.filter(a => getFilterGroup(a.category) === 'models' || getFilterGroup(a.category) === 'textures').length;
    const animCount = assets.filter(a => getFilterGroup(a.category) === 'animations' || getFilterGroup(a.category) === 'audio').length;
    const cc0Count = assets.filter(a => (a.license || '').includes('CC0')).length;

    if (kpiEl) {
      kpiEl.innerHTML = `
        <div class="asset-kpi-card"><div class="asset-kpi-num">${assets.length}</div><div class="asset-kpi-label">Managed Project Assets</div></div>
        <div class="asset-kpi-card"><div class="asset-kpi-num">${modelsCount}</div><div class="asset-kpi-label">3D Models, HDRIs &amp; PBR Maps</div></div>
        <div class="asset-kpi-card"><div class="asset-kpi-num">${animCount}</div><div class="asset-kpi-label">Lottie, Rive &amp; Audio SFX</div></div>
        <div class="asset-kpi-card"><div class="asset-kpi-num">${cc0Count}</div><div class="asset-kpi-label">CC0 Public Domain Assets</div></div>
        <div class="asset-kpi-card"><div class="asset-kpi-num">${formatBytes(totalBytes)}</div><div class="asset-kpi-label">Optimized Total Footprint</div></div>
      `;
    }

    const q = searchQuery.trim().toLowerCase();
    const filtered = assets.filter(a => {
      const grp = getFilterGroup(a.category);
      const matchCat = activeCat === 'all' || grp === activeCat;
      const matchQ = !q || [a.name, a.category, a.sourceWebsite, a.license, a.localPath, a.usage]
        .some(val => (val || '').toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    if (!gridEl) return;
    if (!filtered.length) {
      gridEl.innerHTML = `<div style="grid-column:1/-1;padding:36px;text-align:center;color:var(--text-muted);border:1px dashed var(--border-subtle);border-radius:var(--radius-md);">No matching assets found for filter "${activeCat}".</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map((asset, i) => `
      <div class="asset-card" data-asset-id="${asset.id}">
        <div class="asset-preview-stage">
          <span class="asset-type-corner">${asset.category}</span>
          <span class="asset-license-corner">${asset.license}</span>
          ${renderPreviewStage(asset, i)}
        </div>
        <div class="asset-card-body">
          <div class="asset-card-title">${asset.name}</div>
          <div class="asset-meta-table">
            <span class="asset-meta-k">Size:</span><span>${formatBytes(asset.sizeBytes)}</span>
            <span class="asset-meta-k">Source:</span><a href="${asset.sourceUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--lime);text-decoration:underline;">${asset.sourceWebsite} ↗</a>
            <span class="asset-meta-k">Creator:</span><span>${asset.creator || 'Verified'}</span>
            <span class="asset-meta-k">Status:</span><span>${asset.status}</span>
            <span class="asset-meta-k">Usage:</span><span>${asset.usage}</span>
          </div>
        </div>
        <div class="asset-card-actions">
          <button type="button" class="btn btn-glass btn-sm" style="flex:1;" data-replace-id="${asset.id}">
            <img src="public/assets/icons/refresh-cw.svg" alt="" class="icon-svg" style="width:13px;height:13px;filter:invert(1)">
            <span>Replace</span>
          </button>
          <button type="button" class="btn btn-outline btn-sm" data-remove-id="${asset.id}" title="Remove asset from manifest" style="border-color:rgba(255,100,100,0.35);color:#ff9494;">
            <img src="public/assets/icons/trash.svg" alt="Remove" class="icon-svg" style="width:13px;height:13px;filter:invert(75%) sepia(55%) saturate(800%) hue-rotate(310deg)">
          </button>
        </div>
      </div>
    `).join('');

    // Hydrate mini Lottie previews inside cards
    gridEl.querySelectorAll('.am-lottie-slot').forEach(slot => {
      mountLottiePlayer(slot, slot.dataset.lottieSrc, true);
    });

    // Audio Preview buttons
    gridEl.querySelectorAll('[data-play-audio]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (activeAudioClip) { activeAudioClip.pause(); }
        activeAudioClip = previewAudioFile(btn.dataset.playAudio);
      });
    });

    // Inspect in 3D Studio jump buttons
    gridEl.querySelectorAll('[data-inspect-3d]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.focusStudio3DModel) {
          window.focusStudio3DModel(btn.dataset.inspect3d);
        } else {
          window.location.href = 'index.html#studio-3d';
        }
      });
    });

    // Replace action
    gridEl.querySelectorAll('[data-replace-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        pendingReplaceId = btn.dataset.replaceId;
        replaceFileInput?.click();
      });
    });

    // Remove action
    gridEl.querySelectorAll('[data-remove-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSound('click');
        removeAsset(btn.dataset.removeId);
        showToast('Asset Removed', 'Removed from active dashboard. Use "Reset Defaults" anytime to restore.');
      });
    });
  }

  replaceFileInput?.addEventListener('change', () => {
    const file = replaceFileInput.files?.[0];
    if (!file || !pendingReplaceId) return;
    const patch = {
      name: `${file.name} (Replaced)`,
      sizeBytes: file.size,
      localPath: `custom/replaced/${file.name}`,
      status: 'Replaced Locally by User'
    };
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        replaceAsset(pendingReplaceId, { ...patch, previewDataUrl: reader.result });
        showToast('Asset Replaced', `${file.name} (${formatBytes(file.size)}) applied cleanly.`);
      };
      reader.readAsDataURL(file);
    } else {
      replaceAsset(pendingReplaceId, patch);
      showToast('Asset Replaced', `${file.name} (${formatBytes(file.size)}) applied.`);
    }
    replaceFileInput.value = '';
  });

  // Category Tabs & Search
  document.querySelectorAll('#amFilterPills .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('switch');
      activeCat = btn.dataset.amcat || 'all';
      document.querySelectorAll('#amFilterPills .filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderAssets(getAssetsSnapshot());
    });
  });

  searchEl?.addEventListener('input', () => {
    searchQuery = searchEl.value;
    renderAssets(getAssetsSnapshot());
  });

  // Reset & Export Buttons
  document.getElementById('amResetBtn')?.addEventListener('click', () => {
    playSound('click');
    resetManifestOverrides();
    showToast('Manifest Restored', 'Restored all factory-verified assets from public/assets/manifest.json.');
  });

  document.getElementById('amExportManifestBtn')?.addEventListener('click', () => {
    playSound('click');
    const data = getAssetsSnapshot();
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), totalAssets: data.length, assets: data }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'asset-manifest-export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    showToast('Manifest Exported', 'Saved asset-manifest-export.json');
  });

  // Manual Add Modal
  const addModal = document.getElementById('amAddModal');
  const addForm = document.getElementById('amAddForm');
  const fileDrop = document.getElementById('amFileDrop');
  let customPreviewDataUrl = null;
  let customFileBytes = 0;

  document.getElementById('amAddAssetBtn')?.addEventListener('click', () => {
    playSound('open');
    addModal?.classList.add('open');
  });
  document.getElementById('amAddCloseBtn')?.addEventListener('click', () => addModal?.classList.remove('open'));

  fileDrop?.addEventListener('change', () => {
    const f = fileDrop.files?.[0];
    if (!f) return;
    customFileBytes = f.size;
    const nameEl = document.getElementById('amInputName');
    const urlEl = document.getElementById('amInputUrl');
    if (nameEl && !nameEl.value) nameEl.value = f.name;
    if (urlEl) urlEl.value = `public/assets/custom/${f.name}`;
    if (f.type.startsWith('image/')) {
      const r = new FileReader();
      r.onload = () => { customPreviewDataUrl = r.result; };
      r.readAsDataURL(f);
    } else {
      customPreviewDataUrl = null;
    }
  });

  addForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('amInputName').value.trim();
    const category = document.getElementById('amInputType').value;
    const url = document.getElementById('amInputUrl').value.trim();
    const source = document.getElementById('amInputSource').value.trim();
    const license = document.getElementById('amInputLicense').value.trim();
    const usage = document.getElementById('amInputUsage').value.trim();

    addManualAsset({
      name,
      category,
      localPath: url,
      previewDataUrl: customPreviewDataUrl,
      sizeBytes: customFileBytes || 12400,
      sourceWebsite: source || 'Manual Entry',
      sourceUrl: url.startsWith('http') ? url : '#',
      creator: 'User Added',
      license: license || 'Custom License',
      attribution: 'Added manually via Asset Manager',
      usage: usage || 'Project Custom Integration'
    });

    playSound('click');
    addForm.reset();
    customPreviewDataUrl = null;
    customFileBytes = 0;
    addModal?.classList.remove('open');
    showToast('Custom Asset Added', `"${name}" added to local asset dashboard.`);
  });

  subscribeManifest(renderAssets);
  loadManifest().catch(err => console.error('Manifest init error:', err));
}
