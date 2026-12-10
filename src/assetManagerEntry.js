/**
 * assetManagerEntry.js
 * Dedicated entry point for standalone asset-manager.html page.
 */

import { initNavbar } from './components/Navbar.js';
import { initAssetManager } from './components/AssetManager.js';
import { initPdfAndContactModals } from './components/PdfPasscodeModal.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAssetManager('assetManagerStandaloneRoot');
  initPdfAndContactModals();
});
