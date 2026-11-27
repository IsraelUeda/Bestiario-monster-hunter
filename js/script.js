const bookEl = document.querySelector('#bestiaryBook');
const pageLeftEl = document.querySelector('.page-left');
const pageRightEl = document.querySelector('.page-right');
const pageFlipper = document.querySelector('#pageFlipper');
const flipFrontContent = pageFlipper.querySelector('.flip-front .flip-content');
const flipBackContent = pageFlipper.querySelector('.flip-back .flip-content');

const inputMonstro = document.querySelector('#inputMonstro');
const formSearch = document.querySelector('.form_search');
const suggestionsList = document.querySelector('#searchSuggestions');
const filterBtns = document.querySelectorAll('.filter-btn');

// Ícones de elementos e status
const elementIcons = {
  fire: './images/icons/fire.png',
  water: './images/icons/water.png',
  thunder: './images/icons/thunder.png',
  ice: './images/icons/ice.png',
  dragon: './images/icons/dragon.png',
  poison: './images/icons/poison.png',
  paralysis: './images/icons/paralysis.png',
  blast: './images/icons/blastblight.png',
  sleep: './images/icons/sleep.png',
  stun: './images/icons/stun.png'
};

// Tradução de elementos EN -> PT
const elementTranslation = {
  fire: 'Fogo',
  water: 'Água',
  thunder: 'Trovão',
  ice: 'Gelo',
  dragon: 'Dragão',
  poison: 'Veneno',
  paralysis: 'Paralisia',
  blast: 'Explosão',
  sleep: 'Sono',
  stun: 'Atordoamento'
};

// Tradução de espécies EN -> PT
const speciesTranslation = {
  'fanged wyvern': 'Wyvern Presa',
  'flying wyvern': 'Wyvern Voador',
  'bird wyvern': 'Wyvern Pássaro',
  'brute wyvern': 'Wyvern Bruto',
  'piscine wyvern': 'Wyvern Aquático',
  'elder dragon': 'Dragão Ancião',
  'leviathan': 'Leviatã',
  'amphibian': 'Anfíbio',
  'fanged beast': 'Fera Presa',
  'herbivore': 'Herbívoro',
  'tempered monster': 'Monstro Temperado',
  'small monster': 'Monstro Pequeno',
  'neopteron': 'Inseto',
  'wingdrake': 'Alado',
  'endemic life': 'Vida Endêmica',
  'snake wyvern': 'Wyvern Serpente',
  'relict': 'Relíquia',
  'unknown': 'Desconhecido'
};

// Correções pontuais de nomes de arquivo de imagem
const imageFileOverrides = {
  'nightshade paolomu': './images/monstros/MHWI-Nightshade_Paolumu_Icon.png'
};

