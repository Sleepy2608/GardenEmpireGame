/**
 * GARDEN EMPIRE - BOTANICAL CLICK RIPPLE & LEAF BURST EFFECT
 *
 * Creates an expanding emerald ripple wave and radial SVG leaf burst
 * at pointer coordinates. Respects SettingsManager clickEffectEnabled
 * and reduced-motion accessibility preferences.
 */

import { settingsManager } from '../settings/SettingsManager.js';

const LAYER_ID = 'garden-click-fx-layer';
const MAX_ACTIVE_BURSTS = 12;

const LEAF_SVGS = [
  // Classic pointed garden leaf with center midrib
  (color) => `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M19.5 3.5C11.5 3.5 5.5 8.5 4.5 19.5C15.5 18.5 20.5 12.5 19.5 3.5Z" fill="${color}" fill-opacity="0.92" stroke="#064e3b" stroke-width="0.9"/>
      <path d="M5 19C9.5 14 14 9.5 19 4" stroke="#ecfdf5" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
    </svg>
  `,
  // Rounded sprout leaf
  (color) => `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M12 21C12 13 6 10 4 5C10 4 16 7 19 13C17 17 14.5 19.5 12 21Z" fill="${color}" fill-opacity="0.9" stroke="#065f46" stroke-width="0.85"/>
      <path d="M12 20C12 14.5 10.5 10.5 7 7" stroke="#d1fae5" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
    </svg>
  `,
  // Narrow willow / mint leaf
  (color) => `
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
      <path d="M20 4C13 4.5 7 9.5 4 20C10.5 18.5 17.5 13 20 4Z" fill="${color}" fill-opacity="0.88" stroke="#047857" stroke-width="0.85"/>
      <path d="M4.8 19.2L17.8 6.2" stroke="#ecfdf5" stroke-width="0.95" stroke-linecap="round" opacity="0.6"/>
    </svg>
  `
];

const LEAF_COLORS = ['#34d399', '#10b981', '#6ee7b7', '#4ade80', '#a7f3d0', '#fbbf24'];

export class ClickEffect {
  static _initialized = false;
  static _activeBursts = 0;

  /**
   * Check whether click effects are currently enabled
   * @returns {boolean}
   */
  static isEnabled() {
    try {
      const settings = settingsManager.getSettings();
      if (settings?.display?.clickEffectEnabled === false) return false;
      if (settings?.display?.reducedMotion === true) return false;
    } catch (_) {
      // Fallback to enabled if settings unavailable
    }

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
    }
    return true;
  }

  /**
   * Initialize global non-blocking pointerdown listener
   */
  static init() {
    if (ClickEffect._initialized) return;
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;

    ClickEffect._initialized = true;
    ClickEffect._ensureLayer();

    document.addEventListener(
      'pointerdown',
      (e) => {
        if (!ClickEffect.isEnabled()) return;
        if (typeof e.button === 'number' && e.button !== 0 && e.pointerType === 'mouse') return;
        if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
        ClickEffect.spawn(e.clientX, e.clientY);
      },
      { capture: true, passive: true }
    );
  }

  /**
   * Ensure the fixed overlay container exists
   * @private
   */
  static _ensureLayer() {
    if (typeof document === 'undefined' || !document.body) return null;
    let layer = document.getElementById(LAYER_ID);
    if (!layer) {
      layer = document.createElement('div');
      layer.id = LAYER_ID;
      layer.className = 'ge-click-fx-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  /**
   * Spawn an emerald ripple wave and radial leaf burst at (x, y)
   * @param {number} x
   * @param {number} y
   */
  static spawn(x, y) {
    const layer = ClickEffect._ensureLayer();
    if (!layer) return;
    if (ClickEffect._activeBursts >= MAX_ACTIVE_BURSTS) return;

    ClickEffect._activeBursts++;

    const burst = document.createElement('div');
    burst.className = 'ge-click-burst';
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;

    // 1. Expanding emerald ripple waves
    const rippleOuter = document.createElement('span');
    rippleOuter.className = 'ge-click-ripple';
    burst.appendChild(rippleOuter);

    const rippleInner = document.createElement('span');
    rippleInner.className = 'ge-click-ripple-inner';
    burst.appendChild(rippleInner);

    // 2. Radial botanical SVG leaves
    const leafCount = 6;
    const baseOffset = Math.random() * Math.PI * 2;

    for (let i = 0; i < leafCount; i++) {
      const angle = baseOffset + (i * ((Math.PI * 2) / leafCount)) + (Math.random() - 0.5) * 0.45;
      const distance = 30 + Math.random() * 28;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance + 10; // Slight natural gravity drift
      const rotStart = Math.round((Math.random() - 0.5) * 90);
      const rotEnd = rotStart + Math.round((Math.random() > 0.5 ? 1 : -1) * (95 + Math.random() * 90));
      const scale = (0.78 + Math.random() * 0.42).toFixed(2);
      const delay = Math.round(i * 15);

      const leaf = document.createElement('span');
      leaf.className = 'ge-click-leaf';
      leaf.style.setProperty('--leaf-dx', `${dx.toFixed(1)}px`);
      leaf.style.setProperty('--leaf-dy', `${dy.toFixed(1)}px`);
      leaf.style.setProperty('--leaf-rot-start', `${rotStart}deg`);
      leaf.style.setProperty('--leaf-rot-end', `${rotEnd}deg`);
      leaf.style.setProperty('--leaf-scale', scale);
      leaf.style.animationDelay = `${delay}ms`;

      const svgBuilder = LEAF_SVGS[i % LEAF_SVGS.length];
      const color = LEAF_COLORS[(i + Math.floor(Math.random() * LEAF_COLORS.length)) % LEAF_COLORS.length];
      leaf.innerHTML = svgBuilder(color);

      burst.appendChild(leaf);
    }

    layer.appendChild(burst);

    setTimeout(() => {
      if (burst.parentNode) {
        burst.parentNode.removeChild(burst);
      }
      ClickEffect._activeBursts = Math.max(0, ClickEffect._activeBursts - 1);
    }, 900);
  }
}

export const clickEffect = ClickEffect;

if (typeof window !== 'undefined') {
  window.ClickEffect = ClickEffect;
}
