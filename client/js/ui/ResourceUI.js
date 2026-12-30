/*
   GARDEN EMPIRE — RESOURCE & TOKEN UI COMPONENT
*/

export class ResourceUI {

  static getResourceMeta(type) {
    const meta = {
      'EARTH': { icon: '🟫', name: 'Đất', class: 'dirt', code: 'DT', img: 'assets/images/resources/dirt.png' },
      'DIRT': { icon: '🟫', name: 'Đất', class: 'dirt', code: 'DT', img: 'assets/images/resources/dirt.png' },
      'WATER': { icon: '💧', name: 'Nước', class: 'water', code: 'WA', img: 'assets/images/resources/water.png' },
      'SUNLIGHT': { icon: '☀️', name: 'Ánh Sáng', class: 'sunlight', code: 'SU', img: 'assets/images/resources/sunlight.png' },
      'SEED': { icon: '🌰', name: 'Hạt Giống', class: 'seed', code: 'SD', img: 'assets/images/resources/seed.png' },
      'NUTRIENTS': { icon: '🧪', name: 'Chất Dinh Dưỡng', class: 'nutrients', code: 'NU', img: 'assets/images/resources/nutrient.png' },
      'NUTRIENT': { icon: '🧪', name: 'Chất Dinh Dưỡng', class: 'nutrients', code: 'NU', img: 'assets/images/resources/nutrient.png' },
      'WILD': { icon: '🌾', name: 'Phân Bón', class: 'wild', code: 'WL', img: 'assets/images/resources/fertilizer.png' },
      'FERTILIZER': { icon: '🌾', name: 'Phân Bón', class: 'wild', code: 'WL', img: 'assets/images/resources/fertilizer.png' }
    };
    return meta[type] || { icon: '🌿', name: type, class: 'nutrients', code: '?' };
  }

  static getResourceCode(type) {
    return ResourceUI.getResourceMeta(type).code;
  }

  static renderTokenOrb(type, count = 0, isClickable = false, onClick = null) {
    const meta = ResourceUI.getResourceMeta(type);
    const tokenCard = document.createElement('div');
    tokenCard.className = `bank-token-card token-card-${meta.class}`;
    tokenCard.dataset.resourceType = type;

    const iconContent = meta.img
      ? `<img src="${meta.img}" alt="${meta.name}" class="token-img-icon" onerror="this.replaceWith(document.createTextNode('${meta.icon}'))" />`
      : `<span>${meta.icon}</span>`;

    tokenCard.innerHTML = `
      <div class="token-orb badge-${meta.class}">
        ${iconContent}
        <span class="cb-resource-badge" aria-hidden="true">${meta.code}</span>
      </div>
      <div class="token-count-badge">${count}</div>
      <div class="token-name-label">${meta.name}</div>
    `;

    if (isClickable && onClick) {
      tokenCard.style.cursor = 'pointer';
      tokenCard.addEventListener('click', () => onClick(type));
    }

    return tokenCard;
  }

  static renderBank(container, resourceBank, onTokenSelect = null) {
    container.innerHTML = '';
    const resourceOrder = ['DIRT', 'WATER', 'SUNLIGHT', 'SEED', 'NUTRIENTS', 'WILD'];

    resourceOrder.forEach(type => {
      const count = resourceBank[type] ?? (type === 'DIRT' ? resourceBank['EARTH'] : 0) ?? 0;
      const orb = ResourceUI.renderTokenOrb(type, count, true, onTokenSelect);
      container.appendChild(orb);
    });
  }
}
