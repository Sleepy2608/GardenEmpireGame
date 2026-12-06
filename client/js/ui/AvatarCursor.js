/**
 * GARDEN EMPIRE - AVATAR-MATCHED CUSTOM CURSOR
 *
 * Dynamically sets a crisp 32x32 SVG custom cursor matching the player's
 * selected garden avatar (🌱, 🌺, 🍄, 🌰, 🍀) with a pixel-accurate (4,4) hotspot.
 * Respects SettingsManager customCursorEnabled preference.
 */

import { settingsManager } from '../settings/SettingsManager.js';

export const AVATAR_STORAGE_KEY = 'garden_empire_guest_avatar';
export const DEFAULT_AVATAR = '🌱';

const CURSOR_SVGS = {
  // 🌱 Sprout: emerald twin-leaf sprout pointer
  '🌱': `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M5 4L14 26L17.5 18.5L25 15L5 4Z" fill="#10b981" stroke="#022c22" stroke-width="1.8" stroke-linejoin="round"/><path d="M18 11C18 6.5 22 4 27 4C27 9 23.5 12 18 11Z" fill="#6ee7b7" stroke="#064e3b" stroke-width="1.3"/><path d="M16 14C12 12 10 8.5 11 5C14.5 5.5 17 9 16 14Z" fill="#34d399" stroke="#064e3b" stroke-width="1.3"/></svg>`,

  // 🌺 Hibiscus: coral-rose blossom pointer
  '🌺': `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M5 4L13.5 25L17 18L24.5 14.5L5 4Z" fill="#f43f5e" stroke="#4c0519" stroke-width="1.8" stroke-linejoin="round"/><circle cx="22" cy="10" r="4.2" fill="#fb7185" stroke="#881337" stroke-width="1.2"/><circle cx="25.5" cy="14.5" r="3.4" fill="#f43f5e" stroke="#881337" stroke-width="1.2"/><circle cx="18.5" cy="14" r="3.4" fill="#fda4af" stroke="#881337" stroke-width="1.2"/><circle cx="22" cy="12" r="1.8" fill="#fbbf24"/></svg>`,

  // 🍄 Mushroom: crimson spotted woodland mushroom pointer
  '🍄': `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M5 4L13.5 25L17 18L24.5 14.5L5 4Z" fill="#fef3c7" stroke="#451a03" stroke-width="1.8" stroke-linejoin="round"/><path d="M15 12C15 7.5 19 4.5 23 4.5C27 4.5 29.5 7.5 29.5 12H15Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/><circle cx="20" cy="8.5" r="1.4" fill="#ffffff"/><circle cx="25" cy="9" r="1.2" fill="#ffffff"/><rect x="20.2" y="12" width="4" height="5" rx="1.5" fill="#fde68a" stroke="#78350f" stroke-width="1.2"/></svg>`,

  // 🌰 Chestnut / Seed: warm acorn & amber pointer
  '🌰': `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M5 4L13.5 25L17 18L24.5 14.5L5 4Z" fill="#d97706" stroke="#451a03" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 11C16 7.5 19 5 22.5 5C26 5 28.5 7.5 28.5 11C28.5 14.8 25.5 17.5 22.2 18C18.8 17.5 16 14.8 16 11Z" fill="#92400e" stroke="#451a03" stroke-width="1.3"/><path d="M16 10.5C18 8 26.5 8 28.5 10.5" stroke="#fde68a" stroke-width="1.4" fill="none"/></svg>`,

  // 🍀 Four-leaf Clover: jade lucky clover pointer
  '🍀': `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M5 4L13.5 25L17 18L24.5 14.5L5 4Z" fill="#22c55e" stroke="#052e16" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20.5" cy="8.5" r="3" fill="#4ade80" stroke="#065f46" stroke-width="1.1"/><circle cx="25.5" cy="8.5" r="3" fill="#34d399" stroke="#065f46" stroke-width="1.1"/><circle cx="20.5" cy="13.5" r="3" fill="#34d399" stroke="#065f46" stroke-width="1.1"/><circle cx="25.5" cy="13.5" r="3" fill="#10b981" stroke="#065f46" stroke-width="1.1"/></svg>`
};

