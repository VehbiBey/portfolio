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
  let isProgrammaticScroll = false;

  function setActiveNavById(sectionId) {
    const matched = navLinks.find((link) => link.dataset.section === sectionId);
    if (!matched) return;
    navLinks.forEach((link) => link.classList.toggle('is-active', link === matched));
  }

  function updateActiveSectionOnScroll() {
    if (!sections.length || isProgrammaticScroll) return;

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
     10. Editoryal Açılış Perdesi, Sayfalar Arası Geçiş & Smooth Anchor Scroll
     ------------------------------------------------------------------------ */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function triggerSectionArrival(sectionEl) {
    if (!sectionEl) return;
    sectionEl.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      el.classList.add('is-visible');
    });

    if (prefersReducedMotion() || !sectionEl.classList.contains('section')) return;
    sectionEl.classList.remove('is-arriving');
    void sectionEl.offsetWidth;
    sectionEl.classList.add('is-arriving');
    clearTimeout(sectionEl._arriveTimer);
    sectionEl._arriveTimer = setTimeout(() => {
      sectionEl.classList.remove('is-arriving');
    }, 900);
  }

  function initIntro() {
    const introEl = document.getElementById('page-intro');
    const root = document.documentElement;

    if (!introEl || !root.classList.contains('is-intro-active')) {
      root.classList.remove('is-intro-active');
      initRevealObserver();
      return;
    }

    introEl.classList.add('is-animating');
    let finished = false;

    function completeIntro() {
      if (finished) return;
      finished = true;
      root.classList.remove('is-intro-active');
      introEl.classList.add('is-done');
      initRevealObserver();
      setTimeout(() => {
        introEl.classList.remove('is-animating');
      }, 720);
    }

    setTimeout(completeIntro, 760);
    setTimeout(completeIntro, 1800);
  }

  function initPageTransitions() {
    const veil = document.getElementById('page-transition');
    const root = document.documentElement;

    try {
      sessionStorage.removeItem('mvd-nav-transition');
    } catch (_) {
      // Ignore storage failures
    }

    if (veil && root.classList.contains('is-page-entering')) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          root.classList.remove('is-page-entering');
          veil.classList.add('is-entering-done');
          setTimeout(() => {
            veil.classList.remove('is-entering-done');
          }, 560);
        });
      });

      if (window.location.hash) {
        const hashTarget = document.querySelector(window.location.hash);
        if (hashTarget) {
          setTimeout(() => triggerSectionArrival(hashTarget), 240);
        }
      }
    } else {
      root.classList.remove('is-page-entering');
    }

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (_) {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (/\.pdf$/i.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) return;

      if (!veil || prefersReducedMotion()) return;

      e.preventDefault();
      closeMobileMenu();

      try {
        sessionStorage.setItem('mvd-nav-transition', '1');
      } catch (_) {
        // Ignore storage failures
      }

      document.body.classList.add('is-page-leaving');
      veil.classList.remove('is-entering-done');
      veil.classList.add('is-leaving');

      setTimeout(() => {
        window.location.href = url.href;
      }, 350);
    });

    window.addEventListener('pageshow', () => {
      root.classList.remove('is-page-entering', 'is-intro-active');
      document.body.classList.remove('is-page-leaving');
      if (veil) {
        veil.classList.remove('is-leaving', 'is-entering-done');
      }
      const introEl = document.getElementById('page-intro');
      if (introEl) {
        introEl.classList.remove('is-animating');
      }
    });
  }

  function initSmoothAnchors() {
    let scrollRafId = null;
    let cancelListeners = null;

    function stopSmoothScroll() {
      if (scrollRafId !== null) {
        cancelAnimationFrame(scrollRafId);
        scrollRafId = null;
      }
      isProgrammaticScroll = false;
      if (cancelListeners) {
        cancelListeners();
        cancelListeners = null;
      }
    }

    function easeInOutQuart(t) {
      return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
    }

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target.closest('a[href]');
      if (!link) return;

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (_) {
        return;
      }

      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) {
        return;
      }

      const targetId = decodeURIComponent(url.hash.slice(1));
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      closeMobileMenu();
      stopSmoothScroll();

      const header = document.getElementById('header');
      const headerHeight = header ? header.getBoundingClientRect().height : 64;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const rawTop = targetId === 'hero' || targetId === 'proje-ust'
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      const targetY = Math.max(0, Math.min(maxScroll, rawTop));

      if (sectionIds.includes(targetId)) {
        setActiveNavById(targetId);
      }

      if (prefersReducedMotion()) {
        window.scrollTo(0, targetY);
        if (window.location.hash !== url.hash) {
          history.pushState(null, '', url.hash);
        }
        triggerSectionArrival(target);
        return;
      }

      const startY = window.scrollY;
      const distance = targetY - startY;
      if (Math.abs(distance) < 4) {
        triggerSectionArrival(target);
        return;
      }

      const duration = Math.min(920, Math.max(520, 420 + Math.abs(distance) * 0.22));
      const startTime = performance.now();
      isProgrammaticScroll = true;

      const onWheelOrTouch = () => stopSmoothScroll();
      const onKeyDown = (ev) => {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(ev.key)) {
          stopSmoothScroll();
        }
      };

      window.addEventListener('wheel', onWheelOrTouch, { passive: true, once: true });
      window.addEventListener('touchstart', onWheelOrTouch, { passive: true, once: true });
      window.addEventListener('keydown', onKeyDown, { passive: true });
      cancelListeners = () => {
        window.removeEventListener('wheel', onWheelOrTouch);
        window.removeEventListener('touchstart', onWheelOrTouch);
        window.removeEventListener('keydown', onKeyDown);
      };

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutQuart(progress);
        window.scrollTo(0, startY + distance * eased);

        if (progress < 1) {
          scrollRafId = requestAnimationFrame(step);
        } else {
          scrollRafId = null;
          isProgrammaticScroll = false;
          if (cancelListeners) {
            cancelListeners();
            cancelListeners = null;
          }
          if (window.location.hash !== url.hash) {
            history.pushState(null, '', url.hash);
          }
          triggerSectionArrival(target);
        }
      }

      scrollRafId = requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------------
     Başlatma
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initPageTransitions();
    initIntro();
    initSmoothAnchors();
    updateActiveSectionOnScroll();
    initLightbox();
    initYouTubeEmbeds();
  });
})();