// Dicionário PT -> EN
const nomesPTtoEN = {
  'Glavenus Ácido': 'Acidic Glavenus',
  'Alatreon': 'Alatreon',
  'Leshen Antigo': 'Ancient Leshen',
  'Anjanath': 'Anjanath',
  'Rathalos Azul': 'Azure Rathalos',
  'Banbaro': 'Banbaro',
  'Barioth': 'Barioth',
  'Barroth': 'Barroth',
  'Bazelgeuse': 'Bazelgeuse',
  'Behemoth': 'Behemoth',
  'Beotodus': 'Beotodus',
  'Diablos Negro': 'Black Diablos',
  'Vaal Hazak Velado': 'Blackveil Vaal Hazak',
  'Brachydios': 'Brachydios',
  'Tigrex Bruto': 'Brute Tigrex',
  'Pukei-Pukei Coralino': 'Coral Pukei-Pukei',
  'Deviljho': 'Deviljho',
  'Diablos': 'Diablos',
  'Dodogama': 'Dodogama',
  'Odogaron Negro': 'Ebony Odogaron',
  'Fatalis': 'Fatalis',
  'Barioth Presa Gélida': 'Frostfang Barioth',
  'Anjanath Fulgurante': 'Fulgur Anjanath',
  'Rajang Furioso': 'Furious Rajang',
  'Glavenus': 'Glavenus',
  'Rathian Dourada': 'Gold Rathian',
  'Grande Girros': 'Great Girros',
  'Grande Jagras': 'Great Jagras',
  'Jyuratodus': 'Jyuratodus',
  'Kirin': 'Kirin',
  'Kulu-Ya-Ku': 'Kulu-Ya-Ku',
  'Kulve Taroth': 'Kulve Taroth',
  'Kushala Daora': 'Kushala Daora',
  'Lavasioth': 'Lavasioth',
  'Legiana': 'Legiana',
  'Leshen': 'Leshen',
  'Lunastra': 'Lunastra',
  'Namielle': 'Namielle',
  'Nargacuga': 'Nargacuga',
  'Nergigante': 'Nergigante',
  'Paolumu Beladona': 'Nightshade Paolomu',
  'Odogaron': 'Odogaron',
  'Paolumu': 'Paolumu',
  'Rathian Rosa': 'Pink Rathian',
  'Pukei-Pukei': 'Pukei-Pukei',
  'Radobaan': 'Radobaan',
  'Brachydios Colérico': 'Raging Brachydios',
  'Rajang': 'Rajang',
  'Rathalos': 'Rathalos',
  'Rathian': 'Rathian',
  'Nergigante Ferrenho': 'Ruiner Nergigante',
  "Safi'jiiva": "Safi'jiiva",
  'Deviljho Selvagem': 'Savage Deviljho',
  'Yian Garuga Cicatrizado': 'Scarred Yian Garuga',
  'Bazelgeuse Vulcânico': 'Seething Bazelgeuse',
  'Shara Ishvalda': 'Shara Ishvalda',
  'Legiana Estridente': 'Shrieking Legiana',
  'Rathalos Prateado': 'Silver Rathalos',
  'Rathian Prateada': 'Silver Rathian',
  'Zinogre Tenebroso': 'Stygian Zinogre',
  'Teostra': 'Teostra',
  'Tigrex': 'Tigrex',
  'Tobi-Kadachi': 'Tobi-Kadachi',
  'Tzitzi-Ya-Ku': 'Tzitzi-Ya-Ku',
  'Uragaan': 'Uragaan',
  'Vaal Hazak': 'Vaal Hazak',
  'Velkhana': 'Velkhana',
  'Tobi-Kadachi Vípero': 'Viper Tobi-Kadachi',
  "Xeno'jiiva": "Xeno'jiiva",
  'Yian Garuga': 'Yian Garuga',
  'Zinogre': 'Zinogre',
  'Zorah Magdaros': 'Zorah Magdaros'
};

const enToPTMap = Object.entries(nomesPTtoEN).reduce((acc, [nomePT, nomeEN]) => {
  acc[nomeEN.toLowerCase()] = nomePT;
  return acc;
}, {});

// Estado global
let allMonsters = [];
let filteredMonsters = [];
let activeFilter = 'large';
let currentIndex = 0;
let monstersLoaded = false;

let isFlipping = false;
let flipFallbackTimer = null;
let finishCurrentFlip = null;
let activeSuggestionIndex = -1;

