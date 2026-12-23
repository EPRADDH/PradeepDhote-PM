/**
 * PRADEEP DHOTE - EXECUTIVE PORTFOLIO
 * Main JavaScript Controller
 * Vanilla JS - No External Dependencies
 */

function bootstrapPortfolio() {
  // 1. Initialize Page Load Bar
  initPageLoadProgress();

  // 2. Initialize Theme Management (Light / Dark)
  initThemeToggle();

  // 3. Initialize Sticky Header & Mobile Navigation
  initNavigation();

  // 4. Initialize Hero Typing Effect
  initTypingEffect();

  // 5. Initialize Scroll Reveals & Metric Counters
  initScrollAnimations();

  // 6. Initialize Homepage Subtabs Showcase Menu
  initSubtabsMenu();

  // 7. Initialize Portfolio & Knowledge Center Filters
  initFilterTabs();

  // 8. Initialize Knowledge Center Live Search
  initKnowledgeSearch();

  // 9. Initialize Modals & Interactive Forms
  initModalsAndForms();

  // 10. Initialize Visitor Counter Simulator
  initVisitorCounter();

  // 11. Initialize Back-to-Top Floating Control
  initBackToTop();

  // 12. Initialize Executive Insights Newsletter Form
  initNewsletterSubscription();

  // 13. Initialize Dynamic Articles & Podcasts Studio Pages
  initDynamicStudioPages();

  // 14. Initialize Structured Project Portfolio Tabs (About Page)
  initCaseStudyPortfolio();

  // 15. Initialize Industry Ecosystem & Project Associations (Home Page)
  initEcosystemEngagement();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPortfolio);
} else {
  bootstrapPortfolio();
}

/* --------------------------------------------------------------------------
   1. PAGE LOAD PROGRESS BAR
   -------------------------------------------------------------------------- */
function initPageLoadProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'page-load-bar';
  document.body.appendChild(progressBar);

  setTimeout(() => { progressBar.style.width = '70%'; }, 50);
  window.addEventListener('load', () => {
    progressBar.style.width = '100%';
    setTimeout(() => {
      progressBar.style.opacity = '0';
      setTimeout(() => progressBar.remove(), 400);
    }, 300);
  });
}

/* --------------------------------------------------------------------------
   2. THEME TOGGLE (LIGHT / DARK)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('pradeep_theme') || 'light';
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(toggleBtn, savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('pradeep_theme', newTheme);
      updateThemeIcon(toggleBtn, newTheme);
    });
  }
}

function updateThemeIcon(btn, theme) {
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    btn.setAttribute('aria-label', 'Switch to Light Theme');
  } else {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.setAttribute('aria-label', 'Switch to Dark Theme');
  }
}

/* --------------------------------------------------------------------------
   3. STICKY NAVBAR & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.getElementById('mobileToggleBtn');
  const navMenu = document.getElementById('navMenu');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // Mobile menu drawer
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isActive = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      mobileToggle.innerHTML = isActive
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
    });

    // Close menu when clicking nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
      });
    });
  }
}

/* --------------------------------------------------------------------------
   4. HERO DYNAMIC TYPING EFFECT
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingTarget = document.getElementById('typingText');
  if (!typingTarget) return;

  const roles = [
    'Project & Program Manager',
    'Technical Project Manager',
    'AI & Digital Transformation Program Manager',
    'PMO & Technology Delivery Manager'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 45;
  const delayBetween = 2000;

  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typingTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      setTimeout(() => { isDeleting = true; type(); }, delayBetween);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    }
  }

  type();
}

/* --------------------------------------------------------------------------
   5. SCROLL ANIMATIONS & COUNTER METRICS
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  // Reveal elements on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => revealObserver.observe(el));

  // Counter animation for metrics
  const counters = document.querySelectorAll('.metric-value[data-target]');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-target'));
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  const isDecimal = target % 1 !== 0;
  const duration = 2000;
  const frameRate = 1000 / 60;
  const totalFrames = Math.round(duration / frameRate);
  let frame = 0;

  const counterInterval = setInterval(() => {
    frame++;
    const progress = frame / totalFrames;
    // Ease out quad formula
    const currentVal = target * (1 - Math.pow(1 - progress, 2));

    if (frame >= totalFrames) {
      el.textContent = `${prefix}${isDecimal ? target.toFixed(2) : Math.round(target)}${suffix}`;
      clearInterval(counterInterval);
    } else {
      el.textContent = `${prefix}${isDecimal ? currentVal.toFixed(2) : Math.round(currentVal)}${suffix}`;
    }
  }, frameRate);
}

/* --------------------------------------------------------------------------
   6. HOMEPAGE SUBTABS SHOWCASE MENU SYSTEM
   -------------------------------------------------------------------------- */
