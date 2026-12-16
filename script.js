/* ==========================================================================
   Mehmet Vehbi Demir — Kişisel Portföy Etkileşimleri
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Scroll-Reveal (IntersectionObserver + Immediate Hash/Above-Fold Reveal)
     ------------------------------------------------------------------------ */
  function revealVisibleElements(revealEls) {
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    const hashTarget = window.location.hash ? document.querySelector(window.location.hash) : null;
    const hashTop = hashTarget ? hashTarget.getBoundingClientRect().top + window.scrollY : -1;

    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      const absTop = rect.top + window.scrollY;
      if (rect.top < vh + 120 || (hashTop >= 0 && absTop <= hashTop + vh)) {
        el.classList.add('is-visible');
      }
    });
  }

  function initRevealObserver() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    revealVisibleElements(revealEls);

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '60px 0px 60px 0px' }
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    window.addEventListener('hashchange', () => {
      requestAnimationFrame(() => revealVisibleElements(revealEls));
    });
  }

  /* ------------------------------------------------------------------------
     2. Masaüstü Navigasyon — Scroll Spy
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const sectionIds = navLinks.map((l) => l.dataset.section).filter(Boolean);
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNavById(sectionId) {
    const matched = navLinks.find((link) => link.dataset.section === sectionId);
    if (!matched) return;
    navLinks.forEach((link) => link.classList.toggle('is-active', link === matched));
  }

  function updateActiveSectionOnScroll() {
    if (!sections.length) return;

    const scrollPos = window.scrollY + 150;
    let currentId = sectionIds[0];

    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = sectionIds[sectionIds.length - 1];
    }

    setActiveNavById(currentId);
  }

  window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true });

  /* ------------------------------------------------------------------------
     3. Mobil Çekmece Menü
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-drawer__link');

  function openMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.add('is-open');
    mobileBackdrop.classList.add('is-open');
    document.body.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileBackdrop.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  }

  if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ------------------------------------------------------------------------
     4. Proje Filtreleme
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Tek Tıkla E-posta Kopyalama + Bildirim Kutusu (Toast)
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback aşağıda
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function getActiveLanguage() {
    if (window.MVD_I18N && typeof window.MVD_I18N.getCurrentLanguage === 'function') {
      return window.MVD_I18N.getCurrentLanguage();
    }
    return document.documentElement.lang === 'en' ? 'en' : 'tr';
  }

  document.querySelectorAll('.copy-email-trigger').forEach((trigger) => {
    trigger.addEventListener('click', async () => {
      const text = trigger.dataset.copy || 'mehvehdem@gmail.com';
      const copied = await copyText(text);
      const isEn = getActiveLanguage() === 'en';
      if (copied) {
        showToast(isEn ? `Copied: ${text}` : `Kopyalandı: ${text}`);
      } else {
        showToast(isEn ? `Email: ${text}` : `E-posta: ${text}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Tam Ekran Görsel İnceleme (Lightbox)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!lightbox || !triggers.length) return;

    const imgEl = document.getElementById('lightbox-image');
    const counterEl = document.getElementById('lightbox-counter');
    const titleEl = document.getElementById('lightbox-title');
    const captionEl = document.getElementById('lightbox-caption');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const closeBtn = document.getElementById('lightbox-close');

    let currentIndex = 0;

    function renderSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const item = triggers[currentIndex];
      const isEn = getActiveLanguage() === 'en';
      const src = item.dataset.lightboxSrc || '';
      const title = (isEn && item.dataset.lightboxTitleEn) || item.dataset.lightboxTitle || '';
      const caption = (isEn && item.dataset.lightboxCaptionEn) || item.dataset.lightboxCaption || '';

      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = title;
      }
      if (counterEl) {
        counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(triggers.length).padStart(2, '0')}`;
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;
    }

    function openLightbox(index) {
      renderSlide(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => openLightbox(index));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     7. Tema (Açık Varsayılan / Koyu) Yönetimi
     ------------------------------------------------------------------------ */
  const THEME_STORAGE_KEY = 'mvd-theme-v2';

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function updateThemeButtons(theme) {
    const isDark = theme === 'dark';
    const isEn = getActiveLanguage() === 'en';
    const nextLabel = isDark
      ? (isEn ? 'Light' : 'Açık')
      : (isEn ? 'Dark' : 'Koyu');
    const ariaLabel = isDark
      ? (isEn ? 'Switch to light theme' : 'Açık temaya geç')
      : (isEn ? 'Switch to dark theme' : 'Koyu temaya geç');

    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      const labelEl = btn.querySelector('.control-btn__label');
      if (labelEl) labelEl.textContent = nextLabel;
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', ariaLabel);
      btn.setAttribute('title', ariaLabel);
    });
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    if (normalized === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_) {
      // Ignore storage failures
    }

    updateThemeButtons(normalized);
  }

  function initTheme() {
    applyTheme(getSavedTheme());

    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Dil (TR / EN) Yönetimi
     ------------------------------------------------------------------------ */
  function initLanguage() {
    if (!window.MVD_I18N) return;

    document.addEventListener('mvd:langchange', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      updateThemeButtons(currentTheme);
    });

    window.MVD_I18N.applyLanguage(window.MVD_I18N.getSavedLanguage());

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = window.MVD_I18N.getCurrentLanguage() === 'tr' ? 'en' : 'tr';
        window.MVD_I18N.applyLanguage(nextLang);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. YouTube Tıkla-Oynat Önizleme (Video Facade)
     ------------------------------------------------------------------------ */
  function initYouTubeEmbeds() {
    document.querySelectorAll('[data-youtube-id]').forEach((container) => {
      const videoId = container.dataset.youtubeId;
      if (!videoId) return;

      const thumbImg = container.querySelector('img');
      if (thumbImg) {
        thumbImg.addEventListener('error', () => {
          if (!thumbImg.dataset.fallbackApplied) {
            thumbImg.dataset.fallbackApplied = '1';
            thumbImg.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
          }
        });
      }

      const trigger = container.querySelector('.video-embed__trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const start = parseInt(container.dataset.youtubeStart || '0', 10) || 0;
        const title = container.dataset.youtubeTitle || 'YouTube Video';
        const params = new URLSearchParams({
          autoplay: '1',
          rel: '0',
        });
        if (start > 0) params.set('start', String(start));

        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;

        container.innerHTML = '';
        container.appendChild(iframe);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Başlatma
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initRevealObserver();
    updateActiveSectionOnScroll();
    initLightbox();
    initYouTubeEmbeds();
  });
})();
