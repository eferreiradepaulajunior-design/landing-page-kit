/**
 * BLUE CONVERSION DESIGN SYSTEM — Interactions & UI Components
 * Smooth scroll, Counter animation, Carousel, Modal, Mobile Menu, etc.
 */

// ============================================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80; // Adjust if you have a fixed header
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Focus for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
}

// ============================================================================
// COUNTER ANIMATION (Intersection Observer)
// ============================================================================

function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = parseInt(el.dataset.duration, 10) || 2000;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(target * eased);
          el.textContent = current.toLocaleString('pt-BR') + (el.textContent.includes('+') ? '+' : '');

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            el.textContent = target.toLocaleString('pt-BR') + (el.textContent.includes('+') ? '+' : '');
          }
        }

        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5, rootMargin: '0px 0px -50px 0px' });

  counters.forEach(counter => observer.observe(counter));
}

// ============================================================================
// CAROUSEL / SLIDER (Lightweight, Touch-friendly)
// ============================================================================

class Carousel {
  constructor(container, options = {}) {
    this.container = container;
    this.track = container.querySelector('[data-carousel-track]');
    this.slides = Array.from(this.track?.children || []);
    this.prevBtn = container.querySelector('[data-carousel-prev]');
    this.nextBtn = container.querySelector('[data-carousel-next]');
    this.dotsContainer = container.querySelector('[data-carousel-dots]');

    this.options = {
      slidesPerView: options.slidesPerView || 1,
      gap: options.gap || 24,
      autoplay: options.autoplay || false,
      autoplayInterval: options.autoplayInterval || 5000,
      loop: options.loop !== false,
      breakpoints: options.breakpoints || {
        1024: { slidesPerView: 3 },
        768: { slidesPerView: 2 },
        0: { slidesPerView: 1 }
      }
    };

    this.currentIndex = 0;
    this.autoplayTimer = null;
    this.isDragging = false;
    this.startX = 0;
    this.currentTranslate = 0;
    this.prevTranslate = 0;

    this.init();
  }

  init() {
    if (!this.track || this.slides.length === 0) return;

    this.updateSlidesPerView();
    this.createDots();
    this.bindEvents();
    this.updatePosition();
    this.updateControls();

    if (this.options.autoplay) this.startAutoplay();

    // Recalculate on resize
    window.addEventListener('resize', () => {
      this.updateSlidesPerView();
      this.updatePosition();
      this.updateControls();
      this.updateDots();
    });
  }

  updateSlidesPerView() {
    const width = this.container.offsetWidth;
    let slidesPerView = this.options.slidesPerView;

    for (const [bp, config] of Object.entries(this.options.breakpoints).sort((a, b) => b[0] - a[0])) {
      if (width >= parseInt(bp)) {
        slidesPerView = config.slidesPerView;
        break;
      }
    }

    this.currentSlidesPerView = slidesPerView;
    this.slideWidth = (this.container.offsetWidth - this.options.gap * (slidesPerView - 1)) / slidesPerView;

    this.slides.forEach(slide => {
      slide.style.flex = `0 0 ${this.slideWidth}px`;
      slide.style.minWidth = `${this.slideWidth}px`;
    });

    this.track.style.gap = `${this.options.gap}px`;
  }

