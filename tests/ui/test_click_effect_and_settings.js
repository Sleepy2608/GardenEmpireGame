/**
 * GARDEN EMPIRE - CLICK EFFECT & SETTINGS INTEGRATION TESTS
 *
 * Verifies:
 * 1. SettingsManager default & persistence for display.clickEffectEnabled
 * 2. SettingsUI Display tab toggle & dataset.clickEffect binding
 * 3. ClickEffect.isEnabled() honoring clickEffectEnabled & reducedMotion
 * 4. ClickEffect.spawn() creating emerald ripple waves and 6 SVG botanical leaves
 * 5. Rule 9.G zero em-dash / en-dash compliance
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

class MockElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.id = '';
    this.className = '';
    this.style = {
      props: {},
      setProperty(k, v) { this.props[k] = v; }
    };
    this.attributes = {};
    this.children = [];
    this.parentNode = null;
    this.innerHTML = '';
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  removeChild(child) {
    this.children = this.children.filter(c => c !== child);
    child.parentNode = null;
  }
}

global.localStorage = new MockLocalStorage();

const { settingsManager } = await import('../../client/js/settings/SettingsManager.js');
const { SettingsUI } = await import('../../client/js/ui/SettingsUI.js');
const { ClickEffect } = await import('../../client/js/ui/ClickEffect.js');

console.log('\n🌿 ========================================================');
console.log('🧪 TEST SUITE: CLICK RIPPLE & LEAF BURST EFFECT + SETTINGS');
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

test('1. SettingsManager mac dinh bat clickEffectEnabled = true va luu thay doi', () => {
  global.localStorage.clear();
  settingsManager.resetToDefaults();

  assert.strictEqual(settingsManager.getSettings().display.clickEffectEnabled, true);
  settingsManager.setDisplaySetting('clickEffectEnabled', false);
  assert.strictEqual(settingsManager.getSettings().display.clickEffectEnabled, false);

  settingsManager.resetToDefaults();
  assert.strictEqual(settingsManager.getSettings().display.clickEffectEnabled, true);
});

test('2. SettingsUI Display tab co toggle #settings-toggle-click-effect va ap dung dataset', () => {
  const html = SettingsUI.getModalTemplate({ prefixId: 'test-fx' });
  assert.ok(html.includes('test-fx-toggle-click-effect'), 'Phai co toggle click effect trong Tab Display');

  const mockDataset = {};
  global.document = { documentElement: { dataset: mockDataset } };

  settingsManager.setDisplaySetting('clickEffectEnabled', false);
  SettingsUI.applyDisplayAndGameplayPreferences();
  assert.strictEqual(mockDataset.clickEffect, 'false', 'dataset.clickEffect phai la false');

  settingsManager.setDisplaySetting('clickEffectEnabled', true);
  SettingsUI.applyDisplayAndGameplayPreferences();
  assert.strictEqual(mockDataset.clickEffect, 'true', 'dataset.clickEffect phai la true');

  delete global.document;
});

test('3. ClickEffect.isEnabled() ton trong clickEffectEnabled va reducedMotion', () => {
  settingsManager.resetToDefaults();
  assert.strictEqual(ClickEffect.isEnabled(), true, 'Mac dinh bat hieu ung click');

  settingsManager.setDisplaySetting('clickEffectEnabled', false);
  assert.strictEqual(ClickEffect.isEnabled(), false, 'Tat khi clickEffectEnabled = false');

  settingsManager.setDisplaySetting('clickEffectEnabled', true);
  settingsManager.setDisplaySetting('reducedMotion', true);
  assert.strictEqual(ClickEffect.isEnabled(), false, 'Tat khi reducedMotion = true');

  settingsManager.resetToDefaults();
});

test('4. ClickEffect.spawn() tao dung 2 vong gon song xanh va 6 la cay SVG', () => {
  const body = new MockElement('body');
  const elementsById = {};
  global.document = {
    body,
    getElementById(id) { return elementsById[id] || null; },
    createElement(tag) {
      const el = new MockElement(tag);
      return el;
    }
  };
  const origAppend = body.appendChild.bind(body);
  body.appendChild = (child) => {
    if (child.id) elementsById[child.id] = child;
    return origAppend(child);
  };

  ClickEffect.spawn(240, 360);

  const layer = elementsById['garden-click-fx-layer'];
  assert.ok(layer, 'Phai tao layer #garden-click-fx-layer');
  assert.strictEqual(layer.children.length, 1, 'Phai co 1 burst tai vi tri click');

  const burst = layer.children[0];
  assert.strictEqual(burst.style.left, '240px');
  assert.strictEqual(burst.style.top, '360px');

  const ripples = burst.children.filter(c => c.className.includes('ge-click-ripple'));
  const leaves = burst.children.filter(c => c.className === 'ge-click-leaf');

  assert.strictEqual(ripples.length, 2, 'Phai co 2 vong gon song (outer + inner)');
  assert.strictEqual(leaves.length, 6, 'Phai co 6 la cay toa ra');
  assert.ok(leaves.every(l => l.innerHTML.includes('<svg')), 'Moi la cay phai la do hoa SVG');

  delete global.document;
});

test('5. Kiem tra quy tac 9.G Anti-slop (0 em-dash / en-dash)', () => {
  const files = [
    'client/js/ui/ClickEffect.js',
    'client/js/ui/SettingsUI.js',
    'client/css/settings.css'
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.strictEqual(content.includes('\u2014'), false, `${rel} khong duoc co em-dash`);
    assert.strictEqual(content.includes('\u2013'), false, `${rel} khong duoc co en-dash`);
  }
});

console.log(`\n🏁 KET QUA TEST CLICK EFFECT: ${passed} PASS / ${failed} FAIL\n`);
process.exit(failed > 0 ? 1 : 0);
