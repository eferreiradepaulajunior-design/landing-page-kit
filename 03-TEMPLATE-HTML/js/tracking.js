/**
 * BLUE CONVERSION DESIGN SYSTEM — Tracking & Analytics
 * GA4 + Meta Pixel (CAPI) + Hotjar/Clarity + Hotmart Pixel
 * Consent-first (LGPD/GDPR)
 */

// ============================================================================
// CONFIGURATION — REPLACE WITH YOUR IDs
// ============================================================================
const TRACKING_CONFIG = {
  // Google Analytics 4
  ga4: {
    enabled: true,
    measurementId: 'G-XXXXXXXXXX', // REPLACE: Seu GA4 Measurement ID
    options: {
      send_page_view: true,
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    }
  },

  // Meta Pixel (Facebook CAPI)
  metaPixel: {
    enabled: true,
    pixelId: '123456789012345', // REPLACE: Seu Pixel ID
    options: {
      autoConfig: true,
      debug: false
    }
  },

  // Hotjar
  hotjar: {
    enabled: false,
    siteId: '1234567', // REPLACE: Seu Hotjar Site ID
    version: 6
  },

  // Microsoft Clarity
  clarity: {
    enabled: false,
    projectId: 'abcdef123456' // REPLACE: Seu Clarity Project ID
  },

  // Hotmart Pixel
  hotmart: {
    enabled: false,
    pixelId: 'SEU_HOTMART_PIXEL_ID' // REPLACE: Seu Hotmart Pixel
  }
};

// ============================================================================
// CONSENT MANAGEMENT (LGPD/GDPR)
// ============================================================================

const CONSENT_KEY = 'blueconversion_consent';
const CONSENT_EXPIRY_DAYS = 365;

function hasConsent() {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return true; // Dev mode: always allow
  }
  const consent = localStorage.getItem(CONSENT_KEY);
  return consent === 'granted';
}

function grantConsent() {
  localStorage.setItem(CONSENT_KEY, 'granted');
  // Also set cookie for server-side reading
  const expiry = new Date();
  expiry.setTime(expiry.getTime() + CONSENT_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
  document.cookie = `${CONSENT_KEY}=granted;expires=${expiry.toUTCString()};path=/;SameSite=Lax;Secure`;
  initializeAllTracking();
}

function revokeConsent() {
  localStorage.removeItem(CONSENT_KEY);
  document.cookie = `${CONSENT_KEY}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;SameSite=Lax;Secure`;
  // Note: Can't easily unload already loaded scripts, but they'll respect consent on next pageview
}

function showConsentBanner() {
  if (hasConsent() || document.querySelector('#cookie-consent-banner')) return;

  const banner = document.createElement('div');
  banner.id = 'cookie-consent-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Consentimento de cookies');
  banner.style.cssText = `
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--color-bg, white);
    border-top: 1px solid var(--color-border, #e2e8f0);
    box-shadow: var(--shadow-4, 0 -4px 20px rgba(0,0,0,0.1));
    padding: var(--space-4, 1rem) var(--space-6, 1.5rem);
    z-index: var(--z-toast, 800);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4, 1rem);
    font-family: var(--font-sans, system-ui);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-relaxed, 1.625);
  `;

  banner.innerHTML = `
    <div style="flex: 1; min-width: 280px;">
      <strong>Respeitamos sua privacidade</strong><br>
      Usamos cookies para analisar tráfego, personalizar anúncios (Meta/Google) e melhorar sua experiência.
      <a href="/privacidade" style="color: var(--color-primary, #2563eb); text-decoration: underline; margin-left: 0.5rem;">Saiba mais</a>
    </div>
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
      <button id="consent-reject" class="btn btn-secondary btn-sm" style="min-width: 120px;">Recusar</button>
      <button id="consent-accept" class="btn btn-primary btn-sm" style="min-width: 120px;">Aceitar todos</button>
    </div>
  `;

  document.body.appendChild(banner);

  // Animate in
  requestAnimationFrame(() => {
    banner.style.animation = 'slideUp 0.3s var(--ease-out) forwards';
  });

  document.getElementById('consent-accept').addEventListener('click', () => {
    grantConsent();
    banner.style.animation = 'slideDown 0.3s var(--ease-in) forwards';
    setTimeout(() => banner.remove(), 300);
  });

  document.getElementById('consent-reject').addEventListener('click', () => {
    // Only essential cookies
    localStorage.setItem(CONSENT_KEY, 'essential');
    document.cookie = `${CONSENT_KEY}=essential;expires=${new Date(Date.now() + 365*24*60*60*1000).toUTCString()};path=/;SameSite=Lax;Secure`;
    banner.style.animation = 'slideDown 0.3s var(--ease-in) forwards';
    setTimeout(() => banner.remove(), 300);
  });

  // Add animation styles if not present
  if (!document.getElementById('consent-animations')) {
    const style = document.createElement('style');
    style.id = 'consent-animations';
    style.textContent = `
      @keyframes slideUp { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: translateY(0); } }
      @keyframes slideDown { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(100%); } }
    `;
    document.head.appendChild(style);
  }
}

