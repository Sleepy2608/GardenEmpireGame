/**
 * GARDEN EMPIRE - AVATAR-MATCHED CUSTOM CURSOR & SETTINGS TESTS
 *
 * Verifies:
 * 1. SettingsManager default & toggle for display.customCursorEnabled
 * 2. SettingsUI Display tab toggle & dataset.customCursor binding
 * 3. Distinct SVG cursor data URIs for all 5 garden avatars (🌱, 🌺, 🍄, 🌰, 🍀)
 * 4. AvatarCursor.setAvatar() & disable/enable toggling CSS variables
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

global.localStorage = new MockLocalStorage();

const { settingsManager } = await import('../../client/js/settings/SettingsManager.js');
const { SettingsUI } = await import('../../client/js/ui/SettingsUI.js');
const { AvatarCursor, AVATAR_STORAGE_KEY } = await import('../../client/js/ui/AvatarCursor.js');

console.log('\n🌿 ========================================================');
console.log('🧪 TEST SUITE: AVATAR-MATCHED CUSTOM CURSOR & SETTINGS');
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

test('1. SettingsManager mac dinh bat customCursorEnabled = true va luu thay doi', () => {
  global.localStorage.clear();
  settingsManager.resetToDefaults();

  assert.strictEqual(settingsManager.getSettings().display.customCursorEnabled, true);
  settingsManager.setDisplaySetting('customCursorEnabled', false);
  assert.strictEqual(settingsManager.getSettings().display.customCursorEnabled, false);

  settingsManager.resetToDefaults();
  assert.strictEqual(settingsManager.getSettings().display.customCursorEnabled, true);
});

test('2. AvatarCursor tao dung 5 SVG cursor rieng biet cho 5 linh vat vuon', () => {
  const avatars = ['🌱', '🌺', '🍄', '🌰', '🍀'];
  const uris = avatars.map(av => AvatarCursor.getCursorDataUri(av));

  assert.ok(uris.every(u => u.startsWith('data:image/svg+xml,')), 'Moi avatar phai sinh data URI SVG');
  assert.strictEqual(new Set(uris).size, 5, 'Ca 5 linh vat phai co hinh dang con tro khac nhau');
});

test('3. AvatarCursor.setAvatar() cap nhat localStorage, dataset va CSS variables', () => {
  global.localStorage.clear();
  settingsManager.resetToDefaults();

  const styleMap = {};
  const mockDataset = {};
  global.document = {
    documentElement: {
      dataset: mockDataset,
      style: {
        setProperty(k, v) { styleMap[k] = v; },
        removeProperty(k) { delete styleMap[k]; }
      }
    }
  };

  AvatarCursor.setAvatar('🌺');

  assert.strictEqual(global.localStorage.getItem(AVATAR_STORAGE_KEY), '🌺');
  assert.strictEqual(mockDataset.customCursor, 'true');
  assert.strictEqual(mockDataset.avatarCursor, '🌺');
  assert.ok(styleMap['--ge-avatar-cursor'].includes('data:image/svg+xml,'), 'Phai gan bien --ge-avatar-cursor');
  assert.ok(styleMap['--ge-avatar-cursor-pointer'].includes('pointer'), 'Phai gan bien --ge-avatar-cursor-pointer');

  // Tat con tro linh vat trong Settings
  settingsManager.setDisplaySetting('customCursorEnabled', false);
  SettingsUI.applyDisplayAndGameplayPreferences();

  assert.strictEqual(mockDataset.customCursor, 'false', 'dataset.customCursor phai la false khi tat');
  assert.strictEqual(styleMap['--ge-avatar-cursor'], undefined, 'Phai go bo --ge-avatar-cursor khi tat');

  delete global.document;
});

test('4. SettingsUI Display tab co toggle #settings-toggle-custom-cursor', () => {
  const html = SettingsUI.getModalTemplate({ prefixId: 'test-cur' });
  assert.ok(html.includes('test-cur-toggle-custom-cursor'), 'Phai co toggle custom cursor trong Tab Display');
});

test('5. Kiem tra quy tac 9.G Anti-slop (0 em-dash / en-dash)', () => {
  const files = [
    'client/js/ui/AvatarCursor.js',
    'client/js/ui/SettingsUI.js',
    'client/css/settings.css'
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.strictEqual(content.includes('\u2014'), false, `${rel} khong duoc co em-dash`);
    assert.strictEqual(content.includes('\u2013'), false, `${rel} khong duoc co en-dash`);
  }
});

console.log(`\n🏁 KET QUA TEST AVATAR CURSOR: ${passed} PASS / ${failed} FAIL\n`);
process.exit(failed > 0 ? 1 : 0);
