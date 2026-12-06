/**
 * GARDEN EMPIRE - V1.8.0 NEW FEATURES INTEGRATION & REGRESSION SUITE
 *
 * Verifies all newly introduced features & UI refinements:
 * 1. Smooth sliding indicator & directional transitions in RulesUI
 * 2. Avatar picker spacing & Avatar-matched SVG Custom Cursor
 * 3. Botanical Click Ripple & Leaf Burst Effect
 * 4. Fixed Settings modal dimensions & Display toggles
 * 5. UI polish (no gradient text, no idle float/pulse loops) & credit consolidation
 * 6. v1.8.0 version & .doc/color_theme.md sync + Rule 9.G compliance
 */

import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

class MockLocalStorage {
  constructor() { this.store = {}; }
  getItem(k) { return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null; }
  setItem(k, v) { this.store[k] = String(v); }
  removeItem(k) { delete this.store[k]; }
  clear() { this.store = {}; }
}

global.localStorage = new MockLocalStorage();

const { settingsManager } = await import('../../client/js/settings/SettingsManager.js');
const { SettingsUI } = await import('../../client/js/ui/SettingsUI.js');
const { RulesUI } = await import('../../client/js/ui/RulesUI.js');
const { ClickEffect } = await import('../../client/js/ui/ClickEffect.js');
const { AvatarCursor } = await import('../../client/js/ui/AvatarCursor.js');

