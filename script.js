(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const dictionaries = window.SITE_I18N || {};
  const ASSET_VERSION = '20261219-2';
  const storage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {
        /* localStorage может быть недоступен в приватном режиме */
      }
    }
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopViewport = window.matchMedia('(min-width: 1024px)');

  const themeToggle = $('#theme-toggle');
  const themeStatus = $('#theme-status');
  const themeColorMeta = $('meta[name="theme-color"]');
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const mainContent = $('#main');
  const siteFooter = $('.site-footer');
  const copyButton = $('[data-copy-email]');
  const copyStatus = $('#copy-status');

  let currentLang = root.lang === 'en' ? 'en' : 'ru';
  if (!dictionaries[currentLang]) currentLang = 'ru';

  let menuOpen = false;
  let lastFocusedBeforeMenu = null;
  let copyState = 'idle';
  let copyResetTimer = 0;

  function onMediaChange(query, handler) {
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', handler);
    } else if (typeof query.addListener === 'function') {
      query.addListener(handler);
    }
  }

  function t(key, variables) {
    const language = dictionaries[currentLang] || {};
    const fallback = dictionaries.ru || {};
    let value = language[key];
    if (value == null) value = fallback[key];
    if (value == null) return key;
    if (variables) {
      Object.keys(variables).forEach((name) => {
        value = value.replace(new RegExp(`\\{${name}\\}`, 'g'), variables[name]);
      });
    }
    return value;
  }

  function setMetaContent(selector, value) {
    const element = $(selector);
    if (element) element.setAttribute('content', value);
  }

  function updateMeta() {
    const title = t('meta.title');
    const description = t('meta.description');
    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:image:alt"]', t('meta.ogImageAlt'));
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image:alt"]', t('meta.ogImageAlt'));
    setMetaContent('meta[property="og:locale"]', currentLang === 'ru' ? 'ru_RU' : 'en_US');
    setMetaContent('meta[property="og:locale:alternate"]', currentLang === 'ru' ? 'en_US' : 'ru_RU');
  }

  function syncLanguageButtons() {
    $$('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === currentLang));
    });
  }

  function syncThemeControl() {
    if (!themeToggle) return;
    const preference = root.dataset.theme || 'auto';
    const label = t('theme.toggle', { value: t(`theme.${preference}`) });
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  function syncMenuControl() {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-label', t(menuOpen ? 'nav.menuClose' : 'nav.menuOpen'));
  }

  function syncCopyControl() {
    if (!copyButton) return;
    const copied = copyState === 'copied';
    copyButton.classList.toggle('is-copied', copied);
    const label = $('[data-i18n="contact.copy"]', copyButton);
    if (label) label.textContent = t(copied ? 'contact.copied' : 'contact.copy');
  }

  function lookupTranslation(key) {
    const language = dictionaries[currentLang] || {};
    const fallback = dictionaries.ru || {};
    const value = language[key] != null ? language[key] : fallback[key];
    return value == null ? null : value;
  }

  function applyLanguage(language, options = {}) {
    if (!dictionaries[language]) language = 'ru';
    currentLang = language;
    root.lang = language;

    // Если ключа ещё нет в кэшированном словаре, оставляем RU-текст из HTML,
    // а не показываем пользователю сырое имя ключа.
    $$('[data-i18n]').forEach((element) => {
      const value = lookupTranslation(element.dataset.i18n);
      if (value != null) element.textContent = value;
    });

    $$('[data-i18n-aria-label]').forEach((element) => {
      const value = lookupTranslation(element.dataset.i18nAriaLabel);
      if (value != null) element.setAttribute('aria-label', value);
    });

    $$('[data-i18n-alt]').forEach((element) => {
      const value = lookupTranslation(element.dataset.i18nAlt);
      if (value != null) element.setAttribute('alt', value);
    });

    $$('[data-i18n-title]').forEach((element) => {
      const value = lookupTranslation(element.dataset.i18nTitle);
      if (value != null) element.setAttribute('title', value);
    });

    updateMeta();

    const cvLink = $('[data-cv-link]');
    if (cvLink) {
      const isRu = language === 'ru';
      cvLink.href = isRu ? `assets/cv-ru.pdf?v=${ASSET_VERSION}` : `assets/cv.pdf?v=${ASSET_VERSION}`;
      cvLink.setAttribute('download', isRu ? 'Sergey-Gunyashov-CV-RU.pdf' : 'Sergey-Gunyashov-CV.pdf');
    }

    syncLanguageButtons();
    syncThemeControl();
    syncMenuControl();
    syncCopyControl();

    if (options.persist) storage.set('sg-lang', language);
  }

  function resolveTheme(preference) {
    if (preference === 'auto') return darkScheme.matches ? 'dark' : 'light';
    return preference === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(preference, options = {}) {
    const valid = preference === 'light' || preference === 'dark' ? preference : 'auto';
    const resolved = resolveTheme(valid);

    root.dataset.theme = valid;
    root.classList.toggle('theme-dark', resolved === 'dark');
    root.classList.toggle('theme-light', resolved === 'light');
    root.style.colorScheme = resolved;

    if (themeColorMeta) themeColorMeta.setAttribute('content', resolved === 'dark' ? '#0B1220' : '#FFFFFF');
    syncThemeControl();

    if (options.persist) storage.set('sg-theme', valid);

    if (options.announce && themeStatus) {
      themeStatus.textContent = t(`theme.applied.${valid}`);
    }
  }

  function initializeTheme() {
    const stored = storage.get('sg-theme');
    const current = root.dataset.theme || stored;
    applyTheme(current === 'light' || current === 'dark' ? current : 'auto');

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const order = ['auto', 'light', 'dark'];
        const currentPref = root.dataset.theme || 'auto';
        const index = order.indexOf(currentPref);
        const next = order[(index + 1) % order.length];
        applyTheme(next, { persist: true, announce: true });
      });
    }

    onMediaChange(darkScheme, () => {
      const preference = root.dataset.theme || 'auto';
      if (preference === 'auto') applyTheme('auto');
    });
  }

  function initializeLanguage() {
    $$('[data-lang]').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.dataset.lang === currentLang) return;
        applyLanguage(button.dataset.lang, { persist: true });
      });
    });
    applyLanguage(currentLang);
  }

  function setInert(element, inactive) {
    if (!element) return;
    if ('inert' in element) {
      element.inert = inactive;
    } else if (inactive) {
      element.setAttribute('inert', '');
    } else {
      element.removeAttribute('inert');
    }
  }

  function setMenu(open, options = {}) {
    if (!mobileMenu || !menuToggle) return;
    if (open && desktopViewport.matches) return;

    menuOpen = open;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    setInert(mobileMenu, !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    syncMenuControl();
    body.classList.toggle('menu-open', open);
    setInert(mainContent, open);
    setInert(siteFooter, open);

    if (open) {
      lastFocusedBeforeMenu = document.activeElement;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const firstLink = $('.mobile-nav-link', mobileMenu);
          if (firstLink) firstLink.focus({ preventScroll: true });
        });
      });
    } else if (options.returnFocus && lastFocusedBeforeMenu) {
      lastFocusedBeforeMenu.focus({ preventScroll: true });
      lastFocusedBeforeMenu = null;
    }
  }

  function initializeMenu() {
    if (!mobileMenu || !menuToggle) return;

    // Синхронизируем начальное состояние закрытого меню.
    setMenu(false);

    menuToggle.addEventListener('click', () => {
      setMenu(!menuOpen);
    });

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => {
        if (!menuOpen) return;
        const hash = link.getAttribute('href') || '';
        setMenu(false);
        if (hash.startsWith('#')) focusSectionHeading(hash);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (!menuOpen) return;

      if (event.key === 'Escape') {
        setMenu(false, { returnFocus: true });
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = $$('.site-header a[href], .site-header button, .mobile-menu a[href], .mobile-menu button')
        .filter((element) => !element.disabled && element.tabIndex !== -1 && element.getClientRects().length > 0);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    onMediaChange(desktopViewport, (event) => {
      if (event.matches && menuOpen) setMenu(false);
    });
  }

  function focusSectionHeading(hash) {
    let target;
    try {
      target = document.querySelector(hash);
    } catch (error) {
      return;
    }
    if (!target) return;
    const focusTarget = target.querySelector('h1, h2') || target;
    if (!focusTarget.hasAttribute('tabindex')) {
      focusTarget.setAttribute('tabindex', '-1');
      focusTarget.addEventListener('blur', () => focusTarget.removeAttribute('tabindex'), { once: true });
    }
    window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }

  function initializePhotoFallback() {
    const photo = $('[data-photo]');
    if (!photo) return;
    const frame = photo.closest('[data-photo-frame]');
    if (!frame) return;

    const showFallback = () => {
      if (!photo.naturalWidth) frame.classList.add('is-fallback');
    };

    if (photo.complete && photo.naturalWidth === 0) {
      showFallback();
    } else {
      photo.addEventListener('error', showFallback, { once: true });
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        /* переходим к fallback ниже */
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    if (!copied) throw new Error('copy_failed');
  }

  function markCopied() {
    copyState = 'copied';
    syncCopyControl();
    if (copyStatus) copyStatus.textContent = `${t('contact.copied')}: ${copyButton.dataset.copyEmail}`;
    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyState = 'idle';
      syncCopyControl();
    }, 2200);
  }

  function initializeCopyButton() {
    if (!copyButton) return;

    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.copyEmail || '';
      try {
        await copyTextToClipboard(email);
        markCopied();
      } catch (error) {
        copyState = 'idle';
        syncCopyControl();
        if (copyStatus) copyStatus.textContent = t('contact.copyError');
      }
    });
  }

  function initializeReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    $$('[data-stagger]').forEach((group) => {
      Array.from(group.children)
        .filter((child) => child.classList.contains('reveal'))
        .forEach((child, index) => {
          child.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 70}ms`);
        });
    });

    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((item) => observer.observe(item));
  }

  function initializePageChrome() {
    const header = $('#site-header');
    const progressBar = $('#scroll-progress-bar');
    const hero = $('.hero');
    const navLinks = $$('[data-nav-link]');
    const sections = [];

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const section = document.querySelector(href);
      if (section && !sections.includes(section)) sections.push(section);
    });

    let currentSectionId = '';
    let ticking = false;

    function setActiveSection(id) {
      if (id === currentSectionId) return;
      currentSectionId = id;
      navLinks.forEach((link) => {
        if (id && link.getAttribute('href') === `#${id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function updateScrollUI() {
      const scrollY = window.scrollY;
      const headerOffset = header ? header.offsetHeight : 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (header) header.classList.toggle('is-scrolled', scrollY > 6);

      if (progressBar) {
        const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
        progressBar.style.transform = `scaleX(${progress})`;
      }

      if (sections.length) {
        let activeId = '';
        const activationLine = scrollY + headerOffset + Math.min(window.innerHeight * 0.24, 180);
        sections.forEach((section) => {
          if (section.offsetTop <= activationLine) activeId = section.id;
        });
        if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
          activeId = sections[sections.length - 1].id;
        }
        setActiveSection(activeId);
      }

      if (hero) {
        const shouldParallax = desktopViewport.matches && !reducedMotion.matches;
        const shift = shouldParallax ? Math.min(scrollY, hero.offsetHeight) * 0.1 : 0;
        hero.style.setProperty('--hero-shift', `${shift.toFixed(2)}px`);
      }

      ticking = false;
    }

    function scheduleScrollUI() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener('scroll', scheduleScrollUI, { passive: true });
    window.addEventListener('resize', scheduleScrollUI);
    window.addEventListener('load', scheduleScrollUI);
    onMediaChange(desktopViewport, scheduleScrollUI);
    onMediaChange(reducedMotion, scheduleScrollUI);
    updateScrollUI();
  }

  function initializeYear() {
    const year = $('#current-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initializeLanguage();
  initializeTheme();
  initializeMenu();
  initializePhotoFallback();
  initializeCopyButton();
  initializeReveal();
  initializePageChrome();
  initializeYear();
})();
