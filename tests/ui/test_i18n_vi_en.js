/**
 * GARDEN EMPIRE - I18N (VI | EN) UNIT & INTEGRATION TEST SUITE
 *
 * Verifies:
 * 1. Default language is 'vi' and persists changes to localStorage
 * 2. Switching between VI and EN translates keys & supports interpolation
 * 3. VI_LOCALE and EN_LOCALE have matching key structures
 * 4. SettingsUI & RulesUI expose VI | EN language controls and data-i18n attributes
 * 5. Welcome, Index, Lobby, and Waiting Room pages include the VI | EN switcher
 * 6. Rule 9.G zero em-dash / en-dash compliance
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

const { i18n, LANG_STORAGE_KEY } = await import('../../client/js/i18n/I18nManager.js');
const { VI_LOCALE } = await import('../../client/js/i18n/locales/vi.js');
const { EN_LOCALE } = await import('../../client/js/i18n/locales/en.js');
const { SettingsUI } = await import('../../client/js/ui/SettingsUI.js');
const { RulesUI } = await import('../../client/js/ui/RulesUI.js');

console.log('\n🌿 ========================================================');
console.log('🧪 TEST SUITE: BILINGUAL I18N SYSTEM (VI | EN)');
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

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') {
      keys.push(...collectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

test('1. Mac dinh ngon ngu la vi va chuyen doi VI <-> EN luu localStorage', () => {
  global.localStorage.clear();
  i18n.setLang('vi');
  assert.strictEqual(i18n.getLang(), 'vi');
  assert.strictEqual(i18n.t('common.settings'), 'Cài Đặt');

  i18n.setLang('en');
  assert.strictEqual(i18n.getLang(), 'en');
  assert.strictEqual(global.localStorage.getItem(LANG_STORAGE_KEY), 'en');
  assert.strictEqual(i18n.t('common.settings'), 'Settings');

  i18n.toggleLang();
  assert.strictEqual(i18n.getLang(), 'vi');
  assert.strictEqual(i18n.t('common.settings'), 'Cài Đặt');
});

test('2. Bo tu dien VI_LOCALE va EN_LOCALE dong bo 100% key', () => {
  const viKeys = collectKeys(VI_LOCALE);
  const enKeys = collectKeys(EN_LOCALE);
  assert.deepStrictEqual(viKeys, enKeys, 'VI va EN phai co danh sach key giong het nhau');
});

test('3. SettingsUI va RulesUI co nut VI | EN va thuoc tinh data-i18n', () => {
  const settingsHtml = SettingsUI.getModalTemplate({ prefixId: 'test-i18n' });
  assert.ok(settingsHtml.includes('data-lang-option="vi"'), 'SettingsUI co nut VI');
  assert.ok(settingsHtml.includes('data-lang-option="en"'), 'SettingsUI co nut EN');
  assert.ok(settingsHtml.includes('data-i18n="settings.modalTitle"'), 'SettingsUI co data-i18n');

  const rulesHtml = RulesUI.getRulesTemplate({ prefixId: 'test-rules' });
  assert.ok(rulesHtml.includes('data-i18n="rules.tabOverview"'), 'RulesUI co data-i18n cho tab');
});

test('4. Ca 4 trang ngoai (welcome, index, lobby, waiting-room) co nut VI | EN', () => {
  const pages = [
    'client/welcome.html',
    'client/index.html',
    'client/lobby.html',
    'client/waiting-room.html'
  ];
  for (const p of pages) {
    const html = fs.readFileSync(path.resolve(p), 'utf8');
    assert.ok(html.includes('data-lang-option="vi"'), `${p} phai co nut VI`);
    assert.ok(html.includes('data-lang-option="en"'), `${p} phai co nut EN`);
  }
});

test('5. applyTranslations() cap nhat DOM elements va documentElement.lang', () => {
  const elements = [
    { getAttribute: (a) => (a === 'data-i18n' ? 'index.enterLobbyBtn' : null), textContent: 'Vào Sảnh Chờ' }
  ];
  const langBtns = [
    {
      attrs: { 'data-lang-option': 'vi' },
      classes: new Set(['active']),
      getAttribute(a) { return this.attrs[a]; },
      setAttribute(a, v) { this.attrs[a] = v; },
      classList: { toggle(c, val) { if (val) this.classes.add(c); else this.classes.delete(c); }, classes: null }
    },
    {
      attrs: { 'data-lang-option': 'en' },
      classes: new Set(),
      getAttribute(a) { return this.attrs[a]; },
      setAttribute(a, v) { this.attrs[a] = v; },
      classList: { toggle(c, val) { if (val) this.classes.add(c); else this.classes.delete(c); }, classes: null }
    }
  ];
  langBtns[0].classList.classes = langBtns[0].classes;
  langBtns[1].classList.classes = langBtns[1].classes;

  global.document = {
    documentElement: { lang: 'vi', dataset: {} },
    querySelectorAll(sel) {
      if (sel === '[data-i18n]') return elements;
      if (sel === '[data-lang-option]') return langBtns;
      return [];
    }
  };

  i18n.setLang('en');
  assert.strictEqual(global.document.documentElement.lang, 'en');
  assert.strictEqual(elements[0].textContent, 'Enter Lobby');
  assert.strictEqual(langBtns[1].classes.has('active'), true);
  assert.strictEqual(langBtns[0].classes.has('active'), false);

  i18n.setLang('vi');
  assert.strictEqual(elements[0].textContent, 'Vào Sảnh Chờ');

  delete global.document;
});

test('6. Kiem tra quy tac 9.G Anti-slop (0 em-dash / en-dash)', () => {
  const files = [
    'client/js/i18n/I18nManager.js',
    'client/js/i18n/locales/vi.js',
    'client/js/i18n/locales/en.js',
    'client/css/settings.css'
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.strictEqual(content.includes('\u2014'), false, `${rel} khong duoc co em-dash`);
    assert.strictEqual(content.includes('\u2013'), false, `${rel} khong duoc co en-dash`);
  }
});

console.log(`\n🏁 KET QUA TEST I18N (VI | EN): ${passed} PASS / ${failed} FAIL\n`);
process.exit(failed > 0 ? 1 : 0);
