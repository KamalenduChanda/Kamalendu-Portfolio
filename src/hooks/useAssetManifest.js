/**
 * useAssetManifest.js
 * Central reactive store reading public/assets/manifest.json + localStorage customizations
 * so Replace, Remove, and Manual Add in the Asset Manager update state immediately.
 */

const OVERRIDES_KEY = 'kc_portfolio_asset_overrides_v1';
let cachedAssets = null;
const listeners = new Set();

function readOverrides() {
  try {
    const raw = localStorage.getItem(OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : { replaced: {}, removed: [], added: [] };
  } catch {
    return { replaced: {}, removed: [], added: [] };
  }
}

function saveOverrides(overrides) {
  try {
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
  } catch (err) {
    console.warn('localStorage quota exceeded when saving asset preview override:', err);
  }
}

function notify() {
  listeners.forEach(fn => {
    try {
      fn(getAssetsSnapshot());
    } catch (e) {
      console.error('Asset manifest subscriber error:', e);
    }
  });
}

export async function loadManifest() {
  if (cachedAssets) return getAssetsSnapshot();
  const resp = await fetch('public/assets/manifest.json', { cache: 'no-store' });
  if (!resp.ok) throw new Error('Failed to load public/assets/manifest.json');
  const json = await resp.json();
  cachedAssets = Array.isArray(json.assets) ? json.assets : [];
  notify();
  return getAssetsSnapshot();
}

export function getAssetsSnapshot() {
  const base = cachedAssets || [];
  const ov = readOverrides();
  const removedSet = new Set(ov.removed || []);

  const merged = base
    .filter(a => !removedSet.has(a.id))
    .map(a => (ov.replaced && ov.replaced[a.id] ? { ...a, ...ov.replaced[a.id], isReplaced: true } : a));

  const added = (ov.added || []).filter(a => !removedSet.has(a.id));
  return [...added, ...merged];
}

export function subscribeManifest(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function replaceAsset(assetId, patch) {
  const ov = readOverrides();
  const inAdded = (ov.added || []).findIndex(a => a.id === assetId);
  if (inAdded >= 0) {
    ov.added[inAdded] = { ...ov.added[inAdded], ...patch, isReplaced: true };
  } else {
    ov.replaced[assetId] = { ...(ov.replaced[assetId] || {}), ...patch };
  }
  saveOverrides(ov);
  notify();
}

export function removeAsset(assetId) {
  const ov = readOverrides();
  ov.removed = Array.from(new Set([...(ov.removed || []), assetId]));
  saveOverrides(ov);
  notify();
}

export function addManualAsset(assetObj) {
  const ov = readOverrides();
  const newAsset = {
    id: `custom-${Date.now()}`,
    downloadDate: new Date().toISOString().slice(0, 10),
    status: 'Manual Local Addition',
    ...assetObj,
    isCustom: true
  };
  ov.added = [newAsset, ...(ov.added || [])];
  saveOverrides(ov);
  notify();
  return newAsset;
}

export function resetManifestOverrides() {
  localStorage.removeItem(OVERRIDES_KEY);
  notify();
}

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(2)} MB`;
}
