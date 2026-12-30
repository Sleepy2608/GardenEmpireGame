/**
 * Regression Test: Explicit Resource Symbol/Letter Badges for Colorblind Mode
 * Verifies resource codes, DOM badge rendering across UI components, and CSS rules.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

// Minimal DOM mock for Node.js execution
function createMockElement(tagName) {
  const el = {
    tagName: tagName.toUpperCase(),
    className: '',
    dataset: {},
    style: {},
    title: '',
    textContent: '',
    innerHTML: '',
    children: [],
    classList: {
      _set: new Set(),
      add(...cls) { cls.forEach(c => this._set.add(c)); },
      remove(...cls) { cls.forEach(c => this._set.delete(c)); },
      contains(c) { return this._set.has(c); }
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    addEventListener() {},
    querySelector() { return null; }
  };
  return el;
}

const mockElementsById = new Map();
globalThis.document = {
  createElement: (tag) => createMockElement(tag),
  getElementById: (id) => mockElementsById.get(id) || null
};
globalThis.requestAnimationFrame = () => {};

const { ResourceUI } = await import('../../client/js/ui/ResourceUI.js');
const { PlantCardUI } = await import('../../client/js/ui/PlantCardUI.js');
const { PlayerUI } = await import('../../client/js/ui/PlayerUI.js');
const { VisitorUI } = await import('../../client/js/ui/VisitorUI.js');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  FAIL: ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('Running Colorblind Mode Resource Badges Regression Tests...');

test('ResourceUI returns distinct non-empty codes for all 6 resources and aliases', () => {
  const expected = {
    DIRT: 'DT',
    EARTH: 'DT',
    WATER: 'WA',
    SUNLIGHT: 'SU',
    SEED: 'SD',
    NUTRIENTS: 'NU',
    NUTRIENT: 'NU',
    WILD: 'WL',
    FERTILIZER: 'WL'
  };

  for (const [key, code] of Object.entries(expected)) {
    assert.equal(ResourceUI.getResourceMeta(key).code, code, `Mismatch for meta[${key}]`);
    assert.equal(ResourceUI.getResourceCode(key), code, `Mismatch for getResourceCode(${key})`);
  }

  const canonicalCodes = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS', 'WILD']
    .map(r => ResourceUI.getResourceCode(r));
  assert.equal(new Set(canonicalCodes).size, 6, 'All 6 canonical resource codes must be unique');
});

test('PlantCardUI.getResourceCode stays synchronized with ResourceUI.getResourceCode', () => {
  const keys = ['DIRT', 'EARTH', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS', 'NUTRIENT', 'WILD', 'FERTILIZER'];
  for (const key of keys) {
    assert.equal(
      PlantCardUI.getResourceCode(key),
      ResourceUI.getResourceCode(key),
      `Code mismatch between PlantCardUI and ResourceUI for ${key}`
    );
  }
  assert.equal(PlantCardUI.getResourceCode('UNKNOWN'), '?');
});

test('ResourceUI.renderTokenOrb includes .cb-resource-badge inside .token-orb', () => {
  const orbCard = ResourceUI.renderTokenOrb('WATER', 4, false);
  assert.ok(
    orbCard.innerHTML.includes('<span class="cb-resource-badge" aria-hidden="true">WA</span>'),
    'Expected WA colorblind badge inside rendered token orb'
  );
});

test('PlantCardUI.renderCard includes .cb-resource-badge on cost chips and bonus gem', () => {
  const card = {
    id: 't1_w1',
    tier: 1,
    name: 'Sen Hồng',
    prestigePoints: 1,
    bonusResource: 'WATER',
    cost: { DIRT: 2, SUNLIGHT: 1, SEED: 1 }
  };
  const cardEl = PlantCardUI.renderCard(card, null);
  assert.ok(cardEl.innerHTML.includes('<span class="cb-resource-badge" aria-hidden="true">WA</span>'));
  assert.ok(cardEl.innerHTML.includes('<span class="cb-resource-badge" aria-hidden="true">DT</span>'));
  assert.ok(cardEl.innerHTML.includes('<span class="cb-resource-badge" aria-hidden="true">SU</span>'));
  assert.ok(cardEl.innerHTML.includes('<span class="cb-resource-badge" aria-hidden="true">SD</span>'));
});

test('PlayerUI.renderCurrentPlayer includes .cb-resource-badge on inventory tokens and bonuses', () => {
  const tokensGrid = createMockElement('div');
  const bonusesGrid = createMockElement('div');
  mockElementsById.set('my-tokens-grid', tokensGrid);
  mockElementsById.set('my-bonuses-grid', bonusesGrid);

  const player = {
    name: 'Gardener',
    prestigePoints: 3,
    tokens: { DIRT: 2, WATER: 1, WILD: 1 },
    bonuses: { SUNLIGHT: 1, NUTRIENTS: 2 },
    reservedCards: []
  };

  PlayerUI.renderCurrentPlayer(null, player);

  const tokenHtmlAll = tokensGrid.children.map(c => c.innerHTML).join('\n');
  const bonusHtmlAll = bonusesGrid.children.map(c => c.innerHTML).join('\n');

  for (const code of ['DT', 'WA', 'SU', 'SD', 'NU', 'WL']) {
    assert.ok(
      tokenHtmlAll.includes(`<span class="cb-resource-badge" aria-hidden="true">${code}</span>`),
      `Missing token inventory badge ${code}`
    );
  }
  for (const code of ['DT', 'WA', 'SU', 'SD', 'NU']) {
    assert.ok(
      bonusHtmlAll.includes(`<span class="cb-resource-badge" aria-hidden="true">${code}</span>`),
      `Missing bonus inventory badge ${code}`
    );
  }
});

test('PlayerUI.renderOpponent includes .cb-resource-badge on mini bonus pills and token chips', () => {
  const opponent = {
    name: 'Bot Alpha',
    prestigePoints: 5,
    tokens: { WATER: 2, SEED: 1, WILD: 1 },
    bonuses: { DIRT: 2, NUTRIENTS: 1 },
    purchasedCards: [],
    reservedCards: []
  };

  const oppEl = PlayerUI.renderOpponent(opponent, true);
  for (const code of ['DT', 'WA', 'SU', 'SD', 'NU', 'WL']) {
    assert.ok(
      oppEl.innerHTML.includes(`<span class="cb-resource-badge" aria-hidden="true">${code}</span>`),
      `Missing opponent badge ${code}`
    );
  }
});

test('VisitorUI.renderVisitor includes .cb-resource-badge on requirement chips', () => {
  const visitor = {
    id: 'v_01',
    name: 'Ong Chúa Vườn Hoa',
    prestigePoints: 3,
    requirements: { WATER: 3, NUTRIENTS: 3, SUNLIGHT: 3 }
  };

  const visitorEl = VisitorUI.renderVisitor(visitor);
  for (const code of ['WA', 'NU', 'SU']) {
    assert.ok(
      visitorEl.innerHTML.includes(`<span class="cb-resource-badge" aria-hidden="true">${code}</span>`),
      `Missing visitor requirement badge ${code}`
    );
  }
});

test('settings.css hides .cb-resource-badge by default, reveals under [data-colorblind="true"], and has no em/en dashes', () => {
  const cssPath = path.join(ROOT, 'client/css/settings.css');
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(css, /\.cb-resource-badge\s*\{[^}]*display:\s*none;/, 'Badge must be hidden when Colorblind Mode is off');
  assert.match(css, /\[data-colorblind="true"\]\s*\.cb-resource-badge\s*\{[^}]*display:\s*inline-flex;/, 'Badge must be visible when Colorblind Mode is on');
  assert.ok(css.includes('[data-colorblind="true"] .badge-dirt'), 'Missing distinct border style for dirt');
  assert.ok(css.includes('[data-colorblind="true"] .badge-water'), 'Missing distinct border style for water');
  assert.ok(css.includes('[data-colorblind="true"] .badge-sunlight'), 'Missing distinct border style for sunlight');
  assert.ok(css.includes('[data-colorblind="true"] .badge-seed'), 'Missing distinct border style for seed');
  assert.ok(css.includes('[data-colorblind="true"] .badge-nutrients'), 'Missing distinct border style for nutrients');
  assert.ok(css.includes('[data-colorblind="true"] .badge-wild'), 'Missing distinct border style for wild');
  assert.ok(!css.includes('\u2014') && !css.includes('\u2013'), 'settings.css must not contain em-dash or en-dash characters');
});

console.log(`Summary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
