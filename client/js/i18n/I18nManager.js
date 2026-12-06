/**
 * GARDEN EMPIRE - INTERNATIONALIZATION (i18n) MANAGER (VI | EN)
 *
 * Manages bilingual translation (Vietnamese / English), localStorage persistence,
 * DOM attribute hydration (data-i18n, data-i18n-placeholder, data-i18n-title, data-i18n-aria),
 * and live UI synchronization via event listeners.
 */

import { VI_LOCALE } from './locales/vi.js';
import { EN_LOCALE } from './locales/en.js';

export const LANG_STORAGE_KEY = 'garden_empire_lang';
export const SUPPORTED_LANGS = Object.freeze(['vi', 'en']);
export const DEFAULT_LANG = 'vi';

const LOCALES = {
  vi: VI_LOCALE,
  en: EN_LOCALE
};

function resolvePath(obj, dotKey) {
  if (!obj || typeof dotKey !== 'string') return undefined;
  const parts = dotKey.split('.');
  let cur = obj;
  for (const part of parts) {
    if (cur && typeof cur === 'object' && Object.prototype.hasOwnProperty.call(cur, part)) {
      cur = cur[part];
    } else {
      return undefined;
    }
  }
  return typeof cur === 'string' ? cur : undefined;
}

export class I18nManager {
  constructor() {
    this._lang = DEFAULT_LANG;
    this._listeners = new Set();
    this._initialized = false;
    this._loadSavedLang();
  }

  _loadSavedLang() {
    if (typeof localStorage === 'undefined') return;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        this._lang = saved;
      }
    } catch (_) {
      // Ignore storage read errors
    }
  }

  getLang() {
    return this._lang;
  }

  setLang(lang) {
    const next = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const changed = this._lang !== next;
    this._lang = next;

    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage write errors
      }
    }

    this.applyTranslations();

    if (changed) {
      for (const listener of this._listeners) {
        try {
          listener(next);
        } catch (err) {
          console.error('[I18nManager] Listener error:', err);
        }
      }
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('garden-lang-changed', { detail: { lang: next } }));
      }
    }
    return next;
  }

  toggleLang() {
    return this.setLang(this._lang === 'vi' ? 'en' : 'vi');
  }

  addListener(callback) {
    if (typeof callback === 'function') {
      this._listeners.add(callback);
    }
    return () => this._listeners.delete(callback);
  }

  /**
   * Translate a dot-separated key with optional {param} interpolation
   * @param {string} key
   * @param {Object} [params]
   * @returns {string}
   */
  t(key, params = null) {
    const activeDict = LOCALES[this._lang] || LOCALES[DEFAULT_LANG];
    let text = resolvePath(activeDict, key);
    if (text === undefined && this._lang !== DEFAULT_LANG) {
      text = resolvePath(LOCALES[DEFAULT_LANG], key);
    }
    if (text === undefined) return key;

    if (params && typeof params === 'object') {
      for (const [k, v] of Object.entries(params)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  }

  /**
   * Apply current language translations to all annotated elements within root
   * @param {Document|HTMLElement} [root]
   */
  applyTranslations(root = null) {
    if (typeof document === 'undefined') return;
    const target = root || document;

    if (document.documentElement) {
      document.documentElement.lang = this._lang;
      if (document.documentElement.dataset) {
        document.documentElement.dataset.lang = this._lang;
      }
    }

    if (typeof target.querySelectorAll !== 'function') return;

    target.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = this.t(key);
    });

    target.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', this.t(key));
    });

    target.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', this.t(key));
    });

    target.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', this.t(key));
    });

    target.querySelectorAll('[data-lang-option]').forEach(btn => {
      const opt = btn.getAttribute('data-lang-option');
      const isActive = opt === this._lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  /**
   * Bind click listeners to all [data-lang-option] and #btn-lang-toggle controls
   * @param {Document|HTMLElement} [root]
   */
  bindControls(root = null) {
    if (typeof document === 'undefined') return;
    const target = root || document;
    if (typeof target.querySelectorAll !== 'function') return;

    target.querySelectorAll('[data-lang-option]').forEach(btn => {
      if (btn.dataset && btn.dataset.i18nBound === 'true') return;
      if (btn.dataset) btn.dataset.i18nBound = 'true';
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-option');
        if (lang) this.setLang(lang);
      });
    });
  }

  init() {
    this.applyTranslations();
    this.bindControls();
    if (this._initialized) return;
    this._initialized = true;

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('storage', (e) => {
        if (e && e.key === LANG_STORAGE_KEY && SUPPORTED_LANGS.includes(e.newValue)) {
          this._lang = e.newValue;
          this.applyTranslations();
        }
      });
    }
  }
}

export const i18n = new I18nManager();

if (typeof window !== 'undefined') {
  window.GardenI18n = i18n;
}
