/*
   GARDEN EMPIRE — PLAYER STUDIO & OPPONENTS UI COMPONENT
*/
import { PlantCardUI } from './PlantCardUI.js';
import { ResourceUI } from './ResourceUI.js';
import { VisitorUI } from './VisitorUI.js';

export class PlayerUI {

  static renderCurrentPlayer(container, player, onReservedCardClick = null) {
    if (!player) return;

    // Update Name & Role
    const nameEl = document.getElementById('my-player-name');
    if (nameEl) nameEl.textContent = `${player.name || 'Người chơi'} ${Boolean(player.isHost ?? player.host) ? '👑' : ''}`;

    const roleEl = document.getElementById('my-player-role');
    if (roleEl) {
      if (Boolean(player.isBot ?? player.bot)) {
        roleEl.innerHTML = `<span class="badge-bot" style="background: rgba(59, 130, 246, 0.2); border: 1px solid rgba(59, 130, 246, 0.5); color: #93c5fd; border-radius: 4px; padding: 1px 6px; font-size: 0.72rem;">🤖 TRỢ LÝ BOT</span>`;
      } else if (player.consecutiveAfkCount === 1) {
        roleEl.innerHTML = `<span class="badge-afk-warning" title="Cảnh báo: Hết giờ 2 lần liên tiếp sẽ bị truất quyền thi đấu">⚠️ AFK (1/2)</span>`;
      } else {
        roleEl.textContent = Boolean(player.isHost ?? player.host) ? 'Chủ Vườn' : 'Khách Vườn';
      }
    }

    // Update Prestige Points & 15-Point Goal Bar
    const scoreNumEl = document.getElementById('my-score-num');
    if (scoreNumEl) scoreNumEl.textContent = player.prestigePoints || 0;

    const progressBarEl = document.getElementById('my-prestige-progress-bar');
    if (progressBarEl) {
      const progressPercent = Math.min(100, Math.round(((player.prestigePoints || 0) / 15) * 100));
      progressBarEl.style.width = `${progressPercent}%`;
    }

    // Update Claimed Visitors Badges
    const claimedStrip = document.getElementById('my-claimed-visitors-strip');
    const myVisitors = player.visitors || player.claimedVisitors || [];
    if (claimedStrip) {
      if (myVisitors.length === 0) {
        claimedStrip.innerHTML = '';
      } else {
        claimedStrip.innerHTML = myVisitors.map(v => {
          const meta = VisitorUI.getVisitorMeta(v.id, v.name);
          return `<span class="claimed-visitor-pill" title="${meta.icon} ${v.name || meta.name} (+${v.prestigePoints || 3}★)">${meta.icon} <span>${meta.shortName || v.name}</span></span>`;
        }).join('');
      }
    }

    // Update Tokens Inventory (6 types)
    const tokensGrid = document.getElementById('my-tokens-grid');
    const tokenLimitIndicator = document.getElementById('my-token-limit-indicator');
    
    if (tokensGrid) {
      tokensGrid.innerHTML = '';
      const resourceOrder = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS', 'WILD'];
      let totalTokens = 0;

      resourceOrder.forEach(type => {
        const count = (player.tokens?.[type] || 0) + (type === 'DIRT' ? (player.tokens?.['EARTH'] || 0) : 0);
        totalTokens += count;
        const meta = ResourceUI.getResourceMeta(type);

        const slot = document.createElement('div');
        slot.className = `inventory-token-slot badge-${meta.class}`;
        const iconDisplay = meta.img
          ? `<img src="${meta.img}" alt="${meta.name}" class="token-mini-icon" onerror="this.replaceWith(document.createTextNode('${meta.icon}'))" />`
          : meta.icon;
        slot.innerHTML = `
          <span>${iconDisplay}<span class="cb-resource-badge" aria-hidden="true">${meta.code}</span> ${meta.name}</span>
          <strong>${count}</strong>
        `;
        tokensGrid.appendChild(slot);
      });

      if (tokenLimitIndicator) {
        tokenLimitIndicator.textContent = `${totalTokens} / 10`;
        if (totalTokens > 10) {
          tokenLimitIndicator.classList.add('warning');
        } else {
          tokenLimitIndicator.classList.remove('warning');
        }
      }
    }

    // Update Permanent Bonuses (5 base resources)
    const bonusesGrid = document.getElementById('my-bonuses-grid');
    if (bonusesGrid) {
      bonusesGrid.innerHTML = '';
      const baseResources = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS'];

      baseResources.forEach(type => {
        const count = (player.bonuses?.[type] || 0) + (type === 'DIRT' ? (player.bonuses?.['EARTH'] || 0) : 0);
        const meta = ResourceUI.getResourceMeta(type);

        const slot = document.createElement('div');
        slot.className = `inventory-bonus-slot badge-${meta.class}`;
        slot.title = `Giảm giá vĩnh viễn: ${count} ${meta.name}`;
        const bonusIconDisplay = meta.img
          ? `<img src="${meta.img}" alt="${meta.name}" class="token-mini-icon" onerror="this.replaceWith(document.createTextNode('${meta.icon}'))" />`
          : meta.icon;
        slot.innerHTML = `
          <span>${bonusIconDisplay}<span class="cb-resource-badge" aria-hidden="true">${meta.code}</span></span>
          <span>+${count}</span>
        `;
        bonusesGrid.appendChild(slot);
      });
    }

    // Update Reserved Cards (3 slots)
    const reservedContainer = document.getElementById('my-reserved-cards-container');
    const reservedCountBadge = document.getElementById('my-reserved-count');
    const reservedCards = player.reservedCards || [];

    if (reservedCountBadge) {
      reservedCountBadge.textContent = `${reservedCards.length} / 3`;
    }

    if (reservedContainer) {
      reservedContainer.innerHTML = '';

      for (let i = 0; i < 3; i++) {
        if (i < reservedCards.length) {
          const card = reservedCards[i];
          const cardEl = PlantCardUI.renderCard(card, player, onReservedCardClick);
          cardEl.classList.add('reserved-card-thumb');
          reservedContainer.appendChild(cardEl);
        } else {
          const emptySlot = document.createElement('div');
          emptySlot.className = 'reserved-slot';
          emptySlot.innerHTML = `<span>Ô Trống ${i + 1}</span>`;
          reservedContainer.appendChild(emptySlot);
        }
      }
    }
  }