function initSubtabsMenu() {
  const subtabBtns = document.querySelectorAll('.subtab-btn');
  const subtabPanels = document.querySelectorAll('.subtab-panel');

  if (subtabBtns.length === 0 || subtabPanels.length === 0) return;

  subtabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSubtab = btn.getAttribute('data-subtab');

      // Update active subtab button
      subtabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active subtab panel
      subtabPanels.forEach(panel => {
        const panelKey = panel.getAttribute('id');
        if (targetSubtab === 'all') {
          panel.classList.add('active');
        } else {
          if (panelKey === `subtab-${targetSubtab}`) {
            panel.classList.add('active');
          } else {
            panel.classList.remove('active');
          }
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. PORTFOLIO & KNOWLEDGE CENTER FILTER TABS
   -------------------------------------------------------------------------- */
function initFilterTabs() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterItems.forEach(item => {
        const itemCategories = item.getAttribute('data-category').split(' ');
        if (selectedCategory === 'all' || itemCategories.includes(selectedCategory)) {
          item.style.display = '';
          item.classList.add('active');
        } else {
          item.style.display = 'none';
          item.classList.remove('active');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. KNOWLEDGE CENTER LIVE SEARCH
   -------------------------------------------------------------------------- */
function initKnowledgeSearch() {
  if (document.querySelector('[data-knowledge-page]')) return;
  const searchInput = document.getElementById('knowledgeSearchInput');
  const resourceCards = document.querySelectorAll('.resource-card');

  if (!searchInput || resourceCards.length === 0) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    resourceCards.forEach(card => {
      const textContent = card.textContent.toLowerCase();
      if (textContent.includes(query)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. MODALS & FORMS
   -------------------------------------------------------------------------- */
function initModalsAndForms() {
  // Modal Triggers
  const openModalBtns = document.querySelectorAll('[data-modal-target]');
  const closeModalBtns = document.querySelectorAll('.modal-close, [data-modal-close]');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-modal-target');
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add('active');
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });

  // Contact Form Submission Simulation
  const contactForm = document.getElementById('executiveContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" stroke-width="4" stroke-dasharray="31.4" stroke-dashoffset="10"/></svg> Transmitting Message...`;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = `✓ Message Sent Successfully!`;
        submitBtn.style.backgroundColor = '#10b981';

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.backgroundColor = '';
        }, 4000);
      }, 1500);
    });
  }
}

/* --------------------------------------------------------------------------
   9. VISITOR COUNTER SIMULATION
   -------------------------------------------------------------------------- */
function initVisitorCounter() {
  const counterEl = document.getElementById('visitorCounter');
  if (!counterEl) return;

  let baseVisitors = parseInt(localStorage.getItem('pradeep_visitor_count') || '14820', 10);
  baseVisitors += 1;
  localStorage.setItem('pradeep_visitor_count', baseVisitors.toString());

  counterEl.textContent = baseVisitors.toLocaleString();
}

/* --------------------------------------------------------------------------
   10. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   12. EXECUTIVE INSIGHTS NEWSLETTER SUBSCRIPTION
   -------------------------------------------------------------------------- */
function initNewsletterSubscription() {
  const forms = document.querySelectorAll('[data-newsletter-form]');
  if (forms.length === 0) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function renderFeedback(feedbackEl, stateClass, iconSvg, message) {
    if (!feedbackEl) return;
    feedbackEl.className = 'footer-newsletter-feedback';
    if (stateClass) {
      feedbackEl.classList.add(stateClass);
    }
    feedbackEl.innerHTML = '';

    if (iconSvg) {
      const iconWrap = document.createElement('span');
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.style.display = 'inline-flex';
      iconWrap.style.flexShrink = '0';
      iconWrap.style.marginTop = '2px';
      iconWrap.innerHTML = iconSvg;
      feedbackEl.appendChild(iconWrap);
    }

    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    feedbackEl.appendChild(textSpan);
  }

  const checkIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  const infoIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  const errorIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

  forms.forEach((form) => {
    const emailInput = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const feedbackEl = form.querySelector('[data-newsletter-feedback]');
    if (!emailInput || !submitBtn) return;

    const defaultBtnLabel = submitBtn.textContent.trim() || 'Subscribe';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput.value.trim().toLowerCase();

      if (!email || email.length > 254 || !emailPattern.test(email)) {
        renderFeedback(
          feedbackEl,
          'is-error',
          errorIcon,
          'Please enter a valid corporate or work email address.'
        );
        emailInput.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Subscribing...';
      renderFeedback(feedbackEl, '', '', 'Submitting subscription...');

      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            sourcePage: window.location.pathname || '/',
          }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          renderFeedback(
            feedbackEl,
            'is-error',
            errorIcon,
            data.error || 'Unable to subscribe right now. Please try again.'
          );
          return;
        }

        if (data.status === 'already_subscribed') {
          renderFeedback(
            feedbackEl,
            'is-info',
            infoIcon,
            data.message || 'This email is already subscribed to Executive Insights.'
          );
          return;
        }

        form.reset();
        renderFeedback(
          feedbackEl,
          'is-success',
          checkIcon,
          data.message || 'Subscribed. Upcoming Telecom AI & Private 5G whitepapers will be sent to your inbox.'
        );
      } catch (_err) {
        renderFeedback(
          feedbackEl,
          'is-error',
          errorIcon,
          'Network error while subscribing. Please check your connection and try again.'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnLabel;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   13. DYNAMIC ARTICLES & PODCASTS STUDIO (AUTHOR AUTH, CRUD, GITHUB PAGES MODE)
   -------------------------------------------------------------------------- */
function initDynamicStudioPages() {
  const articlesPage = document.querySelector('[data-articles-page]');
  const knowledgePage = document.querySelector('[data-knowledge-page]');
  const caseStudyPage = document.querySelector('[data-case-study-page]');
  const podcastsPage = document.querySelector('[data-podcasts-page]');
  const resumePage = document.querySelector('[data-resume-page]');
  if (!articlesPage && !knowledgePage && !caseStudyPage && !podcastsPage && !resumePage) return;

  // Held strictly in JS memory (never stored in localStorage or sessionStorage)
  let authorToken = null;
  let authorConfigured = false;
  let pendingAuthAction = null;
  let staticMode = false;
  let ghMemoryToken = '';
  const sessionPdfBlobUrls = new Map();

  const STATIC_AUTHOR_KEY = 'pd_static_author_v1';
  const STATIC_ARTICLES_KEY = 'pd_static_articles_v1';
  const STATIC_DELETED_ARTICLES_KEY = 'pd_static_deleted_article_ids_v1';
  const STATIC_CASE_STUDIES_KEY = 'pd_static_case_studies_v1';
  const STATIC_DELETED_CASE_STUDIES_KEY = 'pd_static_deleted_case_study_ids_v1';
  const STATIC_PODCASTS_KEY = 'pd_static_podcasts_v1';
  const STATIC_DELETED_PODCASTS_KEY = 'pd_static_deleted_podcast_ids_v1';
  const GH_META_STORAGE_KEY = 'pd_gh_deploy_meta_v1';
  const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;
  const MAX_IMAGE_STR_LEN = 1500000;
  const MAX_DOC_PDF_BYTES = 10 * 1024 * 1024;

  const authBtn = document.getElementById('authorAuthBtn');
  const authModal = document.getElementById('authorAuthModal');
  const authTitle = document.getElementById('authorAuthTitle');
  const authDesc = document.getElementById('authorAuthDesc');
  const authLabel = document.getElementById('authorPasscodeLabel');
  const authForm = document.getElementById('authorAuthForm');
  const authInput = document.getElementById('authorPasscodeInput');
  const authFeedback = document.getElementById('authorAuthFeedback');
  const authSubmitBtn = document.getElementById('authorAuthSubmitBtn');
  const githubStaticBanner = document.getElementById('githubStaticBanner');

  const isKnownStaticHost =
    window.location.hostname.endsWith('.github.io') || window.location.protocol === 'file:';

  function isJsonResponse(res) {
    if (!res || !res.ok) return false;
    const ct = res.headers.get('content-type') || '';
    return ct.toLowerCase().includes('json');
  }

  async function fetchStaticJsonArray(filename) {
    const cacheBust = `v=${Date.now()}`;
    const candidates = [`data/${filename}?${cacheBust}`, `public/data/${filename}?${cacheBust}`];
    for (const url of candidates) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res || !res.ok) continue;
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (ct.includes('text/html')) continue;
        const parsed = await res.json();
        if (Array.isArray(parsed)) return parsed;
      } catch (_err) {
        // Try next candidate path
      }
    }
    return [];
  }

  function showStaticBannerIfNeeded() {
    if (githubStaticBanner) {
      githubStaticBanner.style.display = staticMode && Boolean(authorToken) ? 'flex' : 'none';
    }
  }

  function readLocalJson(key, fallbackValue) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallbackValue;
      return JSON.parse(raw);
    } catch (_err) {
      return fallbackValue;
    }
  }

  function writeLocalJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  async function hashStaticPasscode(passcode, salt) {
    const input = `${salt}:${passcode}`;
    if (window.crypto && window.crypto.subtle) {
      const encoded = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    let hash = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `fallback_${(hash >>> 0).toString(16)}`;
  }

  function generateStaticSalt() {
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(12);
      window.crypto.getRandomValues(bytes);
      return Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return String(Date.now());
  }

  function formatDisplayDate(isoString, useUtc = false) {
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return 'Recently published';
    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...(useUtc ? { timeZone: 'UTC' } : {}),
    });
  }

  function setStudioFeedback(el, type, message) {
    if (!el) return;
    el.className = 'studio-form-feedback';
    if (type === 'error') el.classList.add('is-error');
    if (type === 'success') el.classList.add('is-success');
    el.textContent = message;
  }

  function sanitizeArticleImageSrc(rawValue) {
    if (typeof rawValue !== 'string') return '';
    const trimmed = rawValue.trim();
    if (!trimmed || trimmed.length > MAX_IMAGE_STR_LEN) return '';

    if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) {
      return trimmed;
    }
    if (/^(assets\/(images|aistudio)\/|\/assets\/(images|aistudio)\/)[a-zA-Z0-9._/-]+$/.test(trimmed) && !trimmed.includes('..')) {
      return trimmed.replace(/^\//, '');
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch (_err) {
      return '';
    }
    return '';
  }

  function compressImageFileToDataUrl(file, maxWidth = 1200, quality = 0.84) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please choose a valid PNG, JPEG, WebP, or GIF image.'));
        return;
      }
      if (/svg/i.test(file.type)) {
        reject(new Error('For security, please upload a raster image (PNG, JPG, WebP, or GIF).'));
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        reject(new Error('Image file is too large (max 12 MB before optimization).'));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Unable to read image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid or unsupported image file.'));
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const targetWidth = Math.max(1, Math.round(img.width * scale));
          const targetHeight = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Browser canvas unavailable for image processing.'));
            return;
          }
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
          const outputMime = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
          let dataUrl = canvas.toDataURL(outputMime, quality);
          if (!dataUrl.startsWith('data:image/')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
          if (dataUrl.length > MAX_IMAGE_STR_LEN) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.72);
          }
          if (dataUrl.length > MAX_IMAGE_STR_LEN) {
            reject(new Error('Compressed image is still too large. Please use a smaller image.'));
            return;
          }
          resolve(dataUrl);
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugifyFilename(title) {
    const clean = String(title || 'article')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70);
    return clean || 'executive-article';
  }

  function downloadBlobFile(filename, textContent, mimeType) {
    const blob = new Blob([textContent], { type: mimeType });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  }

  function sanitizePdfSrc(rawValue) {
    if (typeof rawValue !== 'string') return '';
    const trimmed = rawValue.trim();
    if (!trimmed || trimmed.includes('..')) return '';
    if (/^(assets\/(documents|aistudio)\/|\/assets\/(documents|aistudio)\/)[a-zA-Z0-9._-]+\.pdf$/i.test(trimmed)) {
      return trimmed.replace(/^\//, '');
    }
    if (/^\/api\/documents\/[a-zA-Z0-9._-]+\.pdf(\?download=1)?$/i.test(trimmed)) {
      return trimmed;
    }
    if (trimmed.startsWith('blob:')) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch (_err) {
      return '';
    }
    return '';
  }

  function resolveDocumentPdfUrl(doc) {
    if (!doc || typeof doc.pdfPath !== 'string' || !doc.pdfPath) return '';
    if (sessionPdfBlobUrls.has(doc.pdfPath)) {
      return sessionPdfBlobUrls.get(doc.pdfPath) || '';
    }
    return sanitizePdfSrc(doc.pdfPath);
  }

  function formatFileSize(bytes) {
    if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function readFileAsBytes(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Unable to read selected file.'));
      reader.onload = () => resolve(new Uint8Array(reader.result));
      reader.readAsArrayBuffer(file);
    });
  }

  async function validatePdfFile(file) {
    if (!file) return 'Please choose a PDF file.';
    if (file.size === 0) return 'The selected PDF file is empty.';
    if (file.size > MAX_DOC_PDF_BYTES) {
      return `PDF file is too large (${formatFileSize(file.size)}). Maximum allowed size is 10 MB.`;
    }
    const headerBuf = await file.slice(0, 5).arrayBuffer();
    const header = new Uint8Array(headerBuf);
    const sig = String.fromCharCode(...header);
    if (sig !== '%PDF-') {
      return 'Unsupported file. Please select a valid PDF (.pdf) document.';
    }
    return '';
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function utf8ToBase64(str) {
    return bytesToBase64(new TextEncoder().encode(str));
  }

  function insertTextAtCursor(textarea, snippet) {
    if (!textarea) return;
    const start = typeof textarea.selectionStart === 'number' ? textarea.selectionStart : textarea.value.length;
    const end = typeof textarea.selectionEnd === 'number' ? textarea.selectionEnd : textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const prefix = before.length > 0 && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : '';
    const suffix = after.length > 0 && !after.startsWith('\n\n') ? (after.startsWith('\n') ? '\n' : '\n\n') : '';
    const inserted = `${prefix}${snippet}${suffix}`;
    textarea.value = `${before}${inserted}${after}`;
    const cursorPos = before.length + inserted.length;
    textarea.focus();
    textarea.setSelectionRange(cursorPos, cursorPos);
  }

  function clearEditQueryParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('edit')) {
        url.searchParams.delete('edit');
        window.history.replaceState(null, '', url.toString());
      }
    } catch (_err) {
      // Ignore history errors
    }
  }

  function createInlineImagesManager({
    textarea,
    container,
    panel,
    panelTitleEl,
    urlInput,
    captionInput,
    confirmBtn,
    cancelBtn,
    placeholderPanel,
    feedbackEl,
    defaultInsertTitle = 'Insert Image at Cursor',
    defaultInsertBtnLabel = 'Insert Image',
  }) {
    let replacingLineIndex = -1;
    let debounceTimer = null;

    function clearReplaceMode() {
      replacingLineIndex = -1;
      if (panelTitleEl) panelTitleEl.textContent = defaultInsertTitle;
      if (confirmBtn) confirmBtn.textContent = defaultInsertBtnLabel;
    }

    function openForInsert() {
      clearReplaceMode();
      if (urlInput) urlInput.value = '';
      if (captionInput) captionInput.value = '';
      if (panel) panel.style.display = 'flex';
      if (placeholderPanel) placeholderPanel.style.display = 'none';
    }

    function openForReplace(entry) {
      replacingLineIndex = entry.lineIndex;
      if (panelTitleEl) {
        panelTitleEl.textContent =
          entry.kind === 'placeholder'
            ? 'Replace Placeholder with Image'
            : 'Replace or Edit Inline Image';
      }
      if (confirmBtn) confirmBtn.textContent = 'Save Image Change';
      if (urlInput) urlInput.value = entry.kind === 'image' ? entry.src : '';
      if (captionInput) captionInput.value = entry.caption || '';
      if (placeholderPanel) placeholderPanel.style.display = 'none';
      if (panel) {
        panel.style.display = 'flex';
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (urlInput) setTimeout(() => urlInput.focus(), 50);
    }

    function parseMediaLines() {
      if (!textarea) return [];
      const lines = textarea.value.replace(/\r\n/g, '\n').split('\n');
      const items = [];
      lines.forEach((rawLine, idx) => {
        const line = rawLine.trim();
        const imgMatch = /^\[IMAGE:\s*([^|\]]+?)(?:\s*\|\s*([^\]]*))?\]$/i.exec(line);
        if (imgMatch) {
          const rawSrc = imgMatch[1].trim();
          const caption = (imgMatch[2] || '').trim();
          if (rawSrc.toLowerCase() === 'placeholder') {
            items.push({ lineIndex: idx, kind: 'placeholder', src: '', caption: caption || 'Reference Image Placeholder' });
          } else {
            items.push({ lineIndex: idx, kind: 'image', src: rawSrc, caption });
          }
          return;
        }
        const phMatch = /^\[IMAGE_PLACEHOLDER:\s*([^|\]]+?)(?:\s*\|\s*([^\]]*))?\]$/i.exec(line);
        if (phMatch) {
          items.push({
            lineIndex: idx,
            kind: 'placeholder',
            src: '',
            caption: phMatch[1].trim(),
            desc: (phMatch[2] || '').trim(),
          });
          return;
        }
        const mdMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
        if (mdMatch) {
          const alt = mdMatch[1].trim();
          const rawUrl = mdMatch[2].trim();
          if (rawUrl.toLowerCase() === 'placeholder') {
            items.push({ lineIndex: idx, kind: 'placeholder', src: '', caption: alt || 'Reference Image Placeholder' });
          } else {
            items.push({ lineIndex: idx, kind: 'image', src: rawUrl, caption: alt });
          }
        }
      });
      return items;
    }

    function removeLineAt(lineIndex) {
      if (!textarea) return;
      const lines = textarea.value.replace(/\r\n/g, '\n').split('\n');
      if (lineIndex < 0 || lineIndex >= lines.length) return;
      lines.splice(lineIndex, 1);
      textarea.value = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      if (replacingLineIndex === lineIndex) {
        clearReplaceMode();
        if (panel) panel.style.display = 'none';
      } else if (replacingLineIndex > lineIndex) {
        replacingLineIndex -= 1;
      }
      render();
      if (feedbackEl) setStudioFeedback(feedbackEl, 'success', 'Image block removed from content.');
    }

    function applyTag(tag) {
      if (!textarea) return false;
      if (replacingLineIndex >= 0) {
        const lines = textarea.value.replace(/\r\n/g, '\n').split('\n');
        if (replacingLineIndex < lines.length) {
          lines[replacingLineIndex] = tag;
          textarea.value = lines.join('\n');
          clearReplaceMode();
          render();
          return true;
        }
        clearReplaceMode();
      }
      insertTextAtCursor(textarea, tag);
      render();
      return false;
    }

    function render() {
      if (!container) return;
      const items = parseMediaLines();
      container.replaceChildren();
      if (items.length === 0) {
        container.style.display = 'none';
        return;
      }
      container.style.display = '';
      const header = document.createElement('div');
      header.className = 'editor-media-manager-header';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = `Images & Placeholders in Content (${items.length})`;
      header.appendChild(titleSpan);
      container.appendChild(header);

      const list = document.createElement('div');
      list.className = 'editor-media-list';

      items.forEach((entry, i) => {
        const row = document.createElement('div');
        row.className = 'editor-media-item';

        const cleanSrc = entry.kind === 'image' ? sanitizeArticleImageSrc(entry.src) : '';
        if (cleanSrc) {
          const img = document.createElement('img');
          img.className = 'editor-media-thumb';
          img.src = cleanSrc;
          img.alt = entry.caption || `Inline image ${i + 1}`;
          img.referrerPolicy = 'no-referrer';
          row.appendChild(img);
        } else {
          const ph = document.createElement('div');
          ph.className = 'editor-media-thumb-placeholder';
          ph.textContent = entry.kind === 'placeholder' ? 'Slot' : 'Image';
          row.appendChild(ph);
        }

        const info = document.createElement('div');
        info.className = 'editor-media-info';
        const labelEl = document.createElement('div');
        labelEl.className = 'editor-media-title';
        labelEl.textContent =
          entry.caption ||
          (entry.kind === 'placeholder' ? `Placeholder #${i + 1}` : `Inline Image #${i + 1}`);
        const subEl = document.createElement('div');
        subEl.className = 'editor-media-sub';
        if (entry.kind === 'placeholder') {
          subEl.textContent = entry.desc ? `Placeholder · ${entry.desc}` : 'Reference placeholder frame';
        } else if (entry.src.startsWith('data:image/')) {
          subEl.textContent = 'Uploaded image (embedded)';
        } else {
          subEl.textContent = entry.src;
        }
        info.append(labelEl, subEl);

        const actions = document.createElement('div');
        actions.className = 'editor-media-actions';

        const replaceBtn = document.createElement('button');
        replaceBtn.type = 'button';
        replaceBtn.className = 'studio-btn studio-btn-secondary';
        replaceBtn.textContent = entry.kind === 'placeholder' ? 'Add Image' : 'Replace / Edit';
        replaceBtn.addEventListener('click', () => openForReplace(entry));

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'studio-btn studio-btn-danger';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => removeLineAt(entry.lineIndex));

        actions.append(replaceBtn, removeBtn);
        row.append(info, actions);
        list.appendChild(row);
      });

      container.appendChild(list);
    }

    textarea?.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(render, 200);
    });
    cancelBtn?.addEventListener('click', () => {
      clearReplaceMode();
    });

    return { render, openForInsert, clearReplaceMode, applyTag };
  }

  function extractStructuredTextFromHtml(htmlString) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(htmlString || ''), 'text/html');
    doc.querySelectorAll('script, style, iframe, object, embed, noscript, svg, template').forEach((el) => el.remove());
    const lines = [];
    const root = doc.body || doc.documentElement;
    if (!root) return '';
    const nodes = root.querySelectorAll('h1, h2, h3, p, li');
    nodes.forEach((node) => {
      const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text) return;
      const tag = node.tagName.toLowerCase();
      if (tag === 'h1' || tag === 'h2') {
        lines.push(`## ${text}`, '');
      } else if (tag === 'h3') {
        lines.push(`### ${text}`, '');
      } else if (tag === 'li') {
        lines.push(`- ${text}`);
      } else {
        lines.push(text, '');
      }
    });
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function sanitizeInlineHref(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!/^https?:\/\//i.test(trimmed)) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
      return parsed.href;
    } catch {
      return '';
    }
  }

  function stripInlineMarkdown(text) {
    return String(text || '')
      .replace(/`([^`\n]+)`/g, '$1')
      .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '$1')
      .replace(/\*\*([^*\n]+(?:\*(?!\*)[^*\n]*)*)\*\*/g, '$1')
      .replace(/\*([^\s*\n](?:[^*\n]*[^\s*\n])?)\*/g, '$1')
      .trim();
  }

  function tokenizeInlineMarkdown(text) {
    const str = String(text || '');
    const tokens = [];
    const pattern =
      /`([^`\n]+)`|\*\*([^\s*\n](?:[^*\n]*[^\s*\n])?|\*\*)\*\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|\*([^\s*\n](?:[^*\n]*[^\s*\n])?)\*/g;
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(str)) !== null) {
      const idx = match.index;
      // Avoid italicizing mid-word asterisks like 2*x*3
      if (match[5] !== undefined && idx > 0 && /[A-Za-z0-9]/.test(str[idx - 1])) {
        pattern.lastIndex = idx + 1;
        continue;
      }
      if (idx > lastIndex) {
        tokens.push({ type: 'text', value: str.slice(lastIndex, idx) });
      }
      if (match[1] !== undefined) {
        tokens.push({ type: 'code', value: match[1] });
      } else if (match[2] !== undefined && match[2] !== '**') {
        tokens.push({ type: 'strong', value: match[2] });
      } else if (match[3] !== undefined && match[4] !== undefined) {
        const href = sanitizeInlineHref(match[4]);
        if (href) {
          tokens.push({ type: 'link', label: match[3], href });
        } else {
          tokens.push({ type: 'text', value: match[0] });
        }
      } else if (match[5] !== undefined) {
        tokens.push({ type: 'em', value: match[5] });
      } else {
        tokens.push({ type: 'text', value: match[0] });
      }
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < str.length) {
      tokens.push({ type: 'text', value: str.slice(lastIndex) });
    }
    return tokens;
  }

  function appendInlineMarkdown(parent, text, depth = 0) {
    if (depth > 2) {
      parent.appendChild(document.createTextNode(String(text || '')));
      return;
    }
    tokenizeInlineMarkdown(text).forEach((tok) => {
      if (tok.type === 'code') {
        const code = document.createElement('code');
        code.className = 'article-inline-code';
        code.textContent = tok.value;
        parent.appendChild(code);
      } else if (tok.type === 'strong') {
        const strong = document.createElement('strong');
        appendInlineMarkdown(strong, tok.value, depth + 1);
        parent.appendChild(strong);
      } else if (tok.type === 'em') {
        const em = document.createElement('em');
        appendInlineMarkdown(em, tok.value, depth + 1);
        parent.appendChild(em);
      } else if (tok.type === 'link') {
        const a = document.createElement('a');
        a.className = 'article-inline-link';
        a.href = tok.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = tok.label;
        parent.appendChild(a);
      } else {
        parent.appendChild(document.createTextNode(tok.value));
      }
    });
  }

  function renderInlineMarkdownToHtml(text, depth = 0) {
    if (depth > 2) return escapeHtml(text);
    return tokenizeInlineMarkdown(text)
      .map((tok) => {
        if (tok.type === 'code') return `<code>${escapeHtml(tok.value)}</code>`;
        if (tok.type === 'strong') return `<strong>${renderInlineMarkdownToHtml(tok.value, depth + 1)}</strong>`;
        if (tok.type === 'em') return `<em>${renderInlineMarkdownToHtml(tok.value, depth + 1)}</em>`;
        if (tok.type === 'link') {
          return `<a href="${escapeHtml(tok.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tok.label)}</a>`;
        }
        return escapeHtml(tok.value);
      })
      .join('');
  }

  function splitMarkdownTableRow(line) {
    let trimmed = String(line || '').trim();
    if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
    if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) trimmed = trimmed.slice(0, -1);
    const cells = [];
    let current = '';
    for (let i = 0; i < trimmed.length; i += 1) {
      if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
        current += '|';
        i += 1;
      } else if (trimmed[i] === '|') {
        cells.push(current.trim());
        current = '';
      } else {
        current += trimmed[i];
      }
    }
    cells.push(current.trim());
    return cells;
  }

  function parseTableDelimiterRow(line) {
    if (!String(line || '').includes('|')) return null;
    const cells = splitMarkdownTableRow(line);
    if (cells.length < 2) return null;
    const alignments = [];
    for (let i = 0; i < cells.length; i += 1) {
      const c = cells[i].replace(/\s+/g, '');
      if (!/^:?-{3,}:?$/.test(c)) return null;
      if (c.startsWith(':') && c.endsWith(':')) alignments.push('center');
      else if (c.endsWith(':')) alignments.push('right');
      else alignments.push('left');
    }
    return alignments;
  }

  function parseVisualPlaceholderQuote(qLines) {
    const cleaned = qLines.map((l) => l.trim()).filter(Boolean);
    if (cleaned.length === 0) return null;
    if (!/^\*{0,2}\[VISUAL PLACEHOLDER\]\*{0,2}$/i.test(cleaned[0])) return null;

    let visualType = '';
    let caption = '';
    const descParts = [];
    let activeField = '';

    for (let i = 1; i < cleaned.length; i += 1) {
      const item = cleaned[i].replace(/^[-*•]\s+/, '').trim();
      const typeMatch = /^\*{0,2}Type:\*{0,2}\s*(.+)$/i.exec(item);
      if (typeMatch) {
        visualType = stripInlineMarkdown(typeMatch[1]);
        activeField = 'type';
        continue;
      }
      const capMatch = /^\*{0,2}(?:Suggested\s+)?Caption:\*{0,2}\s*(.+)$/i.exec(item);
      if (capMatch) {
        caption = capMatch[1].trim();
        activeField = 'caption';
        continue;
      }
      const descMatch = /^\*{0,2}Description(?:\s*\/\s*Prompt)?:\*{0,2}\s*(.+)$/i.exec(item)
        || /^\*{0,2}Prompt:\*{0,2}\s*(.+)$/i.exec(item);
      if (descMatch) {
        descParts.push(descMatch[1].trim());
        activeField = 'desc';
        continue;
      }
      if (activeField === 'desc') descParts.push(item);
      else if (activeField === 'caption' && !caption) caption = item;
      else descParts.push(item);
    }

    return {
      type: 'placeholder',
      visualType,
      title: caption || 'Planned Visual Reference',
      desc: descParts.join(' ').trim(),
    };
  }

  function parseArticleBlocks(content, depth = 0) {
    const blocks = [];
    const lines = String(content || '').replace(/\r\n/g, '\n').split('\n');
    let paragraphLines = [];
    let ulItems = [];
    let olItems = [];
    let olStart = 1;
    let quoteLines = [];

    function flushParagraph() {
      if (paragraphLines.length === 0) return;
      const text = paragraphLines.join(' ').trim();
      paragraphLines = [];
      if (text) blocks.push({ type: 'p', text });
    }

    function flushUl() {
      if (ulItems.length === 0) return;
      blocks.push({ type: 'ul', items: [...ulItems] });
      ulItems = [];
    }

    function flushOl() {
      if (olItems.length === 0) return;
      blocks.push({ type: 'ol', items: [...olItems], start: olStart });
      olItems = [];
      olStart = 1;
    }

    function flushQuote() {
      if (quoteLines.length === 0) return;
      const captured = [...quoteLines];
      quoteLines = [];
      const placeholder = parseVisualPlaceholderQuote(captured);
      if (placeholder) {
        blocks.push(placeholder);
      } else {
        const innerBlocks =
          depth < 1
            ? parseArticleBlocks(captured.join('\n'), depth + 1)
            : [{ type: 'p', text: captured.join(' ').trim() }];
        if (innerBlocks.length > 0) {
          blocks.push({ type: 'blockquote', blocks: innerBlocks });
        }
      }
    }

    function flushAll() {
      flushParagraph();
      flushUl();
      flushOl();
      flushQuote();
    }

    for (let i = 0; i < lines.length; i += 1) {
      const rawLine = lines[i];
      const line = rawLine.trim();

      // Fenced code blocks
      const fenceMatch = /^```([a-zA-Z0-9_+-]*)\s*$/.exec(line);
      if (fenceMatch) {
        flushAll();
        const lang = (fenceMatch[1] || '').trim().toLowerCase();
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i += 1;
        }
        blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
        continue;
      }

      if (!line) {
        flushAll();
        continue;
      }

      // Blockquotes (including structured > **[VISUAL PLACEHOLDER]** blocks)
      const quoteMatch = /^>\s?(.*)$/.exec(line);
      if (quoteMatch) {
        flushParagraph();
        flushUl();
        flushOl();
        quoteLines.push(quoteMatch[1]);
        continue;
      }
      flushQuote();

      // Horizontal rules
      if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) {
        flushAll();
        blocks.push({ type: 'hr' });
        continue;
      }

      // Headings (# and ## -> h2 since page renders <h1>; ### and #### -> h3)
      const h3Match = /^#{3,4}\s+(.+)$/.exec(line);
      if (h3Match) {
        flushAll();
        blocks.push({ type: 'h3', text: h3Match[1].trim() });
        continue;
      }

      const h2Match = /^#{1,2}\s+(.+)$/.exec(line);
      if (h2Match) {
        flushAll();
        blocks.push({ type: 'h2', text: h2Match[1].trim() });
        continue;
      }

      // Markdown pipe tables
      if (line.includes('|') && i + 1 < lines.length) {
        const alignments = parseTableDelimiterRow(lines[i + 1]);
        if (alignments) {
          const headers = splitMarkdownTableRow(line);
          if (headers.length >= 2) {
            flushAll();
            const colCount = headers.length;
            const normAlign = headers.map((_, idx) => alignments[idx] || 'left');
            const rows = [];
            i += 2;
            while (i < lines.length) {
              const rowLine = lines[i].trim();
              if (!rowLine || !rowLine.includes('|')) {
                i -= 1;
                break;
              }
              if (/^(?:#{1,4}\s|>|```|[-*•]\s|\d+\.\s|\[IMAGE)/.test(rowLine)) {
                i -= 1;
                break;
              }
              const cells = splitMarkdownTableRow(rowLine);
              const normalized = [];
              for (let c = 0; c < colCount; c += 1) {
                normalized.push(cells[c] !== undefined ? cells[c] : '');
              }
              rows.push(normalized);
              i += 1;
            }
            blocks.push({ type: 'table', headers, alignments: normAlign, rows });
            continue;
          }
        }
      }

      // Ordered lists
      const olMatch = /^(\d+)\.\s+(.+)$/.exec(line);
      if (olMatch) {
        flushParagraph();
        flushUl();
        if (olItems.length === 0) olStart = parseInt(olMatch[1], 10) || 1;
        olItems.push(olMatch[2].trim());
        continue;
      }

      // Unordered lists
      const bulletMatch = /^[-*•]\s+(.+)$/.exec(line);
      if (bulletMatch) {
        flushParagraph();
        flushOl();
        ulItems.push(bulletMatch[1].trim());
        continue;
      }

      // Legacy [IMAGE_PLACEHOLDER: title | desc]
      const placeholderMatch = /^\[IMAGE_PLACEHOLDER:\s*([^|\]]+?)(?:\s*\|\s*([^\]]*))?\]$/i.exec(line);
      if (placeholderMatch) {
        flushAll();
        blocks.push({
          type: 'placeholder',
          visualType: '',
          title: placeholderMatch[1].trim(),
          desc: (placeholderMatch[2] || '').trim(),
        });
        continue;
      }

      // Inline [IMAGE: src | caption]
      const imageMatch = /^\[IMAGE:\s*([^|\]]+?)(?:\s*\|\s*([^\]]*))?\]$/i.exec(line);
      if (imageMatch) {
        flushAll();
        const rawSrc = imageMatch[1].trim();
        const caption = (imageMatch[2] || '').trim();
        if (rawSrc.toLowerCase() === 'placeholder') {
          blocks.push({
            type: 'placeholder',
            visualType: '',
            title: caption || 'Reference Image Placeholder',
            desc: 'Replace placeholder tag with architecture diagram or chart.',
          });
        } else {
          const cleanSrc = sanitizeArticleImageSrc(rawSrc);
          if (cleanSrc) {
            blocks.push({ type: 'image', src: cleanSrc, caption });
          } else {
            blocks.push({
              type: 'placeholder',
              visualType: '',
              title: caption || 'External Image Reference',
              desc: 'Invalid or unsupported image path.',
            });
          }
        }
        continue;
      }

      // Standard Markdown image ![alt](url)
      const mdImgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
      if (mdImgMatch) {
        flushAll();
        const alt = mdImgMatch[1].trim();
        const rawUrl = mdImgMatch[2].trim();
        if (rawUrl.toLowerCase() === 'placeholder') {
          blocks.push({
            type: 'placeholder',
            visualType: '',
            title: alt || 'Reference Image Placeholder',
            desc: 'Replace placeholder tag with your reference architecture diagram.',
          });
        } else {
          const cleanSrc = sanitizeArticleImageSrc(rawUrl);
          if (cleanSrc) {
            blocks.push({ type: 'image', src: cleanSrc, caption: alt });
          }
        }
        continue;
      }

      flushUl();
      flushOl();
      paragraphLines.push(line);
    }

    flushAll();
    return blocks;
  }

  function renderArticleBlocksListToDom(container, blocks, options, headingState) {
    blocks.forEach((block) => {
      if (block.type === 'h2') {
        const el = document.createElement(options.assignHeadingIds ? 'h2' : 'h3');
        el.className = 'article-reader-h2';
        appendInlineMarkdown(el, block.text);
        if (options.assignHeadingIds) {
          const plain = stripInlineMarkdown(block.text);
          headingState.count += 1;
          const id = `sec-${headingState.count}-${slugifyFilename(plain).slice(0, 36)}`;
          el.id = id;
          headingState.headings.push({ id, text: plain, level: 2 });
        }
        container.appendChild(el);
      } else if (block.type === 'h3') {
        const el = document.createElement(options.assignHeadingIds ? 'h3' : 'h4');
        el.className = 'article-reader-h3';
        appendInlineMarkdown(el, block.text);
        if (options.assignHeadingIds) {
          const plain = stripInlineMarkdown(block.text);
          headingState.count += 1;
          const id = `sec-${headingState.count}-${slugifyFilename(plain).slice(0, 36)}`;
          el.id = id;
          headingState.headings.push({ id, text: plain, level: 3 });
        }
        container.appendChild(el);
      } else if (block.type === 'ul') {
        const ul = document.createElement('ul');
        ul.className = 'article-reader-list';
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendInlineMarkdown(li, itemText);
          ul.appendChild(li);
        });
        container.appendChild(ul);
      } else if (block.type === 'ol') {
        const ol = document.createElement('ol');
        ol.className = 'article-reader-list article-reader-ol';
        if (block.start && block.start !== 1) ol.start = block.start;
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendInlineMarkdown(li, itemText);
          ol.appendChild(li);
        });
        container.appendChild(ol);
      } else if (block.type === 'table') {
        const wrap = document.createElement('div');
        wrap.className = 'article-table-wrap';
        wrap.setAttribute('role', 'region');
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('aria-label', 'Structured comparison table');

        const table = document.createElement('table');
        table.className = 'article-reader-table';

        const thead = document.createElement('thead');
        const headRow = document.createElement('tr');
        block.headers.forEach((cell, idx) => {
          const th = document.createElement('th');
          th.scope = 'col';
          const align = block.alignments[idx];
          if (align === 'center') th.className = 'is-align-center';
          else if (align === 'right') th.className = 'is-align-right';
          appendInlineMarkdown(th, cell);
          headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        table.appendChild(thead);

        if (block.rows.length > 0) {
          const tbody = document.createElement('tbody');
          block.rows.forEach((row) => {
            const tr = document.createElement('tr');
            row.forEach((cell, idx) => {
              const td = document.createElement('td');
              const align = block.alignments[idx];
              if (align === 'center') td.className = 'is-align-center';
              else if (align === 'right') td.className = 'is-align-right';
              appendInlineMarkdown(td, cell);
              tr.appendChild(td);
            });
            tbody.appendChild(tr);
          });
          table.appendChild(tbody);
        }

        wrap.appendChild(table);
        container.appendChild(wrap);
      } else if (block.type === 'blockquote') {
        const bq = document.createElement('blockquote');
        bq.className = 'article-reader-blockquote';
        renderArticleBlocksListToDom(bq, block.blocks || [], { assignHeadingIds: false }, headingState);
        container.appendChild(bq);
      } else if (block.type === 'code') {
        const wrap = document.createElement('div');
        wrap.className = 'article-code-wrap';
        if (block.lang) {
          const header = document.createElement('div');
          header.className = 'article-code-header';
          header.textContent = block.lang;
          wrap.appendChild(header);
        }
        const pre = document.createElement('pre');
        pre.className = 'article-code-block';
        const code = document.createElement('code');
        code.textContent = block.code;
        pre.appendChild(code);
        wrap.appendChild(pre);
        container.appendChild(wrap);
      } else if (block.type === 'hr') {
        const hr = document.createElement('hr');
        hr.className = 'article-reader-hr';
        container.appendChild(hr);
      } else if (block.type === 'image') {
        const fig = document.createElement('figure');
        fig.className = 'article-inline-figure';
        const img = document.createElement('img');
        img.src = block.src;
        img.alt = stripInlineMarkdown(block.caption || 'Document architecture illustration');
        img.loading = 'lazy';
        img.referrerPolicy = 'no-referrer';
        fig.appendChild(img);
        if (block.caption) {
          const cap = document.createElement('figcaption');
          appendInlineMarkdown(cap, block.caption);
          fig.appendChild(cap);
        }
        container.appendChild(fig);
      } else if (block.type === 'placeholder') {
        const box = document.createElement('aside');
        box.className = 'article-placeholder-frame';
        box.setAttribute('aria-label', 'Planned visual placeholder');

        const metaRow = document.createElement('div');
        metaRow.className = 'article-placeholder-meta';

        const iconWrap = document.createElement('span');
        iconWrap.className = 'article-placeholder-icon';
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';

        const badge = document.createElement('span');
        badge.className = 'article-placeholder-badge';
        badge.textContent = block.visualType
          ? `Visual Placeholder · ${block.visualType}`
          : 'Visual Placeholder';

        metaRow.append(iconWrap, badge);

        const title = document.createElement('div');
        title.className = 'article-placeholder-title';
        appendInlineMarkdown(title, block.title);

        box.append(metaRow, title);
        if (block.desc) {
          const desc = document.createElement('p');
          desc.className = 'article-placeholder-desc';
          appendInlineMarkdown(desc, block.desc);
          box.appendChild(desc);
        }
        container.appendChild(box);
      } else {
        const p = document.createElement('p');
        appendInlineMarkdown(p, block.text);
        container.appendChild(p);
      }
    });
  }

  function renderArticleBlocksToDom(container, content, options = {}) {
    container.innerHTML = '';
    const blocks = parseArticleBlocks(content);
    const headingState = { headings: [], count: 0 };
    renderArticleBlocksListToDom(container, blocks, options, headingState);
    return headingState.headings;
  }

  function renderBlocksToStandaloneHtml(blocks, fallbackTitle) {
    return blocks
      .map((block) => {
        if (block.type === 'h2') return `<h2>${renderInlineMarkdownToHtml(block.text)}</h2>`;
        if (block.type === 'h3') return `<h3>${renderInlineMarkdownToHtml(block.text)}</h3>`;
        if (block.type === 'ul') {
          return `<ul>${block.items.map((it) => `<li>${renderInlineMarkdownToHtml(it)}</li>`).join('')}</ul>`;
        }
        if (block.type === 'ol') {
          const startAttr = block.start && block.start !== 1 ? ` start="${block.start}"` : '';
          return `<ol${startAttr}>${block.items.map((it) => `<li>${renderInlineMarkdownToHtml(it)}</li>`).join('')}</ol>`;
        }
        if (block.type === 'table') {
          const ths = block.headers
            .map((cell, idx) => {
              const cls = block.alignments[idx] === 'center' ? ' class="c"' : block.alignments[idx] === 'right' ? ' class="r"' : '';
              return `<th scope="col"${cls}>${renderInlineMarkdownToHtml(cell)}</th>`;
            })
            .join('');
          const trs = block.rows
            .map(
              (row) =>
                `<tr>${row
                  .map((cell, idx) => {
                    const cls = block.alignments[idx] === 'center' ? ' class="c"' : block.alignments[idx] === 'right' ? ' class="r"' : '';
                    return `<td${cls}>${renderInlineMarkdownToHtml(cell)}</td>`;
                  })
                  .join('')}</tr>`
            )
            .join('');
          return `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        if (block.type === 'blockquote') {
          return `<blockquote>${renderBlocksToStandaloneHtml(block.blocks || [], fallbackTitle)}</blockquote>`;
        }
        if (block.type === 'code') {
          const label = block.lang ? `<div class="code-lang">${escapeHtml(block.lang)}</div>` : '';
          return `<div class="code-wrap">${label}<pre><code>${escapeHtml(block.code)}</code></pre></div>`;
        }
        if (block.type === 'hr') return '<hr>';
        if (block.type === 'image') {
          return `<figure class="figure"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(
            stripInlineMarkdown(block.caption || fallbackTitle)
          )}">${block.caption ? `<figcaption>${renderInlineMarkdownToHtml(block.caption)}</figcaption>` : ''}</figure>`;
        }
        if (block.type === 'placeholder') {
          const label = block.visualType ? `Visual Placeholder · ${block.visualType}` : 'Visual Placeholder';
          return `<aside class="placeholder"><div class="ph-badge">${escapeHtml(label)}</div><div class="ph-title">${renderInlineMarkdownToHtml(
            block.title
          )}</div>${block.desc ? `<div class="ph-desc">${renderInlineMarkdownToHtml(block.desc)}</div>` : ''}</aside>`;
        }
        return `<p>${renderInlineMarkdownToHtml(block.text)}</p>`;
      })
      .join('\n      ');
  }

  function buildStandaloneArticleHtml(article, options = {}) {
    const cleanCover = sanitizeArticleImageSrc(article.coverImage || '');
    const rawPdfPath = typeof article.pdfPath === 'string' && !article.pdfPath.startsWith('blob:')
      ? sanitizePdfSrc(article.pdfPath)
      : '';
    const backHref = options.backHref || 'articles.html';
    const backLabel = options.backLabel || 'Back to All Articles';
    const blocks = parseArticleBlocks(article.content);
    const tagsHtml =
      Array.isArray(article.tags) && article.tags.length > 0
        ? `<div class="tags">${article.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>`
        : '';

    const coverHtml = cleanCover
      ? `<figure class="figure"><img src="${escapeHtml(cleanCover)}" alt="${escapeHtml(article.coverCaption || article.title)}">${
          article.coverCaption ? `<figcaption>${escapeHtml(article.coverCaption)}</figcaption>` : ''
        }</figure>`
      : '';

    const metaStripHtml =
      Array.isArray(options.metaCells) && options.metaCells.length > 0
        ? `<div class="meta-strip">${options.metaCells
            .map(
              (cell) =>
                `<div class="meta-cell"><div class="meta-label">${escapeHtml(cell.label)}</div><div class="meta-val">${escapeHtml(cell.value)}</div></div>`
            )
            .join('')}</div>`
        : '';

    const pdfHtml = rawPdfPath
      ? `<div class="pdf-bar"><div><strong>Attached PDF:</strong> ${escapeHtml(article.pdfName || 'document.pdf')}${
          article.pdfSizeBytes ? ` (${escapeHtml(formatFileSize(article.pdfSizeBytes))})` : ''
        }</div><a class="pdf-btn" href="${escapeHtml(rawPdfPath)}" download>Download PDF</a></div>`
      : '';

    const bodyHtml = renderBlocksToStandaloneHtml(blocks, article.title);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(article.title)} | Pradeep Dhote</title>
  <meta name="description" content="${escapeHtml(article.summary)}">
  <style>
    :root { color-scheme: light dark; --bg: #f8fafc; --surface: #ffffff; --surface-alt: #f1f5f9; --text: #0f172a; --muted: #475569; --border: #e2e8f0; --accent: #2563eb; }
    @media (prefers-color-scheme: dark) {
      :root { --bg: #020817; --surface: #0f172a; --surface-alt: #1e293b; --text: #f8fafc; --muted: #94a3b8; --border: #1e293b; --accent: #38bdf8; }
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: var(--bg); color: var(--text); line-height: 1.75; }
    .topbar { border-bottom: 1px solid var(--border); background: var(--surface); padding: 1rem 1.5rem; }
    .topbar-inner { max-width: 920px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .brand { font-weight: 700; text-decoration: none; color: var(--text); letter-spacing: 0.02em; }
    .back-link { color: var(--accent); text-decoration: none; font-weight: 600; font-size: 0.92rem; }
    .back-link:hover { text-decoration: underline; }
    main { max-width: 920px; margin: 2.5rem auto 4rem auto; padding: 0 1.5rem; }
    article { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 2.5rem; }
    .meta { font-size: 0.88rem; color: var(--muted); font-weight: 500; margin-bottom: 0.75rem; }
    .cat { color: var(--accent); font-weight: 700; }
    h1 { font-size: clamp(1.75rem, 3vw, 2.35rem); line-height: 1.22; margin: 0 0 0.9rem 0; }
    .summary { font-size: 1.08rem; color: var(--muted); margin: 0 0 1.5rem 0; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border); }
    .meta-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; padding: 1rem 1.25rem; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); margin-bottom: 1.5rem; }
    .meta-label { font-size: 0.76rem; font-weight: 600; color: var(--muted); }
    .meta-val { font-size: 0.92rem; font-weight: 600; margin-top: 0.15rem; }
    .pdf-bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 0.9rem 1.15rem; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); margin-bottom: 1.5rem; font-size: 0.92rem; }
    .pdf-btn { display: inline-block; padding: 0.45rem 0.95rem; border-radius: 8px; background: var(--accent); color: #ffffff; text-decoration: none; font-weight: 600; font-size: 0.86rem; }
    h2 { font-size: 1.32rem; margin: 2rem 0 0.65rem 0; padding-top: 0.5rem; border-top: 1px solid var(--border); }
    h3 { font-size: 1.1rem; margin: 1.4rem 0 0.5rem 0; }
    p { margin: 0 0 1.1rem 0; max-width: 72ch; }
    ul, ol { margin: 0.25rem 0 1.2rem 1.4rem; padding: 0; max-width: 72ch; }
    li { margin-bottom: 0.45rem; }
    a { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.88em; background: var(--surface-alt); padding: 0.12rem 0.35rem; border-radius: 4px; border: 1px solid var(--border); }
    .code-wrap { margin: 1.25rem 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: var(--bg); }
    .code-lang { padding: 0.35rem 0.9rem; font-size: 0.78rem; font-weight: 600; color: var(--muted); border-bottom: 1px solid var(--border); background: var(--surface-alt); }
    pre { margin: 0; padding: 0.95rem 1.1rem; overflow-x: auto; font-size: 0.86rem; line-height: 1.55; }
    pre code { background: none; border: none; padding: 0; }
    .table-wrap { margin: 1.35rem 0; overflow-x: auto; border: 1px solid var(--border); border-radius: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 0.92rem; font-variant-numeric: tabular-nums; line-height: 1.55; }
    th, td { padding: 0.7rem 0.9rem; text-align: left; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { background: var(--surface-alt); font-weight: 600; color: var(--text); }
    tr:last-child td { border-bottom: none; }
    th.c, td.c { text-align: center; }
    th.r, td.r { text-align: right; }
    blockquote { margin: 1.35rem 0; padding: 1rem 1.25rem; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); max-width: 72ch; color: var(--muted); }
    blockquote > *:last-child { margin-bottom: 0; }
    hr { border: none; border-top: 1px solid var(--border); margin: 1.75rem 0; }
    .figure { margin: 1.5rem 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: var(--bg); }
    .figure img { width: 100%; max-height: 520px; object-fit: contain; display: block; }
    .figure figcaption { padding: 0.7rem 1rem; font-size: 0.86rem; color: var(--muted); border-top: 1px solid var(--border); background: var(--surface); }
    .placeholder { margin: 1.5rem 0; padding: 1.15rem 1.35rem; border: 1px dashed var(--border); border-radius: 10px; background: var(--bg); }
    .ph-badge { font-size: 0.8rem; font-weight: 600; color: var(--accent); margin-bottom: 0.3rem; }
    .ph-title { font-weight: 600; font-size: 0.98rem; margin-bottom: 0.3rem; }
    .ph-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.55; }
    .tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
    .tag { font-size: 0.82rem; color: var(--muted); border: 1px solid var(--border); border-radius: 6px; padding: 0.25rem 0.65rem; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="index.html">PRADEEP DHOTE</a>
      <a class="back-link" href="${escapeHtml(backHref)}">&larr; ${escapeHtml(backLabel)}</a>
    </div>
  </header>
  <main>
    <article>
      <div class="meta"><span class="cat">${escapeHtml(article.category)}</span> &middot; ${escapeHtml(
        formatDisplayDate(article.publishedAt)
      )} &middot; ${escapeHtml(article.readTime)} &middot; ${escapeHtml(article.author || 'Pradeep Dhote')}</div>
      <h1>${escapeHtml(article.title)}</h1>
      <p class="summary">${escapeHtml(article.summary)}</p>
      ${metaStripHtml}
      ${pdfHtml}
      ${coverHtml}
      ${bodyHtml}
      ${tagsHtml}
    </article>
  </main>
</body>
</html>
`;
  }

  function updateAuthButtonUI() {
    const isOwner = Boolean(authorToken);
    if (authBtn) {
      if (isOwner) {
        authBtn.textContent = 'Lock Author Studio';
        authBtn.setAttribute('aria-pressed', 'true');
      } else {
        authBtn.textContent = authorConfigured ? 'Unlock Author Studio' : 'Set Author Passcode';
        authBtn.setAttribute('aria-pressed', 'false');
      }
    }
    document.querySelectorAll('[data-owner-only]').forEach((el) => {
      el.style.display = isOwner ? '' : 'none';
    });
    if (!isOwner) {
      document.getElementById('writeArticleModal')?.classList.remove('active');
      document.getElementById('writeCaseStudyModal')?.classList.remove('active');
    }
    showStaticBannerIfNeeded();
  }

  async function refreshAuthorStatus() {
    if (isKnownStaticHost) {
      staticMode = true;
    } else {
      try {
        const headers = authorToken ? { Authorization: `Bearer ${authorToken}` } : {};
        const res = await fetch('/api/author/status', { headers });
        if (isJsonResponse(res)) {
          staticMode = false;
          const data = await res.json();
          authorConfigured = Boolean(data.configured);
          if (!data.authenticated) {
            authorToken = null;
          }
        } else {
          staticMode = true;
        }
      } catch (_err) {
        staticMode = true;
      }
    }

    if (staticMode) {
      const stored = readLocalJson(STATIC_AUTHOR_KEY, null);
      authorConfigured = Boolean(stored && typeof stored.hash === 'string' && typeof stored.salt === 'string');
    }

    showStaticBannerIfNeeded();
    updateAuthButtonUI();
    if (typeof window.__refreshStudioRender === 'function') {
      window.__refreshStudioRender();
    }
  }

  function openAuthModal(onUnlocked) {
    pendingAuthAction = typeof onUnlocked === 'function' ? onUnlocked : null;
    if (!authModal) return;

    if (!authorConfigured) {
      if (authTitle) authTitle.textContent = 'Set Your Author Passcode';
      if (authDesc) {
        authDesc.textContent = staticMode
          ? 'Owner access: create a browser-local passcode (min 6 characters). Live GitHub Pages updates also require your private GitHub token.'
          : 'Owner access: create your author passcode (minimum 6 characters) once to protect adding, editing, and deleting content, images, and PDFs.';
      }
      if (authLabel) authLabel.textContent = 'New Author Passcode *';
      if (authInput) authInput.setAttribute('autocomplete', 'new-password');
      if (authSubmitBtn) authSubmitBtn.textContent = 'Save & Unlock Studio';
    } else {
      if (authTitle) authTitle.textContent = 'Unlock Author Studio';
      if (authDesc) {
        authDesc.textContent =
          'Owner access: enter your author passcode to add, edit, or delete content and update images or PDFs.';
      }
      if (authLabel) authLabel.textContent = 'Author Passcode *';
      if (authInput) authInput.setAttribute('autocomplete', 'current-password');
      if (authSubmitBtn) authSubmitBtn.textContent = 'Unlock Studio';
    }

    setStudioFeedback(authFeedback, '', '');
    if (authForm) authForm.reset();
    authModal.classList.add('active');
    if (authInput) setTimeout(() => authInput.focus(), 50);
  }

  function ensureAuthorUnlocked(callback) {
    if (authorToken) {
      callback();
      return;
    }
    openAuthModal(callback);
  }

  if (authBtn) {
    authBtn.addEventListener('click', async () => {
      if (authorToken) {
        if (!staticMode) {
          try {
            await fetch('/api/author/logout', {
              method: 'POST',
              headers: { Authorization: `Bearer ${authorToken}` },
            });
          } catch (_err) {
            // Clear locally regardless
          }
        }
        authorToken = null;
        if (typeof window.__clearGitHubTokenSession === 'function') {
          window.__clearGitHubTokenSession();
        }
        updateAuthButtonUI();
        if (typeof window.__refreshStudioRender === 'function') {
          window.__refreshStudioRender();
        }
        return;
      }
      await refreshAuthorStatus();
      openAuthModal(() => {
        if (typeof window.__refreshStudioRender === 'function') {
          window.__refreshStudioRender();
        }
      });
    });
  }

  if (authForm && authInput && authSubmitBtn) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const passcode = authInput.value.trim();

      if (passcode.length < 6) {
        setStudioFeedback(authFeedback, 'error', 'Passcode must be at least 6 characters.');
        authInput.focus();
        return;
      }

      authSubmitBtn.disabled = true;

      if (staticMode) {
        try {
          const existing = readLocalJson(STATIC_AUTHOR_KEY, null);
          if (!existing || !existing.hash || !existing.salt) {
            const salt = generateStaticSalt();
            const hash = await hashStaticPasscode(passcode, salt);
            writeLocalJson(STATIC_AUTHOR_KEY, { salt, hash });
          } else {
            const candidate = await hashStaticPasscode(passcode, existing.salt);
            if (candidate !== existing.hash) {
              setStudioFeedback(authFeedback, 'error', 'Incorrect author passcode.');
              return;
            }
          }
          authorToken = 'static-session';
          authorConfigured = true;
          updateAuthButtonUI();
          authModal?.classList.remove('active');
          authForm.reset();
          if (typeof window.__refreshStudioRender === 'function') {
            window.__refreshStudioRender();
          }
          if (pendingAuthAction) {
            const action = pendingAuthAction;
            pendingAuthAction = null;
            action();
          }
        } finally {
          authSubmitBtn.disabled = false;
        }
        return;
      }

      const endpoint = authorConfigured ? '/api/author/login' : '/api/author/setup';
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode }),
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.token) {
          if (res.status === 409) {
            authorConfigured = true;
            updateAuthButtonUI();
          }
          setStudioFeedback(authFeedback, 'error', data.error || 'Authentication failed.');
          return;
        }

        authorToken = data.token;
        authorConfigured = true;
        updateAuthButtonUI();
        authModal?.classList.remove('active');
        authForm.reset();

        if (typeof window.__refreshStudioRender === 'function') {
          window.__refreshStudioRender();
        }
        if (pendingAuthAction) {
          const action = pendingAuthAction;
          pendingAuthAction = null;
          action();
        }
      } catch (_err) {
        setStudioFeedback(authFeedback, 'error', 'Network error while verifying passcode.');
      } finally {
        authSubmitBtn.disabled = false;
      }
    });
  }

  function closeModalOverlay(overlay) {
    if (!overlay) return;
    overlay.classList.remove('active');
    if (overlay.id === 'articleReaderModal') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('article')) {
        url.searchParams.delete('article');
        window.history.replaceState(null, '', url.toString());
      }
    }
  }

  document.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModalOverlay(btn.closest('.modal-overlay'));
    });
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModalOverlay(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach((m) => closeModalOverlay(m));
    }
  });

  refreshAuthorStatus();

  /* -------------------- SHARED GITHUB AUTO-DEPLOY (MEMORY-ONLY TOKEN) -------------------- */
  function getGitHubToken() {
    return ghMemoryToken || '';
  }

  function setGitHubToken(token) {
    ghMemoryToken = typeof token === 'string' ? token : '';
  }

  function getGitHubMeta(defaultFilePath) {
    const saved = readLocalJson(GH_META_STORAGE_KEY, null);
    if (saved && typeof saved === 'object') {
      return {
        repo: typeof saved.repo === 'string' ? saved.repo : '',
        branch: typeof saved.branch === 'string' && saved.branch ? saved.branch : 'main',
        filePath:
          typeof saved.filePath === 'string' && saved.filePath
            ? saved.filePath
            : defaultFilePath,
        autoSync: saved.autoSync !== false,
      };
    }
    return {
      repo: '',
      branch: 'main',
      filePath: defaultFilePath,
      autoSync: true,
    };
  }

  function saveGitHubMeta(meta) {
    writeLocalJson(GH_META_STORAGE_KEY, meta);
  }

  function isValidGitHubRepo(repo) {
    return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo);
  }

  function isValidGitHubBranch(branch) {
    return /^[A-Za-z0-9._/-]{1,80}$/.test(branch) && !branch.includes('..');
  }

  function isValidGitHubJsonPath(filePath) {
    return (
      /^[A-Za-z0-9._/-]{3,180}\.json$/i.test(filePath) &&
      !filePath.startsWith('/') &&
      !filePath.includes('..')
    );
  }

  function isValidGitHubRepoPath(filePath) {
    return (
      /^[A-Za-z0-9._/-]{3,200}\.(json|pdf)$/i.test(filePath) &&
      !filePath.startsWith('/') &&
      !filePath.includes('..')
    );
  }

  async function pushRepoFileToGitHub(repo, branch, filePath, base64Content, commitMessage, attempt = 1) {
    const token = getGitHubToken();
    if (!isValidGitHubRepo(repo) || !isValidGitHubBranch(branch) || !isValidGitHubRepoPath(filePath)) {
      throw new Error('Please configure a valid GitHub repository, branch, and file path.');
    }
    if (!token) {
      throw new Error('GitHub Personal Access Token is missing for this page session.');
    }

    const encodedPath = filePath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
    const apiBase = `https://api.github.com/repos/${repo}/contents/${encodedPath}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    };

    let existingSha;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const fileData = await getRes.json();
      if (fileData && typeof fileData.sha === 'string') {
        existingSha = fileData.sha;
      }
    } else if (getRes.status !== 404) {
      const errData = await getRes.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub lookup failed (${getRes.status}).`);
    }

    const putRes = await fetch(apiBase, {
      method: 'PUT',
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: commitMessage.slice(0, 120),
        content: base64Content,
        branch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });

    if ((putRes.status === 409 || putRes.status === 422) && attempt === 1) {
      return pushRepoFileToGitHub(repo, branch, filePath, base64Content, commitMessage, 2);
    }

    const putData = await putRes.json().catch(() => ({}));
    if (!putRes.ok) {
      throw new Error(putData.message || `GitHub commit failed (${putRes.status}).`);
    }

    const shortSha = putData?.commit?.sha ? putData.commit.sha.slice(0, 7) : 'committed';
    return { shortSha, repo };
  }

  async function deleteRepoFileFromGitHub(repo, branch, filePath, commitMessage) {
    const token = getGitHubToken();
    if (!token || !isValidGitHubRepo(repo) || !isValidGitHubBranch(branch) || !isValidGitHubRepoPath(filePath)) {
      return;
    }
    const encodedPath = filePath.split('/').map((seg) => encodeURIComponent(seg)).join('/');
    const apiBase = `https://api.github.com/repos/${repo}/contents/${encodedPath}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    };
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (!getRes.ok) return;
    const fileData = await getRes.json().catch(() => ({}));
    if (!fileData || typeof fileData.sha !== 'string') return;
    await fetch(apiBase, {
      method: 'DELETE',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: commitMessage.slice(0, 120),
        sha: fileData.sha,
        branch,
      }),
    });
  }

  function createGitHubSyncController(config) {
    const openBtn = document.getElementById('openGitHubSyncBtn');
    const openLabel = document.getElementById('openGitHubSyncLabel');
    const statusBar = document.getElementById('githubSyncStatusBar');
    const modal = document.getElementById('githubDeployModal');
    const form = document.getElementById('githubDeployForm');
    const repoInput = document.getElementById('ghRepoInput');
    const branchInput = document.getElementById('ghBranchInput');
    const filePathInput = document.getElementById('ghFilePathInput');
    const tokenInput = document.getElementById('ghTokenInput');
    const autoSyncCheckbox = document.getElementById('ghAutoSyncCheckbox');
    const disconnectBtn = document.getElementById('ghDisconnectBtn');
    const pushNowBtn = document.getElementById('ghPushNowBtn');
    const saveConnectBtn = document.getElementById('ghSaveConnectBtn');
    const feedbackEl = document.getElementById('githubDeployFeedback');

    function getDefaultPath() {
      return typeof config.getDefaultFilePath === 'function'
        ? config.getDefaultFilePath()
        : config.defaultFilePath;
    }

    function getEntityLabel() {
      return typeof config.getEntityLabel === 'function'
        ? config.getEntityLabel()
        : config.entityLabel;
    }

    function getMeta() {
      return getGitHubMeta(getDefaultPath());
    }

    function isConnected() {
      const meta = getMeta();
      return Boolean(isValidGitHubRepo(meta.repo) && getGitHubToken());
    }

    function updateButtonUI() {
      const meta = getMeta();
      const connected = Boolean(isValidGitHubRepo(meta.repo) && getGitHubToken());
      if (openLabel) {
        openLabel.textContent = connected ? `GitHub: ${meta.repo.split('/')[1]}` : 'GitHub Auto-Deploy';
      }
      if (disconnectBtn) {
        disconnectBtn.style.display = meta.repo || getGitHubToken() ? '' : 'none';
      }
    }

    function renderStatusBar(type, message, repoForActions) {
      if (!statusBar) return;
      statusBar.className = 'github-sync-status-bar';
      if (type === 'success') statusBar.classList.add('is-success');
      if (type === 'error') statusBar.classList.add('is-error');
      statusBar.innerHTML = '';

      const msgSpan = document.createElement('span');
      msgSpan.textContent = message;
      statusBar.appendChild(msgSpan);

      if (repoForActions && isValidGitHubRepo(repoForActions)) {
        const actionsLink = document.createElement('a');
        actionsLink.href = `https://github.com/${repoForActions}/actions`;
        actionsLink.target = '_blank';
        actionsLink.rel = 'noopener noreferrer';
        actionsLink.textContent = 'View GitHub Pages Build →';
        statusBar.appendChild(actionsLink);
      }

      statusBar.style.display = message ? 'flex' : 'none';
    }

    function resolveJsonTargetPath() {
      const meta = getMeta();
      const def = getDefaultPath();
      if (config.lockDefaultPath) return def;
      return isValidGitHubJsonPath(meta.filePath) ? meta.filePath : def;
    }

    async function pushJson(list, commitMessage) {
      const meta = getMeta();
      const targetPath = resolveJsonTargetPath();
      const jsonBody = `${JSON.stringify(list, null, 2)}\n`;
      return pushRepoFileToGitHub(meta.repo, meta.branch, targetPath, utf8ToBase64(jsonBody), commitMessage);
    }

    async function maybeSyncJson(list, commitMessage) {
      const meta = getMeta();
      if (!meta.autoSync || !isConnected()) return false;
      renderStatusBar('', `Syncing ${getEntityLabel()} update to ${meta.repo} (${meta.branch})...`, null);
      try {
        const result = await pushJson(list, commitMessage);
        renderStatusBar(
          'success',
          `Auto-synced to GitHub (${result.shortSha}). GitHub Pages is rebuilding now (~45s).`,
          result.repo
        );
        return true;
      } catch (err) {
        renderStatusBar(
          'error',
          `Saved locally, but GitHub sync failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
          meta.repo
        );
        return false;
      }
    }

    async function syncPdfAndJson(repoPdfPath, pdfBytes, list, commitMessage) {
      const meta = getMeta();
      if (!meta.autoSync || !isConnected()) return { synced: false };
      renderStatusBar('', `Uploading PDF & updating ${getEntityLabel()} in ${meta.repo}...`, null);
      try {
        await pushRepoFileToGitHub(
          meta.repo,
          meta.branch,
          repoPdfPath,
          bytesToBase64(pdfBytes),
          `docs: attach PDF ${repoPdfPath.split('/').pop()}`
        );
        const result = await pushJson(list, commitMessage);
        renderStatusBar(
          'success',
          `PDF and catalog committed to GitHub (${result.shortSha}). GitHub Pages is rebuilding (~45s).`,
          result.repo
        );
        return { synced: true, shortSha: result.shortSha };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        renderStatusBar('error', `GitHub sync failed: ${msg}`, meta.repo);
        return { synced: false, error: msg };
      }
    }

    async function removePdfAndSyncJson(repoPdfPath, list, commitMessage) {
      const meta = getMeta();
      if (!meta.autoSync || !isConnected()) return false;
      renderStatusBar('', `Updating ${getEntityLabel()} in ${meta.repo}...`, null);
      try {
        if (repoPdfPath) {
          await deleteRepoFileFromGitHub(
            meta.repo,
            meta.branch,
            repoPdfPath,
            `docs: remove PDF ${repoPdfPath.split('/').pop()}`
          ).catch(() => undefined);
        }
        const result = await pushJson(list, commitMessage);
        renderStatusBar(
          'success',
          `Updated on GitHub (${result.shortSha}). GitHub Pages is rebuilding (~45s).`,
          result.repo
        );
        return true;
      } catch (err) {
        renderStatusBar(
          'error',
          `Saved locally, but GitHub sync failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
          meta.repo
        );
        return false;
      }
    }

    window.__clearGitHubTokenSession = () => {
      setGitHubToken('');
      updateButtonUI();
    };

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => {
          const meta = getMeta();
          if (repoInput) repoInput.value = meta.repo;
          if (branchInput) branchInput.value = meta.branch;
          if (filePathInput) {
            filePathInput.value = config.lockDefaultPath ? getDefaultPath() : meta.filePath;
            filePathInput.readOnly = Boolean(config.lockDefaultPath);
          }
          if (tokenInput) tokenInput.value = getGitHubToken();
          if (autoSyncCheckbox) autoSyncCheckbox.checked = meta.autoSync;
          setStudioFeedback(feedbackEl, '', '');
          updateButtonUI();
          modal.classList.add('active');
        });
      });
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const repo = repoInput?.value.trim() || '';
        const branch = branchInput?.value.trim() || 'main';
        const filePath = (filePathInput?.value.trim() || getDefaultPath()).replace(/^\/+/, '');
        const token = tokenInput?.value.trim() || '';
        const autoSync = autoSyncCheckbox ? autoSyncCheckbox.checked : true;

        if (!isValidGitHubRepo(repo)) {
          setStudioFeedback(feedbackEl, 'error', 'Enter a valid repository in owner/repo format.');
          repoInput?.focus();
          return;
        }
        if (!isValidGitHubBranch(branch)) {
          setStudioFeedback(feedbackEl, 'error', 'Enter a valid branch name (e.g. main).');
          branchInput?.focus();
          return;
        }
        if (!isValidGitHubJsonPath(filePath)) {
          setStudioFeedback(feedbackEl, 'error', `File path must end with .json (e.g. ${getDefaultPath()}).`);
          filePathInput?.focus();
          return;
        }
        if (token.length < 10) {
          setStudioFeedback(feedbackEl, 'error', 'Enter a valid GitHub Personal Access Token.');
          tokenInput?.focus();
          return;
        }

        if (saveConnectBtn) {
          saveConnectBtn.disabled = true;
          saveConnectBtn.textContent = 'Verifying...';
        }
        setStudioFeedback(feedbackEl, '', 'Checking GitHub repository access...');

        try {
          const verifyRes = await fetch(`https://api.github.com/repos/${repo}`, {
            headers: {
              Accept: 'application/vnd.github+json',
              Authorization: `Bearer ${token}`,
              'X-GitHub-Api-Version': '2022-11-28',
            },
          });
          const repoInfo = await verifyRes.json().catch(() => ({}));
          if (!verifyRes.ok) {
            setStudioFeedback(
              feedbackEl,
              'error',
              repoInfo.message || `Unable to access ${repo} (${verifyRes.status}).`
            );
            return;
          }
          if (repoInfo.permissions && repoInfo.permissions.push === false) {
            setStudioFeedback(
              feedbackEl,
              'error',
              'Token has read-only access. Grant Contents: Read and write permission.'
            );
            return;
          }

          const existingMeta = getMeta();
          saveGitHubMeta({
            repo,
            branch,
            filePath: config.lockDefaultPath ? existingMeta.filePath : filePath,
            autoSync,
          });
          setGitHubToken(token);
          updateButtonUI();
          setStudioFeedback(
            feedbackEl,
            'success',
            `Connected to ${repo} (${branch}). Changes and PDF uploads will auto-sync during this page session.`
          );
          renderStatusBar(
            'success',
            `Connected to ${repo} (${branch}) for automatic GitHub Pages updates.`,
            repo
          );
        } catch (_err) {
          setStudioFeedback(feedbackEl, 'error', 'Network error while verifying GitHub repository.');
        } finally {
          if (saveConnectBtn) {
            saveConnectBtn.disabled = false;
            saveConnectBtn.textContent = 'Connect GitHub';
          }
        }
      });
    }

    if (pushNowBtn) {
      pushNowBtn.addEventListener('click', async () => {
        const repo = repoInput?.value.trim() || '';
        const branch = branchInput?.value.trim() || 'main';
        const filePath = (filePathInput?.value.trim() || getDefaultPath()).replace(/^\/+/, '');
        const token = tokenInput?.value.trim() || getGitHubToken();
        const autoSync = autoSyncCheckbox ? autoSyncCheckbox.checked : true;

        if (!isValidGitHubRepo(repo) || !isValidGitHubBranch(branch) || !isValidGitHubJsonPath(filePath) || token.length < 10) {
          setStudioFeedback(feedbackEl, 'error', 'Please fill in valid repository, branch, path, and token first.');
          return;
        }

        const existingMeta = getMeta();
        saveGitHubMeta({
          repo,
          branch,
          filePath: config.lockDefaultPath ? existingMeta.filePath : filePath,
          autoSync,
        });
        setGitHubToken(token);
        updateButtonUI();

        pushNowBtn.disabled = true;
        pushNowBtn.textContent = 'Pushing...';
        setStudioFeedback(feedbackEl, '', `Committing ${getDefaultPath()} to GitHub...`);

        try {
          const list = config.getList();
          const result = await pushJson(list, `chore(${getEntityLabel()}): sync ${list.length} entries via UI`);
          setStudioFeedback(
            feedbackEl,
            'success',
            `Pushed commit ${result.shortSha} to ${result.repo}. GitHub Pages is now rebuilding.`
          );
          renderStatusBar(
            'success',
            `Synced ${list.length} ${getEntityLabel()} entries (${result.shortSha}). GitHub Pages deploy triggered.`,
            result.repo
          );
        } catch (err) {
          setStudioFeedback(
            feedbackEl,
            'error',
            err instanceof Error ? err.message : 'Unable to push to GitHub.'
          );
        } finally {
          pushNowBtn.disabled = false;
          pushNowBtn.textContent = 'Push & Deploy Now';
        }
      });
    }

    if (disconnectBtn) {
      disconnectBtn.addEventListener('click', () => {
        saveGitHubMeta({ repo: '', branch: 'main', filePath: getDefaultPath(), autoSync: true });
        setGitHubToken('');
        if (repoInput) repoInput.value = '';
        if (tokenInput) tokenInput.value = '';
        updateButtonUI();
        setStudioFeedback(feedbackEl, 'success', 'GitHub Auto-Deploy disconnected.');
        renderStatusBar('', '', null);
      });
    }

    return {
      updateButtonUI,
      renderStatusBar,
      maybeSyncJson,
      syncPdfAndJson,
      removePdfAndSyncJson,
      isConnected,
    };
  }

  /* -------------------- SHARED DATA & PDF HELPERS -------------------- */
  const LOCKED_CASE_STUDY_DATES = Object.freeze({
    'cs-brd-coal-mine-ems-v1': '2025-10-24T12:00:00.000Z',
    'cs-brd-dgms-5g-private-network-coal-mine-v1': '2025-10-22T12:00:00.000Z',
    'cs-prd-coal-mine-ems-v1': '2025-10-20T12:00:00.000Z',
    'cs-prd-dgms-5g-private-network-coal-mine-v1': '2025-10-18T12:00:00.000Z',
  });

  function getLockedCaseStudyDate(item, fallbackItem) {
    const id = item && typeof item.id === 'string' ? item.id : fallbackItem && fallbackItem.id;
    if (id && Object.prototype.hasOwnProperty.call(LOCKED_CASE_STUDY_DATES, id)) {
      return LOCKED_CASE_STUDY_DATES[id];
    }
    const source = fallbackItem && fallbackItem.dateLocked ? fallbackItem : item;
    if (source && source.dateLocked && typeof source.publishedAt === 'string' && source.publishedAt.trim()) {
      return source.publishedAt.trim();
    }
    return null;
  }

  function applyLockedCaseStudyDate(item, fallbackItem) {
    if (!item || typeof item !== 'object') return item;
    const lockedDate = getLockedCaseStudyDate(item, fallbackItem);
    if (!lockedDate) return item;
    const next = { ...item, publishedAt: lockedDate, dateLocked: true };
    if (next.pdfUpdatedAt) next.pdfUpdatedAt = lockedDate;
    return next;
  }

  function getEntryOrderTimestamp(item) {
    if (!item || typeof item !== 'object') return 0;
    const added = item.addedAt ? Date.parse(item.addedAt) : Number.NaN;
    if (!Number.isNaN(added)) return added;
    const created = item.createdAt ? Date.parse(item.createdAt) : Number.NaN;
    if (!Number.isNaN(created)) return created;
    const published = item.publishedAt ? Date.parse(item.publishedAt) : Number.NaN;
    return Number.isNaN(published) ? 0 : published;
  }

  function sortNewestEntryFirst(items) {
    return items
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const diff = getEntryOrderTimestamp(b.item) - getEntryOrderTimestamp(a.item);
        if (diff !== 0) return diff;
        const pubA = a.item && a.item.publishedAt ? Date.parse(a.item.publishedAt) : 0;
        const pubB = b.item && b.item.publishedAt ? Date.parse(b.item.publishedAt) : 0;
        const pubDiff = (Number.isNaN(pubB) ? 0 : pubB) - (Number.isNaN(pubA) ? 0 : pubA);
        if (pubDiff !== 0) return pubDiff;
        return a.index - b.index;
      })
      .map((entry) => entry.item);
  }

  async function fetchArticlesList() {
    let loadedFromBackend = false;
    let list = [];
    if (!isKnownStaticHost) {
      try {
        const res = await fetch('/api/articles');
        if (isJsonResponse(res)) {
          const data = await res.json();
          list = Array.isArray(data.articles) ? data.articles : [];
          loadedFromBackend = true;
        }
      } catch (_err) {
        loadedFromBackend = false;
      }
    }

    if (!loadedFromBackend) {
      staticMode = true;
      showStaticBannerIfNeeded();
      const base = await fetchStaticJsonArray('articles.json');
      const custom = readLocalJson(STATIC_ARTICLES_KEY, []);
      const deletedIds = new Set(readLocalJson(STATIC_DELETED_ARTICLES_KEY, []));
      const byId = new Map();
      [...base, ...(Array.isArray(custom) ? custom : [])].forEach((art) => {
        if (art && typeof art.id === 'string' && !deletedIds.has(art.id)) {
          byId.set(art.id, art);
        }
      });
      list = Array.from(byId.values());
    }

    return sortNewestEntryFirst(list);
  }

  async function fetchCaseStudiesList() {
    let loadedFromBackend = false;
    let list = [];
    if (!isKnownStaticHost) {
      try {
        const res = await fetch('/api/case-studies');
        if (isJsonResponse(res)) {
          const data = await res.json();
          list = Array.isArray(data.caseStudies) ? data.caseStudies : [];
          loadedFromBackend = true;
        }
      } catch (_err) {
        loadedFromBackend = false;
      }
    }

    if (!loadedFromBackend) {
      staticMode = true;
      showStaticBannerIfNeeded();
      const base = await fetchStaticJsonArray('case-studies.json');
      const custom = readLocalJson(STATIC_CASE_STUDIES_KEY, []);
      const deletedIds = new Set(readLocalJson(STATIC_DELETED_CASE_STUDIES_KEY, []));
      const byId = new Map();
      [...base, ...(Array.isArray(custom) ? custom : [])].forEach((item) => {
        if (item && typeof item.id === 'string' && !deletedIds.has(item.id)) {
          byId.set(item.id, item);
        }
      });
      list = Array.from(byId.values());
    }

    return sortNewestEntryFirst(list.map((item) => applyLockedCaseStudyDate(item)));
  }

  function upsertLocalRecord(storageKey, record) {
    const existing = readLocalJson(storageKey, []);
    const arr = Array.isArray(existing) ? existing.filter((it) => it && it.id !== record.id) : [];
    return writeLocalJson(storageKey, [record, ...arr]);
  }

  async function attachPdfToRecord({ kind, id, file, list, ghSync }) {
    const validationErr = await validatePdfFile(file);
    if (validationErr) return { ok: false, error: validationErr };

    const isArticle = kind === 'article';
    const prefix = isArticle ? 'art' : 'cs';
    const storedName = `${prefix}-${id}.pdf`;
    const pdfPath = `assets/documents/${storedName}`;
    const repoPdfPath = `public/${pdfPath}`;
    const storageKey = isArticle ? STATIC_ARTICLES_KEY : STATIC_CASE_STUDIES_KEY;
    const responseKey = isArticle ? 'article' : 'caseStudy';
    const endpoint = isArticle
      ? `/api/articles/${encodeURIComponent(id)}/pdf`
      : `/api/case-studies/${encodeURIComponent(id)}/pdf`;

    if (staticMode) {
      const target = list.find((item) => item.id === id);
      if (!target) return { ok: false, error: 'Document not found.' };
      const bytes = await readFileAsBytes(file);
      const prevBlob = sessionPdfBlobUrls.get(pdfPath);
      if (prevBlob) URL.revokeObjectURL(prevBlob);
      sessionPdfBlobUrls.set(pdfPath, URL.createObjectURL(file));

      const rawUpdated = {
        ...target,
        pdfPath,
        pdfName: file.name.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 100) || storedName,
        pdfSizeBytes: file.size,
        pdfUpdatedAt: new Date().toISOString(),
      };
      const updated = isArticle ? rawUpdated : applyLockedCaseStudyDate(rawUpdated, target);
      upsertLocalRecord(storageKey, updated);
      const nextList = list.map((item) => (item.id === id ? updated : item));

      if (ghSync && ghSync.isConnected()) {
        const syncRes = await ghSync.syncPdfAndJson(
          repoPdfPath,
          bytes,
          nextList,
          `docs(${kind}): attach PDF to "${updated.title.slice(0, 50)}"`
        );
        if (syncRes.synced) {
          return {
            ok: true,
            record: updated,
            nextList,
            message: `PDF attached and committed to GitHub (${syncRes.shortSha}).`,
          };
        }
        return {
          ok: true,
          record: updated,
          nextList,
          message: `PDF previewed locally, but GitHub upload failed: ${syncRes.error || 'check token/permissions'}.`,
        };
      }

      return {
        ok: true,
        record: updated,
        nextList,
        message: `PDF ready for preview in this session. Connect GitHub Auto-Deploy to commit public/assets/documents/${storedName} to your live site.`,
      };
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authorToken}`,
        'Content-Type': 'application/pdf',
        'X-Document-Filename': encodeURIComponent(file.name),
      },
      body: file,
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      authorToken = null;
      updateAuthButtonUI();
      return { ok: false, unauthorized: true, error: 'Author session expired. Please unlock Author Studio again.' };
    }
    if (!res.ok || !data[responseKey]) {
      return { ok: false, error: data.error || 'Unable to upload PDF right now.' };
    }

    const updated = data[responseKey];
    const nextList = list.map((item) => (item.id === id ? updated : item));
    if (ghSync && ghSync.isConnected()) {
      const bytes = await readFileAsBytes(file);
      await ghSync.syncPdfAndJson(
        repoPdfPath,
        bytes,
        nextList,
        `docs(${kind}): attach PDF to "${updated.title.slice(0, 50)}"`
      );
    }
    return { ok: true, record: updated, nextList, message: `Attached ${updated.pdfName || 'PDF'}.` };
  }

  async function removePdfFromRecord({ kind, id, list, ghSync }) {
    const isArticle = kind === 'article';
    const storageKey = isArticle ? STATIC_ARTICLES_KEY : STATIC_CASE_STUDIES_KEY;
    const responseKey = isArticle ? 'article' : 'caseStudy';
    const endpoint = isArticle
      ? `/api/articles/${encodeURIComponent(id)}/pdf`
      : `/api/case-studies/${encodeURIComponent(id)}/pdf`;
    const target = list.find((item) => item.id === id);
    const oldPdfPath = target?.pdfPath || '';
    const repoPdfPath = oldPdfPath.startsWith('assets/documents/') ? `public/${oldPdfPath}` : '';

    if (staticMode) {
      if (!target) return { ok: false, error: 'Document not found.' };
      if (oldPdfPath && sessionPdfBlobUrls.has(oldPdfPath)) {
        URL.revokeObjectURL(sessionPdfBlobUrls.get(oldPdfPath));
        sessionPdfBlobUrls.delete(oldPdfPath);
      }
      const updated = { ...target };
      delete updated.pdfPath;
      delete updated.pdfName;
      delete updated.pdfSizeBytes;
      delete updated.pdfUpdatedAt;
      upsertLocalRecord(storageKey, updated);
      const nextList = list.map((item) => (item.id === id ? updated : item));
      if (ghSync && ghSync.isConnected()) {
        await ghSync.removePdfAndSyncJson(
          repoPdfPath,
          nextList,
          `docs(${kind}): remove PDF from "${updated.title.slice(0, 50)}"`
        );
      }
      return { ok: true, record: updated, nextList, message: 'Attached PDF removed.' };
    }

    const res = await fetch(endpoint, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authorToken}` },
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      authorToken = null;
      updateAuthButtonUI();
      return { ok: false, unauthorized: true, error: 'Author session expired.' };
    }
    if (!res.ok || !data[responseKey]) {
      return { ok: false, error: data.error || 'Unable to remove attached PDF.' };
    }
    const updated = data[responseKey];
    const nextList = list.map((item) => (item.id === id ? updated : item));
    if (ghSync && ghSync.isConnected()) {
      await ghSync.removePdfAndSyncJson(
        repoPdfPath,
        nextList,
        `docs(${kind}): remove PDF from "${updated.title.slice(0, 50)}"`
      );
    }
    return { ok: true, record: updated, nextList, message: 'Attached PDF removed.' };
  }

  /* -------------------- ARTICLES PAGE CONTROLLER -------------------- */
  if (articlesPage) {
    let allArticles = [];
    let activeCategory = 'all';
    let searchQuery = '';
    let activeReaderArticle = null;

    let selectedNewArticlePdf = null;
    let editingArticleId = null;

    const gridEl = document.getElementById('articlesGrid');
    const filterRowEl = document.getElementById('articleCategoryFilters');
    const searchInput = document.getElementById('articleSearchInput');

    const exportJsonBtn = document.getElementById('exportArticlesJsonBtn');
    const openWriteBtn = document.getElementById('openWriteArticleBtn');
    const writeModal = document.getElementById('writeArticleModal');
    const writeModalTitle = document.getElementById('writeArticleModalTitle');
    const writeForm = document.getElementById('writeArticleForm');
    const writeFeedback = document.getElementById('writeArticleFeedback');
    const publishBtn = document.getElementById('publishArticleBtn');

    const articlePdfFileInput = document.getElementById('articlePdfFileInput');
    const articlePdfFileLabel = document.getElementById('articlePdfFileLabel');
    const articlePdfClearBtn = document.getElementById('articlePdfClearBtn');

    const ghSync = createGitHubSyncController({
      defaultFilePath: 'public/data/articles.json',
      entityLabel: 'articles',
      getList: () => allArticles,
    });

    function setSelectedNewArticlePdf(file, existingName) {
      selectedNewArticlePdf = file || null;
      if (articlePdfFileLabel) {
        if (selectedNewArticlePdf) {
          articlePdfFileLabel.textContent = `${selectedNewArticlePdf.name} (${formatFileSize(selectedNewArticlePdf.size)})`;
        } else if (existingName) {
          articlePdfFileLabel.textContent = `Current PDF: ${existingName} (pick a new file to replace, or leave blank to keep).`;
        } else {
          articlePdfFileLabel.textContent = 'No PDF selected (optional).';
        }
      }
      if (articlePdfClearBtn) {
        articlePdfClearBtn.style.display = selectedNewArticlePdf ? '' : 'none';
      }
      if (!selectedNewArticlePdf && articlePdfFileInput) {
        articlePdfFileInput.value = '';
      }
    }

    const coverUrlInput = document.getElementById('articleCoverImageInput');
    const coverFileInput = document.getElementById('articleCoverFileInput');
    const coverPreviewWrap = document.getElementById('articleCoverPreviewWrap');
    const coverPreviewImg = document.getElementById('articleCoverPreviewImg');
    const coverClearBtn = document.getElementById('articleCoverClearBtn');
    const coverCaptionInput = document.getElementById('articleCoverCaptionInput');

    const contentTextarea = document.getElementById('articleContentInput');
    const insertHeadingBtn = document.getElementById('insertHeadingBtn');
    const toggleInlineImgBtn = document.getElementById('toggleInlineImagePanelBtn');
    const inlineImgPanel = document.getElementById('inlineImagePanel');
    const inlineImgUrlInput = document.getElementById('inlineImgUrlInput');
    const inlineImgFileInput = document.getElementById('inlineImgFileInput');
    const inlineImgCaptionInput = document.getElementById('inlineImgCaptionInput');
    const cancelInlineImgBtn = document.getElementById('cancelInlineImageBtn');
    const confirmInsertImgBtn = document.getElementById('confirmInsertInlineImageBtn');

    const togglePlaceholderBtn = document.getElementById('togglePlaceholderPanelBtn');
    const placeholderPanel = document.getElementById('placeholderBlockPanel');
    const placeholderTitleInput = document.getElementById('placeholderTitleInput');
    const placeholderDescInput = document.getElementById('placeholderDescInput');
    const cancelPlaceholderBtn = document.getElementById('cancelPlaceholderBtn');
    const confirmPlaceholderBtn = document.getElementById('confirmInsertPlaceholderBtn');

    const readerModal = document.getElementById('articleReaderModal');
    const readerMeta = document.getElementById('readerMetaLine');
    const readerTitle = document.getElementById('readerTitle');
    const readerSummary = document.getElementById('readerSummary');
    const readerPdfBar = document.getElementById('readerPdfBar');
    const readerPdfName = document.getElementById('readerPdfName');
    const readerPdfMeta = document.getElementById('readerPdfMeta');
    const readerPdfOpenBtn = document.getElementById('readerPdfOpenBtn');
    const readerPdfDownloadBtn = document.getElementById('readerPdfDownloadBtn');
    const readerPdfUploadTriggerBtn = document.getElementById('readerPdfUploadTriggerBtn');
    const readerPdfFileInput = document.getElementById('readerPdfFileInput');
    const readerPdfFeedback = document.getElementById('readerPdfFeedback');
    const readerCoverFigure = document.getElementById('readerCoverFigure');
    const readerCoverImg = document.getElementById('readerCoverImg');
    const readerCoverCaption = document.getElementById('readerCoverCaption');
    const readerBody = document.getElementById('readerBody');
    const readerTags = document.getElementById('readerTags');
    const readerOpenFullPageLink = document.getElementById('readerOpenFullPageLink');
    const readerEditArticleBtn = document.getElementById('readerEditArticleBtn');
    const copyLinkBtn = document.getElementById('copyArticleLinkBtn');
    const downloadHtmlBtn = document.getElementById('downloadArticleHtmlBtn');
    const readerShareFeedback = document.getElementById('readerShareFeedback');

    function updateCoverPreview(rawSrc) {
      if (!coverPreviewWrap || !coverPreviewImg) return;
      const clean = sanitizeArticleImageSrc(rawSrc);
      if (clean) {
        coverPreviewImg.src = clean;
        coverPreviewWrap.style.display = 'flex';
      } else {
        coverPreviewImg.removeAttribute('src');
        coverPreviewWrap.style.display = 'none';
      }
    }

    const articleMediaManager = createInlineImagesManager({
      textarea: contentTextarea,
      container: document.getElementById('articleInlineImagesManager'),
      panel: inlineImgPanel,
      panelTitleEl: document.getElementById('inlineImagePanelTitle'),
      urlInput: inlineImgUrlInput,
      captionInput: inlineImgCaptionInput,
      confirmBtn: confirmInsertImgBtn,
      cancelBtn: cancelInlineImgBtn,
      placeholderPanel,
      feedbackEl: writeFeedback,
      defaultInsertTitle: 'Insert Image at Cursor',
      defaultInsertBtnLabel: 'Insert Image Block',
    });

    function openArticleModal(existingArticle) {
      editingArticleId = existingArticle ? existingArticle.id : null;
      if (writeModalTitle) {
        writeModalTitle.textContent = existingArticle ? 'Edit Article' : 'Write New Article';
      }
      if (publishBtn) {
        publishBtn.textContent = existingArticle ? 'Save Changes' : 'Publish Article';
      }
      if (writeForm) writeForm.reset();
      const titleField = document.getElementById('articleTitleInput');
      const categoryField = document.getElementById('articleCategoryInput');
      const tagsField = document.getElementById('articleTagsInput');
      const summaryField = document.getElementById('articleSummaryInput');
      if (existingArticle) {
        if (titleField) titleField.value = existingArticle.title || '';
        if (categoryField) categoryField.value = existingArticle.category || '';
        if (tagsField) tagsField.value = Array.isArray(existingArticle.tags) ? existingArticle.tags.join(', ') : '';
        if (summaryField) summaryField.value = existingArticle.summary || '';
        if (coverUrlInput) coverUrlInput.value = existingArticle.coverImage || '';
        if (coverCaptionInput) coverCaptionInput.value = existingArticle.coverCaption || '';
        if (contentTextarea) contentTextarea.value = existingArticle.content || '';
        updateCoverPreview(existingArticle.coverImage || '');
        setSelectedNewArticlePdf(null, existingArticle.pdfName || '');
      } else {
        updateCoverPreview('');
        setSelectedNewArticlePdf(null, '');
      }
      articleMediaManager.clearReplaceMode();
      articleMediaManager.render();
      if (inlineImgPanel) inlineImgPanel.style.display = 'none';
      if (placeholderPanel) placeholderPanel.style.display = 'none';
      setStudioFeedback(writeFeedback, '', '');
      writeModal?.classList.add('active');
      if (titleField) setTimeout(() => titleField.focus(), 50);
    }

    function updateReaderPdfBar(article) {
      if (!readerPdfBar || !article) return;
      const pdfUrl = resolveDocumentPdfUrl(article);
      const hasPdf = Boolean(pdfUrl);
      const isAuthor = Boolean(authorToken);
      readerPdfBar.style.display = hasPdf || isAuthor ? 'flex' : 'none';
      if (readerPdfName) {
        readerPdfName.textContent = hasPdf ? article.pdfName || 'Attached PDF' : 'No PDF attached yet';
      }
      if (readerPdfMeta) {
        if (hasPdf) {
          const parts = [];
          if (article.pdfSizeBytes) parts.push(formatFileSize(article.pdfSizeBytes));
          if (article.pdfUpdatedAt) parts.push(`Updated ${formatDisplayDate(article.pdfUpdatedAt)}`);
          readerPdfMeta.textContent = parts.join(' · ') || 'PDF Document';
        } else {
          readerPdfMeta.textContent = 'Attach a supporting PDF (up to 10 MB) for readers to download.';
        }
      }
      if (readerPdfOpenBtn) {
        readerPdfOpenBtn.style.display = hasPdf ? '' : 'none';
        if (hasPdf) readerPdfOpenBtn.href = pdfUrl;
      }
      if (readerPdfDownloadBtn) {
        readerPdfDownloadBtn.style.display = hasPdf ? '' : 'none';
        if (hasPdf) {
          readerPdfDownloadBtn.href = pdfUrl;
          readerPdfDownloadBtn.setAttribute('download', article.pdfName || `${slugifyFilename(article.title)}.pdf`);
        }
      }
      if (readerPdfUploadTriggerBtn) {
        readerPdfUploadTriggerBtn.style.display = isAuthor ? '' : 'none';
        readerPdfUploadTriggerBtn.textContent = hasPdf ? 'Replace PDF' : 'Attach PDF';
      }
      if (readerEditArticleBtn) {
        readerEditArticleBtn.style.display = isAuthor ? '' : 'none';
      }
    }

    function openArticleReader(article) {
      if (!readerModal || !readerTitle || !readerBody || !readerMeta) return;
      activeReaderArticle = article;
      setStudioFeedback(readerShareFeedback, '', '');
      setStudioFeedback(readerPdfFeedback, '', '');
      readerMeta.innerHTML = '';

      const catSpan = document.createElement('span');
      catSpan.className = 'editorial-meta-category';
      catSpan.textContent = article.category;

      const sep1 = document.createElement('span');
      sep1.setAttribute('aria-hidden', 'true');
      sep1.textContent = '·';

      const dateSpan = document.createElement('span');
      dateSpan.textContent = formatDisplayDate(article.publishedAt);

      const sep2 = document.createElement('span');
      sep2.setAttribute('aria-hidden', 'true');
      sep2.textContent = '·';

      const readSpan = document.createElement('span');
      readSpan.textContent = article.readTime;

      const sep3 = document.createElement('span');
      sep3.setAttribute('aria-hidden', 'true');
      sep3.textContent = '·';

      const authorSpan = document.createElement('span');
      authorSpan.textContent = article.author || 'Pradeep Dhote';

      readerMeta.append(catSpan, sep1, dateSpan, sep2, readSpan, sep3, authorSpan);
      readerTitle.textContent = article.title;
      if (readerSummary) readerSummary.textContent = article.summary;
      if (readerOpenFullPageLink) {
        readerOpenFullPageLink.href = `case-study.html?type=article&id=${encodeURIComponent(article.id)}`;
      }
      updateReaderPdfBar(article);

      const cleanCover = sanitizeArticleImageSrc(article.coverImage || '');
      if (readerCoverFigure && readerCoverImg && readerCoverCaption) {
        if (cleanCover) {
          readerCoverImg.src = cleanCover;
          readerCoverImg.alt = article.coverCaption || article.title;
          readerCoverCaption.textContent = article.coverCaption || '';
          readerCoverCaption.style.display = article.coverCaption ? '' : 'none';
          readerCoverFigure.style.display = '';
        } else {
          readerCoverImg.removeAttribute('src');
          readerCoverFigure.style.display = 'none';
        }
      }

      renderArticleBlocksToDom(readerBody, article.content);

      if (readerTags) {
        readerTags.textContent =
          Array.isArray(article.tags) && article.tags.length > 0
            ? `Topics: ${article.tags.join(' · ')}`
            : '';
      }

      const url = new URL(window.location.href);
      url.searchParams.set('article', article.id);
      window.history.replaceState(null, '', url.toString());

      readerModal.classList.add('active');
    }

    function renderArticleFilters() {
      if (!filterRowEl) return;
      const categories = ['all', ...new Set(allArticles.map((a) => a.category))];
      if (!categories.includes(activeCategory)) activeCategory = 'all';

      filterRowEl.innerHTML = '';
      categories.forEach((category) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `studio-filter-tab${activeCategory === category ? ' active' : ''}`;
        btn.textContent = category === 'all' ? 'All Articles' : category;
        btn.addEventListener('click', () => {
          activeCategory = category;
          renderArticleFilters();
          renderArticles();
        });
        filterRowEl.appendChild(btn);
      });
    }

    async function deleteArticle(id, feedbackTarget) {
      if (!authorToken) {
        ensureAuthorUnlocked(() => deleteArticle(id, feedbackTarget));
        return;
      }

      const targetArticle = allArticles.find((item) => item.id === id);
      const commitSummary = targetArticle
        ? `chore(articles): remove "${targetArticle.title.slice(0, 60)}"`
        : 'chore(articles): remove article';

      if (staticMode) {
        const customArticles = readLocalJson(STATIC_ARTICLES_KEY, []);
        const filteredCustom = Array.isArray(customArticles)
          ? customArticles.filter((item) => item && item.id !== id)
          : [];
        writeLocalJson(STATIC_ARTICLES_KEY, filteredCustom);

        const deletedIds = readLocalJson(STATIC_DELETED_ARTICLES_KEY, []);
        if (Array.isArray(deletedIds) && !deletedIds.includes(id)) {
          writeLocalJson(STATIC_DELETED_ARTICLES_KEY, [...deletedIds, id]);
        }

        allArticles = allArticles.filter((item) => item.id !== id);
        renderArticleFilters();
        renderArticles();
        await ghSync.maybeSyncJson(allArticles, commitSummary);
        return;
      }

      try {
        const res = await fetch(`/api/articles/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authorToken}` },
        });
        if (res.status === 401) {
          authorToken = null;
          updateAuthButtonUI();
          openAuthModal(() => deleteArticle(id, feedbackTarget));
          return;
        }
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          if (feedbackTarget) feedbackTarget.textContent = data.error || 'Delete failed.';
          return;
        }
        allArticles = allArticles.filter((item) => item.id !== id);
        renderArticleFilters();
        renderArticles();
        await ghSync.maybeSyncJson(allArticles, commitSummary);
      } catch (_err) {
        if (feedbackTarget) feedbackTarget.textContent = 'Network error deleting article.';
      }
    }

    function renderArticles() {
      if (!gridEl) return;
      gridEl.innerHTML = '';

      const q = searchQuery.toLowerCase().trim();
      const filtered = allArticles.filter((article) => {
        const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
        if (!matchesCategory) return false;
        if (!q) return true;
        const haystack = [
          article.title,
          article.category,
          article.summary,
          ...(Array.isArray(article.tags) ? article.tags : []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

      if (filtered.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'studio-empty-state';

        const h3 = document.createElement('h3');
        h3.textContent = allArticles.length === 0 ? 'No articles published yet' : 'No matching articles';

        const p = document.createElement('p');
        p.textContent =
          allArticles.length === 0
            ? 'Publish your first technical article or executive blog to share insights with your audience.'
            : 'Try adjusting your search query or clearing the category filter.';

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';
        actionBtn.className = 'studio-btn studio-btn-primary';
        if (allArticles.length === 0) {
          actionBtn.textContent = 'Write First Article';
          actionBtn.style.display = authorToken ? '' : 'none';
          actionBtn.addEventListener('click', () => {
            ensureAuthorUnlocked(() => openArticleModal(null));
          });
        } else {
          actionBtn.textContent = 'Show All Articles';
          actionBtn.addEventListener('click', () => {
            activeCategory = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            renderArticleFilters();
            renderArticles();
          });
        }

        emptyBox.append(h3, p, actionBtn);
        gridEl.appendChild(emptyBox);
        return;
      }

      filtered.forEach((article) => {
        const card = document.createElement('article');
        card.className = 'card editorial-card';

        const topWrap = document.createElement('div');

        const cleanCover = sanitizeArticleImageSrc(article.coverImage || '');
        if (cleanCover) {
          const thumbWrap = document.createElement('div');
          thumbWrap.className = 'editorial-card-thumb';
          const thumbImg = document.createElement('img');
          thumbImg.src = cleanCover;
          thumbImg.alt = article.coverCaption || article.title;
          thumbImg.loading = 'lazy';
          thumbImg.referrerPolicy = 'no-referrer';
          thumbWrap.appendChild(thumbImg);
          topWrap.appendChild(thumbWrap);
        }

        const metaLine = document.createElement('div');
        metaLine.className = 'editorial-meta-line';

        const catSpan = document.createElement('span');
        catSpan.className = 'editorial-meta-category';
        catSpan.textContent = article.category;

        const dot1 = document.createElement('span');
        dot1.setAttribute('aria-hidden', 'true');
        dot1.textContent = '·';

        const dateSpan = document.createElement('span');
        dateSpan.textContent = formatDisplayDate(article.publishedAt);

        const dot2 = document.createElement('span');
        dot2.setAttribute('aria-hidden', 'true');
        dot2.textContent = '·';

        const readSpan = document.createElement('span');
        readSpan.textContent = article.readTime;

        metaLine.append(catSpan, dot1, dateSpan, dot2, readSpan);
        const pdfUrl = resolveDocumentPdfUrl(article);
        if (pdfUrl) {
          const pdfBadge = document.createElement('span');
          pdfBadge.className = 'doc-pdf-badge';
          pdfBadge.textContent = 'PDF';
          metaLine.appendChild(pdfBadge);
        }

        const titleEl = document.createElement('h2');
        titleEl.className = 'editorial-card-title';
        titleEl.textContent = article.title;

        const summaryEl = document.createElement('p');
        summaryEl.className = 'editorial-card-summary';
        summaryEl.textContent = article.summary;

        topWrap.append(metaLine, titleEl, summaryEl);

        if (Array.isArray(article.tags) && article.tags.length > 0) {
          const tagsEl = document.createElement('div');
          tagsEl.className = 'editorial-tags-text';
          tagsEl.textContent = article.tags.join(' · ');
          topWrap.appendChild(tagsEl);
        }

        const footerEl = document.createElement('div');
        footerEl.className = 'editorial-card-footer';

        const leftActions = document.createElement('div');
        leftActions.className = 'doc-card-actions';

        const readBtn = document.createElement('button');
        readBtn.type = 'button';
        readBtn.className = 'studio-btn studio-btn-secondary';
        readBtn.textContent = 'Read Article';
        readBtn.addEventListener('click', () => openArticleReader(article));
        leftActions.appendChild(readBtn);

        const fullPageLink = document.createElement('a');
        fullPageLink.className = 'studio-btn studio-btn-secondary';
        fullPageLink.href = `case-study.html?type=article&id=${encodeURIComponent(article.id)}`;
        fullPageLink.textContent = 'Full Page';
        fullPageLink.title = 'Open article in full-page view with embedded PDF section';
        leftActions.appendChild(fullPageLink);

        footerEl.appendChild(leftActions);

        if (authorToken) {
          const authorActions = document.createElement('div');
          authorActions.className = 'doc-card-author-actions';

          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'studio-btn studio-btn-secondary';
          editBtn.textContent = 'Edit';
          editBtn.setAttribute('aria-label', `Edit article ${article.title}`);
          editBtn.addEventListener('click', () => ensureAuthorUnlocked(() => openArticleModal(article)));
          authorActions.appendChild(editBtn);

          const deleteControls = document.createElement('div');
          deleteControls.className = 'delete-confirm-inline';

          const deleteBtn = document.createElement('button');
          deleteBtn.type = 'button';
          deleteBtn.className = 'studio-btn studio-btn-danger';
          deleteBtn.textContent = 'Delete';
          deleteBtn.setAttribute('aria-label', `Delete article ${article.title}`);

          deleteBtn.addEventListener('click', () => {
            ensureAuthorUnlocked(() => {
              deleteControls.innerHTML = '';

              const confirmBtn = document.createElement('button');
              confirmBtn.type = 'button';
              confirmBtn.className = 'studio-btn studio-btn-danger';
              confirmBtn.textContent = 'Confirm';
              confirmBtn.addEventListener('click', () => {
                confirmBtn.disabled = true;
                confirmBtn.textContent = 'Deleting...';
                deleteArticle(article.id, null);
              });

              const cancelBtn = document.createElement('button');
              cancelBtn.type = 'button';
              cancelBtn.className = 'studio-btn studio-btn-secondary';
              cancelBtn.textContent = 'Cancel';
              cancelBtn.addEventListener('click', () => {
                deleteControls.innerHTML = '';
                deleteControls.appendChild(deleteBtn);
              });

              deleteControls.append(confirmBtn, cancelBtn);
            });
          });

          deleteControls.appendChild(deleteBtn);
          authorActions.appendChild(deleteControls);
          footerEl.appendChild(authorActions);
        }

        card.append(topWrap, footerEl);
        gridEl.appendChild(card);
      });
    }

    async function loadArticles() {
      allArticles = await fetchArticlesList();
      ghSync.updateButtonUI();
      renderArticleFilters();
      renderArticles();

      const urlParams = new URLSearchParams(window.location.search);
      const requestedArticleId = urlParams.get('article');
      if (requestedArticleId) {
        const matched = allArticles.find((a) => a.id === requestedArticleId);
        if (matched) openArticleReader(matched);
      }
      const editId = urlParams.get('edit');
      if (editId) {
        const match = allArticles.find((a) => a.id === editId);
        if (match) {
          ensureAuthorUnlocked(() => {
            readerModal?.classList.remove('active');
            openArticleModal(match);
            clearEditQueryParam();
          });
        }
      }
    }

    if (readerEditArticleBtn) {
      readerEditArticleBtn.addEventListener('click', () => {
        if (!activeReaderArticle) return;
        const target = allArticles.find((a) => a.id === activeReaderArticle.id) || activeReaderArticle;
        ensureAuthorUnlocked(() => {
          readerModal?.classList.remove('active');
          openArticleModal(target);
        });
      });
    }

    window.__refreshStudioRender = () => {
      renderArticles();
      if (activeReaderArticle && readerModal?.classList.contains('active')) {
        const latest = allArticles.find((a) => a.id === activeReaderArticle.id) || activeReaderArticle;
        activeReaderArticle = latest;
        updateReaderPdfBar(latest);
      }
    };

    if (articlePdfFileInput) {
      articlePdfFileInput.addEventListener('change', async () => {
        const file = articlePdfFileInput.files && articlePdfFileInput.files[0];
        if (!file) {
          setSelectedNewArticlePdf(null);
          return;
        }
        const err = await validatePdfFile(file);
        if (err) {
          setStudioFeedback(writeFeedback, 'error', err);
          setSelectedNewArticlePdf(null);
          return;
        }
        setStudioFeedback(writeFeedback, '', '');
        setSelectedNewArticlePdf(file);
      });
    }

    if (articlePdfClearBtn) {
      articlePdfClearBtn.addEventListener('click', () => setSelectedNewArticlePdf(null));
    }

    if (readerPdfUploadTriggerBtn && readerPdfFileInput) {
      readerPdfUploadTriggerBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => readerPdfFileInput.click());
      });
      readerPdfFileInput.addEventListener('change', async () => {
        const file = readerPdfFileInput.files && readerPdfFileInput.files[0];
        readerPdfFileInput.value = '';
        if (!file || !activeReaderArticle) return;
        setStudioFeedback(readerPdfFeedback, '', 'Uploading PDF...');
        readerPdfUploadTriggerBtn.disabled = true;
        try {
          const result = await attachPdfToRecord({
            kind: 'article',
            id: activeReaderArticle.id,
            file,
            list: allArticles,
            ghSync,
          });
          if (!result.ok) {
            if (result.unauthorized) {
              openAuthModal(() => {});
            }
            setStudioFeedback(readerPdfFeedback, 'error', result.error || 'PDF upload failed.');
            return;
          }
          allArticles = result.nextList;
          activeReaderArticle = result.record;
          updateReaderPdfBar(activeReaderArticle);
          renderArticles();
          setStudioFeedback(readerPdfFeedback, 'success', result.message || 'PDF attached.');
        } finally {
          readerPdfUploadTriggerBtn.disabled = false;
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderArticles();
      });
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        downloadBlobFile(
          'articles.json',
          `${JSON.stringify(allArticles, null, 2)}\n`,
          'application/json'
        );
      });
    }

    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', async () => {
        if (!activeReaderArticle) return;
        const shareUrl = new URL(window.location.href);
        shareUrl.searchParams.set('article', activeReaderArticle.id);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl.toString());
            setStudioFeedback(readerShareFeedback, 'success', 'Article link copied.');
          } else {
            setStudioFeedback(readerShareFeedback, 'success', shareUrl.toString());
          }
        } catch (_err) {
          setStudioFeedback(readerShareFeedback, 'error', 'Copy unavailable in this browser.');
        }
      });
    }

    if (downloadHtmlBtn) {
      downloadHtmlBtn.addEventListener('click', () => {
        if (!activeReaderArticle) return;
        const htmlDoc = buildStandaloneArticleHtml(activeReaderArticle);
        const filename = `${slugifyFilename(activeReaderArticle.title)}.html`;
        downloadBlobFile(filename, htmlDoc, 'text/html;charset=utf-8');
        setStudioFeedback(readerShareFeedback, 'success', `Downloaded ${filename}`);
      });
    }

    if (coverUrlInput) {
      coverUrlInput.addEventListener('input', () => {
        updateCoverPreview(coverUrlInput.value);
      });
    }

    if (coverFileInput && coverUrlInput) {
      coverFileInput.addEventListener('change', async () => {
        const file = coverFileInput.files && coverFileInput.files[0];
        if (!file) return;
        try {
          setStudioFeedback(writeFeedback, '', 'Optimizing cover image...');
          const dataUrl = await compressImageFileToDataUrl(file);
          coverUrlInput.value = dataUrl;
          updateCoverPreview(dataUrl);
          setStudioFeedback(writeFeedback, 'success', 'Cover image ready.');
        } catch (err) {
          setStudioFeedback(writeFeedback, 'error', err instanceof Error ? err.message : 'Unable to process image.');
        } finally {
          coverFileInput.value = '';
        }
      });
    }

    if (coverClearBtn && coverUrlInput) {
      coverClearBtn.addEventListener('click', () => {
        coverUrlInput.value = '';
        updateCoverPreview('');
      });
    }

    if (insertHeadingBtn && contentTextarea) {
      insertHeadingBtn.addEventListener('click', () => {
        insertTextAtCursor(contentTextarea, '## Section Heading');
      });
    }

    if (toggleInlineImgBtn && inlineImgPanel) {
      toggleInlineImgBtn.addEventListener('click', () => {
        const willOpen = inlineImgPanel.style.display === 'none';
        if (willOpen) {
          articleMediaManager.openForInsert();
        } else {
          articleMediaManager.clearReplaceMode();
          inlineImgPanel.style.display = 'none';
        }
      });
    }

    if (cancelInlineImgBtn && inlineImgPanel) {
      cancelInlineImgBtn.addEventListener('click', () => {
        articleMediaManager.clearReplaceMode();
        inlineImgPanel.style.display = 'none';
      });
    }

    if (inlineImgFileInput && inlineImgUrlInput) {
      inlineImgFileInput.addEventListener('change', async () => {
        const file = inlineImgFileInput.files && inlineImgFileInput.files[0];
        if (!file) return;
        try {
          setStudioFeedback(writeFeedback, '', 'Optimizing inline image...');
          const dataUrl = await compressImageFileToDataUrl(file);
          inlineImgUrlInput.value = dataUrl;
          setStudioFeedback(writeFeedback, 'success', 'Inline image ready to apply.');
        } catch (err) {
          setStudioFeedback(writeFeedback, 'error', err instanceof Error ? err.message : 'Unable to process image.');
        } finally {
          inlineImgFileInput.value = '';
        }
      });
    }

    if (confirmInsertImgBtn && inlineImgUrlInput && contentTextarea) {
      confirmInsertImgBtn.addEventListener('click', () => {
        const cleanSrc = sanitizeArticleImageSrc(inlineImgUrlInput.value);
        if (!cleanSrc) {
          setStudioFeedback(
            writeFeedback,
            'error',
            'Please provide a valid image URL (https://...), assets/images/... path, or upload an image file.'
          );
          return;
        }
        const caption = (inlineImgCaptionInput?.value || '').trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-');
        const tag = caption ? `[IMAGE: ${cleanSrc} | ${caption}]` : `[IMAGE: ${cleanSrc}]`;
        const wasReplaced = articleMediaManager.applyTag(tag);
        inlineImgUrlInput.value = '';
        if (inlineImgCaptionInput) inlineImgCaptionInput.value = '';
        if (inlineImgPanel) inlineImgPanel.style.display = 'none';
        setStudioFeedback(
          writeFeedback,
          'success',
          wasReplaced ? 'Inline image updated in article.' : 'Image block inserted into article.'
        );
      });
    }

    if (togglePlaceholderBtn && placeholderPanel) {
      togglePlaceholderBtn.addEventListener('click', () => {
        const willOpen = placeholderPanel.style.display === 'none';
        placeholderPanel.style.display = willOpen ? 'flex' : 'none';
        if (inlineImgPanel) inlineImgPanel.style.display = 'none';
      });
    }

    if (cancelPlaceholderBtn && placeholderPanel) {
      cancelPlaceholderBtn.addEventListener('click', () => {
        placeholderPanel.style.display = 'none';
      });
    }

    if (confirmPlaceholderBtn && placeholderTitleInput && contentTextarea) {
      confirmPlaceholderBtn.addEventListener('click', () => {
        const pTitle =
          placeholderTitleInput.value.trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-') ||
          'Reference Architecture Diagram';
        const pDesc = (placeholderDescInput?.value || '').trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-');
        const tag = pDesc
          ? `[IMAGE_PLACEHOLDER: ${pTitle} | ${pDesc}]`
          : `[IMAGE_PLACEHOLDER: ${pTitle}]`;
        insertTextAtCursor(contentTextarea, tag);
        articleMediaManager.render();
        placeholderTitleInput.value = '';
        if (placeholderDescInput) placeholderDescInput.value = '';
        if (placeholderPanel) placeholderPanel.style.display = 'none';
        setStudioFeedback(writeFeedback, 'success', 'Reference image placeholder inserted.');
      });
    }

    if (openWriteBtn) {
      openWriteBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => openArticleModal(null));
      });
    }

    if (writeForm && publishBtn) {
      writeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('articleTitleInput')?.value.trim() || '';
        const category = document.getElementById('articleCategoryInput')?.value.trim() || '';
        const tagsRaw = document.getElementById('articleTagsInput')?.value.trim() || '';
        const summary = document.getElementById('articleSummaryInput')?.value.trim() || '';
        const content = document.getElementById('articleContentInput')?.value.trim() || '';
        const rawCover = coverUrlInput?.value.trim() || '';
        const coverImage = rawCover ? sanitizeArticleImageSrc(rawCover) : '';
        const coverCaption = (coverCaptionInput?.value || '').trim().slice(0, 220);

        if (rawCover && !coverImage) {
          setStudioFeedback(
            writeFeedback,
            'error',
            'Cover image must be a valid https:// URL, assets/images/ path, or uploaded PNG/JPG/WebP image.'
          );
          return;
        }

        if (title.length < 3 || category.length < 2 || summary.length < 10 || content.length < 20) {
          setStudioFeedback(
            writeFeedback,
            'error',
            'Please fill in headline, category, summary (10+ chars), and article body (20+ chars).'
          );
          return;
        }

        const tags = tagsRaw
          ? tagsRaw
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
              .slice(0, 8)
          : [];

        if (!authorToken) {
          openAuthModal(() => writeForm.requestSubmit());
          return;
        }

        const isEdit = Boolean(editingArticleId);
        const pendingPdf = selectedNewArticlePdf;
        publishBtn.disabled = true;
        publishBtn.textContent = isEdit ? 'Saving...' : 'Publishing...';
        setStudioFeedback(writeFeedback, '', '');

        const payload = {
          title,
          category,
          summary,
          content,
          tags,
          ...(coverImage ? { coverImage } : {}),
          ...(coverCaption ? { coverCaption } : {}),
        };

        try {
          let savedArticle;
          if (staticMode) {
            const words = content.replace(/\[IMAGE(?:_PLACEHOLDER)?:[^\]]+\]/g, '').trim().split(/\s+/).filter(Boolean).length;
            const readTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
            if (isEdit) {
              const existing = allArticles.find((a) => a.id === editingArticleId);
              if (!existing) throw new Error('Article not found.');
              savedArticle = {
                ...existing,
                ...payload,
                readTime,
                updatedAt: new Date().toISOString(),
              };
              if (!coverImage) delete savedArticle.coverImage;
              if (!coverCaption) delete savedArticle.coverCaption;
              allArticles = allArticles.map((a) => (a.id === savedArticle.id ? savedArticle : a));
            } else {
              savedArticle = {
                id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
                ...payload,
                readTime,
                author: 'Pradeep Dhote',
                publishedAt: new Date().toISOString(),
                addedAt: new Date().toISOString(),
              };
              allArticles = [savedArticle, ...allArticles];
            }
            if (!upsertLocalRecord(STATIC_ARTICLES_KEY, savedArticle)) {
              throw new Error('Browser storage limit reached. Try smaller images or export articles.json first.');
            }
          } else {
            const endpoint = isEdit
              ? `/api/articles/${encodeURIComponent(editingArticleId)}`
              : '/api/articles';
            const res = await fetch(endpoint, {
              method: isEdit ? 'PUT' : 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${authorToken}`,
              },
              body: JSON.stringify(payload),
            });

            const data = await res.json().catch(() => ({}));
            if (res.status === 401) {
              authorToken = null;
              updateAuthButtonUI();
              writeModal?.classList.remove('active');
              openAuthModal(() => writeModal?.classList.add('active'));
              return;
            }
            if (!res.ok || !data.article) {
              throw new Error(data.error || 'Unable to save article.');
            }
            savedArticle = data.article;
            allArticles = isEdit
              ? allArticles.map((a) => (a.id === savedArticle.id ? savedArticle : a))
              : [savedArticle, ...allArticles];
          }

          if (pendingPdf) {
            publishBtn.textContent = 'Attaching PDF...';
            const pdfRes = await attachPdfToRecord({
              kind: 'article',
              id: savedArticle.id,
              file: pendingPdf,
              list: allArticles,
              ghSync,
            });
            if (pdfRes.ok) {
              allArticles = pdfRes.nextList;
              savedArticle = pdfRes.record || savedArticle;
            }
          } else {
            await ghSync.maybeSyncJson(
              allArticles,
              `${isEdit ? 'chore' : 'feat'}(articles): ${isEdit ? 'update' : 'publish'} "${savedArticle.title.slice(0, 55)}"`
            );
          }

          if (activeReaderArticle && activeReaderArticle.id === savedArticle.id) {
            activeReaderArticle = savedArticle;
          }
          editingArticleId = null;
          if (!isEdit) activeCategory = 'all';
          writeForm.reset();
          updateCoverPreview('');
          setSelectedNewArticlePdf(null, '');
          articleMediaManager.clearReplaceMode();
          articleMediaManager.render();
          if (inlineImgPanel) inlineImgPanel.style.display = 'none';
          if (placeholderPanel) placeholderPanel.style.display = 'none';
          writeModal?.classList.remove('active');
          clearEditQueryParam();
          renderArticleFilters();
          renderArticles();
        } catch (err) {
          setStudioFeedback(writeFeedback, 'error', err instanceof Error ? err.message : 'Unable to save article.');
        } finally {
          publishBtn.disabled = false;
          publishBtn.textContent = editingArticleId ? 'Save Changes' : 'Publish Article';
        }
      });
    }

    loadArticles();
  }

  /* -------------------- PODCASTS & YOUTUBE PAGE CONTROLLER -------------------- */
  if (podcastsPage) {
    let allPodcasts = [];
    let activeTopic = 'all';
    let searchQuery = '';

    const allowedYouTubeHosts = new Set([
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com',
      'youtu.be',
      'www.youtube-nocookie.com',
      'youtube-nocookie.com',
    ]);
    const ytIdPattern = /^[A-Za-z0-9_-]{11}$/;

    function parseYouTubeVideoIdClient(rawUrl) {
      let parsed;
      try {
        parsed = new URL(rawUrl.trim());
      } catch (_err) {
        return null;
      }
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
      const host = parsed.hostname.toLowerCase();
      if (!allowedYouTubeHosts.has(host)) return null;

      let candidate = null;
      if (host === 'youtu.be') {
        candidate = parsed.pathname.split('/').filter(Boolean)[0] || null;
      } else {
        const vParam = parsed.searchParams.get('v');
        if (vParam) {
          candidate = vParam;
        } else {
          const segments = parsed.pathname.split('/').filter(Boolean);
          if (
            segments.length >= 2 &&
            (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live')
          ) {
            candidate = segments[1];
          }
        }
      }

      if (!candidate || !ytIdPattern.test(candidate)) return null;
      return candidate;
    }

    const gridEl = document.getElementById('podcastsGrid');
    const filterRowEl = document.getElementById('podcastTopicFilters');
    const searchInput = document.getElementById('podcastSearchInput');
    const openAddBtn = document.getElementById('openAddPodcastBtn');
    const addModal = document.getElementById('addPodcastModal');
    const addForm = document.getElementById('addPodcastForm');
    const urlInput = document.getElementById('podcastYoutubeUrlInput');
    const previewWrap = document.getElementById('youtubeLivePreviewWrap');
    const previewFrame = document.getElementById('youtubeLivePreviewFrame');
    const addFeedback = document.getElementById('addPodcastFeedback');
    const publishPodcastBtn = document.getElementById('publishPodcastBtn');

    function mountYouTubeIframe(container, videoId, title, autoplay) {
      container.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.className = 'podcast-iframe';
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0${
        autoplay ? '&autoplay=1' : ''
      }`;
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      container.appendChild(iframe);
    }

    function renderPodcastFilters() {
      if (!filterRowEl) return;
      const topics = ['all', ...new Set(allPodcasts.map((p) => p.topic))];
      if (!topics.includes(activeTopic)) activeTopic = 'all';

      filterRowEl.innerHTML = '';
      topics.forEach((topic) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `studio-filter-tab${activeTopic === topic ? ' active' : ''}`;
        btn.textContent = topic === 'all' ? 'All Episodes' : topic;
        btn.addEventListener('click', () => {
          activeTopic = topic;
          renderPodcastFilters();
          renderPodcasts();
        });
        filterRowEl.appendChild(btn);
      });
    }

    async function deletePodcast(id) {
      if (!authorToken) {
        ensureAuthorUnlocked(() => deletePodcast(id));
        return;
      }

      if (staticMode) {
        const customPods = readLocalJson(STATIC_PODCASTS_KEY, []);
        writeLocalJson(
          STATIC_PODCASTS_KEY,
          Array.isArray(customPods) ? customPods.filter((p) => p && p.id !== id) : []
        );
        const deletedIds = readLocalJson(STATIC_DELETED_PODCASTS_KEY, []);
        if (Array.isArray(deletedIds) && !deletedIds.includes(id)) {
          writeLocalJson(STATIC_DELETED_PODCASTS_KEY, [...deletedIds, id]);
        }
        allPodcasts = allPodcasts.filter((item) => item.id !== id);
        renderPodcastFilters();
        renderPodcasts();
        return;
      }

      try {
        const res = await fetch(`/api/podcasts/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authorToken}` },
        });
        if (res.status === 401) {
          authorToken = null;
          updateAuthButtonUI();
          openAuthModal(() => deletePodcast(id));
          return;
        }
        if (!res.ok) return;
        allPodcasts = allPodcasts.filter((item) => item.id !== id);
        renderPodcastFilters();
        renderPodcasts();
      } catch (_err) {
        // Ignore network error
      }
    }

    function renderPodcasts() {
      if (!gridEl) return;
      gridEl.innerHTML = '';

      const q = searchQuery.toLowerCase().trim();
      const filtered = allPodcasts.filter((ep) => {
        const matchesTopic = activeTopic === 'all' || ep.topic === activeTopic;
        if (!matchesTopic) return false;
        if (!q) return true;
        const haystack = `${ep.title} ${ep.topic} ${ep.description}`.toLowerCase();
        return haystack.includes(q);
      });

      if (filtered.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'studio-empty-state';

        const h3 = document.createElement('h3');
        h3.textContent =
          allPodcasts.length === 0
            ? 'Your Podcast & YouTube Studio is ready'
            : 'No matching episodes';

        const p = document.createElement('p');
        p.textContent =
          allPodcasts.length === 0
            ? 'Add your YouTube podcast episodes, executive briefings, or conference talks using any standard YouTube link.'
            : 'Try adjusting your search query or selecting All Episodes.';

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';
        actionBtn.className = 'studio-btn studio-btn-primary';
        if (allPodcasts.length === 0) {
          actionBtn.textContent = 'Add YouTube Video';
          actionBtn.addEventListener('click', () => {
            ensureAuthorUnlocked(() => {
              setStudioFeedback(addFeedback, '', '');
              addModal?.classList.add('active');
            });
          });
        } else {
          actionBtn.textContent = 'Show All Episodes';
          actionBtn.addEventListener('click', () => {
            activeTopic = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            renderPodcastFilters();
            renderPodcasts();
          });
        }

        emptyBox.append(h3, p, actionBtn);
        gridEl.appendChild(emptyBox);
        return;
      }

      filtered.forEach((ep) => {
        const card = document.createElement('article');
        card.className = 'card podcast-card';

        const mediaFrame = document.createElement('div');
        mediaFrame.className = 'podcast-media-frame';

        const thumbImg = document.createElement('img');
        thumbImg.className = 'podcast-thumb-img';
        thumbImg.src = `https://i.ytimg.com/vi/${encodeURIComponent(ep.videoId)}/hqdefault.jpg`;
        thumbImg.alt = `${ep.title} YouTube video thumbnail`;
        thumbImg.referrerPolicy = 'no-referrer';
        thumbImg.addEventListener('error', () => {
          thumbImg.style.display = 'none';
        });

        const playOverlay = document.createElement('button');
        playOverlay.type = 'button';
        playOverlay.className = 'podcast-media-scrim';
        playOverlay.setAttribute('aria-label', `Play YouTube video: ${ep.title}`);
        playOverlay.innerHTML =
          '<span class="podcast-play-circle" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></span><span class="podcast-play-label">Play Episode</span>';

        playOverlay.addEventListener('click', () => {
          mountYouTubeIframe(mediaFrame, ep.videoId, ep.title, true);
        });

        mediaFrame.append(thumbImg, playOverlay);

        const bodyEl = document.createElement('div');
        bodyEl.className = 'podcast-card-body';

        const topWrap = document.createElement('div');
        const metaLine = document.createElement('div');
        metaLine.className = 'editorial-meta-line';

        const topicSpan = document.createElement('span');
        topicSpan.className = 'editorial-meta-category';
        topicSpan.textContent = ep.topic;

        const sep1 = document.createElement('span');
        sep1.setAttribute('aria-hidden', 'true');
        sep1.textContent = '·';

        const dateSpan = document.createElement('span');
        dateSpan.textContent = formatDisplayDate(ep.publishedAt);

        metaLine.append(topicSpan, sep1, dateSpan);

        if (ep.duration) {
          const sep2 = document.createElement('span');
          sep2.setAttribute('aria-hidden', 'true');
          sep2.textContent = '·';
          const durSpan = document.createElement('span');
          durSpan.textContent = ep.duration;
          metaLine.append(sep2, durSpan);
        }

        const titleEl = document.createElement('h2');
        titleEl.className = 'editorial-card-title';
        titleEl.textContent = ep.title;

        const descEl = document.createElement('p');
        descEl.className = 'editorial-card-summary';
        descEl.textContent = ep.description;

        topWrap.append(metaLine, titleEl, descEl);

        const footerEl = document.createElement('div');
        footerEl.className = 'editorial-card-footer';

        const watchLink = document.createElement('a');
        watchLink.className = 'studio-btn studio-btn-secondary';
        watchLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(ep.videoId)}`;
        watchLink.target = '_blank';
        watchLink.rel = 'noopener noreferrer';
        watchLink.textContent = 'Watch on YouTube';

        const deleteControls = document.createElement('div');
        deleteControls.className = 'delete-confirm-inline';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'studio-btn studio-btn-danger';
        deleteBtn.textContent = 'Delete';
        deleteBtn.setAttribute('aria-label', `Delete episode ${ep.title}`);

        deleteBtn.addEventListener('click', () => {
          ensureAuthorUnlocked(() => {
            deleteControls.innerHTML = '';

            const confirmBtn = document.createElement('button');
            confirmBtn.type = 'button';
            confirmBtn.className = 'studio-btn studio-btn-danger';
            confirmBtn.textContent = 'Confirm';
            confirmBtn.addEventListener('click', () => {
              confirmBtn.disabled = true;
              confirmBtn.textContent = 'Deleting...';
              deletePodcast(ep.id);
            });

            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'studio-btn studio-btn-secondary';
            cancelBtn.textContent = 'Cancel';
            cancelBtn.addEventListener('click', () => {
              deleteControls.innerHTML = '';
              deleteControls.appendChild(deleteBtn);
            });

            deleteControls.append(confirmBtn, cancelBtn);
          });
        });

        deleteControls.appendChild(deleteBtn);
        footerEl.append(watchLink, deleteControls);

        bodyEl.append(topWrap, footerEl);
        card.append(mediaFrame, bodyEl);
        gridEl.appendChild(card);
      });
    }

    async function loadPodcasts() {
      let loadedFromBackend = false;
      try {
        const res = await fetch('/api/podcasts');
        if (isJsonResponse(res)) {
          const data = await res.json();
          allPodcasts = Array.isArray(data.podcasts) ? data.podcasts : [];
          loadedFromBackend = true;
        }
      } catch (_err) {
        loadedFromBackend = false;
      }

      if (!loadedFromBackend) {
        staticMode = true;
        let basePods = [];
        try {
          const staticRes = await fetch('data/podcasts.json');
          if (isJsonResponse(staticRes)) {
            const parsed = await staticRes.json();
            if (Array.isArray(parsed)) basePods = parsed;
          }
        } catch (_err) {
          basePods = [];
        }
        const customPods = readLocalJson(STATIC_PODCASTS_KEY, []);
        const deletedIds = new Set(readLocalJson(STATIC_DELETED_PODCASTS_KEY, []));
        const byId = new Map();
        [...basePods, ...(Array.isArray(customPods) ? customPods : [])].forEach((pod) => {
          if (pod && typeof pod.id === 'string' && !deletedIds.has(pod.id)) {
            byId.set(pod.id, pod);
          }
        });
        allPodcasts = Array.from(byId.values()).sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      }

      renderPodcastFilters();
      renderPodcasts();
    }

    window.__refreshStudioRender = renderPodcasts;

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderPodcasts();
      });
    }

    if (urlInput && previewWrap && previewFrame) {
      urlInput.addEventListener('input', () => {
        const vid = parseYouTubeVideoIdClient(urlInput.value);
        if (vid) {
          previewWrap.style.display = '';
          mountYouTubeIframe(previewFrame, vid, 'YouTube video preview', false);
        } else {
          previewWrap.style.display = 'none';
          previewFrame.innerHTML = '';
        }
      });
    }

    if (openAddBtn) {
      openAddBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => {
          setStudioFeedback(addFeedback, '', '');
          if (previewWrap && previewFrame) {
            previewWrap.style.display = 'none';
            previewFrame.innerHTML = '';
          }
          addModal?.classList.add('active');
          if (urlInput) setTimeout(() => urlInput.focus(), 50);
        });
      });
    }

    if (addForm && publishPodcastBtn) {
      addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const youtubeUrl = urlInput?.value.trim() || '';
        const title = document.getElementById('podcastTitleInput')?.value.trim() || '';
        const topic = document.getElementById('podcastTopicInput')?.value.trim() || '';
        const duration = document.getElementById('podcastDurationInput')?.value.trim() || '';
        const description = document.getElementById('podcastDescInput')?.value.trim() || '';

        const videoId = parseYouTubeVideoIdClient(youtubeUrl);
        if (!videoId) {
          setStudioFeedback(
            addFeedback,
            'error',
            'Please enter a valid YouTube link (youtube.com/watch?v=... or youtu.be/...).'
          );
          urlInput?.focus();
          return;
        }

        if (title.length < 3 || topic.length < 2 || description.length < 10) {
          setStudioFeedback(
            addFeedback,
            'error',
            'Please fill in the episode title, topic, and summary (10+ characters).'
          );
          return;
        }

        if (!authorToken) {
          openAuthModal(() => addForm.requestSubmit());
          return;
        }

        publishPodcastBtn.disabled = true;
        publishPodcastBtn.textContent = 'Publishing...';
        setStudioFeedback(addFeedback, '', '');

        if (staticMode) {
          const created = {
            id: `pod_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            videoId,
            youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
            title,
            topic,
            description,
            duration: duration || 'Video Episode',
            publishedAt: new Date().toISOString(),
          };
          const existing = readLocalJson(STATIC_PODCASTS_KEY, []);
          writeLocalJson(STATIC_PODCASTS_KEY, [created, ...(Array.isArray(existing) ? existing : [])]);
          allPodcasts = [created, ...allPodcasts];
          activeTopic = 'all';
          addForm.reset();
          if (previewWrap && previewFrame) {
            previewWrap.style.display = 'none';
            previewFrame.innerHTML = '';
          }
          addModal?.classList.remove('active');
          renderPodcastFilters();
          renderPodcasts();
          publishPodcastBtn.disabled = false;
          publishPodcastBtn.textContent = 'Publish Episode';
          return;
        }

        try {
          const res = await fetch('/api/podcasts', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authorToken}`,
            },
            body: JSON.stringify({ youtubeUrl, title, topic, duration, description }),
          });

          const data = await res.json().catch(() => ({}));
          if (res.status === 401) {
            authorToken = null;
            updateAuthButtonUI();
            addModal?.classList.remove('active');
            openAuthModal(() => addModal?.classList.add('active'));
            return;
          }
          if (!res.ok || !data.podcast) {
            setStudioFeedback(addFeedback, 'error', data.error || 'Unable to publish video.');
            return;
          }

          allPodcasts = [data.podcast, ...allPodcasts];
          activeTopic = 'all';
          addForm.reset();
          if (previewWrap && previewFrame) {
            previewWrap.style.display = 'none';
            previewFrame.innerHTML = '';
          }
          addModal?.classList.remove('active');
          renderPodcastFilters();
          renderPodcasts();
        } catch (_err) {
          setStudioFeedback(addFeedback, 'error', 'Network error while publishing episode.');
        } finally {
          publishPodcastBtn.disabled = false;
          publishPodcastBtn.textContent = 'Publish Episode';
        }
      });
    }

    loadPodcasts();
  }

  /* -------------------- RESUME UPLOAD & DOWNLOAD CONTROLLER -------------------- */
  if (resumePage) {
    const STATIC_RESUME_KEY = 'pd_static_resume_v1';
    let currentResume = null;
    let selectedFile = null;
    let sessionResumeBlobUrl = '';

    const downloadTopBtn = document.getElementById('downloadResumeTopBtn');
    const downloadBottomBtn = document.getElementById('downloadResumeBottomBtn');
    const openUploadBtn = document.getElementById('openUploadResumeBtn');
    const statusTitle = document.getElementById('resumeFileStatusTitle');
    const statusMeta = document.getElementById('resumeFileStatusMeta');
    const statusActions = document.getElementById('resumeFileStatusActions');
    const pageFeedback = document.getElementById('resumePageFeedback');
    const pdfViewerCard = document.getElementById('resumePdfViewerCard');
    const pdfViewerTitle = document.getElementById('resumePdfViewerTitle');
    const pdfViewerOpenLink = document.getElementById('resumePdfViewerOpenLink');
    const pdfViewerDlLink = document.getElementById('resumePdfViewerDlLink');
    const pdfViewerFrame = document.getElementById('resumePdfViewerFrame');

    const uploadModal = document.getElementById('uploadResumeModal');
    const uploadForm = document.getElementById('uploadResumeForm');
    const dropzone = document.getElementById('resumeDropzone');
    const fileInput = document.getElementById('resumeFileInput');
    const selectedBox = document.getElementById('resumeSelectedFileBox');
    const selectedName = document.getElementById('resumeSelectedFileName');
    const selectedSize = document.getElementById('resumeSelectedFileSize');
    const uploadFeedback = document.getElementById('uploadResumeFeedback');
    const submitUploadBtn = document.getElementById('submitResumeUploadBtn');
    const dropzoneTitle = dropzone?.querySelector('.resume-dropzone-title') || null;

    function formatFileSize(bytes) {
      if (typeof bytes !== 'number' || Number.isNaN(bytes) || bytes <= 0) return '0 KB';
      if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    function validateResumeFile(file) {
      if (!file) {
        return 'Please choose a PDF (.pdf) or Word (.docx) file first.';
      }
      if (!/\.(pdf|docx)$/i.test(file.name)) {
        return 'Only PDF (.pdf) or Word (.docx) files are accepted.';
      }
      if (file.size <= 0) {
        return 'The selected file appears to be empty.';
      }
      if (file.size > 8 * 1024 * 1024) {
        return 'File exceeds the 8 MB size limit.';
      }
      return '';
    }

    function setSelectedFile(file) {
      selectedFile = file || null;
      if (dropzone) {
        dropzone.classList.toggle('has-file', Boolean(selectedFile));
      }
      if (dropzoneTitle) {
        dropzoneTitle.textContent = selectedFile
          ? `Selected: ${selectedFile.name} (click to change)`
          : 'Click to choose a file or drag and drop';
      }
      if (!selectedBox || !selectedName || !selectedSize) return;
      if (!selectedFile) {
        selectedBox.classList.remove('is-visible');
        selectedName.textContent = '';
        selectedSize.textContent = '';
        return;
      }
      selectedName.textContent = selectedFile.name;
      selectedSize.textContent = formatFileSize(selectedFile.size);
      selectedBox.classList.add('is-visible');
    }

    function resolveResumeDownloadUrl(resume, inlineMode) {
      if (!resume) return '';
      if (resume.isStaticLocal) {
        if (sessionResumeBlobUrl) return sessionResumeBlobUrl;
        if (typeof resume.dataUrl === 'string' && resume.dataUrl.startsWith('data:')) {
          return resume.dataUrl;
        }
      }
      if (resume.isStaticBundled && resume.storedName) {
        return `assets/documents/${resume.storedName}`;
      }
      return inlineMode ? '/api/resume/download?inline=1' : '/api/resume/download';
    }

    function triggerDownloadOrPrint() {
      if (currentResume) {
        const url = resolveResumeDownloadUrl(currentResume, false);
        if (!url) {
          window.print();
          return;
        }
        const link = document.createElement('a');
        link.href = url;
        link.download = currentResume.originalName || 'Pradeep_Dhote_Executive_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        window.print();
      }
    }

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read selected file.'));
        reader.readAsDataURL(file);
      });
    }

    function clearStaticBlobUrl() {
      if (sessionResumeBlobUrl) {
        URL.revokeObjectURL(sessionResumeBlobUrl);
        sessionResumeBlobUrl = '';
      }
    }

    async function deleteResumeFile() {
      if (!authorToken) {
        openAuthModal(deleteResumeFile);
        return;
      }
      if (staticMode || currentResume?.isStaticLocal) {
        clearStaticBlobUrl();
        try {
          localStorage.removeItem(STATIC_RESUME_KEY);
        } catch (_err) {
          // Ignore storage errors
        }
        currentResume = null;
        renderResumeStatus();
        setStudioFeedback(pageFeedback, 'success', 'Uploaded resume removed.');
        return;
      }
      try {
        const res = await fetch('/api/resume', {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authorToken}` },
        });
        if (res.status === 401) {
          authorToken = null;
          updateAuthButtonUI();
          openAuthModal(deleteResumeFile);
          return;
        }
        if (res.ok) {
          clearStaticBlobUrl();
          currentResume = null;
          renderResumeStatus();
          setStudioFeedback(pageFeedback, 'success', 'Uploaded resume removed.');
        } else {
          const data = await res.json().catch(() => ({}));
          setStudioFeedback(pageFeedback, 'error', data.error || 'Unable to remove resume right now.');
          renderResumeStatus();
        }
      } catch (_err) {
        setStudioFeedback(pageFeedback, 'error', 'Network error while removing resume.');
        renderResumeStatus();
      }
    }

    function renderResumeStatus() {
      const topLabel = downloadTopBtn?.querySelector('span');
      if (currentResume) {
        if (topLabel) topLabel.textContent = `Download Resume (${currentResume.originalName})`;
        if (downloadBottomBtn) {
          downloadBottomBtn.textContent = `Download ${currentResume.originalName}`;
        }
        if (openUploadBtn) {
          const btnSpan = openUploadBtn.querySelector('span');
          if (btnSpan) btnSpan.textContent = 'Replace Resume';
        }
        if (statusTitle) {
          statusTitle.textContent = `Published Resume: ${currentResume.originalName}`;
        }
        if (statusMeta) {
          const suffix = currentResume.isStaticLocal ? ' · Saved locally in this browser' : '';
          statusMeta.textContent = `${formatFileSize(currentResume.sizeBytes)} · Uploaded ${formatDisplayDate(currentResume.uploadedAt)}${suffix}`;
        }
        if (statusActions) {
          statusActions.innerHTML = '';

          if (currentResume.mimeType === 'application/pdf' || /\.pdf$/i.test(currentResume.originalName || '')) {
            const viewUrl = resolveResumeDownloadUrl(currentResume, true);
            if (viewUrl) {
              const viewLink = document.createElement('a');
              viewLink.href = viewUrl;
              viewLink.target = '_blank';
              viewLink.rel = 'noopener noreferrer';
              viewLink.className = 'studio-btn studio-btn-ghost';
              viewLink.textContent = 'View PDF';
              statusActions.appendChild(viewLink);
            }
          }

          const dlUrl = resolveResumeDownloadUrl(currentResume, false);
          if (dlUrl) {
            const dlLink = document.createElement('a');
            dlLink.href = dlUrl;
            dlLink.download = currentResume.originalName;
            dlLink.className = 'studio-btn studio-btn-secondary';
            dlLink.textContent = 'Download File';
            statusActions.appendChild(dlLink);
          }

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'studio-btn studio-btn-danger';
          removeBtn.textContent = 'Remove';
          removeBtn.addEventListener('click', () => {
            ensureAuthorUnlocked(() => {
              statusActions.innerHTML = '';
              const confirmBtn = document.createElement('button');
              confirmBtn.type = 'button';
              confirmBtn.className = 'studio-btn studio-btn-danger';
              confirmBtn.textContent = 'Confirm Remove';
              confirmBtn.addEventListener('click', () => {
                confirmBtn.disabled = true;
                confirmBtn.textContent = 'Removing...';
                deleteResumeFile();
              });
              const cancelBtn = document.createElement('button');
              cancelBtn.type = 'button';
              cancelBtn.className = 'studio-btn studio-btn-secondary';
              cancelBtn.textContent = 'Cancel';
              cancelBtn.addEventListener('click', renderResumeStatus);
              statusActions.append(confirmBtn, cancelBtn);
            });
          });
          statusActions.appendChild(removeBtn);
        }

        const isPdf =
          currentResume.mimeType === 'application/pdf' ||
          /\.pdf$/i.test(currentResume.originalName || '');
        if (pdfViewerCard && pdfViewerFrame) {
          if (isPdf) {
            const viewUrl = resolveResumeDownloadUrl(currentResume, true);
            const dlUrl = resolveResumeDownloadUrl(currentResume, false);
            const cacheTag = currentResume.uploadedAt
              ? `${viewUrl.includes('?') ? '&' : '?'}v=${encodeURIComponent(currentResume.uploadedAt)}`
              : '';
            const frameSrc = viewUrl.startsWith('data:') || viewUrl.startsWith('blob:')
              ? viewUrl
              : `${viewUrl}${cacheTag}#view=FitH`;
            pdfViewerCard.hidden = false;
            if (pdfViewerTitle) pdfViewerTitle.textContent = currentResume.originalName;
            if (pdfViewerOpenLink && viewUrl) pdfViewerOpenLink.href = viewUrl;
            if (pdfViewerDlLink && dlUrl) {
              pdfViewerDlLink.href = dlUrl;
              pdfViewerDlLink.download = currentResume.originalName;
            }
            if (pdfViewerFrame.getAttribute('data-loaded-src') !== frameSrc) {
              pdfViewerFrame.setAttribute('src', frameSrc);
              pdfViewerFrame.setAttribute('data-loaded-src', frameSrc);
            }
          } else {
            pdfViewerCard.hidden = true;
            pdfViewerFrame.removeAttribute('src');
            pdfViewerFrame.removeAttribute('data-loaded-src');
          }
        }
      } else {
        if (topLabel) topLabel.textContent = 'Print / Save CV as PDF';
        if (downloadBottomBtn) {
          downloadBottomBtn.textContent = 'Print / Save Executive CV as PDF';
        }
        if (openUploadBtn) {
          const btnSpan = openUploadBtn.querySelector('span');
          if (btnSpan) btnSpan.textContent = 'Upload Resume';
        }
        if (statusTitle) {
          statusTitle.textContent = 'No PDF or DOCX file uploaded yet';
        }
        if (statusMeta) {
          statusMeta.textContent =
            'Upload your official PDF or DOCX resume to serve direct downloads, or print this CV view.';
        }
        if (statusActions) {
          statusActions.innerHTML = '';
        }
        if (pdfViewerCard && pdfViewerFrame) {
          pdfViewerCard.hidden = true;
          pdfViewerFrame.removeAttribute('src');
          pdfViewerFrame.removeAttribute('data-loaded-src');
        }
      }
    }

    async function loadBundledResumeMeta() {
      const cacheBust = `v=${Date.now()}`;
      const candidates = [`data/resume-meta.json?${cacheBust}`, `public/data/resume-meta.json?${cacheBust}`];
      for (const url of candidates) {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (!res || !res.ok) continue;
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (ct.includes('text/html')) continue;
          const parsed = await res.json();
          if (parsed && parsed.originalName && parsed.storedName) {
            return { ...parsed, isStaticBundled: true };
          }
        } catch (_err) {
          // Try next candidate
        }
      }
      return null;
    }

    async function loadResumeStatus() {
      let apiWorked = false;
      if (!isKnownStaticHost) {
        try {
          const res = await fetch('/api/resume/status', { cache: 'no-store' });
          if (isJsonResponse(res)) {
            apiWorked = true;
            const data = await res.json();
            currentResume = data.uploaded && data.resume ? data.resume : null;
          }
        } catch (_err) {
          apiWorked = false;
        }
      }

      if (!apiWorked) {
        const bundled = await loadBundledResumeMeta();
        if (bundled) {
          currentResume = bundled;
        } else {
          const localSaved = readLocalJson(STATIC_RESUME_KEY, null);
          currentResume = localSaved && localSaved.originalName ? { ...localSaved, isStaticLocal: true } : null;
        }
      }

      renderResumeStatus();
    }

    async function saveResumeInStaticMode(file) {
      clearStaticBlobUrl();
      sessionResumeBlobUrl = URL.createObjectURL(file);
      const mimeType =
        file.type ||
        (/\.docx$/i.test(file.name)
          ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          : 'application/pdf');
      const record = {
        originalName: file.name,
        mimeType,
        sizeBytes: file.size,
        uploadedAt: new Date().toISOString(),
        isStaticLocal: true,
      };
      if (file.size <= 3 * 1024 * 1024) {
        try {
          const dataUrl = await readFileAsDataUrl(file);
          record.dataUrl = dataUrl;
          writeLocalJson(STATIC_RESUME_KEY, record);
        } catch (_err) {
          // Fallback to in-memory blob URL when localStorage quota is full
          delete record.dataUrl;
        }
      }
      return record;
    }

    window.__refreshStudioRender = renderResumeStatus;

    if (downloadTopBtn) {
      downloadTopBtn.addEventListener('click', triggerDownloadOrPrint);
    }
    if (downloadBottomBtn) {
      downloadBottomBtn.addEventListener('click', triggerDownloadOrPrint);
    }

    if (openUploadBtn) {
      openUploadBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => {
          setStudioFeedback(uploadFeedback, '', '');
          setStudioFeedback(pageFeedback, '', '');
          setSelectedFile(null);
          if (fileInput) fileInput.value = '';
          uploadModal?.classList.add('active');
        });
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          setSelectedFile(null);
          setStudioFeedback(uploadFeedback, '', '');
          return;
        }
        const validationError = validateResumeFile(file);
        if (validationError) {
          setSelectedFile(null);
          fileInput.value = '';
          setStudioFeedback(uploadFeedback, 'error', validationError);
          return;
        }
        setStudioFeedback(uploadFeedback, '', '');
        setSelectedFile(file);
      });
    }

    if (dropzone && fileInput) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'dragend'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.remove('is-dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('is-dragover');
        const dropped = e.dataTransfer?.files && e.dataTransfer.files[0];
        if (!dropped) return;
        const validationError = validateResumeFile(dropped);
        if (validationError) {
          setSelectedFile(null);
          fileInput.value = '';
          setStudioFeedback(uploadFeedback, 'error', validationError);
          return;
        }
        setStudioFeedback(uploadFeedback, '', '');
        setSelectedFile(dropped);
      });
    }

    if (uploadForm && submitUploadBtn) {
      uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const file = selectedFile || (fileInput?.files && fileInput.files[0]) || null;
        const validationError = validateResumeFile(file);
        if (validationError) {
          setStudioFeedback(uploadFeedback, 'error', validationError);
          return;
        }

        if (!authorToken) {
          uploadModal?.classList.remove('active');
          openAuthModal(() => {
            uploadModal?.classList.add('active');
            setStudioFeedback(uploadFeedback, 'success', 'Author Studio unlocked. Uploading your resume...');
            uploadForm.requestSubmit();
          });
          return;
        }

        submitUploadBtn.disabled = true;
        submitUploadBtn.textContent = 'Uploading...';
        setStudioFeedback(uploadFeedback, '', '');

        try {
          if (staticMode) {
            currentResume = await saveResumeInStaticMode(file);
            setSelectedFile(null);
            if (fileInput) fileInput.value = '';
            uploadModal?.classList.remove('active');
            renderResumeStatus();
            setStudioFeedback(
              pageFeedback,
              'success',
              `Resume "${currentResume.originalName}" uploaded and ready for download in this browser.`
            );
            return;
          }

          const contentType =
            file.type === 'application/pdf' ||
            file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
              ? file.type
              : /\.docx$/i.test(file.name)
                ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                : 'application/pdf';

          const rawBytes = await file.arrayBuffer();
          const res = await fetch('/api/resume', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${authorToken}`,
              'Content-Type': contentType,
              'X-Resume-Filename': encodeURIComponent(file.name),
            },
            body: rawBytes,
          });

          const rawText = await res.text();
          let data = {};
          try {
            data = rawText ? JSON.parse(rawText) : {};
          } catch (_parseErr) {
            data = {};
          }

          if (res.status === 401) {
            authorToken = null;
            updateAuthButtonUI();
            uploadModal?.classList.remove('active');
            openAuthModal(() => {
              uploadModal?.classList.add('active');
              setStudioFeedback(
                uploadFeedback,
                'success',
                'Session restored. Click "Upload & Publish Resume" to finish.'
              );
            });
            return;
          }

          if (res.status === 413) {
            setStudioFeedback(uploadFeedback, 'error', data.error || 'File exceeds the 8 MB maximum upload size.');
            return;
          }

          if (!res.ok || !data.resume) {
            if (res.status === 404 || res.status === 405 || !rawText.trim().startsWith('{')) {
              currentResume = await saveResumeInStaticMode(file);
              setSelectedFile(null);
              if (fileInput) fileInput.value = '';
              uploadModal?.classList.remove('active');
              renderResumeStatus();
              setStudioFeedback(
                pageFeedback,
                'success',
                `Resume "${currentResume.originalName}" saved locally for this browser session (backend upload endpoint unavailable).`
              );
              return;
            }
            setStudioFeedback(uploadFeedback, 'error', data.error || 'Unable to upload resume.');
            return;
          }

          clearStaticBlobUrl();
          currentResume = data.resume;
          setSelectedFile(null);
          if (fileInput) fileInput.value = '';
          uploadModal?.classList.remove('active');
          renderResumeStatus();
          setStudioFeedback(
            pageFeedback,
            'success',
            `Published "${currentResume.originalName}" (${formatFileSize(currentResume.sizeBytes)}). Visitors can now view and download this resume.`
          );
        } catch (_err) {
          setStudioFeedback(uploadFeedback, 'error', 'Network error while uploading resume. Please try again.');
        } finally {
          submitUploadBtn.disabled = false;
          submitUploadBtn.textContent = 'Upload & Publish Resume';
        }
      });
    }

    loadResumeStatus();
  }

  /* -------------------- KNOWLEDGE CENTER HUB CONTROLLER -------------------- */
  if (knowledgePage) {
    let allCaseStudies = [];
    let allArticlesPreview = [];
    let activeCategory = 'all';
    let searchQuery = '';
    let editingCaseStudyId = null;
    let selectedPdfFile = null;

    const gridEl = document.getElementById('caseStudiesGrid');
    const articlesGridEl = document.getElementById('kcArticlesPreviewGrid');
    const filterRowEl = document.getElementById('kcCategoryFilters');
    const searchInput = document.getElementById('knowledgeSearchInput');
    const resumeStrip = document.getElementById('kcResumeStrip');
    const exportJsonBtn = document.getElementById('exportCaseStudiesJsonBtn');
    const openWriteBtn = document.getElementById('openWriteCaseStudyBtn');

    const modal = document.getElementById('writeCaseStudyModal');
    const modalTitle = document.getElementById('writeCaseStudyModalTitle');
    const form = document.getElementById('writeCaseStudyForm');
    const saveBtn = document.getElementById('saveCaseStudyBtn');
    const feedbackEl = document.getElementById('writeCaseStudyFeedback');

    const titleInput = document.getElementById('csTitleInput');
    const categoryInput = document.getElementById('csCategoryInput');
    const badgeInput = document.getElementById('csBadgeInput');
    const summaryInput = document.getElementById('csSummaryInput');
    const roleInput = document.getElementById('csRoleInput');
    const domainInput = document.getElementById('csDomainInput');
    const teamInput = document.getElementById('csTeamInput');
    const governanceInput = document.getElementById('csGovernanceInput');
    const tagsInput = document.getElementById('csTagsInput');
    const coverUrlInput = document.getElementById('csCoverImageInput');
    const coverFileInput = document.getElementById('csCoverFileInput');
    const coverPreviewWrap = document.getElementById('csCoverPreviewWrap');
    const coverPreviewImg = document.getElementById('csCoverPreviewImg');
    const coverClearBtn = document.getElementById('csCoverClearBtn');
    const coverCaptionInput = document.getElementById('csCoverCaptionInput');
    const contentInput = document.getElementById('csContentInput');
    const pdfFileInput = document.getElementById('csPdfFileInput');
    const pdfFileLabel = document.getElementById('csPdfFileLabel');
    const pdfClearBtn = document.getElementById('csPdfClearBtn');

    const inlineImgPanel = document.getElementById('csInlineImagePanel');
    const inlineImgUrlInput = document.getElementById('csInlineImgUrlInput');
    const inlineImgFileInput = document.getElementById('csInlineImgFileInput');
    const inlineImgCaptionInput = document.getElementById('csInlineImgCaptionInput');
    const placeholderPanel = document.getElementById('csPlaceholderPanel');
    const placeholderTitleInput = document.getElementById('csPlaceholderTitleInput');
    const placeholderDescInput = document.getElementById('csPlaceholderDescInput');
    const importHtmlInput = document.getElementById('csImportHtmlInput');

    const ghSync = createGitHubSyncController({
      defaultFilePath: 'public/data/case-studies.json',
      entityLabel: 'case-studies',
      lockDefaultPath: true,
      getList: () => allCaseStudies,
    });

    function updateCoverPreview(rawSrc) {
      if (!coverPreviewWrap || !coverPreviewImg) return;
      const clean = sanitizeArticleImageSrc(rawSrc);
      if (clean) {
        coverPreviewImg.src = clean;
        coverPreviewWrap.style.display = 'flex';
      } else {
        coverPreviewImg.removeAttribute('src');
        coverPreviewWrap.style.display = 'none';
      }
    }

    function setSelectedPdf(file, existingName) {
      selectedPdfFile = file || null;
      if (pdfFileLabel) {
        if (selectedPdfFile) {
          pdfFileLabel.textContent = `${selectedPdfFile.name} (${formatFileSize(selectedPdfFile.size)})`;
        } else if (existingName) {
          pdfFileLabel.textContent = `Current PDF: ${existingName} (pick a new file to replace, or leave blank to keep).`;
        } else {
          pdfFileLabel.textContent = 'No new PDF selected (you can also attach or replace it later on the document page).';
        }
      }
      if (pdfClearBtn) {
        pdfClearBtn.style.display = selectedPdfFile ? '' : 'none';
      }
      if (!selectedPdfFile && pdfFileInput) {
        pdfFileInput.value = '';
      }
    }

    const csMediaManager = createInlineImagesManager({
      textarea: contentInput,
      container: document.getElementById('csInlineImagesManager'),
      panel: inlineImgPanel,
      panelTitleEl: document.getElementById('csInlineImagePanelTitle'),
      urlInput: inlineImgUrlInput,
      captionInput: inlineImgCaptionInput,
      confirmBtn: document.getElementById('csConfirmInlineImgBtn'),
      cancelBtn: document.getElementById('csCancelInlineImgBtn'),
      placeholderPanel,
      feedbackEl,
      defaultInsertTitle: 'Insert Image at Cursor',
      defaultInsertBtnLabel: 'Insert Image',
    });

    function openCaseStudyModal(existingItem) {
      editingCaseStudyId = existingItem ? existingItem.id : null;
      if (modalTitle) {
        modalTitle.textContent = existingItem ? 'Edit Case Study / Document' : 'Add Case Study / Document';
      }
      if (saveBtn) {
        saveBtn.textContent = existingItem ? 'Save Changes' : 'Publish Case Study';
      }
      if (form) form.reset();
      if (existingItem) {
        if (titleInput) titleInput.value = existingItem.title || '';
        if (categoryInput) categoryInput.value = existingItem.category || 'Case Studies';
        if (badgeInput) badgeInput.value = existingItem.badge || 'Case Study';
        if (summaryInput) summaryInput.value = existingItem.summary || '';
        if (roleInput) roleInput.value = existingItem.role || '';
        if (domainInput) domainInput.value = existingItem.domain || '';
        if (teamInput) teamInput.value = existingItem.team || '';
        if (governanceInput) governanceInput.value = existingItem.governance || '';
        if (tagsInput) tagsInput.value = Array.isArray(existingItem.tags) ? existingItem.tags.join(', ') : '';
        if (coverUrlInput) coverUrlInput.value = existingItem.coverImage || '';
        if (coverCaptionInput) coverCaptionInput.value = existingItem.coverCaption || '';
        if (contentInput) contentInput.value = existingItem.content || '';
        updateCoverPreview(existingItem.coverImage || '');
        setSelectedPdf(null, existingItem.pdfName || '');
      } else {
        if (categoryInput) categoryInput.value = 'Case Studies';
        if (badgeInput) badgeInput.value = 'Professional Initiative';
        if (contentInput) {
          contentInput.value = '## Problem\n\n\n## Objective\n\n\n## My Role & Responsibilities\n\n- \n\n## Execution Approach\n\n- \n\n## Risks & Mitigation\n\n- \n\n## Outcome & Value\n\n\n## Key Learnings\n\n- ';
        }
        updateCoverPreview('');
        setSelectedPdf(null, '');
      }
      csMediaManager.clearReplaceMode();
      csMediaManager.render();
      if (inlineImgPanel) inlineImgPanel.style.display = 'none';
      if (placeholderPanel) placeholderPanel.style.display = 'none';
      const lockedDateNotice = document.getElementById('csLockedDateNotice');
      if (lockedDateNotice) {
        const lockedDate = existingItem ? getLockedCaseStudyDate(existingItem) : null;
        if (lockedDate) {
          lockedDateNotice.textContent = `Post date locked to ${formatDisplayDate(lockedDate, true)} (from source PDF) and cannot be changed.`;
          lockedDateNotice.style.display = '';
        } else {
          lockedDateNotice.textContent = '';
          lockedDateNotice.style.display = 'none';
        }
      }
      setStudioFeedback(feedbackEl, '', '');
      modal?.classList.add('active');
      if (titleInput) setTimeout(() => titleInput.focus(), 50);
    }

    function renderFilters() {
      if (!filterRowEl) return;
      const categories = ['all', ...new Set(allCaseStudies.map((c) => c.category || 'Case Studies')), 'Resume'];
      if (!categories.includes(activeCategory)) activeCategory = 'all';
      filterRowEl.innerHTML = '';
      categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `studio-filter-tab${activeCategory === cat ? ' active' : ''}`;
        btn.textContent = cat === 'all' ? 'All Documents' : cat;
        btn.addEventListener('click', () => {
          activeCategory = cat;
          renderFilters();
          renderCaseStudies();
        });
        filterRowEl.appendChild(btn);
      });
    }

    async function deleteCaseStudy(id) {
      const target = allCaseStudies.find((item) => item.id === id);
      const commitSummary = target
        ? `chore(case-studies): remove "${target.title.slice(0, 55)}"`
        : 'chore(case-studies): remove document';

      if (staticMode) {
        const custom = readLocalJson(STATIC_CASE_STUDIES_KEY, []);
        writeLocalJson(
          STATIC_CASE_STUDIES_KEY,
          Array.isArray(custom) ? custom.filter((item) => item && item.id !== id) : []
        );
        const deletedIds = readLocalJson(STATIC_DELETED_CASE_STUDIES_KEY, []);
        if (Array.isArray(deletedIds) && !deletedIds.includes(id)) {
          writeLocalJson(STATIC_DELETED_CASE_STUDIES_KEY, [...deletedIds, id]);
        }
        allCaseStudies = allCaseStudies.filter((item) => item.id !== id);
        renderFilters();
        renderCaseStudies();
        await ghSync.maybeSyncJson(allCaseStudies, commitSummary);
        return;
      }

      const res = await fetch(`/api/case-studies/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authorToken}` },
      });
      if (res.status === 401) {
        authorToken = null;
        updateAuthButtonUI();
        openAuthModal(() => deleteCaseStudy(id));
        return;
      }
      if (!res.ok) return;
      allCaseStudies = allCaseStudies.filter((item) => item.id !== id);
      renderFilters();
      renderCaseStudies();
      await ghSync.maybeSyncJson(allCaseStudies, commitSummary);
    }

    function renderCaseStudies() {
      if (!gridEl) return;
      gridEl.innerHTML = '';
      const q = searchQuery.toLowerCase().trim();

      if (resumeStrip) {
        const resumeMatches =
          !q ||
          'executive resume cv curriculum vitae pdf 14+ years download pradeep dhote'.includes(q);
        resumeStrip.style.display =
          (activeCategory === 'all' || activeCategory === 'Resume') && resumeMatches ? '' : 'none';
      }

      if (activeCategory === 'Resume') {
        const info = document.createElement('div');
        info.className = 'studio-empty-state';
        const h3 = document.createElement('h3');
        h3.textContent = 'Showing Executive Resume';
        const p = document.createElement('p');
        p.textContent = 'Use the resume highlight banner below to view or download the latest PDF.';
        info.append(h3, p);
        gridEl.appendChild(info);
        return;
      }

      const filtered = allCaseStudies.filter((item) => {
        if (activeCategory !== 'all' && item.category !== activeCategory) return false;
        if (!q) return true;
        const hay = [
          item.title,
          item.category,
          item.badge,
          item.summary,
          item.role,
          item.domain,
          item.governance,
          ...(Array.isArray(item.tags) ? item.tags : []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });

      if (filtered.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'studio-empty-state';
        const h3 = document.createElement('h3');
        h3.textContent = allCaseStudies.length === 0 ? 'No case studies published yet' : 'No matching case studies';
        const p = document.createElement('p');
        p.textContent =
          allCaseStudies.length === 0
            ? 'Add your first structured case study or architecture brief.'
            : 'Try another search term or switch back to All Documents.';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'studio-btn studio-btn-primary';
        if (allCaseStudies.length === 0) {
          btn.textContent = 'Add First Case Study';
          btn.addEventListener('click', () => ensureAuthorUnlocked(() => openCaseStudyModal(null)));
        } else {
          btn.textContent = 'Show All Documents';
          btn.addEventListener('click', () => {
            activeCategory = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            renderFilters();
            renderCaseStudies();
            renderArticlesPreview();
          });
        }
        emptyBox.append(h3, p, btn);
        gridEl.appendChild(emptyBox);
        return;
      }

      const isAuthor = Boolean(authorToken);
      filtered.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card editorial-card';

        const topWrap = document.createElement('div');
        const cleanCover = sanitizeArticleImageSrc(item.coverImage || '');
        if (cleanCover) {
          const thumb = document.createElement('div');
          thumb.className = 'editorial-card-thumb';
          const img = document.createElement('img');
          img.src = cleanCover;
          img.alt = item.coverCaption || item.title;
          img.loading = 'lazy';
          img.referrerPolicy = 'no-referrer';
          thumb.appendChild(img);
          topWrap.appendChild(thumb);
        }

        const metaLine = document.createElement('div');
        metaLine.className = 'editorial-meta-line';

        const catSpan = document.createElement('span');
        catSpan.className = 'editorial-meta-category';
        catSpan.textContent = item.badge || item.category;
        metaLine.appendChild(catSpan);

        if (item.publishedAt) {
          const dot = document.createElement('span');
          dot.setAttribute('aria-hidden', 'true');
          dot.textContent = '·';
          const dateSpan = document.createElement('span');
          dateSpan.textContent = formatDisplayDate(item.publishedAt, Boolean(item.dateLocked));
          if (item.dateLocked) {
            dateSpan.title = 'Locked to original PDF date';
          }
          metaLine.append(dot, dateSpan);
        }

        const pdfUrl = resolveDocumentPdfUrl(item);
        if (pdfUrl) {
          const pdfBadge = document.createElement('span');
          pdfBadge.className = 'doc-pdf-badge';
          pdfBadge.textContent = 'PDF';
          metaLine.appendChild(pdfBadge);
        }

        const titleEl = document.createElement('h3');
        titleEl.className = 'editorial-card-title';
        titleEl.textContent = item.title;

        const summaryEl = document.createElement('p');
        summaryEl.className = 'editorial-card-summary';
        summaryEl.textContent = item.summary;

        const miniMeta = document.createElement('div');
        miniMeta.className = 'doc-card-meta-mini';
        const miniParts = [item.domain, item.readTime].filter(Boolean);
        miniMeta.textContent = miniParts.join(' · ');

        topWrap.append(metaLine, titleEl, summaryEl, miniMeta);

        const footerEl = document.createElement('div');
        footerEl.className = 'editorial-card-footer';

        const primaryActions = document.createElement('div');
        primaryActions.className = 'doc-card-actions';

        const readLink = document.createElement('a');
        readLink.className = 'studio-btn studio-btn-primary';
        readLink.href = `case-study.html?id=${encodeURIComponent(item.id)}`;
        readLink.textContent = 'Read Case Study →';
        primaryActions.appendChild(readLink);

        if (pdfUrl) {
          const pdfLink = document.createElement('a');
          pdfLink.className = 'studio-btn studio-btn-secondary';
          pdfLink.href = pdfUrl;
          pdfLink.setAttribute('download', item.pdfName || `${slugifyFilename(item.title)}.pdf`);
          pdfLink.textContent = 'PDF';
          pdfLink.title = `Download ${item.pdfName || 'PDF'}`;
          primaryActions.appendChild(pdfLink);
        }

        footerEl.appendChild(primaryActions);

        if (isAuthor) {
          const authorActions = document.createElement('div');
          authorActions.className = 'doc-card-author-actions';

          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'studio-btn studio-btn-secondary';
          editBtn.textContent = 'Edit';
          editBtn.addEventListener('click', () => openCaseStudyModal(item));
          authorActions.appendChild(editBtn);

          const delWrap = document.createElement('div');
          delWrap.className = 'delete-confirm-inline';
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'studio-btn studio-btn-danger';
          delBtn.textContent = 'Delete';
          delBtn.addEventListener('click', () => {
            delWrap.innerHTML = '';
            const confirmBtn = document.createElement('button');
            confirmBtn.type = 'button';
            confirmBtn.className = 'studio-btn studio-btn-danger';
            confirmBtn.textContent = 'Confirm';
            confirmBtn.addEventListener('click', () => {
              confirmBtn.disabled = true;
              confirmBtn.textContent = 'Deleting...';
              deleteCaseStudy(item.id);
            });
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'studio-btn studio-btn-secondary';
            cancelBtn.textContent = 'Cancel';
            cancelBtn.addEventListener('click', () => {
              delWrap.innerHTML = '';
              delWrap.appendChild(delBtn);
            });
            delWrap.append(confirmBtn, cancelBtn);
          });
          delWrap.appendChild(delBtn);
          authorActions.appendChild(delWrap);
          footerEl.appendChild(authorActions);
        }

        card.append(topWrap, footerEl);
        gridEl.appendChild(card);
      });
    }

    function renderArticlesPreview() {
      if (!articlesGridEl) return;
      articlesGridEl.innerHTML = '';
      const q = searchQuery.toLowerCase().trim();
      const matched = allArticlesPreview
        .filter((art) => {
          if (!q) return true;
          return [art.title, art.category, art.summary, ...(Array.isArray(art.tags) ? art.tags : [])]
            .join(' ')
            .toLowerCase()
            .includes(q);
        })
        .slice(0, 3);

      if (matched.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'studio-empty-state';
        const h3 = document.createElement('h3');
        h3.textContent = 'No matching articles';
        const p = document.createElement('p');
        p.textContent = 'Visit the Articles page to browse all published essays.';
        empty.append(h3, p);
        articlesGridEl.appendChild(empty);
        return;
      }

      matched.forEach((art) => {
        const card = document.createElement('article');
        card.className = 'card editorial-card';

        const topWrap = document.createElement('div');
        const metaLine = document.createElement('div');
        metaLine.className = 'editorial-meta-line';
        const cat = document.createElement('span');
        cat.className = 'editorial-meta-category';
        cat.textContent = art.category;
        const dot = document.createElement('span');
        dot.setAttribute('aria-hidden', 'true');
        dot.textContent = '·';
        const readSpan = document.createElement('span');
        readSpan.textContent = art.readTime;
        metaLine.append(cat, dot, readSpan);
        if (resolveDocumentPdfUrl(art)) {
          const pdfBadge = document.createElement('span');
          pdfBadge.className = 'doc-pdf-badge';
          pdfBadge.textContent = 'PDF';
          metaLine.appendChild(pdfBadge);
        }

        const h3 = document.createElement('h3');
        h3.className = 'editorial-card-title';
        h3.textContent = art.title;

        const p = document.createElement('p');
        p.className = 'editorial-card-summary';
        p.textContent = art.summary;

        topWrap.append(metaLine, h3, p);

        const footer = document.createElement('div');
        footer.className = 'editorial-card-footer';
        const link = document.createElement('a');
        link.className = 'studio-btn studio-btn-secondary';
        link.href = `case-study.html?type=article&id=${encodeURIComponent(art.id)}`;
        link.textContent = 'Read Full Page →';
        footer.appendChild(link);
        if (authorToken) {
          const editLink = document.createElement('a');
          editLink.className = 'studio-btn studio-btn-secondary';
          editLink.href = `articles.html?edit=${encodeURIComponent(art.id)}`;
          editLink.textContent = 'Edit';
          editLink.setAttribute('aria-label', `Edit article ${art.title}`);
          footer.appendChild(editLink);
        }

        card.append(topWrap, footer);
        articlesGridEl.appendChild(card);
      });
    }

    async function loadKnowledgeHub() {
      const [studies, arts] = await Promise.all([fetchCaseStudiesList(), fetchArticlesList()]);
      allCaseStudies = studies;
      allArticlesPreview = arts;
      ghSync.updateButtonUI();
      renderFilters();
      renderCaseStudies();
      renderArticlesPreview();

      const editId = new URLSearchParams(window.location.search).get('edit');
      if (editId) {
        const match = allCaseStudies.find((c) => c.id === editId);
        if (match) {
          ensureAuthorUnlocked(() => {
            openCaseStudyModal(match);
            clearEditQueryParam();
          });
        }
      }
    }

    window.__refreshStudioRender = () => {
      renderCaseStudies();
      renderArticlesPreview();
    };

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCaseStudies();
        renderArticlesPreview();
      });
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        downloadBlobFile(
          'case-studies.json',
          `${JSON.stringify(allCaseStudies, null, 2)}\n`,
          'application/json'
        );
      });
    }

    if (openWriteBtn) {
      openWriteBtn.addEventListener('click', () => {
        ensureAuthorUnlocked(() => openCaseStudyModal(null));
      });
    }

    coverUrlInput?.addEventListener('input', () => updateCoverPreview(coverUrlInput.value));
    coverClearBtn?.addEventListener('click', () => {
      if (coverUrlInput) coverUrlInput.value = '';
      updateCoverPreview('');
    });
    coverFileInput?.addEventListener('change', async () => {
      const file = coverFileInput.files && coverFileInput.files[0];
      coverFileInput.value = '';
      if (!file) return;
      try {
        setStudioFeedback(feedbackEl, '', 'Optimizing cover image...');
        const dataUrl = await compressImageFileToDataUrl(file);
        if (coverUrlInput) coverUrlInput.value = dataUrl;
        updateCoverPreview(dataUrl);
        setStudioFeedback(feedbackEl, 'success', 'Cover image ready.');
      } catch (err) {
        setStudioFeedback(feedbackEl, 'error', err instanceof Error ? err.message : 'Unable to process image.');
      }
    });

    document.getElementById('csInsertHeadingBtn')?.addEventListener('click', () => {
      insertTextAtCursor(contentInput, '## Section Heading');
    });
    document.getElementById('csInsertBulletsBtn')?.addEventListener('click', () => {
      insertTextAtCursor(contentInput, '- First key point\n- Second key point');
    });
    document.getElementById('csToggleInlineImgBtn')?.addEventListener('click', () => {
      if (!inlineImgPanel) return;
      if (inlineImgPanel.style.display === 'none') {
        csMediaManager.openForInsert();
      } else {
        csMediaManager.clearReplaceMode();
        inlineImgPanel.style.display = 'none';
      }
    });
    document.getElementById('csCancelInlineImgBtn')?.addEventListener('click', () => {
      csMediaManager.clearReplaceMode();
      if (inlineImgPanel) inlineImgPanel.style.display = 'none';
    });
    inlineImgFileInput?.addEventListener('change', async () => {
      const file = inlineImgFileInput.files && inlineImgFileInput.files[0];
      inlineImgFileInput.value = '';
      if (!file) return;
      try {
        setStudioFeedback(feedbackEl, '', 'Optimizing inline image...');
        const dataUrl = await compressImageFileToDataUrl(file);
        if (inlineImgUrlInput) inlineImgUrlInput.value = dataUrl;
        setStudioFeedback(feedbackEl, 'success', 'Inline image ready to apply.');
      } catch (err) {
        setStudioFeedback(feedbackEl, 'error', err instanceof Error ? err.message : 'Unable to process image.');
      }
    });
    document.getElementById('csConfirmInlineImgBtn')?.addEventListener('click', () => {
      const cleanSrc = sanitizeArticleImageSrc(inlineImgUrlInput?.value || '');
      if (!cleanSrc) {
        setStudioFeedback(feedbackEl, 'error', 'Please enter a valid image URL or upload an image file.');
        return;
      }
      const caption = (inlineImgCaptionInput?.value || '').trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-');
      const tag = caption ? `[IMAGE: ${cleanSrc} | ${caption}]` : `[IMAGE: ${cleanSrc}]`;
      const wasReplaced = csMediaManager.applyTag(tag);
      if (inlineImgUrlInput) inlineImgUrlInput.value = '';
      if (inlineImgCaptionInput) inlineImgCaptionInput.value = '';
      if (inlineImgPanel) inlineImgPanel.style.display = 'none';
      setStudioFeedback(feedbackEl, 'success', wasReplaced ? 'Inline image updated.' : 'Image inserted.');
    });

    document.getElementById('csTogglePlaceholderBtn')?.addEventListener('click', () => {
      if (!placeholderPanel) return;
      placeholderPanel.style.display = placeholderPanel.style.display === 'none' ? 'flex' : 'none';
      if (inlineImgPanel) inlineImgPanel.style.display = 'none';
    });
    document.getElementById('csCancelPlaceholderBtn')?.addEventListener('click', () => {
      if (placeholderPanel) placeholderPanel.style.display = 'none';
    });
    document.getElementById('csConfirmPlaceholderBtn')?.addEventListener('click', () => {
      const pTitle = (placeholderTitleInput?.value || '').trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-') || 'Reference Diagram';
      const pDesc = (placeholderDescInput?.value || '').trim().replace(/[\r\n]+/g, ' ').replace(/\]/g, ')').replace(/\|/g, '-');
      insertTextAtCursor(
        contentInput,
        pDesc ? `[IMAGE_PLACEHOLDER: ${pTitle} | ${pDesc}]` : `[IMAGE_PLACEHOLDER: ${pTitle}]`
      );
      csMediaManager.render();
      if (placeholderTitleInput) placeholderTitleInput.value = '';
      if (placeholderDescInput) placeholderDescInput.value = '';
      if (placeholderPanel) placeholderPanel.style.display = 'none';
      setStudioFeedback(feedbackEl, 'success', 'Placeholder frame inserted.');
    });

    importHtmlInput?.addEventListener('change', async () => {
      const file = importHtmlInput.files && importHtmlInput.files[0];
      importHtmlInput.value = '';
      if (!file || !contentInput) return;
      if (file.size > 2 * 1024 * 1024) {
        setStudioFeedback(feedbackEl, 'error', 'HTML file is too large (max 2 MB).');
        return;
      }
      try {
        const text = await file.text();
        const extracted = extractStructuredTextFromHtml(text);
        if (!extracted) {
          setStudioFeedback(feedbackEl, 'error', 'No headings or paragraphs found in that HTML file.');
          return;
        }
        contentInput.value = extracted;
        csMediaManager.render();
        setStudioFeedback(feedbackEl, 'success', `Imported text structure from ${file.name}. Review before saving.`);
      } catch (_err) {
        setStudioFeedback(feedbackEl, 'error', 'Unable to read HTML file.');
      }
    });

    pdfFileInput?.addEventListener('change', async () => {
      const file = pdfFileInput.files && pdfFileInput.files[0];
      if (!file) {
        setSelectedPdf(null, '');
        return;
      }
      const err = await validatePdfFile(file);
      if (err) {
        setStudioFeedback(feedbackEl, 'error', err);
        setSelectedPdf(null, '');
        return;
      }
      setStudioFeedback(feedbackEl, '', '');
      setSelectedPdf(file, '');
    });
    pdfClearBtn?.addEventListener('click', () => setSelectedPdf(null, ''));

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = titleInput?.value.trim() || '';
      const category = categoryInput?.value.trim() || '';
      const badge = badgeInput?.value.trim() || 'Case Study';
      const summary = summaryInput?.value.trim() || '';
      const role = roleInput?.value.trim() || 'Project / Delivery Lead';
      const domain = domainInput?.value.trim() || 'Technology & Telecom';
      const team = teamInput?.value.trim() || 'Cross-Functional Team';
      const governance = governanceInput?.value.trim() || 'PMP® & Agile';
      const content = contentInput?.value.trim() || '';
      const rawCover = coverUrlInput?.value.trim() || '';
      const coverImage = rawCover ? sanitizeArticleImageSrc(rawCover) : '';
      const coverCaption = (coverCaptionInput?.value || '').trim().slice(0, 220);
      const tags = (tagsInput?.value || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 8);

      if (rawCover && !coverImage) {
        setStudioFeedback(feedbackEl, 'error', 'Cover image must be a valid https:// URL, assets/images/ path, or uploaded image.');
        return;
      }
      if (title.length < 3 || category.length < 2 || summary.length < 10 || content.length < 20) {
        setStudioFeedback(feedbackEl, 'error', 'Please fill in title, category, overview (10+ chars), and content (20+ chars).');
        return;
      }
      if (!authorToken) {
        openAuthModal(() => form.requestSubmit());
        return;
      }

      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving...';
      }
      setStudioFeedback(feedbackEl, '', '');

      const payload = {
        title,
        category,
        badge,
        summary,
        role,
        domain,
        team,
        governance,
        content,
        tags,
        ...(coverImage ? { coverImage } : {}),
        ...(coverCaption ? { coverCaption } : {}),
      };

      const isEdit = Boolean(editingCaseStudyId);
      const pendingPdf = selectedPdfFile;

      try {
        let savedRecord;
        if (staticMode) {
          const words = content.replace(/\[IMAGE(?:_PLACEHOLDER)?:[^\]]+\]/g, '').trim().split(/\s+/).filter(Boolean).length;
          const readTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
          if (isEdit) {
            const existing = allCaseStudies.find((c) => c.id === editingCaseStudyId);
            if (!existing) throw new Error('Case study not found.');
            savedRecord = {
              ...existing,
              ...payload,
              readTime,
              updatedAt: new Date().toISOString(),
            };
            if (!coverImage) delete savedRecord.coverImage;
            if (!coverCaption) delete savedRecord.coverCaption;
            savedRecord = applyLockedCaseStudyDate(savedRecord, existing);
            allCaseStudies = allCaseStudies.map((c) => (c.id === savedRecord.id ? savedRecord : c));
          } else {
            savedRecord = {
              id: `cs_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
              ...payload,
              readTime,
              author: 'Pradeep Dhote',
              publishedAt: new Date().toISOString(),
              addedAt: new Date().toISOString(),
            };
            allCaseStudies = [savedRecord, ...allCaseStudies];
          }
          if (!upsertLocalRecord(STATIC_CASE_STUDIES_KEY, savedRecord)) {
            throw new Error('Browser storage limit reached. Try smaller images or export JSON.');
          }
        } else {
          const url = isEdit
            ? `/api/case-studies/${encodeURIComponent(editingCaseStudyId)}`
            : '/api/case-studies';
          const res = await fetch(url, {
            method: isEdit ? 'PUT' : 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authorToken}`,
            },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) {
            authorToken = null;
            updateAuthButtonUI();
            modal?.classList.remove('active');
            openAuthModal(() => modal?.classList.add('active'));
            return;
          }
          if (!res.ok || !data.caseStudy) {
            throw new Error(data.error || 'Unable to save case study.');
          }
          savedRecord = data.caseStudy;
          allCaseStudies = isEdit
            ? allCaseStudies.map((c) => (c.id === savedRecord.id ? savedRecord : c))
            : [savedRecord, ...allCaseStudies];
        }

        if (pendingPdf) {
          if (saveBtn) saveBtn.textContent = 'Attaching PDF...';
          const pdfRes = await attachPdfToRecord({
            kind: 'case-study',
            id: savedRecord.id,
            file: pendingPdf,
            list: allCaseStudies,
            ghSync,
          });
          if (pdfRes.ok) {
            allCaseStudies = pdfRes.nextList;
          } else {
            setStudioFeedback(feedbackEl, 'error', pdfRes.error || 'Saved text, but PDF attachment failed.');
          }
        } else {
          await ghSync.maybeSyncJson(
            allCaseStudies,
            `${isEdit ? 'chore' : 'feat'}(case-studies): ${isEdit ? 'update' : 'add'} "${savedRecord.title.slice(0, 50)}"`
          );
        }

        editingCaseStudyId = null;
        setSelectedPdf(null, '');
        csMediaManager.clearReplaceMode();
        csMediaManager.render();
        modal?.classList.remove('active');
        clearEditQueryParam();
        renderFilters();
        renderCaseStudies();
      } catch (err) {
        setStudioFeedback(feedbackEl, 'error', err instanceof Error ? err.message : 'Unable to save case study.');
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = editingCaseStudyId ? 'Save Changes' : 'Publish Case Study';
        }
      }
    });

    async function loadKcResumeStripStatus() {
      if (!resumeStrip) return;
      let meta = null;
      if (!isKnownStaticHost) {
        try {
          const res = await fetch('/api/resume/status', { cache: 'no-store' });
          if (isJsonResponse(res)) {
            const data = await res.json();
            if (data.uploaded && data.resume) {
              meta = { ...data.resume, downloadUrl: '/api/resume/download' };
            }
          }
        } catch (_err) {
          meta = null;
        }
      }
      if (!meta) {
        const candidates = [`data/resume-meta.json?v=${Date.now()}`, `public/data/resume-meta.json?v=${Date.now()}`];
        for (const url of candidates) {
          try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res || !res.ok) continue;
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            if (ct.includes('text/html')) continue;
            const parsed = await res.json();
            if (parsed && parsed.originalName && parsed.storedName) {
              meta = { ...parsed, downloadUrl: `assets/documents/${parsed.storedName}` };
              break;
            }
          } catch (_err) {
            // Try next candidate
          }
        }
      }
      if (!meta) return;

      const badge = resumeStrip.querySelector('.doc-type-badge');
      const titleEl = resumeStrip.querySelector('h3');
      const descEl = resumeStrip.querySelector('p');
      const actionsEl = resumeStrip.querySelector('.kc-resume-strip-actions');
      const isDocx = /\.docx$/i.test(meta.originalName || '');
      if (badge) badge.textContent = isDocx ? 'DOCX Resume' : 'PDF Resume';
      if (titleEl) titleEl.textContent = `Pradeep Dhote — ${meta.originalName}`;
      if (descEl) {
        const kb = Math.max(1, Math.round((meta.sizeBytes || 0) / 1024));
        const sizeLabel = meta.sizeBytes >= 1024 * 1024 ? `${(meta.sizeBytes / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`;
        descEl.textContent = `Latest executive CV (${sizeLabel} · Updated ${formatDisplayDate(meta.uploadedAt)}). Download directly or open the Resume page to view or update.`;
      }
      if (actionsEl && meta.downloadUrl && !actionsEl.querySelector('[data-kc-resume-dl]')) {
        const dlBtn = document.createElement('a');
        dlBtn.href = meta.downloadUrl;
        dlBtn.download = meta.originalName;
        dlBtn.setAttribute('data-kc-resume-dl', 'true');
        dlBtn.className = 'btn btn-secondary btn-sm';
        dlBtn.textContent = 'Download File';
        actionsEl.insertBefore(dlBtn, actionsEl.firstChild);
      }
    }

    loadKnowledgeHub();
    loadKcResumeStripStatus();
  }

  /* -------------------- DEDICATED CASE STUDY / DOCUMENT PAGE CONTROLLER -------------------- */
  if (caseStudyPage) {
    const params = new URLSearchParams(window.location.search);
    const isArticleDoc = params.get('type') === 'article';
    const requestedId = params.get('id') || '';

    let allItems = [];
    let currentDoc = null;
    let pendingPdfFile = null;
    let tocObserver = null;

    const navArticlesLink = document.getElementById('navArticlesLink');
    const navInsightsLink = document.getElementById('navInsightsLink');
    const backLink = document.getElementById('docBackLink');
    const notFoundState = document.getElementById('docNotFoundState');
    const contentShell = document.getElementById('docContentShell');

    const badgeEl = document.getElementById('docBadge');
    const metaLineEl = document.getElementById('docMetaLine');
    const titleEl = document.getElementById('docTitle');
    const summaryEl = document.getElementById('docSummary');
    const downloadPdfBtn = document.getElementById('docDownloadPdfBtn');
    const jumpPdfBtn = document.getElementById('docJumpPdfBtn');
    const headerUploadPdfBtn = document.getElementById('docHeaderUploadPdfBtn');
    const editInHubLink = document.getElementById('docEditInHubLink');
    const pdfStatusNote = document.getElementById('docPdfStatusNote');
    const coverFigure = document.getElementById('docCoverFigure');
    const coverImg = document.getElementById('docCoverImg');
    const coverCaption = document.getElementById('docCoverCaption');

    const metaLabels = [1, 2, 3, 4].map((i) => document.getElementById(`docMetaLabel${i}`));
    const metaValues = [1, 2, 3, 4].map((i) => document.getElementById(`docMetaValue${i}`));

    const tocListEl = document.getElementById('docTocList');
    const bodyEl = document.getElementById('docBody');
    const tagsEl = document.getElementById('docTags');
    const copyLinkBtn = document.getElementById('docCopyLinkBtn');
    const downloadHtmlBtn = document.getElementById('docDownloadHtmlBtn');
    const shareFeedback = document.getElementById('docShareFeedback');

    const pdfFileMeta = document.getElementById('docPdfFileMeta');
    const pdfOpenTabBtn = document.getElementById('docPdfOpenTabBtn');
    const pdfToolbarDownloadBtn = document.getElementById('docPdfToolbarDownloadBtn');
    const pdfRemoveBtn = document.getElementById('docPdfRemoveBtn');
    const pdfViewerWrap = document.getElementById('docPdfViewerWrap');
    const pdfFrame = document.getElementById('docPdfFrame');
    const pdfEmptyState = document.getElementById('docPdfEmptyState');
    const authorLockedHint = document.getElementById('docAuthorLockedHint');
    const unlockToUploadBtn = document.getElementById('docUnlockToUploadBtn');
    const authorUploadWrap = document.getElementById('docAuthorUploadWrap');
    const pdfDropzone = document.getElementById('docPdfDropzone');
    const pdfFileInput = document.getElementById('docPdfFileInput');
    const pdfDropzoneTitle = document.getElementById('docPdfDropzoneTitle');
    const pdfDropzoneHint = document.getElementById('docPdfDropzoneHint');
    const pdfUploadSubmitBtn = document.getElementById('docPdfUploadSubmitBtn');
    const pdfUploadClearBtn = document.getElementById('docPdfUploadClearBtn');
    const pdfUploadFeedback = document.getElementById('docPdfUploadFeedback');

    const prevLink = document.getElementById('docPrevLink');
    const prevTitle = document.getElementById('docPrevTitle');
    const allLink = document.getElementById('docAllLink');
    const nextLink = document.getElementById('docNextLink');
    const nextTitle = document.getElementById('docNextTitle');

    const ghSync = createGitHubSyncController({
      defaultFilePath: isArticleDoc ? 'public/data/articles.json' : 'public/data/case-studies.json',
      entityLabel: isArticleDoc ? 'articles' : 'case-studies',
      lockDefaultPath: true,
      getList: () => allItems,
    });

    if (isArticleDoc) {
      navArticlesLink?.classList.add('active');
      navInsightsLink?.classList.remove('active');
      if (backLink) {
        backLink.href = 'articles.html';
        backLink.textContent = '← Back to Articles';
      }
      if (allLink) {
        allLink.href = 'articles.html';
        allLink.textContent = 'All Articles';
      }
    }

    function setPendingPdf(file) {
      pendingPdfFile = file || null;
      if (pdfDropzoneTitle) {
        pdfDropzoneTitle.textContent = pendingPdfFile
          ? pendingPdfFile.name
          : 'Drop a PDF file here, or click to browse';
      }
      if (pdfDropzoneHint) {
        pdfDropzoneHint.textContent = pendingPdfFile
          ? `${formatFileSize(pendingPdfFile.size)} · Ready to upload & attach`
          : 'Attaching a new PDF replaces the previous PDF for this document.';
      }
      if (pdfUploadSubmitBtn) pdfUploadSubmitBtn.disabled = !pendingPdfFile;
      if (pdfUploadClearBtn) pdfUploadClearBtn.style.display = pendingPdfFile ? '' : 'none';
      if (!pendingPdfFile && pdfFileInput) pdfFileInput.value = '';
    }

    function getMetaCells(doc) {
      if (isArticleDoc) {
        return [
          { label: 'Category', value: doc.category || 'Article' },
          { label: 'Author', value: doc.author || 'Pradeep Dhote' },
          { label: 'Published', value: formatDisplayDate(doc.publishedAt) },
          { label: 'Read Time', value: doc.readTime || '—' },
        ];
      }
      return [
        { label: 'Role', value: doc.role || '—' },
        { label: 'Domain', value: doc.domain || '—' },
        { label: 'Team', value: doc.team || '—' },
        { label: 'Governance', value: doc.governance || '—' },
      ];
    }

    function renderPdfSection(doc) {
      const pdfUrl = resolveDocumentPdfUrl(doc);
      const hasPdf = Boolean(pdfUrl);
      const isAuthor = Boolean(authorToken);
      const downloadName = doc.pdfName || `${slugifyFilename(doc.title)}.pdf`;

      if (downloadPdfBtn) {
        downloadPdfBtn.style.display = hasPdf ? '' : 'none';
        if (hasPdf) {
          downloadPdfBtn.href = pdfUrl;
          downloadPdfBtn.setAttribute('download', downloadName);
        }
      }
      if (jumpPdfBtn) {
        jumpPdfBtn.textContent = hasPdf ? 'View Embedded PDF' : 'PDF Section';
      }
      if (headerUploadPdfBtn) {
        headerUploadPdfBtn.style.display = isAuthor ? '' : 'none';
        headerUploadPdfBtn.textContent = hasPdf ? 'Replace PDF' : 'Upload PDF';
      }
      if (editInHubLink) {
        editInHubLink.style.display = isAuthor ? '' : 'none';
        editInHubLink.textContent = isArticleDoc ? 'Edit Article' : 'Edit Case Study';
        editInHubLink.href = isArticleDoc
          ? `articles.html?edit=${encodeURIComponent(doc.id)}`
          : `knowledge-center.html?edit=${encodeURIComponent(doc.id)}`;
      }
      if (pdfStatusNote) {
        pdfStatusNote.textContent = hasPdf
          ? `${downloadName}${doc.pdfSizeBytes ? ` · ${formatFileSize(doc.pdfSizeBytes)}` : ''}`
          : 'No PDF attached yet';
      }

      if (pdfFileMeta) {
        if (hasPdf) {
          const parts = [downloadName];
          if (doc.pdfSizeBytes) parts.push(formatFileSize(doc.pdfSizeBytes));
          if (!isArticleDoc && doc.dateLocked && doc.publishedAt) {
            parts.push(`Dated ${formatDisplayDate(doc.publishedAt, true)}`);
          } else if (doc.pdfUpdatedAt) {
            parts.push(`Updated ${formatDisplayDate(doc.pdfUpdatedAt)}`);
          }
          pdfFileMeta.textContent = parts.join(' · ');
        } else {
          pdfFileMeta.textContent = 'No PDF attached yet';
        }
      }

      if (pdfOpenTabBtn) {
        pdfOpenTabBtn.style.display = hasPdf ? '' : 'none';
        if (hasPdf) pdfOpenTabBtn.href = pdfUrl;
      }
      if (pdfToolbarDownloadBtn) {
        pdfToolbarDownloadBtn.style.display = hasPdf ? '' : 'none';
        if (hasPdf) {
          pdfToolbarDownloadBtn.href = pdfUrl;
          pdfToolbarDownloadBtn.setAttribute('download', downloadName);
        }
      }
      if (pdfRemoveBtn) {
        pdfRemoveBtn.style.display = hasPdf && isAuthor ? '' : 'none';
        pdfRemoveBtn.dataset.confirmStep = '';
        pdfRemoveBtn.textContent = 'Remove PDF';
      }

      if (pdfViewerWrap && pdfFrame && pdfEmptyState) {
        if (hasPdf) {
          const frameSrc = pdfUrl.startsWith('blob:') ? pdfUrl : `${pdfUrl}#view=FitH`;
          if (pdfFrame.dataset.loadedSrc !== frameSrc) {
            pdfFrame.src = frameSrc;
            pdfFrame.dataset.loadedSrc = frameSrc;
          }
          pdfViewerWrap.style.display = '';
          pdfEmptyState.style.display = 'none';
        } else {
          pdfFrame.removeAttribute('src');
          pdfFrame.dataset.loadedSrc = '';
          pdfViewerWrap.style.display = 'none';
          pdfEmptyState.style.display = '';
        }
      }

      if (authorUploadWrap) authorUploadWrap.style.display = isAuthor ? '' : 'none';
      if (authorLockedHint) authorLockedHint.style.display = isAuthor ? 'none' : 'flex';
    }

    function renderDocument(doc) {
      currentDoc = doc;
      document.title = `${doc.title} | Pradeep Dhote`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && doc.summary) metaDesc.setAttribute('content', doc.summary);

      if (notFoundState) notFoundState.style.display = 'none';
      if (contentShell) contentShell.style.display = '';

      if (badgeEl) badgeEl.textContent = isArticleDoc ? doc.category || 'Article' : doc.badge || doc.category || 'Case Study';
      if (metaLineEl) {
        metaLineEl.innerHTML = '';
        const parts = [
          !isArticleDoc ? doc.category : null,
          formatDisplayDate(doc.publishedAt, Boolean(doc.dateLocked)),
          doc.readTime,
          doc.author || 'Pradeep Dhote',
        ].filter(Boolean);
        parts.forEach((part, idx) => {
          if (idx > 0) {
            const dot = document.createElement('span');
            dot.setAttribute('aria-hidden', 'true');
            dot.textContent = '·';
            metaLineEl.appendChild(dot);
          }
          const span = document.createElement('span');
          span.textContent = part;
          metaLineEl.appendChild(span);
        });
      }
      if (titleEl) titleEl.textContent = doc.title;
      if (summaryEl) summaryEl.textContent = doc.summary || '';

      const cleanCover = sanitizeArticleImageSrc(doc.coverImage || '');
      if (coverFigure && coverImg && coverCaption) {
        if (cleanCover) {
          coverImg.src = cleanCover;
          coverImg.alt = doc.coverCaption || doc.title;
          coverCaption.textContent = doc.coverCaption || '';
          coverCaption.style.display = doc.coverCaption ? '' : 'none';
          coverFigure.style.display = '';
        } else {
          coverImg.removeAttribute('src');
          coverFigure.style.display = 'none';
        }
      }

      const cells = getMetaCells(doc);
      cells.forEach((cell, idx) => {
        if (metaLabels[idx]) metaLabels[idx].textContent = cell.label;
        if (metaValues[idx]) metaValues[idx].textContent = cell.value;
      });

      const headings = bodyEl ? renderArticleBlocksToDom(bodyEl, doc.content, { assignHeadingIds: true }) : [];
      if (tocListEl) {
        tocListEl.innerHTML = '';
        const tocEntries = [...headings, { id: 'attached-pdf', text: 'Attached PDF Document', level: 2 }];
        tocEntries.forEach((entry, idx) => {
          const a = document.createElement('a');
          a.className = `doc-toc-link${entry.level === 3 ? ' is-sub' : ''}${idx === 0 ? ' is-active' : ''}`;
          a.href = `#${entry.id}`;
          a.textContent = entry.text;
          a.dataset.tocTarget = entry.id;
          tocListEl.appendChild(a);
        });

        if (tocObserver) tocObserver.disconnect();
        if ('IntersectionObserver' in window) {
          tocObserver = new IntersectionObserver(
            (entries) => {
              const visible = entries
                .filter((en) => en.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
              if (visible.length === 0) return;
              const activeId = visible[0].target.id;
              tocListEl.querySelectorAll('.doc-toc-link').forEach((link) => {
                link.classList.toggle('is-active', link.dataset.tocTarget === activeId);
              });
            },
            { rootMargin: '-100px 0px -60% 0px', threshold: 0.05 }
          );
          tocEntries.forEach((entry) => {
            const targetEl = document.getElementById(entry.id);
            if (targetEl) tocObserver.observe(targetEl);
          });
        }
      }

      if (tagsEl) {
        tagsEl.textContent =
          Array.isArray(doc.tags) && doc.tags.length > 0 ? `Topics: ${doc.tags.join(' · ')}` : '';
      }

      renderPdfSection(doc);

      const currentIdx = allItems.findIndex((it) => it.id === doc.id);
      const prevItem = currentIdx > 0 ? allItems[currentIdx - 1] : null;
      const nextItem = currentIdx >= 0 && currentIdx < allItems.length - 1 ? allItems[currentIdx + 1] : null;
      const typePrefix = isArticleDoc ? 'type=article&' : '';

      if (prevLink && prevTitle) {
        if (prevItem) {
          prevLink.href = `case-study.html?${typePrefix}id=${encodeURIComponent(prevItem.id)}`;
          prevTitle.textContent = prevItem.title;
          prevLink.style.visibility = 'visible';
        } else {
          prevLink.style.visibility = 'hidden';
        }
      }
      if (nextLink && nextTitle) {
        if (nextItem) {
          nextLink.href = `case-study.html?${typePrefix}id=${encodeURIComponent(nextItem.id)}`;
          nextTitle.textContent = nextItem.title;
          nextLink.style.visibility = 'visible';
        } else {
          nextLink.style.visibility = 'hidden';
        }
      }
    }

    async function loadDocumentPage() {
      allItems = isArticleDoc ? await fetchArticlesList() : await fetchCaseStudiesList();
      ghSync.updateButtonUI();
      if (allItems.length === 0) {
        if (contentShell) contentShell.style.display = 'none';
        if (notFoundState) notFoundState.style.display = '';
        return;
      }
      const matched = requestedId ? allItems.find((it) => it.id === requestedId) : allItems[0];
      if (!matched) {
        if (contentShell) contentShell.style.display = 'none';
        if (notFoundState) notFoundState.style.display = '';
        return;
      }
      renderDocument(matched);
    }

    window.__refreshStudioRender = () => {
      if (currentDoc) renderPdfSection(currentDoc);
    };

    headerUploadPdfBtn?.addEventListener('click', () => {
      ensureAuthorUnlocked(() => {
        if (currentDoc) renderPdfSection(currentDoc);
        document.getElementById('attached-pdf')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => pdfFileInput?.focus(), 250);
      });
    });

    unlockToUploadBtn?.addEventListener('click', () => {
      openAuthModal(() => {
        if (currentDoc) renderPdfSection(currentDoc);
      });
    });

    pdfFileInput?.addEventListener('change', async () => {
      const file = pdfFileInput.files && pdfFileInput.files[0];
      if (!file) {
        setPendingPdf(null);
        return;
      }
      const err = await validatePdfFile(file);
      if (err) {
        setStudioFeedback(pdfUploadFeedback, 'error', err);
        setPendingPdf(null);
        return;
      }
      setStudioFeedback(pdfUploadFeedback, '', '');
      setPendingPdf(file);
    });

    if (pdfDropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        pdfDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          pdfDropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        pdfDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          pdfDropzone.classList.remove('is-dragover');
        });
      });
      pdfDropzone.addEventListener('drop', async (e) => {
        const file = e.dataTransfer?.files && e.dataTransfer.files[0];
        if (!file) return;
        const err = await validatePdfFile(file);
        if (err) {
          setStudioFeedback(pdfUploadFeedback, 'error', err);
          return;
        }
        setStudioFeedback(pdfUploadFeedback, '', '');
        setPendingPdf(file);
      });
    }

    pdfUploadClearBtn?.addEventListener('click', () => {
      setPendingPdf(null);
      setStudioFeedback(pdfUploadFeedback, '', '');
    });

    pdfUploadSubmitBtn?.addEventListener('click', async () => {
      if (!pendingPdfFile || !currentDoc) return;
      if (!authorToken) {
        openAuthModal(() => pdfUploadSubmitBtn.click());
        return;
      }
      pdfUploadSubmitBtn.disabled = true;
      pdfUploadSubmitBtn.textContent = 'Uploading...';
      setStudioFeedback(pdfUploadFeedback, '', 'Uploading PDF...');
      try {
        const result = await attachPdfToRecord({
          kind: isArticleDoc ? 'article' : 'case-study',
          id: currentDoc.id,
          file: pendingPdfFile,
          list: allItems,
          ghSync,
        });
        if (!result.ok) {
          if (result.unauthorized) {
            openAuthModal(() => {});
          }
          setStudioFeedback(pdfUploadFeedback, 'error', result.error || 'PDF upload failed.');
          return;
        }
        allItems = result.nextList;
        currentDoc = result.record;
        setPendingPdf(null);
        renderPdfSection(currentDoc);
        setStudioFeedback(pdfUploadFeedback, 'success', result.message || 'PDF attached.');
      } finally {
        pdfUploadSubmitBtn.textContent = 'Upload & Attach PDF';
        pdfUploadSubmitBtn.disabled = !pendingPdfFile;
      }
    });

    pdfRemoveBtn?.addEventListener('click', async () => {
      if (!currentDoc) return;
      if (pdfRemoveBtn.dataset.confirmStep !== '1') {
        pdfRemoveBtn.dataset.confirmStep = '1';
        pdfRemoveBtn.textContent = 'Confirm Remove PDF';
        return;
      }
      pdfRemoveBtn.disabled = true;
      pdfRemoveBtn.textContent = 'Removing...';
      try {
        const result = await removePdfFromRecord({
          kind: isArticleDoc ? 'article' : 'case-study',
          id: currentDoc.id,
          list: allItems,
          ghSync,
        });
        if (!result.ok) {
          if (result.unauthorized) openAuthModal(() => {});
          setStudioFeedback(pdfUploadFeedback, 'error', result.error || 'Unable to remove PDF.');
          return;
        }
        allItems = result.nextList;
        currentDoc = result.record;
        renderPdfSection(currentDoc);
        setStudioFeedback(pdfUploadFeedback, 'success', result.message || 'Attached PDF removed.');
      } finally {
        pdfRemoveBtn.disabled = false;
        pdfRemoveBtn.dataset.confirmStep = '';
        pdfRemoveBtn.textContent = 'Remove PDF';
      }
    });

    copyLinkBtn?.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          setStudioFeedback(shareFeedback, 'success', 'Link copied to clipboard.');
        } else {
          setStudioFeedback(shareFeedback, 'success', window.location.href);
        }
      } catch (_err) {
        setStudioFeedback(shareFeedback, 'error', 'Copy unavailable in this browser.');
      }
    });

    downloadHtmlBtn?.addEventListener('click', () => {
      if (!currentDoc) return;
      const htmlDoc = buildStandaloneArticleHtml(currentDoc, {
        backHref: isArticleDoc ? 'articles.html' : 'knowledge-center.html',
        backLabel: isArticleDoc ? 'Back to All Articles' : 'Back to Knowledge Center',
        metaCells: getMetaCells(currentDoc),
      });
      const filename = `${slugifyFilename(currentDoc.title)}.html`;
      downloadBlobFile(filename, htmlDoc, 'text/html;charset=utf-8');
      setStudioFeedback(shareFeedback, 'success', `Downloaded ${filename}`);
    });

    loadDocumentPage();
  }
}