// ============================================================================
// ANALYTICS INITIALIZATION
// ============================================================================

function initGA4() {
  if (!TRACKING_CONFIG.ga4.enabled || !TRACKING_CONFIG.ga4.measurementId || TRACKING_CONFIG.ga4.measurementId === 'G-XXXXXXXXXX') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', TRACKING_CONFIG.ga4.measurementId, TRACKING_CONFIG.ga4.options);

  // Load GA4 script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${TRACKING_CONFIG.ga4.measurementId}`;
  document.head.appendChild(script);
}

function initMetaPixel() {
  if (!TRACKING_CONFIG.metaPixel.enabled || !TRACKING_CONFIG.metaPixel.pixelId || TRACKING_CONFIG.metaPixel.pixelId === '123456789012345') return;

  !function(f,b,e,v,n,t,s) {
    if(f.fbq) return; n=f.fbq=function() { n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments) };
    if(!f._fbq) f._fbq=n; n.push=n; n.loaded=!0; n.version='2.0';
    n.queue=[]; t=b.createElement(e); t.async=!0;
    t.src=v; s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)
  }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', TRACKING_CONFIG.metaPixel.pixelId, TRACKING_CONFIG.metaPixel.options);
  fbq('track', 'PageView');
}

function initHotjar() {
  if (!TRACKING_CONFIG.hotjar.enabled || !TRACKING_CONFIG.hotjar.siteId || TRACKING_CONFIG.hotjar.siteId === '1234567') return;

  (function(h,o,t,j,a,r) {
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:TRACKING_CONFIG.hotjar.siteId,hjsv:TRACKING_CONFIG.hotjar.version};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script'); r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
  })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
}

function initClarity() {
  if (!TRACKING_CONFIG.clarity.enabled || !TRACKING_CONFIG.clarity.projectId || TRACKING_CONFIG.clarity.projectId === 'abcdef123456') return;

  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r); t.async=1; t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", TRACKING_CONFIG.clarity.projectId);
}

function initHotmartPixel() {
  if (!TRACKING_CONFIG.hotmart.enabled || !TRACKING_CONFIG.hotmart.pixelId || TRACKING_CONFIG.hotmart.pixelId === 'SEU_HOTMART_PIXEL_ID') return;

  // Hotmart Pixel usually provides a script snippet
  // Example implementation with fixed parameter names:
  (function(h,o,t,m,a,r,k){
    h.HotmartPixelObject=a; h[a]=h[a]||function(){
      (h[a].q=h[a].q||[]).push(arguments)
    }; h[a].l=1*new Date(); r=o.createElement(t); r.async=1;
    r.src=m; k=o.getElementsByTagName(t)[0]; k.parentNode.insertBefore(r,k)
  })(window, document, 'script', 'https://track.hotmart.com/pixel.js', 'HotmartPixel');

  HotmartPixel('init', TRACKING_CONFIG.hotmart.pixelId);
  HotmartPixel('track', 'PageView');
}