  static renderOpponent(opponent, isCurrentTurn = false) {
    const hasLeft = Boolean(opponent?.hasLeft);
    const el = document.createElement('div');
    el.className = `opponent-card ${!hasLeft && isCurrentTurn ? 'active-turn' : ''} ${hasLeft ? 'player-abandoned player-left' : ''}`;

    const bonuses = opponent.bonuses || {};
    const totalPlants = opponent.purchasedCards?.length || 0;
    const totalReserved = opponent.reservedCards?.length || 0;
    const oppTokens = opponent.tokens || {};
    const oppVisitors = opponent.visitors || opponent.claimedVisitors || [];
    const totalVisitors = oppVisitors.length;

    // Total tokens held in hand (DIRT, WATER, SUNLIGHT, SEED, NUTRIENTS, WILD)
    const tokenOrder = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS', 'WILD'];
    const totalTokens = tokenOrder.reduce((sum, res) => {
      const cnt = (oppTokens[res] || 0) + (res === 'DIRT' ? (oppTokens['EARTH'] || 0) : (res === 'WILD' ? (oppTokens['FERTILIZER'] || 0) : 0));
      return sum + cnt;
    }, 0);

    // Section 2: Permanent bonuses (5 base resources)
    const bonusPillsHtml = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS']
      .map(res => {
        const cnt = (bonuses[res] || 0) + (res === 'DIRT' ? (bonuses['EARTH'] || 0) : 0);
        const meta = ResourceUI.getResourceMeta(res);
        const isDim = cnt === 0;
        return `<div class="mini-bonus-pill badge-${meta.class} ${isDim ? 'bonus-empty' : ''}" title="${meta.name} (Vĩnh viễn): +${cnt}"><span class="cb-resource-badge" aria-hidden="true">${meta.code}</span>${cnt}</div>`;
      }).join('');

    // Section 3: Bank tokens currently held in hand (6 resources)
    const tokenChipsHtml = tokenOrder.map(res => {
      const cnt = (oppTokens[res] || 0) + (res === 'DIRT' ? (oppTokens['EARTH'] || 0) : (res === 'WILD' ? (oppTokens['FERTILIZER'] || 0) : 0));
      const meta = ResourceUI.getResourceMeta(res);
      const isDim = cnt === 0;
      return `<div class="mini-token-chip badge-${meta.class} ${isDim ? 'chip-empty' : ''}" title="${meta.name} (Cầm tay): ${cnt} viên"><span class="cb-resource-badge" aria-hidden="true">${meta.code}</span>${cnt}</div>`;
    }).join('');

    // Section 5: Claimed Visitors badges
    const visitorsBadgesHtml = oppVisitors.length > 0
      ? `<div class="opponent-visitors-strip">
          ${oppVisitors.map(v => {
            const meta = VisitorUI.getVisitorMeta(v.id, v.name);
            return `<span class="opponent-visitor-pill" title="${meta.icon} ${v.name || meta.name} (+${v.prestigePoints || 3}★)">${meta.icon}</span>`;
          }).join('')}
        </div>`
      : '';

    // AFK Warning & Kick Status
    const isBot = Boolean(opponent.isBot ?? opponent.bot);
    const isAfkWarned = !hasLeft && opponent.consecutiveAfkCount === 1;
    const isAfkKicked = hasLeft && ((opponent.consecutiveAfkCount || 0) >= 2);

    let statusBadgeHtml = '';
    if (isAfkKicked) {
      statusBadgeHtml = '<span class="badge-player-left badge-player-kicked-afk" title="Bị truất quyền vì AFK 2 lượt liên tiếp">⏳ Truất Quyền AFK</span>';
    } else if (hasLeft) {
      statusBadgeHtml = '<span class="badge-player-left">🍂 Đã Rời Ván</span>';
    } else {
      statusBadgeHtml = `<span class="player-box-score-badge opponent-score-badge">★ ${opponent.prestigePoints || 0}</span>`;
    }

    const afkWarnBadgeHtml = isAfkWarned
      ? '<span class="badge-afk-warning" title="Cảnh báo: Bỏ lỡ thêm 1 lượt nữa sẽ bị truất quyền!">⚠️ AFK (1/2)</span>'
      : '';
    const botBadgeHtml = isBot
      ? '<span class="badge-bot" style="background: rgba(59, 130, 246, 0.2); border: 1px solid rgba(59, 130, 246, 0.5); color: #93c5fd; border-radius: 4px; padding: 1px 6px; font-size: 0.72rem; margin-right: 4px;">🤖 BOT</span>'
      : '';

    el.innerHTML = `
      <!-- Section 1: Header (Tên & Điểm) -->
      <div class="player-box-section player-box-header opponent-card-header">
        <span class="player-box-name opponent-name" title="${opponent.name || 'Đối thủ'}">${opponent.name || 'Đối thủ'} ${Boolean(opponent.isHost ?? opponent.host) ? '👑' : ''}</span>
        <div class="opponent-header-badges">
          ${botBadgeHtml}
          ${afkWarnBadgeHtml}
          ${statusBadgeHtml}
        </div>
      </div>

      <!-- Section 2: Cây đã trồng & Tài nguyên vĩnh viễn -->
      <div class="player-box-section player-box-section-trees">
        <div class="player-box-row">
          <span class="player-box-label">🌳 Cây:</span>
          <strong class="player-box-val">${totalPlants}</strong>
        </div>
        <div class="player-box-bonuses-strip opponent-bonuses-strip">
          ${bonusPillsHtml}
        </div>
      </div>

      <!-- Section 3: Tài nguyên lấy từ ngân hàng đang cầm trên tay -->
      <div class="player-box-section player-box-section-tokens">
        <div class="player-box-row">
          <span class="player-box-label">🪙 Tài nguyên:</span>
          <strong class="player-box-val ${totalTokens > 10 ? 'warning' : ''}">${totalTokens} / 10</strong>
        </div>
        <div class="player-box-tokens-strip">
          ${tokenChipsHtml}
        </div>
      </div>

      <!-- Section 4: Giữ bài (Số lượng bài đang cầm trên tay / 3) -->
      <div class="player-box-section player-box-section-reserved">
        <div class="player-box-row">
          <span class="player-box-label">📑 Giữ bài:</span>
          <strong class="player-box-val ${totalReserved >= 3 ? 'reserved-max' : ''}">${totalReserved} / 3</strong>
        </div>
      </div>

      <!-- Section 5: Khách (Số lượng khách quý) -->
      <div class="player-box-section player-box-section-visitors">
        <div class="player-box-row">
          <span class="player-box-label">🦋 Khách:</span>
          <strong class="player-box-val">${totalVisitors}</strong>
        </div>
        ${visitorsBadgesHtml}
      </div>
    `;

    return el;
  }

