/**
 * useSoundFx.js
 * Plays lightweight CC0 Kenney UI sound effects (muted by default; user toggled in nav).
 */

const SOUND_PATHS = {
  click: 'public/assets/audio/ui_click_confirm.ogg',
  switch: 'public/assets/audio/ui_switch_filter.ogg',
  open: 'public/assets/audio/ui_modal_open.ogg'
};

let enabled = false;
const audioCache = new Map();

function getAudio(type) {
  const path = SOUND_PATHS[type];
  if (!path) return null;
  if (!audioCache.has(type)) {
    const audio = new Audio(path);
    audio.volume = 0.28;
    audioCache.set(type, audio);
  }
  return audioCache.get(type);
}

export function isSoundEnabled() {
  return enabled;
}

export function toggleSound() {
  enabled = !enabled;
  if (enabled) playSound('click', true);
  return enabled;
}

export function playSound(type = 'click', force = false) {
  if (!enabled && !force) return;
  const audio = getAudio(type);
  if (!audio) return;
  try {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay blocks prior to user gesture
  }
}

export function previewAudioFile(url) {
  const clip = new Audio(url);
  clip.volume = 0.45;
  clip.play().catch(() => {});
  return clip;
}