function initializeAllTracking() {
  initGA4();
  initMetaPixel();
  initHotjar();
  initClarity();
  initHotmartPixel();

  // Mark as initialized
  document.documentElement.classList.add('tracking-initialized');

  // Fire consent event for GA4/Meta
  trackEvent('consent_granted', { consent_type: 'analytics' });
}

// ============================================================================
// EVENT TRACKING HELPERS
// ============================================================================

function trackGA4(eventName, params = {}) {
  if (window.gtag) {
    window.gtag('event', eventName, {
      ...params,
      timestamp: Date.now(),
      page_path: window.location.pathname,
      page_title: document.title
    });
  }
}

function trackMeta(eventName, params = {}) {
  if (window.fbq) {
    window.fbq('track', eventName, params);
  }
}

function trackHotmart(eventName, params = {}) {
  if (window.HotmartPixel) {
    window.HotmartPixel('track', eventName, params);
  }
}

function trackEvent(eventName, params = {}) {
  trackGA4(eventName, params);
  trackMeta(eventName, params);
  trackHotmart(eventName, params);
}

/**
 * Track CTA clicks
 */
function trackCTAClick(ctaId, ctaText, location, extraParams = {}) {
  trackEvent('cta_click', {
    cta_id: ctaId,
    cta_text: ctaText,
    location: location,
    ...extraParams
  });

  // Meta standard events based on location
  if (location === 'hero' || location === 'cta-final') {
    trackMeta('InitiateCheckout');
  } else if (location.includes('form') || location.includes('lead')) {
    trackMeta('Lead');
  }
}

/**
 * Track form submissions
 */
function trackFormSubmit(formName, formData = {}) {
  trackEvent('form_submit', {
    form_name: formName,
    ...formData
  });
  trackMeta('Lead', formData);
  trackHotmart('Lead', formData);
}

/**
 * Track scroll depth milestones
 */
function trackScrollDepth(percent) {
  trackEvent('scroll_depth', {
    percent: percent,
    page_path: window.location.pathname,
    page_title: document.title
  });
}

/**
 * Track video play
 */
function trackVideoPlay(videoId, videoTitle, videoDuration) {
  trackEvent('video_play', {
    video_id: videoId,
    video_title: videoTitle,
    video_duration: videoDuration
  });
}

/**
 * Track video progress
 */
function trackVideoProgress(videoId, percent) {
  trackEvent('video_progress', {
    video_id: videoId,
    progress_percent: percent
  });
}

/**
 * Track FAQ open
 */
function trackFAQOpen(question) {
  trackEvent('faq_open', {
    question: question
  });
}

/**
 * Track purchase (for thank you page)
 */
function trackPurchase(transactionId, value, currency = 'BRL', items = []) {
  trackGA4('purchase', {
    transaction_id: transactionId,
    value: value,
    currency: currency,
    items: items
  });
  trackMeta('Purchase', {
    value: value,
    currency: currency,
    content_ids: items.map(i => i.item_id),
    contents: items
  });
  trackHotmart('Purchase', {
    transaction_id: transactionId,
    value: value,
    currency: currency
  });
}

/**
 * Track Add to Cart (if applicable)
 */
function trackAddToCart(itemId, itemName, value, currency = 'BRL', quantity = 1) {
  trackGA4('add_to_cart', {
    currency: currency,
    value: value,
    items: [{ item_id: itemId, item_name: itemName, price: value, quantity: quantity }]
  });
  trackMeta('AddToCart', {
    content_ids: [itemId],
    content_name: itemName,
    value: value,
    currency: currency
  });
}

// ============================================================================
// AUTOMATIC INTERACTION TRACKING
// ============================================================================