/* --------------------------------------------------------------------------
   14. STRUCTURED PROJECT PORTFOLIO TABS & VIEW MODE (ABOUT PAGE)
   -------------------------------------------------------------------------- */
function initCaseStudyPortfolio() {
  const tabs = document.querySelectorAll('[data-case-tab]');
  const panels = document.querySelectorAll('[data-case-panel]');
  const container = document.getElementById('caseStudiesContainer');
  const toggleBtn = document.getElementById('caseViewModeBtn');

  if (!tabs.length || !panels.length || !container) return;

  function selectTab(targetKey) {
    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-case-tab') === targetKey;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-case-panel') === targetKey;
      panel.classList.toggle('is-active', isMatch);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-case-tab');
      if (!key) return;

      if (container.classList.contains('is-show-all')) {
        const targetPanel = Array.from(panels).find(
          (p) => p.getAttribute('data-case-panel') === key
        );
        selectTab(key);
        targetPanel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      selectTab(key);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const showAll = !container.classList.contains('is-show-all');
      container.classList.toggle('is-show-all', showAll);
      toggleBtn.setAttribute('data-view-mode', showAll ? 'all' : 'single');
      toggleBtn.textContent = showAll ? 'Single Focus View' : 'View All 6 Initiatives';
    });
  }
}