// Utilitários
function normalizeText(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getPTName(monster) {
  return enToPTMap[monster.name.toLowerCase()] || monster.name;
}

function getSpeciesPT(monster) {
  const key = (monster.species || 'unknown').toLowerCase();
  return speciesTranslation[key] || monster.species || 'Desconhecido';
}

function getMonsterImageFileName(monsterName) {
  const override = imageFileOverrides[monsterName.toLowerCase()];
  if (override) return override;

  const safeName = monsterName
    .replace(/\s+/g, '_')
    .replace(/'/g, '')
    .replace(/-+/g, '-')
    .replace(/[^\w\-]/g, '');
  return `./images/monstros/MHWI-${safeName}_Icon.png`;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =========================================================
// Renderização das páginas (Esquerda e Direita)
// =========================================================
function renderLeftPageInto(containerEl, monster, index, total) {
  const nomePT = getPTName(monster);
  const especiePT = getSpeciesPT(monster);
  const sizeLabel = monster.type === 'small' ? 'Monstro Pequeno' : 'Monstro Grande';
  const indexStr = `#${String(index + 1).padStart(2, '0')}`;
  const imgSrc = getMonsterImageFileName(monster.name);
  const description = monster.description || 'Nenhuma anotação de campo registrada para este monstro.';

  containerEl.innerHTML = `
    <div class="page-content">
      <div class="page-meta">
        <span class="monstro_index">${indexStr}</span>
        <span class="monstro_size_badge">${escapeHTML(sizeLabel)}</span>
      </div>

      <div class="monstro_emblem">
        <img
          class="monstro_img"
          src="${escapeHTML(imgSrc)}"
          alt="${escapeHTML(nomePT)}"
          onerror="this.onerror=null; this.src='./images/interrogacao.png';"
        />
      </div>

      <div class="monstro_data">
        <h2 class="monstro_name">${escapeHTML(nomePT)}</h2>
        <span class="monstro_type">${escapeHTML(especiePT)}</span>
      </div>

      <div class="ornament-divider" aria-hidden="true">
        <span></span><em>❖</em><span></span>
      </div>

      <div class="monstro_description_wrap">
        <p class="monstro_description">${escapeHTML(description)}</p>
      </div>
    </div>

    <footer class="page-footer page-footer--left">
      <button type="button" class="nav-btn btn_prev" aria-label="Monstro anterior">
        <span class="nav-arrow">←</span>
        <span>Anterior</span>
      </button>
      <span class="page-num page-num--left">Pág. ${index * 2 + 1}</span>
    </footer>
  `;
}

function buildElementsHTML(elements) {
  if (!Array.isArray(elements) || elements.length === 0) {
    return '<span class="empty-note">Nenhum elemento registrado</span>';
  }

  return elements
    .map((el) => {
      const key = typeof el === 'string' ? el.toLowerCase() : '';
      const icon = elementIcons[key];
      const label = elementTranslation[key] || el;
      const iconTag = icon ? `<img src="${icon}" alt="${escapeHTML(label)}" />` : '';
      return `<span class="stat_badge" title="${escapeHTML(label)}">${iconTag}<span>${escapeHTML(label)}</span></span>`;
    })
    .join('');
}

function buildWeaknessesHTML(weaknesses) {
  if (!Array.isArray(weaknesses) || weaknesses.length === 0) {
    return '<span class="empty-note">Nenhuma fraqueza catalogada</span>';
  }

  // Agrupa/ordena por maior quantidade de estrelas primeiro
  const sorted = [...weaknesses].sort((a, b) => (b.stars || 0) - (a.stars || 0));

  return sorted
    .map((w) => {
      const key = typeof w.element === 'string' ? w.element.toLowerCase() : '';
      const icon = elementIcons[key];
      const label = elementTranslation[key] || w.element || 'Fraqueza';
      const starsCount = Math.max(0, Math.min(3, Number(w.stars) || 0));
      const starsFilled = '★'.repeat(starsCount);
      const starsEmpty = '☆'.repeat(Math.max(0, 3 - starsCount));
      const highClass = starsCount >= 3 ? ' weakness-card--high' : '';
      const conditionTitle = w.condition ? ` (${w.condition})` : '';
      const iconTag = icon ? `<img src="${icon}" alt="${escapeHTML(label)}" />` : '';

      return `
        <div class="weakness-card${highClass}" title="${escapeHTML(label + conditionTitle)} — ${starsCount} estrela(s)">
          <div class="weakness-left">
            ${iconTag}
            <span class="weakness-name">${escapeHTML(label)}</span>
          </div>
          <span class="weakness-stars" aria-label="${starsCount} de 3 estrelas">${starsFilled}${starsEmpty}</span>
        </div>
      `;
    })
    .join('');
}

function buildResistancesHTML(resistances) {
  if (!Array.isArray(resistances) || resistances.length === 0) {
    return '<span class="empty-note">Nenhuma resistência conhecida</span>';
  }

  return resistances
    .map((r) => {
      const key = typeof r.element === 'string' ? r.element.toLowerCase() : '';
      const icon = elementIcons[key];
      const label = elementTranslation[key] || r.element || 'Resistência';
      const iconTag = icon ? `<img src="${icon}" alt="${escapeHTML(label)}" />` : '';
      return `<span class="stat_badge" title="${escapeHTML(label)}">${iconTag}<span>${escapeHTML(label)}</span></span>`;
    })
    .join('');
}

function buildHabitatsHTML(locations) {
  if (!Array.isArray(locations) || locations.length === 0) {
    return '<span class="empty-note">Habitat desconhecido</span>';
  }

  return locations
    .map((loc) => `<span class="habitat-chip">${escapeHTML(loc.name)}</span>`)
    .join('');
}

function renderRightPageInto(containerEl, monster, index, total) {
  containerEl.innerHTML = `
    <div class="page-content">
      <div class="page-heading">
        <span>Notas de Campo &amp; Combate</span>
      </div>

      <div class="monstro_info visible">
        <div class="info-section">
          <h3 class="info-label">Elementos</h3>
          <div class="monstro_elementos info-badges">
            ${buildElementsHTML(monster.elements)}
          </div>
        </div>

        <div class="info-section">
          <h3 class="info-label">Fraquezas</h3>
          <div class="monstro_fraquezas weakness-grid">
            ${buildWeaknessesHTML(monster.weaknesses)}
          </div>
        </div>

        <div class="info-section">
          <h3 class="info-label">Resistências</h3>
          <div class="monstro_resistencias info-badges">
            ${buildResistancesHTML(monster.resistances)}
          </div>
        </div>

        <div class="info-section">
          <h3 class="info-label">Habitats</h3>
          <div class="monstro_habitats habitat-list">
            ${buildHabitatsHTML(monster.locations)}
          </div>
        </div>
      </div>
    </div>

    <footer class="page-footer page-footer--right">
      <span class="page-num page-num--right">${index + 1} / ${total}</span>
      <button type="button" class="nav-btn btn_next" aria-label="Próximo monstro">
        <span>Próximo</span>
        <span class="nav-arrow">→</span>
      </button>
    </footer>
  `;
}

function renderInstant(index) {
  if (!filteredMonsters.length) return;
  currentIndex = (index + filteredMonsters.length) % filteredMonsters.length;
  const monster = filteredMonsters[currentIndex];
  renderLeftPageInto(pageLeftEl, monster, currentIndex, filteredMonsters.length);
  renderRightPageInto(pageRightEl, monster, currentIndex, filteredMonsters.length);
}

// =========================================================
// Animação 3D de Passar a Página
// =========================================================
function isMobileLayout() {
  return window.matchMedia('(max-width: 720px)').matches;
}

function turnPageTo(targetIndex, direction = 'next') {
  if (!monstersLoaded || !filteredMonsters.length) return;

  const normalizedTarget = (targetIndex + filteredMonsters.length) % filteredMonsters.length;
  if (normalizedTarget === currentIndex && !isFlipping) return;

  // Se houver uma virada em andamento, finaliza imediatamente para manter responsividade
  if (isFlipping && typeof finishCurrentFlip === 'function') {
    finishCurrentFlip();
  }

  // Fallback suave para mobile (layout vertical)
  if (isMobileLayout()) {
    renderInstant(normalizedTarget);
    bookEl.classList.remove('mobile-turn-next', 'mobile-turn-prev');
    void bookEl.offsetWidth;
    bookEl.classList.add(direction === 'next' ? 'mobile-turn-next' : 'mobile-turn-prev');
    return;
  }

  const nextMonster = filteredMonsters[normalizedTarget];
  const total = filteredMonsters.length;
  isFlipping = true;

  // Reseta estado da folha 3D
  pageFlipper.classList.remove('flip-next', 'flip-prev');
  flipFrontContent.innerHTML = '';
  flipBackContent.innerHTML = '';

  if (direction === 'next') {
    // 1. Frente da folha recebe o conteúdo atual da página direita
    flipFrontContent.innerHTML = pageRightEl.innerHTML;
    // 2. Verso da folha recebe a página esquerda do próximo monstro
    renderLeftPageInto(flipBackContent, nextMonster, normalizedTarget, total);
    // 3. Página direita real já revela o próximo monstro por baixo
    renderRightPageInto(pageRightEl, nextMonster, normalizedTarget, total);
    // 4. Força reflow e inicia animação 3D
    void pageFlipper.offsetWidth;
    pageFlipper.classList.add('flip-next');
  } else {
    // 1. Frente da folha recebe o conteúdo atual da página esquerda
    flipFrontContent.innerHTML = pageLeftEl.innerHTML;
    // 2. Verso da folha recebe a página direita do monstro anterior
    renderRightPageInto(flipBackContent, nextMonster, normalizedTarget, total);
    // 3. Página esquerda real já revela o monstro anterior por baixo
    renderLeftPageInto(pageLeftEl, nextMonster, normalizedTarget, total);
    // 4. Força reflow e inicia animação 3D
    void pageFlipper.offsetWidth;
    pageFlipper.classList.add('flip-prev');
  }

  currentIndex = normalizedTarget;

  const completeFlip = () => {
    if (!isFlipping) return;
    isFlipping = false;
    clearTimeout(flipFallbackTimer);
    pageFlipper.removeEventListener('animationend', onAnimEnd);

    // Garante que ambas as páginas reais reflitam o monstro atual
    if (direction === 'next') {
      renderLeftPageInto(pageLeftEl, nextMonster, normalizedTarget, total);
    } else {
      renderRightPageInto(pageRightEl, nextMonster, normalizedTarget, total);
    }

    pageFlipper.classList.remove('flip-next', 'flip-prev');
    flipFrontContent.innerHTML = '';
    flipBackContent.innerHTML = '';
    finishCurrentFlip = null;
  };

  const onAnimEnd = (e) => {
    if (e.target === pageFlipper) {
      completeFlip();
    }
  };

  finishCurrentFlip = completeFlip;
  pageFlipper.addEventListener('animationend', onAnimEnd);
  flipFallbackTimer = setTimeout(completeFlip, 760);
}

// =========================================================
// Filtro e Navegação
// =========================================================
function applyFilter(filter, preferredMonsterName = null) {
  activeFilter = filter;
  filterBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  const currentMonsterName =
    preferredMonsterName || filteredMonsters[currentIndex]?.name || 'Rathalos';

  filteredMonsters =
    filter === 'large'
      ? allMonsters.filter((m) => m.type === 'large')
      : [...allMonsters];

  let nextIdx = filteredMonsters.findIndex(
    (m) => m.name.toLowerCase() === currentMonsterName.toLowerCase()
  );
  if (nextIdx === -1) {
    nextIdx = filteredMonsters.findIndex((m) => m.name.toLowerCase() === 'rathalos');
  }
  if (nextIdx === -1) nextIdx = 0;

  renderInstant(nextIdx);
}

// Delegação de clique nos botões Anterior / Próximo (funciona mesmo após re-render)
bookEl.addEventListener('click', (e) => {
  if (e.target.closest('.btn_prev')) {
    turnPageTo(currentIndex - 1, 'prev');
  } else if (e.target.closest('.btn_next')) {
    turnPageTo(currentIndex + 1, 'next');
  }
});

// Navegação pelo teclado (Setas Esquerda/Direita)
document.addEventListener('keydown', (e) => {
  if (document.activeElement === inputMonstro) return;
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    turnPageTo(currentIndex + 1, 'next');
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    turnPageTo(currentIndex - 1, 'prev');
  }
});

// Botões de filtro
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!monstersLoaded || btn.dataset.filter === activeFilter) return;
    if (isFlipping && typeof finishCurrentFlip === 'function') finishCurrentFlip();
    applyFilter(btn.dataset.filter);
  });
});