  createDots() {
    if (!this.dotsContainer) return;

    const dotsCount = Math.ceil(this.slides.length / this.currentSlidesPerView);
    this.dotsContainer.innerHTML = '';

    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Ir para slide ${i + 1}`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => this.goToSlide(i * this.currentSlidesPerView));
      this.dotsContainer.appendChild(dot);
    }

    this.dots = Array.from(this.dotsContainer.children);
  }

  updateDots() {
    if (!this.dots) return;
    const activeIndex = Math.floor(this.currentIndex / this.currentSlidesPerView);
    this.dots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
    });
  }

  bindEvents() {
    // Prev/Next buttons
    this.prevBtn?.addEventListener('click', () => this.prev());
    this.nextBtn?.addEventListener('click', () => this.next());

    // Keyboard navigation
    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Touch/Swipe
    this.track.addEventListener('touchstart', (e) => this.touchStart(e), { passive: true });
    this.track.addEventListener('touchmove', (e) => this.touchMove(e), { passive: true });
    this.track.addEventListener('touchend', () => this.touchEnd());

    // Mouse drag (optional, for desktop)
    this.track.addEventListener('mousedown', (e) => this.dragStart(e));
    window.addEventListener('mousemove', (e) => this.dragMove(e));
    window.addEventListener('mouseup', () => this.dragEnd());

    // Pause autoplay on hover
    this.container.addEventListener('mouseenter', () => this.pauseAutoplay());
    this.container.addEventListener('mouseleave', () => this.resumeAutoplay());
  }

  goToSlide(index) {
    const maxIndex = this.slides.length - this.currentSlidesPerView;
    this.currentIndex = Math.max(0, Math.min(index, maxIndex));
    this.updatePosition();
    this.updateControls();
    this.updateDots();
  }

  next() {
    const maxIndex = this.slides.length - this.currentSlidesPerView;
    if (this.currentIndex < maxIndex) {
      this.goToSlide(this.currentIndex + this.currentSlidesPerView);
    } else if (this.options.loop) {
      this.goToSlide(0);
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.goToSlide(this.currentIndex - this.currentSlidesPerView);
    } else if (this.options.loop) {
      this.goToSlide(Math.max(0, this.slides.length - this.currentSlidesPerView));
    }
  }

  updatePosition() {
    const translateX = -this.currentIndex * (this.slideWidth + this.options.gap);
    this.track.style.transform = `translateX(${translateX}px)`;
  }

  updateControls() {
    if (!this.options.loop) {
      this.prevBtn?.toggleAttribute('disabled', this.currentIndex === 0);
      this.nextBtn?.toggleAttribute('disabled', this.currentIndex >= this.slides.length - this.currentSlidesPerView);
    }
  }

  // Touch handlers
  touchStart(e) {
    this.isDragging = true;
    this.startX = e.touches[0].clientX;
    this.prevTranslate = this.currentIndex * (this.slideWidth + this.options.gap);
    this.track.style.transition = 'none';
  }

  touchMove(e) {
    if (!this.isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = this.startX - currentX;
    this.currentTranslate = this.prevTranslate + diff;
    this.track.style.transform = `translateX(${-this.currentTranslate}px)`;
  }

  touchEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.track.style.transition = '';

    const movedBy = this.currentTranslate - this.prevTranslate;
    const threshold = this.slideWidth * 0.2;

    if (movedBy > threshold) this.next();
    else if (movedBy < -threshold) this.prev();
    else this.goToSlide(this.currentIndex);
  }

  // Mouse drag (optional)
  dragStart(e) {
    if (e.button !== 0) return;
    this.isDragging = true;
    this.startX = e.clientX;
    this.prevTranslate = this.currentIndex * (this.slideWidth + this.options.gap);
    this.track.style.transition = 'none';
    this.track.style.cursor = 'grabbing';
    e.preventDefault();
  }

  dragMove(e) {
    if (!this.isDragging) return;
    const currentX = e.clientX;
    const diff = this.startX - currentX;
    this.currentTranslate = this.prevTranslate + diff;
    this.track.style.transform = `translateX(${-this.currentTranslate}px)`;
  }

  dragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.track.style.transition = '';
    this.track.style.cursor = 'grab';

    const movedBy = this.currentTranslate - this.prevTranslate;
    const threshold = this.slideWidth * 0.2;

    if (movedBy > threshold) this.next();
    else if (movedBy < -threshold) this.prev();
    else this.goToSlide(this.currentIndex);
  }

  startAutoplay() {
    this.pauseAutoplay();
    this.autoplayTimer = setInterval(() => this.next(), this.options.autoplayInterval);
  }

  pauseAutoplay() {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  resumeAutoplay() {
    if (this.options.autoplay && !this.autoplayTimer) {
      this.startAutoplay();
    }
  }

  destroy() {
    this.pauseAutoplay();
    window.removeEventListener('resize', this.updateSlidesPerView);
  }
}

// Auto-initialize carousels
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(container => {
    const options = {};
    try {
      const config = container.dataset.carouselOptions;
      if (config) Object.assign(options, JSON.parse(config));
    } catch (e) {}
    new Carousel(container, options);
  });
}

// ============================================================================
// MODAL / LIGHTBOX
// ============================================================================

class Modal {
  constructor(triggerSelector, modalSelector, options = {}) {
    this.triggers = document.querySelectorAll(triggerSelector);
    this.modal = document.querySelector(modalSelector);
    this.options = {
      closeOnOverlayClick: options.closeOnOverlayClick !== false,
      closeOnEscape: options.closeOnEscape !== false,
      focusTrap: options.focusTrap !== false,
      onOpen: options.onOpen,
      onClose: options.onClose
    };

    this.lastFocusedElement = null;
    this.focusableElements = [];

    this.init();
  }

  init() {
    if (!this.modal) return;

    this.overlay = this.modal.querySelector('[data-modal-overlay]') || this.modal;
    this.closeBtn = this.modal.querySelector('[data-modal-close]');
    this.content = this.modal.querySelector('[data-modal-content]') || this.modal;

    this.triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });

    this.closeBtn?.addEventListener('click', () => this.close());
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay && this.options.closeOnOverlayClick) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen && this.options.closeOnEscape) this.close();
      if (e.key === 'Tab' && this.isOpen && this.options.focusTrap) this.trapFocus(e);
    });
  }

  open() {
    this.lastFocusedElement = document.activeElement;
    this.isOpen = true;
    document.body.style.overflow = 'hidden';
    this.modal.hidden = false;
    this.modal.setAttribute('aria-hidden', 'false');

    // Focus first focusable element
    this.updateFocusableElements();
    this.focusableElements[0]?.focus();

    this.options.onOpen?.(this);
  }

  close() {
    this.isOpen = false;
    document.body.style.overflow = '';
    this.modal.hidden = true;
    this.modal.setAttribute('aria-hidden', 'true');

    this.lastFocusedElement?.focus();

    this.options.onClose?.(this);
  }

  updateFocusableElements() {
    this.focusableElements = Array.from(this.modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.disabled && el.offsetParent !== null);
  }

  trapFocus(e) {
    if (this.focusableElements.length === 0) return;

    const first = this.focusableElements[0];
    const last = this.focusableElements[this.focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  destroy() {
    this.triggers.forEach(t => t.removeEventListener('click', this.open));
    this.closeBtn?.removeEventListener('click', this.close);
  }
}

// Auto-initialize modals
function initModals() {
  document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
    const modalSelector = trigger.dataset.modalTrigger;
    if (modalSelector && !trigger.dataset.modalInitialized) {
      new Modal(`[data-modal-trigger="${modalSelector}"]`, modalSelector);
      trigger.dataset.modalInitialized = 'true';
    }
  });
}

// ============================================================================
// MOBILE MENU
// ============================================================================

function initMobileMenu() {
  const toggle = document.querySelector('[data-mobile-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ============================================================================
// LAZY IMAGE LOADING (Fallback for browsers without native lazy loading)
// ============================================================================

function initLazyImages() {
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.dataset.src) img.src = img.dataset.src;
    });
    return;
  }

  // Fallback: IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '50px' });

  document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
}

// ============================================================================
// TOOLTIPS
// ============================================================================

function initTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    let tooltip = null;

    el.addEventListener('mouseenter', () => {
      const text = el.dataset.tooltip;
      tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = text;
      tooltip.style.cssText = `
        position: absolute;
        background: var(--color-text-primary, #0d253d);
        color: var(--color-text-inverse, white);
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-sm);
        font-size: var(--text-xs);
        font-weight: var(--font-medium);
        white-space: nowrap;
        z-index: var(--z-tooltip, 700);
        pointer-events: none;
        opacity: 0;
        transition: opacity var(--duration-fast) var(--ease-out);
      `;
      document.body.appendChild(tooltip);

      const rect = el.getBoundingClientRect();
      tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
      tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;

      requestAnimationFrame(() => { tooltip.style.opacity = '1'; });
    });

    el.addEventListener('mouseleave', () => {
      if (tooltip) {
        tooltip.style.opacity = '0';
        setTimeout(() => tooltip.remove(), 200);
        tooltip = null;
      }
    });
  });
}

// ============================================================================
// COPY TO CLIPBOARD BUTTONS
// ============================================================================

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const originalText = btn.textContent;
        btn.textContent = 'Copiado!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('copied');
        }, 2000);
      } catch (err) {
        btn.textContent = 'Erro';
        setTimeout(() => btn.textContent = 'Copiar', 2000);
      }
    });
  });
}

// ============================================================================
// ACCORDION (FAQ style)
// ============================================================================

function initAccordions() {
  document.querySelectorAll('[data-accordion]').forEach(accordion => {
    const triggers = accordion.querySelectorAll('[data-accordion-trigger]');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const panel = trigger.nextElementSibling;
        const isOpen = panel?.hasAttribute('data-accordion-open');

        // Close all others in same accordion (if single-open)
        if (!isOpen && accordion.dataset.accordionSingle !== 'false') {
          accordion.querySelectorAll('[data-accordion-panel][data-accordion-open]').forEach(p => {
            p.removeAttribute('data-accordion-open');
            p.previousElementSibling?.setAttribute('aria-expanded', 'false');
            p.style.maxHeight = '0';
          });
        }

        // Toggle current
        if (panel) {
          if (isOpen) {
            panel.removeAttribute('data-accordion-open');
            trigger.setAttribute('aria-expanded', 'false');
            panel.style.maxHeight = '0';
          } else {
            panel.setAttribute('data-accordion-open', '');
            trigger.setAttribute('aria-expanded', 'true');
            panel.style.maxHeight = panel.scrollHeight + 'px';
          }
        }
      });
    });
  });
}

// ============================================================================
// TABS
// ============================================================================

function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(tabsContainer => {
    const triggers = tabsContainer.querySelectorAll('[data-tab-trigger]');
    const panels = tabsContainer.querySelectorAll('[data-tab-panel]');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const target = trigger.dataset.tabTrigger;

        // Update triggers
        triggers.forEach(t => {
          t.setAttribute('aria-selected', t === trigger);
          t.setAttribute('tabindex', t === trigger ? '0' : '-1');
        });

        // Update panels
        panels.forEach(panel => {
          if (panel.dataset.tabPanel === target) {
            panel.hidden = false;
            panel.setAttribute('aria-hidden', 'false');
          } else {
            panel.hidden = true;
            panel.setAttribute('aria-hidden', 'true');
          }
        });
      });
    });
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function initAllInteractions() {
  initSmoothScroll();
  initCounterAnimation();
  initCarousels();
  initModals();
  initMobileMenu();
  initLazyImages();
  initTooltips();
  initCopyButtons();
  initAccordions();
  initTabs();
}

// Auto-init on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllInteractions);
} else {
  initAllInteractions();
}

// Export for manual use
window.BlueConversionUI = {
  Carousel,
  Modal,
  initSmoothScroll,
  initCounterAnimation,
  initCarousels,
  initModals,
  initMobileMenu,
  initLazyImages,
  initTooltips,
  initCopyButtons,
  initAccordions,
  initTabs,
  initAllInteractions
};