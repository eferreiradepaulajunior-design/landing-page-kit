/**
 * BLUE CONVERSION DESIGN SYSTEM — Main Entry Point
 * Imports and initializes all modules
 */

// Import styles (handled by Vite/build)
// import '../css/main.css';

// Import modules
import { initAllInteractions } from './interactions.js';
import * as Tracking from './tracking.js';

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
  // Initialize all UI interactions
  initAllInteractions();

  // Initialize tracking (consent-first)
  // Tracking is auto-initialized in tracking.js

  // Mark as initialized
  document.documentElement.classList.add('js-initialized');

  console.log('🚀 Blue Conversion Landing Page initialized');
  console.log('📚 Manual: ../01-MANUAL-LANDING-PAGE-ALTA-CONVERSAO.md');
  console.log('🎨 Design System: ../02-DESIGN-SYSTEM-BLUE.md');
  console.log('📝 Copy Templates: ../05-COPY-TEMPLATES/');
}

// Auto-init on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for manual use
window.BlueConversion = {
  ...Tracking,
  init
};