// =========================================================
// Busca com Autocomplete Inteligente
// =========================================================
function findMatchingMonsters(query) {
  const q = normalizeText(query);
  if (!q) return [];

  return allMonsters
    .map((monster) => {
      const pt = getPTName(monster);
      const ptNorm = normalizeText(pt);
      const enNorm = normalizeText(monster.name);

      let score = 0;
      if (ptNorm === q || enNorm === q) score = 3;
      else if (ptNorm.startsWith(q) || enNorm.startsWith(q)) score = 2;
      else if (ptNorm.includes(q) || enNorm.includes(q)) score = 1;

      return { monster, pt, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.pt.localeCompare(b.pt))
    .slice(0, 8);
}

function hideSuggestions() {
  suggestionsList.hidden = true;
  suggestionsList.innerHTML = '';
  activeSuggestionIndex = -1;
}

function goToMonster(monster) {
  hideSuggestions();
  inputMonstro.value = getPTName(monster);
  inputMonstro.blur();

  // Se o monstro não estiver no filtro atual (ex: monstro pequeno no modo "Grandes"), muda para "Todos"
  let targetIdx = filteredMonsters.findIndex((m) => m.id === monster.id);
  if (targetIdx === -1) {
    applyFilter('all', monster.name);
    return;
  }

  if (targetIdx === currentIndex) return;
  const direction = targetIdx > currentIndex ? 'next' : 'prev';
  turnPageTo(targetIdx, direction);
}

function renderSuggestions(query) {
  const matches = findMatchingMonsters(query);
  activeSuggestionIndex = -1;

  if (!matches.length) {
    hideSuggestions();
    return;
  }

  suggestionsList.innerHTML = matches
    .map(
      ({ monster, pt }, i) => `
      <li class="suggestion-item" role="option" data-index="${i}" data-id="${monster.id}">
        <img
          class="suggestion-icon"
          src="${escapeHTML(getMonsterImageFileName(monster.name))}"
          alt=""
          onerror="this.onerror=null; this.src='./images/interrogacao.png';"
        />
        <div class="suggestion-text">
          <span class="suggestion-name">${escapeHTML(pt)}</span>
          <span class="suggestion-species">${escapeHTML(getSpeciesPT(monster))}</span>
        </div>
      </li>
    `
    )
    .join('');

  suggestionsList.hidden = false;
}

inputMonstro.addEventListener('input', () => {
  if (!monstersLoaded) return;
  renderSuggestions(inputMonstro.value);
});

inputMonstro.addEventListener('keydown', (e) => {
  const items = suggestionsList.querySelectorAll('.suggestion-item');
  if (suggestionsList.hidden || !items.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
    items.forEach((el, i) => el.classList.toggle('active', i === activeSuggestionIndex));
    items[activeSuggestionIndex].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle('active', i === activeSuggestionIndex));
    items[activeSuggestionIndex].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Escape') {
    hideSuggestions();
  } else if (e.key === 'Enter' && activeSuggestionIndex >= 0) {
    e.preventDefault();
    const id = Number(items[activeSuggestionIndex].dataset.id);
    const monster = allMonsters.find((m) => m.id === id);
    if (monster) goToMonster(monster);
  }
});

suggestionsList.addEventListener('mousedown', (e) => {
  const item = e.target.closest('.suggestion-item');
  if (!item) return;
  e.preventDefault();
  const id = Number(item.dataset.id);
  const monster = allMonsters.find((m) => m.id === id);
  if (monster) goToMonster(monster);
});

formSearch.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!monstersLoaded) return;

  const matches = findMatchingMonsters(inputMonstro.value);
  if (matches.length > 0) {
    goToMonster(matches[0].monster);
  }
});

document.addEventListener('click', (e) => {
  if (!formSearch.contains(e.target)) {
    hideSuggestions();
  }
});

// =========================================================
// Inicialização
// =========================================================
const fetchAllMonsters = async () => {
  try {
    const response = await fetch('./data/monsters.json');
    allMonsters = await response.json();
    monstersLoaded = true;
    applyFilter('large', 'Rathalos');
  } catch (err) {
    console.error('Erro ao carregar monstros:', err);
    pageLeftEl.querySelector('.monstro_name').textContent = 'Erro ao carregar bestiário';
    pageLeftEl.querySelector('.monstro_description').textContent =
      'Não foi possível carregar os dados dos monstros. Abra o projeto através de um servidor local.';
  }
};

fetchAllMonsters();