/* --------------------------------------------------------------------------
   15. INDUSTRY ECOSYSTEM & PROJECT ASSOCIATIONS (HOME PAGE)
   -------------------------------------------------------------------------- */
function initEcosystemEngagement() {
  const section = document.getElementById('ecosystem');
  if (!section) return;

  const logoTiles = Array.from(section.querySelectorAll('.eco-logo-tile[data-eco-org]'));
  const filterBtns = Array.from(section.querySelectorAll('.eco-filter-btn[data-eco-filter]'));
  const cards = Array.from(section.querySelectorAll('.eco-assoc-card[data-eco-orgs]'));
  const inlineOrgs = Array.from(section.querySelectorAll('.eco-inline-org[data-eco-jump]'));
  const noteEl = document.getElementById('ecoActiveFilterNote');
  const emptyState = document.getElementById('ecoEmptyState');
  const emptyMsg = document.getElementById('ecoEmptyMessage');
  const resetBtn = document.getElementById('ecoResetFilterBtn');

  const ORG_LABELS = {
    ericsson: 'Ericsson',
    'mastec-quadgen': 'MasTec / QuadGen',
    quadgen: 'QuadGen Wireless',
    gts: 'General Technical Services',
    gtl: 'GTL',
    vodafone: 'Vodafone',
    reliance: 'Reliance',
    'tata-docomo': 'Tata Docomo',
    att: 'AT&T',
    tmobile: 'T-Mobile',
    mbnl: 'MBNL',
    ee: 'EE',
    '3uk': '3UK',
    bsnl: 'BSNL',
    vnpt: 'VNPT',
    huawei: 'Huawei',
    nokia: 'Nokia',
    'aws-gcp': 'AWS / GCP',
  };

  let activeMode = 'all'; // 'all' | 'employer' | 'org'
  let activeKey = 'all';

  function updateLogoStates(highlightedSet, activeOrgKey) {
    const hasHighlight = highlightedSet && highlightedSet.size > 0;
    logoTiles.forEach((tile) => {
      const org = tile.getAttribute('data-eco-org') || '';
      const isSelected = activeOrgKey && org === activeOrgKey;
      const isMatched = hasHighlight && highlightedSet.has(org);
      tile.classList.toggle('is-active', Boolean(isSelected));
      tile.classList.toggle('is-highlighted', Boolean(isMatched && !isSelected));
      tile.classList.toggle('is-dimmed', Boolean(hasHighlight && !isMatched && !isSelected));
      tile.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function applyFilter(mode, key) {
    activeMode = mode;
    activeKey = key;

    filterBtns.forEach((btn) => {
      const btnKey = btn.getAttribute('data-eco-filter');
      const isMatch = (mode === 'all' && btnKey === 'all') || (mode === 'employer' && btnKey === key);
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    let visibleCount = 0;
    const relatedOrgs = new Set();

    cards.forEach((card) => {
      const cardOrgs = (card.getAttribute('data-eco-orgs') || '').split(/\s+/).filter(Boolean);
      const cardEmployer = card.getAttribute('data-eco-employer') || '';
      let show = false;

      if (mode === 'all') {
        show = true;
      } else if (mode === 'employer') {
        show = cardEmployer === key;
      } else if (mode === 'org') {
        show = cardOrgs.includes(key);
      }

      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        cardOrgs.forEach((o) => relatedOrgs.add(o));
      }
    });

    if (mode === 'all') {
      updateLogoStates(null, null);
      if (noteEl) {
        noteEl.textContent = `Showing all ${cards.length} verified career and proof-of-concept engagements.`;
      }
      if (emptyState) emptyState.hidden = true;
      return;
    }

    const label = ORG_LABELS[key] || key;
    if (visibleCount === 0) {
      updateLogoStates(new Set([key]), key);
      if (noteEl) {
        noteEl.textContent = `No individual project card mapped for ${label}.`;
      }
      if (emptyMsg) {
        emptyMsg.textContent = `${label} is included in the broader telecom operator ecosystem; no standalone project card is separately mapped here.`;
      }
      if (emptyState) emptyState.hidden = false;
      return;
    }

    updateLogoStates(relatedOrgs, mode === 'org' ? key : key);
    if (noteEl) {
      noteEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'engagement' : 'engagements'} associated with ${label}.`;
    }
    if (emptyState) emptyState.hidden = true;
  }

  logoTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const org = tile.getAttribute('data-eco-org') || '';
      if (!org) return;
      if (activeMode === 'org' && activeKey === org) {
        applyFilter('all', 'all');
      } else {
        applyFilter('org', org);
      }
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-eco-filter') || 'all';
      if (key === 'all') {
        applyFilter('all', 'all');
      } else {
        applyFilter('employer', key);
      }
    });
  });

  inlineOrgs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const org = btn.getAttribute('data-eco-jump') || '';
      if (org) applyFilter('org', org);
    });
  });

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (activeMode !== 'all') return;
      const cardOrgs = new Set((card.getAttribute('data-eco-orgs') || '').split(/\s+/).filter(Boolean));
      updateLogoStates(cardOrgs, null);
    });
    card.addEventListener('mouseleave', () => {
      if (activeMode !== 'all') return;
      updateLogoStates(null, null);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => applyFilter('all', 'all'));
  }
}