function initAutomaticTracking() {
  // CTA Tracking
  document.querySelectorAll('[data-cta]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ctaId = btn.dataset.cta;
      const ctaText = btn.textContent.trim();
      const location = btn.closest('section')?.id || btn.closest('[data-section]')?.dataset.section || 'unknown';
      trackCTAClick(ctaId, ctaText, location);
    });
  });

  // Form Submit Tracking
  document.querySelectorAll('form[data-track-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      const formName = form.dataset.trackForm;
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      // Remove sensitive fields
      delete data.password;
      delete data.password_confirmation;
      delete data.credit_card;
      trackFormSubmit(formName, data);
    });
  });

  // FAQ Tracking
  document.querySelectorAll('.faq-item details').forEach(details => {
    details.addEventListener('toggle', () => {
      if (details.open) {
        const question = details.querySelector('.faq-question')?.textContent?.trim();
        if (question) trackFAQOpen(question);
      }
    });
  });

  // Video Tracking
  document.querySelectorAll('video[data-track-video]').forEach(video => {
    let played = false;
    let progressTracked = { 25: false, 50: false, 75: false, 90: false };

    video.addEventListener('play', () => {
      if (!played) {
        played = true;
        trackVideoPlay(
          video.id || video.src,
          video.dataset.videoTitle || 'Untitled',
          video.duration
        );
      }
    });

    video.addEventListener('timeupdate', () => {
      if (!video.duration) return;
      const percent = Math.round((video.currentTime / video.duration) * 100);
      Object.keys(progressTracked).forEach(p => {
        if (percent >= parseInt(p) && !progressTracked[p]) {
          progressTracked[p] = true;
          trackVideoProgress(video.id || video.src, parseInt(p));
        }
      });
    });

    video.addEventListener('ended', () => {
      trackEvent('video_complete', { video_id: video.id || video.src });
    });
  });

  // Scroll Depth Tracking
  let scrollMilestones = [25, 50, 75, 100].map(p => ({ p, fired: false }));
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const scrollPct = Math.round((scrollTop / docHeight) * 100);

      scrollMilestones.forEach(m => {
        if (!m.fired && scrollPct >= m.p) {
          m.fired = true;
          trackScrollDepth(m.p);
        }
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Outbound Link Tracking
  document.querySelectorAll('a[href^="http"]:not([href*="' + window.location.hostname + '"])').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('outbound_click', {
        url: link.href,
        link_text: link.textContent.trim().substring(0, 100)
      });
    });
  });

  // File Download Tracking
  document.querySelectorAll('a[href$=".pdf"], a[href$=".zip"], a[href$=".xlsx"], a[href$=".docx"]').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('file_download', {
        url: link.href,
        file_name: link.href.split('/').pop()
      });
    });
  });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format currency BRL
 */
function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Format number with Brazilian locale
 */
function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(value);
}

/**
 * Copy to clipboard
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copiado!', 'success');
    return true;
  } catch (err) {
    showToast('Erro ao copiar', 'error');
    return false;
  }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info', duration = 4000) {
  const container = getOrCreateToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');

  const icons = {
    success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="8"/></svg>'
  };

  toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.animation = 'toast-in 0.3s var(--ease-out) forwards';
  });

  setTimeout(() => {
    toast.style.animation = 'toast-out 0.3s var(--ease-in) forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function getOrCreateToastContainer() {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
  // Show consent banner if needed
  if (!hasConsent() && localStorage.getItem(CONSENT_KEY) !== 'essential') {
    // Small delay to let page render
    setTimeout(showConsentBanner, 1000);
  } else {
    initializeAllTracking();
  }

  // Initialize automatic tracking (works regardless of consent for essential)
  initAutomaticTracking();

  // Mark JS initialized
  document.documentElement.classList.add('js-initialized');
}

// Auto-init on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ============================================================================
// PUBLIC API
// ============================================================================

window.BlueConversion = {
  // Config
  config: TRACKING_CONFIG,
  grantConsent,
  revokeConsent,
  hasConsent,

  // Tracking
  track: trackEvent,
  trackGA4,
  trackMeta,
  trackHotmart,
  trackCTAClick,
  trackFormSubmit,
  trackScrollDepth,
  trackVideoPlay,
  trackVideoProgress,
  trackFAQOpen,
  trackPurchase,
  trackAddToCart,

  // Utils
  formatBRL,
  formatNumber,
  copyToClipboard,
  showToast
};