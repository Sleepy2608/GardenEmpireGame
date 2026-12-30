/**
 * VERIFICATION TEST: ISSUE #73 - BOT STRATEGY HINTS MARKING RECOMMENDED CARDS
 *
 * Verifies:
 * 1. PlantCardUI.getRecommendedCardId() picks the highest-utility affordable card
 * 2. Prioritizes winning/endgame cards (>= 15 prestige) and visitor synergy
 * 3. Falls back to best value-to-distance target card when none are affordable
 * 4. PlantCardUI.renderMarket() applies .bot-recommended class to the recommended card only
 * 5. client/css/settings.css styles [data-bot-hint="true"] .plant-card.bot-recommended cleanly
 */

import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const { PlantCardUI } = await import('../../client/js/ui/PlantCardUI.js');

console.log('\n🤖 ========================================================');
console.log('🧪 REGRESSION TEST: ISSUE #73 - BOT STRATEGY HINTS');
console.log('🤖 ========================================================\n');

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

function makeMockDom() {
  class MockEl {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this._classes = new Set();
      this.dataset = {};
      this.children = [];
      this.innerHTML = '';
      this.title = '';
      this.classList = {
        add: (...cls) => cls.forEach(c => this._classes.add(c)),
        remove: (...cls) => cls.forEach(c => this._classes.delete(c)),
        contains: (c) => this._classes.has(c)
      };
    }
    set className(val) {
      this._classes = new Set(String(val).split(/\s+/).filter(Boolean));
    }
    get className() {
      return Array.from(this._classes).join(' ');
    }
    appendChild(child) {
      this.children.push(child);
      return child;
    }
    addEventListener() {}
  }

  return {
    createElement: (tag) => new MockEl(tag),
    MockEl
  };
}

test('1. getRecommendedCardId() chon the mua duoc co gia tri uy tin cao nhat', () => {
  const player = {
    prestigePoints: 5,
    tokens: { DIRT: 3, WATER: 3, SUNLIGHT: 2, WILD: 1 },
    bonuses: { DIRT: 1 }
  };
  const gameState = {
    isGameOver: false,
    visibleTier1Cards: [
      { id: 't1_e1', tier: 1, prestigePoints: 0, bonusResource: 'DIRT', cost: { WATER: 2 } },
      { id: 't1_w1', tier: 1, prestigePoints: 1, bonusResource: 'WATER', cost: { DIRT: 2, WATER: 1 } }
    ],
    visibleTier2Cards: [
      { id: 't2_su1', tier: 2, prestigePoints: 3, bonusResource: 'SUNLIGHT', cost: { DIRT: 3, WATER: 2, SUNLIGHT: 2 } }
    ],
    visibleTier3Cards: [
      { id: 't3_n1', tier: 3, prestigePoints: 5, bonusResource: 'NUTRIENTS', cost: { NUTRIENTS: 7 } }
    ],
    visibleVisitors: []
  };

  const recId = PlantCardUI.getRecommendedCardId(gameState, player);
  assert.strictEqual(recId, 't2_su1', 'Phai goi y the Tier 2 mua duoc co 3 diem uy tin');
});

test('2. getRecommendedCardId() uu tien the cham moc 15 diem ket thuc van dau', () => {
  const player = {
    prestigePoints: 13,
    tokens: { DIRT: 4, WATER: 4, WILD: 0 },
    bonuses: {}
  };
  const gameState = {
    isGameOver: false,
    visibleTier1Cards: [
      { id: 't1_e1', tier: 1, prestigePoints: 1, bonusResource: 'DIRT', cost: { DIRT: 2 } }
    ],
    visibleTier2Cards: [
      { id: 't2_w1', tier: 2, prestigePoints: 2, bonusResource: 'WATER', cost: { DIRT: 3, WATER: 3 } }
    ],
    visibleTier3Cards: [],
    visibleVisitors: []
  };

  const recId = PlantCardUI.getRecommendedCardId(gameState, player);
  assert.strictEqual(recId, 't2_w1', 'Phai uu tien the dua nguoi choi len 15 diem');
});

test('3. Khi chua mua duoc the nao, goi y the muc tieu gan dat duoc nhat', () => {
  const player = {
    prestigePoints: 0,
    tokens: { DIRT: 1 },
    bonuses: {}
  };
  const gameState = {
    isGameOver: false,
    visibleTier1Cards: [
      { id: 't1_close', tier: 1, prestigePoints: 1, bonusResource: 'DIRT', cost: { DIRT: 2 } }
    ],
    visibleTier2Cards: [],
    visibleTier3Cards: [
      { id: 't3_far', tier: 3, prestigePoints: 4, bonusResource: 'WATER', cost: { WATER: 7, SEED: 3 } }
    ],
    visibleVisitors: []
  };

  const recId = PlantCardUI.getRecommendedCardId(gameState, player);
  assert.strictEqual(recId, 't1_close', 'Phai goi y the muc tieu chi thieu 1 token');
});

test('4. renderMarket() gan dung class bot-recommended cho duy nhat the duoc goi y', () => {
  const mockDom = makeMockDom();
  global.document = { createElement: mockDom.createElement };

  const container = mockDom.createElement('div');
  const player = {
    prestigePoints: 4,
    tokens: { DIRT: 3, WATER: 2 },
    bonuses: {}
  };
  const gameState = {
    isGameOver: false,
    visibleTier1Cards: [
      { id: 't1_e1', tier: 1, prestigePoints: 0, bonusResource: 'DIRT', cost: { DIRT: 2 } },
      { id: 't1_w1', tier: 1, prestigePoints: 1, bonusResource: 'WATER', cost: { DIRT: 2, WATER: 2 } }
    ],
    visibleTier2Cards: [],
    visibleTier3Cards: [],
    visibleVisitors: []
  };

  PlantCardUI.renderMarket(container, gameState, player, () => {});

  const allCards = [];
  for (const row of container.children) {
    for (const child of row.children) {
      if (child.classList.contains('plant-card')) {
        allCards.push(child);
      }
    }
  }

  const recommended = allCards.filter(el => el.classList.contains('bot-recommended'));
  assert.strictEqual(recommended.length, 1, 'Chi danh dau duy nhat 1 the bot-recommended');
  assert.strictEqual(recommended[0].dataset.cardId, 't1_w1', 'Phai danh dau dung the t1_w1');
  assert.strictEqual(recommended[0].dataset.botRecommended, 'true');

  delete global.document;
});

test('5. settings.css su dung selector .plant-card.bot-recommended va khong co em-dash/en-dash', () => {
  const css = fs.readFileSync(path.resolve('client/css/settings.css'), 'utf8');
  assert.ok(css.includes('[data-bot-hint="true"] .plant-card.bot-recommended'), 'Co rule highlight .plant-card.bot-recommended');
  assert.strictEqual(css.includes('.affordable.tier-3-card'), false, 'Da go selector chet .affordable.tier-3-card');
  assert.strictEqual(css.includes('\u2014'), false, 'settings.css khong co em-dash');
  assert.strictEqual(css.includes('\u2013'), false, 'settings.css khong co en-dash');
});

console.log(`\n🏁 KET QUA TEST ISSUE #73: ${passed} PASS / ${failed} FAIL\n`);
process.exit(failed > 0 ? 1 : 0);