  static renderTabletopSeats(opponents = [], currentTurnId = null) {
    const seatTop = document.getElementById('seat-top');
    const seatLeft = document.getElementById('seat-left');
    const seatRight = document.getElementById('seat-right');
    if (!seatTop || !seatLeft || !seatRight) return;

    seatTop.innerHTML = '';
    seatLeft.innerHTML = '';
    seatRight.innerHTML = '';

    seatTop.classList.add('hidden');
    seatLeft.classList.add('hidden');
    seatRight.classList.add('hidden');

    if (!opponents || opponents.length === 0) return;

    if (opponents.length === 1) {
      // 2 players: 1 opponent directly opposite (Top)
      seatTop.classList.remove('hidden');
      seatTop.appendChild(PlayerUI.renderOpponent(opponents[0], opponents[0].id === currentTurnId));
    } else if (opponents.length === 2) {
      // 3 players: Left & Right
      seatLeft.classList.remove('hidden');
      seatRight.classList.remove('hidden');
      seatLeft.appendChild(PlayerUI.renderOpponent(opponents[0], opponents[0].id === currentTurnId));
      seatRight.appendChild(PlayerUI.renderOpponent(opponents[1], opponents[1].id === currentTurnId));
    } else {
      // 4 players: Left, Top, Right
      seatLeft.classList.remove('hidden');
      seatTop.classList.remove('hidden');
      seatRight.classList.remove('hidden');
      seatLeft.appendChild(PlayerUI.renderOpponent(opponents[0], opponents[0].id === currentTurnId));
      seatTop.appendChild(PlayerUI.renderOpponent(opponents[1], opponents[1].id === currentTurnId));
      seatRight.appendChild(PlayerUI.renderOpponent(opponents[2], opponents[2].id === currentTurnId));
    }
  }
}