export class AvatarCursor {
  static _initialized = false;
  static _currentAvatar = DEFAULT_AVATAR;

  /**
   * Check whether custom avatar cursor is enabled in SettingsManager
   * @returns {boolean}
   */
  static isEnabled() {
    try {
      const settings = settingsManager.getSettings();
      if (settings?.display?.customCursorEnabled === false) return false;
    } catch (_) {
      // Fallback to enabled
    }
    return true;
  }

  /**
   * Resolve SVG cursor data URI for a given avatar emoji
   * @param {string} avatar
   * @returns {string}
   */
  static getCursorDataUri(avatar) {
    const svg = CURSOR_SVGS[avatar] || CURSOR_SVGS[DEFAULT_AVATAR];
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  /**
   * Read saved avatar from localStorage
   * @returns {string}
   */
  static getSavedAvatar() {
    if (typeof localStorage === 'undefined') return DEFAULT_AVATAR;
    try {
      const saved = localStorage.getItem(AVATAR_STORAGE_KEY);
      return saved && CURSOR_SVGS[saved] ? saved : DEFAULT_AVATAR;
    } catch (_) {
      return DEFAULT_AVATAR;
    }
  }

  /**
   * Apply cursor CSS variables and dataset flag to documentElement
   * @param {string} [avatar]
   */
  static applyCursor(avatar = null) {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const docEl = document.documentElement;
    const chosen = avatar && CURSOR_SVGS[avatar] ? avatar : AvatarCursor.getSavedAvatar();
    AvatarCursor._currentAvatar = chosen;

    const enabled = AvatarCursor.isEnabled();
    if (docEl.dataset) {
      docEl.dataset.customCursor = String(enabled);
      docEl.dataset.avatarCursor = chosen;
    }

    if (!docEl.style || typeof docEl.style.setProperty !== 'function') return;

    if (enabled) {
      const uri = AvatarCursor.getCursorDataUri(chosen);
      docEl.style.setProperty('--ge-avatar-cursor', `url("${uri}") 4 4, auto`);
      docEl.style.setProperty('--ge-avatar-cursor-pointer', `url("${uri}") 4 4, pointer`);
    } else {
      docEl.style.removeProperty('--ge-avatar-cursor');
      docEl.style.removeProperty('--ge-avatar-cursor-pointer');
    }
  }

  /**
   * Update active avatar and refresh cursor immediately
   * @param {string} avatar
   */
  static setAvatar(avatar) {
    const chosen = avatar && CURSOR_SVGS[avatar] ? avatar : DEFAULT_AVATAR;
    AvatarCursor._currentAvatar = chosen;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(AVATAR_STORAGE_KEY, chosen);
      } catch (_) {
        // Ignore storage error
      }
    }
    AvatarCursor.applyCursor(chosen);
  }

  /**
   * Initialize custom cursor across the page and listen for avatar/storage updates
   */
  static init() {
    AvatarCursor.applyCursor();
    if (AvatarCursor._initialized) return;
    AvatarCursor._initialized = true;

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('garden-avatar-changed', (e) => {
        if (e && e.detail && e.detail.avatar) {
          AvatarCursor.applyCursor(e.detail.avatar);
        }
      });

      window.addEventListener('storage', (e) => {
        if (e && e.key === AVATAR_STORAGE_KEY) {
          AvatarCursor.applyCursor(e.newValue || DEFAULT_AVATAR);
        }
      });
    }
  }
}

export const avatarCursor = AvatarCursor;

if (typeof window !== 'undefined') {
  window.AvatarCursor = AvatarCursor;
}