console.log('\n🌿 ========================================================');
console.log('🧪 REGRESSION & FEATURE SUITE: GARDEN EMPIRE v1.8.0');
console.log('🌿 ========================================================\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✅ PASS: ${name}`);
  } catch (err) {
    failed++;
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     ${err.message}`);
  }
}

// =============================================================================
// 1. RULES CODEX SMOOTH SLIDING INDICATOR & DIRECTIONAL PANEL TRANSITIONS
// =============================================================================
test('1.1. RulesUI co codex-tab-indicator va rules.css co directional keyframes', () => {
  const template = RulesUI.getRulesTemplate({ prefixId: 'v18-rules' });
  const rulesCss = fs.readFileSync(path.resolve('client/css/rules.css'), 'utf8');

  assert.ok(template.includes('class="codex-tab-indicator"'), 'Phai co .codex-tab-indicator trong tab bar');
  assert.ok(rulesCss.includes('.codex-tab-indicator'), 'rules.css phai dinh nghia .codex-tab-indicator');
  assert.ok(rulesCss.includes('codexSlideFromRight'), 'rules.css phai co keyframe codexSlideFromRight');
  assert.ok(rulesCss.includes('codexSlideFromLeft'), 'rules.css phai co keyframe codexSlideFromLeft');
});

test('1.2. RulesUI.initTabs() gan dung huong slide-from-right va slide-from-left', () => {
  const makeBtn = (tab, active = false) => ({
    dataset: { tab },
    classList: {
      classes: new Set(active ? ['active'] : []),
      toggle(c, v) { if (v) this.classes.add(c); else this.classes.delete(c); },
      contains(c) { return this.classes.has(c); }
    },
    setAttribute() {},
    addEventListener(ev, fn) { if (ev === 'click') this.onClick = fn; }
  });
  const makePanel = (tab, active = false) => ({
    id: `codex-panel-${tab}`,
    classList: {
      classes: new Set(active ? ['active'] : []),
      toggle(c, v) { if (v) this.classes.add(c); else this.classes.delete(c); },
      contains(c) { return this.classes.has(c); }
    }
  });

  const btns = [makeBtn('overview', true), makeBtn('energies'), makeBtn('actions')];
  const panels = [makePanel('overview', true), makePanel('energies'), makePanel('actions')];
  const root = {
    querySelectorAll(sel) {
      if (sel === '.codex-tab-btn') return btns;
      if (sel === '.codex-panel') return panels;
      return [];
    }
  };

  RulesUI.initTabs(root);

  // Move forward: overview (0) -> actions (2)
  btns[2].onClick();
  assert.strictEqual(panels[2].classList.contains('active'), true);
  assert.strictEqual(panels[2].classList.contains('slide-from-right'), true, 'Chuyen tien phai co slide-from-right');

  // Move backward: actions (2) -> energies (1)
  btns[1].onClick();
  assert.strictEqual(panels[1].classList.contains('active'), true);
  assert.strictEqual(panels[1].classList.contains('slide-from-left'), true, 'Chuyen lui phai co slide-from-left');
});

// =============================================================================
// 2. AVATAR PICKER SPACING & AVATAR-MATCHED CUSTOM CURSOR
// =============================================================================
test('2.1. index.css gian khoang cach chon Linh Vat Vuon va main.js dong bo AvatarCursor', () => {
  const indexCss = fs.readFileSync(path.resolve('client/css/index.css'), 'utf8');
  const mainJs = fs.readFileSync(path.resolve('client/js/main.js'), 'utf8');

  assert.ok(indexCss.includes('.avatar-picker-group .form-label'), 'index.css co margin-bottom rieng cho nhan avatar');
  assert.ok(mainJs.includes('AvatarCursor.setAvatar'), 'main.js goi AvatarCursor.setAvatar khi chon linh vat');
});

test('2.2. AvatarCursor va ClickEffect hoat dong dong thoi trong SettingsManager & SettingsUI', () => {
  global.localStorage.clear();
  settingsManager.resetToDefaults();
  const s = settingsManager.getSettings();

  assert.strictEqual(s.display.clickEffectEnabled, true, 'Mac dinh bat clickEffectEnabled');
  assert.strictEqual(s.display.customCursorEnabled, true, 'Mac dinh bat customCursorEnabled');

  const styleMap = {};
  const dataset = {};
  global.document = {
    documentElement: {
      dataset,
      style: {
        setProperty(k, v) { styleMap[k] = v; },
        removeProperty(k) { delete styleMap[k]; }
      }
    }
  };

  AvatarCursor.setAvatar('🍀');
  SettingsUI.applyDisplayAndGameplayPreferences();

  assert.strictEqual(dataset.clickEffect, 'true');
  assert.strictEqual(dataset.customCursor, 'true');
  assert.strictEqual(dataset.avatarCursor, '🍀');
  assert.ok(styleMap['--ge-avatar-cursor'].includes('data:image/svg+xml,'));
  assert.strictEqual(ClickEffect.isEnabled(), true);

  settingsManager.setDisplaySetting('clickEffectEnabled', false);
  settingsManager.setDisplaySetting('customCursorEnabled', false);
  SettingsUI.applyDisplayAndGameplayPreferences();

  assert.strictEqual(dataset.clickEffect, 'false');
  assert.strictEqual(dataset.customCursor, 'false');
  assert.strictEqual(ClickEffect.isEnabled(), false);

  delete global.document;
});

// =============================================================================
// 3. FIXED SETTINGS MODAL DIMENSIONS & UI POLISH
// =============================================================================
test('3.1. settings.css khoa kich thuoc modal co dinh va scrollbar-gutter: stable', () => {
  const settingsCss = fs.readFileSync(path.resolve('client/css/settings.css'), 'utf8');
  assert.ok(settingsCss.includes('width: min(660px, calc(100vw - 2rem));'), 'Modal co width co dinh');
  assert.ok(settingsCss.includes('height: min(610px, 88vh);'), 'Modal co height co dinh');
  assert.ok(settingsCss.includes('scrollbar-gutter: stable;'), 'Body modal giu scrollbar-gutter stable');
});

test('3.2. UI Polish: bo gradient text, bo anim-float o index, bo credit thua o welcome', () => {
  const welcomeCss = fs.readFileSync(path.resolve('client/css/welcome.css'), 'utf8');
  const welcomeHtml = fs.readFileSync(path.resolve('client/welcome.html'), 'utf8');
  const indexHtml = fs.readFileSync(path.resolve('client/index.html'), 'utf8');
  const readme = fs.readFileSync(path.resolve('README.md'), 'utf8');

  assert.strictEqual(welcomeCss.includes('-webkit-background-clip: text'), false, 'welcome.css khong con gradient text');
  assert.strictEqual(welcomeCss.includes('pulse-dot'), false, 'welcome.css khong con pulse-dot loop');
  assert.strictEqual(indexHtml.includes('class="brand-emblem anim-float"'), false, 'index.html brand-emblem khong con anim-float');
  assert.strictEqual(welcomeHtml.includes('Kevin MacLeod'), false, 'welcome.html khong con tac quyen am nhac dai dong');
  assert.ok(readme.includes('Kevin MacLeod') && readme.includes('Splendor'), 'README.md ghi nhan day du nguon cam hung va tac quyen');
});

// =============================================================================
// 4. V1.8.0 VERSION & COLOR THEME DOCUMENTATION SYNC
// =============================================================================
test('4.1. Dong bo phien ban v1.8.0 va tai lieu .doc/color_theme.md (0 em-dash/en-dash)', () => {
  const pom = fs.readFileSync(path.resolve('server/pom.xml'), 'utf8');
  const welcomeHtml = fs.readFileSync(path.resolve('client/welcome.html'), 'utf8');
  const indexHtml = fs.readFileSync(path.resolve('client/index.html'), 'utf8');
  const colorTheme = fs.readFileSync(path.resolve('.doc/color_theme.md'), 'utf8');

  assert.ok(pom.includes('<version>1.8.0-SNAPSHOT</version>'), 'pom.xml phai la 1.8.0-SNAPSHOT');
  assert.ok(welcomeHtml.includes('v1.8.0'), 'welcome.html phai la v1.8.0');
  assert.ok(indexHtml.includes('v1.8.0'), 'index.html phai la v1.8.0');
  assert.ok(colorTheme.includes('--bg-deep-forest') && colorTheme.includes('--welcome-bg-deep'), 'color_theme.md ghi chu day du token');
  assert.strictEqual(colorTheme.includes('\u2014'), false, 'color_theme.md khong co em-dash');
  assert.strictEqual(colorTheme.includes('\u2013'), false, 'color_theme.md khong co en-dash');
});

console.log(`\n🏁 KET QUA TEST v1.8.0 FEATURES: ${passed} PASS / ${failed} FAIL\n`);
process.exit(failed > 0 ? 1 : 0);
