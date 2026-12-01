// DOM References
const tabButtons = document.querySelectorAll('.tab-button');
const sectionPanels = document.querySelectorAll('.section-panel');
const toastEl = document.getElementById('toast');

// Role Elements
const roleSelect = document.getElementById('roleSelect');
const roleOutput = document.getElementById('roleOutput');

// Character Builder Elements
const activeCharSelect = document.getElementById('activeCharSelect');
const passive1Select = document.getElementById('passive1Select');
const passive2Select = document.getElementById('passive2Select');
const passive3Select = document.getElementById('passive3Select');
const skillOutput = document.getElementById('skillOutput');
const presetButtons = document.querySelectorAll('[data-preset]');

// Weapon Elements
const weaponASelect = document.getElementById('weaponASelect');
const weaponBSelect = document.getElementById('weaponBSelect');
const weaponOutput = document.getElementById('weaponOutput');
const weaponLibraryOutput = document.getElementById('weaponLibraryOutput');
const weaponSearchInput = document.getElementById('weaponSearchInput');
const categoryPills = document.querySelectorAll('#categoryFilterPills .chip-btn');

// Sensitivity Elements
const deviceSelect = document.getElementById('deviceSelect');
const dragStyleSelect = document.getElementById('dragStyleSelect');
const styleRange = document.getElementById('styleRange');
const rangeValueBadge = document.getElementById('rangeValueBadge');
const sensVisualGrid = document.getElementById('sensVisualGrid');
const sensitivityOutput = document.getElementById('sensitivityOutput');
const copyButton = document.getElementById('copyButton');
const resetSensButton = document.getElementById('resetSensButton');

// Reflex Drill Elements
const startDrillBtn = document.getElementById('startDrillBtn');
const drillOverlay = document.getElementById('drillOverlay');
const drillTarget = document.getElementById('drillTarget');
const drillArena = document.getElementById('drillArena');
const drillTimeEl = document.getElementById('drillTime');
const drillHitsEl = document.getElementById('drillHits');
const drillReactionEl = document.getElementById('drillReaction');
const drillBestEl = document.getElementById('drillBest');

// Notification Toast
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// Navigation
function switchTab(sectionId) {
  sectionPanels.forEach((panel) => panel.classList.remove('active'));
  tabButtons.forEach((btn) => btn.classList.remove('active'));

  const targetSection = document.getElementById(sectionId);
  const targetButton = document.querySelector(`[data-section="${sectionId}"]`);

  if (targetSection) targetSection.classList.add('active');
  if (targetButton) {
    targetButton.classList.add('active');
    targetButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => switchTab(button.dataset.section));
});

// 1. ROLE DATA & RENDER
const roles = {
  rusher: {
    title: 'Rusher (Entry Fragger)',
    loadout: 'Shotgun / SMG + Gloo Walls',
    pet: 'Rocky or Falco',
    summary: 'Break enemy formations first, create space for your squad, and win close-quarters 1v1 duels.',
    drills: [
      'Practice jump-shot + instant crouch Gloo Wall placement in Training Grounds.',
      'Never push straight down open sightlines—use off-angles and flashbangs/grenades first.',
      'Keep movement unpredictable with quick weapon-switch cancels between shotgun shots.'
    ]
  },
  attacker: {
    title: 'Attacker (Mid-Range Flanker)',
    loadout: 'High-Damage AR + Fast SMG',
    pet: 'Beaston or Panda',
    summary: 'Apply constant mid-range pressure, punish rotating squads, and pinch enemies engaged with your Rusher.',
    drills: [
      'Master 3-to-5 bullet burst drag-headshots with Woodpecker, AK, or SCAR.',
      'Hold wide flank angles so enemies cannot hide behind a single Gloo Wall.',
      'Carry extra grenades and Beaston pet to flush campers out of cover.'
    ]
  },
  sniper: {
    title: 'Sniper (Long-Range Pick)',
    loadout: 'AWM / M82B + Desert Eagle / MP40',
    pet: 'Moco + Falco',
    summary: 'Open fights with an instant knock from elevation and break enemy Gloo Walls with anti-materiel fire.',
    drills: [
      'Practice quick-scope switching (Fire -> Weapon Switch -> Scope) to remove bolt delay.',
      'Relocate immediately after two shots so enemy flankers cannot pinpoint your rooftop.',
      'Pair M82B with Moco to tag enemies through Gloo Walls and finish them behind cover.'
    ]
  },
  support: {
    title: 'Support (Medic & Utility)',
    loadout: 'Versatile AR + Sniper / Marksman',
    pet: 'Otho or Cactus',
    summary: 'Keep teammates alive during chaotic zone closures, secure fast revives, and manage squad economy.',
    drills: [
      'Position 10–15 meters behind your entry fragger to cover their trade immediately.',
      'Drop Dimitri’s Healing Heartbeat behind double Gloo Walls before starting a revive.',
      'Track zone timers early and call safe rotation paths before the shrink starts.'
    ]
  },
  defender: {
    title: 'Defender (Anchor / Zone Hold)',
    loadout: 'LMG / Stable AR + Close-Range SMG',
    pet: 'Yeti or Dreki',
    summary: 'Lock down buildings, hold power positions inside the final circle, and punish greedy pushes.',
    drills: [
      'Pre-aim doorways and staircases at head height before enemies breach.',
      'Save Gloo Walls and smoke grenades specifically for the final two shrinking zones.',
      'Communicate enemy flank footsteps early so teammates do not get backstabbed.'
    ]
  }
};

function renderRole() {
  const role = roles[roleSelect.value];
  roleOutput.innerHTML = `
    <h3>${role.title}</h3>
    <div class="tag-row">
      <span class="meta-tag"><i class="bx bx-crosshair"></i> ${role.loadout}</span>
      <span class="meta-tag"><i class="bx bxs-dog"></i> Best Pet: ${role.pet}</span>
    </div>
    <p>${role.summary}</p>
    <h4>Key Improvement Drills</h4>
    <ul class="checklist">
      ${role.drills.map((d) => `<li><i class="bx bx-check-circle"></i><span>${d}</span></li>`).join('')}
    </ul>
  `;
}

// 2. ACCURATE FREE FIRE CHARACTERS (1 ACTIVE + 3 PASSIVE)
const activeCharacters = {
  alok: { name: 'DJ Alok', skill: 'Drop the Beat', desc: 'Creates a 5m aura increasing movement speed by 15% and restoring HP/s.' },
  tatsuya: { name: 'Tatsuya', skill: 'Rebel Rush', desc: 'Dashes forward at rapid speed (up to 2 charges) for aggressive entry or escape.' },
  k: { name: 'K (Captain Booyah)', skill: 'Master of All', desc: 'Boosts max EP and switches between Jiu-Jitsu (faster EP conversion) and Psychology (EP recovery).' },
  skyler: { name: 'Skyler', skill: 'Riptide Rhythm', desc: 'Unleashes a sonic wave that damages Gloo Walls in front and restores HP when deploying walls.' },
  wukong: { name: 'Wukong', skill: 'Camouflage', desc: 'Transforms into a bush with reduced hit-box; cooldown resets upon knocking an enemy.' },
  dimitri: { name: 'Dimitri', skill: 'Healing Heartbeat', desc: 'Creates a healing zone where downed teammates can self-recover and get back up.' },
  chrono: { name: 'Chrono', skill: 'Time Turner', desc: 'Deploys an impenetrable force field blocking 800 damage from outside fire.' },
  orion: { name: 'Orion', skill: 'Crimson Crush', desc: 'Replaces EP with Crimson Energy to become temporarily invulnerable while draining nearby enemy HP.' }
};

const passiveCharacters = {
  kelly: { name: 'Kelly (Awakened)', skill: 'Dash / Deadly Velocity', desc: 'Increases sprinting speed by 6% and boosts first-shot damage after sprinting.' },
  hayato: { name: 'Hayato (Awakened)', skill: 'Bushido / Art of Blades', desc: 'Increases armor penetration as your max HP drops and reduces frontal damage.' },
  moco: { name: 'Moco (Awakened)', skill: 'Hacker’s Eye', desc: 'Tags shot enemies for several seconds, sharing their exact location with your squad.' },
  jota: { name: 'Jota', skill: 'Sustained Raids', desc: 'Hitting enemies recovers HP, and knocking down an enemy restores 20% max HP.' },
  maxim: { name: 'Maxim', skill: 'Gluttony', desc: 'Speeds up eating mushrooms and using Med Kits significantly during intense fights.' },
  andrew: { name: 'Andrew (Awakened)', skill: 'Armor Specialist', desc: 'Reduces vest durability loss and boosts squad damage reduction.' },
  laura: { name: 'Laura', skill: 'Sharp Shooter', desc: 'Increases accuracy by up to 50% when scoped in—essential for ARs and Snipers.' },
  rafael: { name: 'Rafael', skill: 'Dead Silent', desc: 'Silences Snipers and Marksman Rifles and makes downed enemies bleed out much faster.' },
  caroline: { name: 'Caroline', skill: 'Agility', desc: 'Increases movement speed by up to 13% when holding a shotgun.' },
  luqueta: { name: 'Luqueta', skill: 'Hat Trick', desc: 'Every elimination increases max HP up to 250 HP total for the rest of the match.' }
};

const comboPresets = {
  'cs-rush': { active: 'tatsuya', p1: 'kelly', p2: 'hayato', p3: 'jota', note: 'Maximum close-range aggression: dash in with Tatsuya, shred vests with Hayato, and heal on knocks with Jota.' },
  'br-rank': { active: 'k', p1: 'luqueta', p2: 'maxim', p3: 'andrew', note: 'Built for late-game survival: 250 max HP from Luqueta, infinite EP sustain from K, and fast medkits.' },
  'one-tap': { active: 'skyler', p1: 'laura', p2: 'rafael', p3: 'moco', note: 'Lethal precision: break cover with Skyler, land scoped headshots with Laura, and prevent revives with Rafael.' },
  'squad-medic': { active: 'dimitri', p1: 'maxim', p2: 'andrew', p3: 'moco', note: 'Clutch team anchor: pop Dimitri for hands-free revives while feeding enemy intel with Moco.' }
};

function populateCharacterSelects() {
  activeCharSelect.innerHTML = Object.entries(activeCharacters)
    .map(([key, c]) => `<option value="${key}">${c.name} — ${c.skill}</option>`).join('');

  const passiveOptions = Object.entries(passiveCharacters)
    .map(([key, c]) => `<option value="${key}">${c.name} — ${c.skill}</option>`).join('');

  [passive1Select, passive2Select, passive3Select].forEach((sel) => {
    sel.innerHTML = passiveOptions;
  });

  passive1Select.value = 'kelly';
  passive2Select.value = 'hayato';
  passive3Select.value = 'jota';
}

function renderCharacterCombo(customNote = '') {
  const active = activeCharacters[activeCharSelect.value];
  const passives = [passive1Select.value, passive2Select.value, passive3Select.value];
  const uniqueCount = new Set(passives).size;

  const warningHtml = uniqueCount < 3
    ? `<p style="color:#ffb84d;font-weight:600;margin-top:0;"><i class="bx bx-error"></i> Duplicate passive detected — Free Fire requires 3 unique passive skills.</p>`
    : '';

  const pCards = passives.map((key, idx) => {
    const c = passiveCharacters[key];
    return `
      <div class="slot-card">
        <span class="slot-badge">Passive ${idx + 1}</span>
        <strong>${c.name}</strong>
        <p>${c.desc}</p>
      </div>
    `;
  }).join('');

  skillOutput.innerHTML = `
    ${warningHtml}
    <h3>Active Loadout Synergy</h3>
    ${customNote ? `<p>${customNote}</p>` : ''}
    <div class="combo-grid">
      <div class="slot-card active-slot">
        <span class="slot-badge"><i class="bx bxs-zap"></i> Active Skill</span>
        <strong>${active.name} (${active.skill})</strong>
        <p>${active.desc}</p>
      </div>
      ${pCards}
    </div>
  `;
}

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = comboPresets[btn.dataset.preset];
    if (!preset) return;
    activeCharSelect.value = preset.active;
    passive1Select.value = preset.p1;
    passive2Select.value = preset.p2;
    passive3Select.value = preset.p3;
    renderCharacterCombo(preset.note);
    showToast(`Applied "${btn.textContent}" preset`);
  });
});

// 3. WEAPON DATA, COMPARATOR & ARMORY
const weaponGroups = {
  smgs: [
    { key: 'mp40', label: 'MP40', category: 'SMGs', damage: 48, range: 22, fireRate: 88, accuracy: 45, note: 'Unmatched close-range fire rate for instant burst kills.' },
    { key: 'ump', label: 'UMP', category: 'SMGs', damage: 50, range: 42, fireRate: 76, accuracy: 62, note: 'High armor penetration and reliable mid-close control.' },
    { key: 'mp5', label: 'MP5-III', category: 'SMGs', damage: 48, range: 41, fireRate: 78, accuracy: 64, note: 'Upgradable chip SMG with laser-like stability.' },
    { key: 'p90', label: 'P90', category: 'SMGs', damage: 49, range: 36, fireRate: 82, accuracy: 54, note: '50-round magazine ideal for squad suppression.' }
  ],
  shotguns: [
    { key: 'm1887', label: 'M1887', category: 'Shotguns', damage: 100, range: 21, fireRate: 42, accuracy: 50, note: 'Two-shot king for one-tap drag headshots.' },
    { key: 'm1014', label: 'M1014-III', category: 'Shotguns', damage: 94, range: 16, fireRate: 45, accuracy: 38, note: 'Devastating point-blank spread with 6-shell capacity.' },
    { key: 'mag7', label: 'MAG-7', category: 'Shotguns', damage: 89, range: 18, fireRate: 56, accuracy: 44, note: 'Fast-firing semi-auto shotgun forgiving missed shots.' }
  ],
  rifles: [
    { key: 'ak', label: 'AK47', category: 'ARs', damage: 61, range: 72, fireRate: 56, accuracy: 52, note: 'Heavy damage per bullet; deadly when burst-fired.' },
    { key: 'scar', label: 'SCAR-III', category: 'ARs', damage: 54, range: 68, fireRate: 64, accuracy: 66, note: 'Smooth recoil pattern suited for beginners and pros alike.' },
    { key: 'm4a1', label: 'M4A1-III', category: 'ARs', damage: 55, range: 77, fireRate: 62, accuracy: 70, note: 'Long-range beam rifle once upgraded with chips.' },
    { key: 'groza', label: 'Groza', category: 'ARs', damage: 61, range: 77, fireRate: 58, accuracy: 68, note: 'Airdrop powerhouse combining high damage and stability.' }
  ],
  marksman: [
    { key: 'woodpecker', label: 'Woodpecker', category: 'Marksman', damage: 85, range: 76, fireRate: 45, accuracy: 82, note: 'Premier one-tap marksman rifle with huge armor piercing.' },
    { key: 'ac80', label: 'AC80', category: 'Marksman', damage: 78, range: 78, fireRate: 44, accuracy: 80, note: 'Deals bonus damage on consecutive hits to the same target.' },
    { key: 'sks', label: 'SKS', category: 'Marksman', damage: 82, range: 82, fireRate: 42, accuracy: 76, note: 'Classic semi-auto precision rifle with built-in scope.' }
  ],
  snipers: [
    { key: 'awm', label: 'AWM', category: 'Snipers', damage: 95, range: 91, fireRate: 27, accuracy: 95, note: 'Iconic bolt-action sniper capable of instant headshot knocks.' },
    { key: 'm82b', label: 'M82B', category: 'Snipers', damage: 92, range: 88, fireRate: 28, accuracy: 92, note: 'Pierces through Gloo Walls to hit enemies hiding behind cover.' }
  ],
  pistols: [
    { key: 'deserteagle', label: 'Desert Eagle', category: 'Pistols', damage: 90, range: 60, fireRate: 35, accuracy: 68, note: 'Clash Squad Round 1 favorite for crisp one-tap headshots.' },
    { key: 'm500', label: 'M500', category: 'Pistols', damage: 67, range: 76, fireRate: 43, accuracy: 72, note: 'Built-in 2x scope makes it a pocket sniper early game.' }
  ]
};

const allWeaponsList = Object.values(weaponGroups).flat();
const weaponsMap = allWeaponsList.reduce((acc, w) => {
  acc[w.key] = w;
  return acc;
}, {});

function populateWeapons() {
  const optionsHtml = Object.entries(weaponGroups).map(([group, list]) => {
    const label = list[0].category;
    return `<optgroup label="${label}">${list.map((w) => `<option value="${w.key}">${w.label}</option>`).join('')}</optgroup>`;
  }).join('');

  weaponASelect.innerHTML = optionsHtml;
  weaponBSelect.innerHTML = optionsHtml;
  weaponASelect.value = 'mp40';
  weaponBSelect.value = 'm1887';
}

function renderWeaponComparison() {
  const a = weaponsMap[weaponASelect.value];
  const b = weaponsMap[weaponBSelect.value];

  if (a.key === b.key) {
    weaponOutput.innerHTML = `<p>Select two different weapons above to compare their stats head-to-head.</p>`;
    return;
  }

  const stats = [
    { label: 'Damage', valA: a.damage, valB: b.damage },
    { label: 'Fire Rate', valA: a.fireRate, valB: b.fireRate },
    { label: 'Range', valA: a.range, valB: b.range },
    { label: 'Accuracy', valA: a.accuracy, valB: b.accuracy }
  ];

  const barsHtml = stats.map((s) => {
    const winA = s.valA > s.valB ? 'stat-winner' : '';
    const winB = s.valB > s.valA ? 'stat-winner' : '';
    return `
      <div class="stat-row">
        <div class="stat-labels">
          <span class="${winA}">${s.valA}</span>
          <span>${s.label}</span>
          <span class="${winB}">${s.valB}</span>
        </div>
        <div class="dual-bar">
          <div class="bar-track left"><div class="bar-fill-a" style="width:${s.valA}%"></div></div>
          <div class="bar-track"><div class="bar-fill-b" style="width:${s.valB}%"></div></div>
        </div>
      </div>
    `;
  }).join('');

  weaponOutput.innerHTML = `
    <div class="compare-header">
      <div><strong>${a.label}</strong><div style="font-size:0.78rem;color:#9fb0db">${a.category}</div></div>
      <span class="vs-badge">VS</span>
      <div><strong>${b.label}</strong><div style="font-size:0.78rem;color:#9fb0db">${b.category}</div></div>
    </div>
    ${barsHtml}
    <div style="margin-top:16px;font-size:0.88rem;color:#cdd8ff;">
      <p style="margin:0 0 6px;"><strong>${a.label}:</strong> ${a.note}</p>
      <p style="margin:0;"><strong>${b.label}:</strong> ${b.note}</p>
    </div>
  `;
}

let activeCategory = 'all';
function renderWeaponLibrary() {
  const query = weaponSearchInput.value.trim().toLowerCase();
  const filtered = allWeaponsList.filter((w) => {
    const matchesCat = activeCategory === 'all' || weaponGroups[activeCategory]?.some((item) => item.key === w.key);
    const matchesSearch = w.label.toLowerCase().includes(query) || w.note.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (!filtered.length) {
    weaponLibraryOutput.innerHTML = `<p style="color:#9fb0db;">No weapons matched "${weaponSearchInput.value}".</p>`;
    return;
  }

  weaponLibraryOutput.innerHTML = filtered.map((w) => `
    <div class="weapon-card">
      <div>
        <div class="weapon-card-top">
          <h4>${w.label}</h4>
          <span class="class-badge">${w.category}</span>
        </div>
        <p style="font-size:0.84rem;color:#9fb0db;margin:8px 0;">${w.note}</p>
      </div>
      <div class="mini-stats">
        <span>DMG: ${w.damage}</span>
        <span>ROF: ${w.fireRate}</span>
        <span>RNG: ${w.range}</span>
      </div>
    </div>
  `).join('');
}

categoryPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    categoryPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.category;
    renderWeaponLibrary();
  });
});

weaponSearchInput.addEventListener('input', renderWeaponLibrary);

// 4. 200-MAX SENSITIVITY GENERATOR + LOCALSTORAGE
const devices = {
  itel: { label: 'Itel', multiplier: 1.04, fireBtn: '46%' },
  tecno: { label: 'Tecno', multiplier: 1.02, fireBtn: '48%' },
  infinix: { label: 'Infinix', multiplier: 1.02, fireBtn: '48%' },
  samsung: { label: 'Samsung', multiplier: 0.98, fireBtn: '50%' },
  xiaomi: { label: 'Xiaomi / Redmi', multiplier: 0.99, fireBtn: '47%' },
  oppo: { label: 'Oppo', multiplier: 1.00, fireBtn: '49%' },
  realme: { label: 'Realme', multiplier: 1.00, fireBtn: '48%' },
  vivo: { label: 'Vivo', multiplier: 1.00, fireBtn: '49%' },
  iphone: { label: 'iPhone / iOS', multiplier: 0.94, fireBtn: '52%' },
  tablet: { label: 'Tablet / iPad', multiplier: 0.90, fireBtn: '56%' },
  emulator: { label: 'PC Emulator', multiplier: 0.72, fireBtn: '35%' }
};

function getSpeedLabel(val) {
  if (val < 110) return 'Steady Control';
  if (val < 160) return 'Balanced Pro';
  return 'Fast Drag';
}

function renderSensitivity() {
  const device = devices[deviceSelect.value];
  const dragMode = dragStyleSelect.value;
  const base = Number(styleRange.value);
  const clamp = (n) => Math.max(20, Math.min(200, Math.round(n)));

  const modeBoost = dragMode === 'onetap' ? 1.05 : dragMode === 'spray' ? 0.92 : 1.0;
  const general = clamp(base * device.multiplier * modeBoost);
  const redDot = clamp(general * 0.95);
  const twoX = clamp(general * 0.88);
  const fourX = clamp(general * 0.78);
  const sniper = clamp(general * 0.62);
  const freeLook = clamp(general * 0.85);

  rangeValueBadge.textContent = `${base} • ${getSpeedLabel(base)}`;

  sensVisualGrid.innerHTML = `
    <div class="sens-tile"><span>General</span><strong>${general}</strong></div>
    <div class="sens-tile"><span>Red Dot</span><strong>${redDot}</strong></div>
    <div class="sens-tile"><span>2x Scope</span><strong>${twoX}</strong></div>
    <div class="sens-tile"><span>4x Scope</span><strong>${fourX}</strong></div>
    <div class="sens-tile"><span>Sniper Scope</span><strong>${sniper}</strong></div>
    <div class="sens-tile"><span>Free Look</span><strong>${freeLook}</strong></div>
  `;

  sensitivityOutput.value = [
    `=== FF TACTICAL LAB (200 MAX) ===`,
    `Device: ${device.label} | Mode: ${dragStyleSelect.options[dragStyleSelect.selectedIndex].text}`,
    `General:      ${general}`,
    `Red Dot:      ${redDot}`,
    `2x Scope:     ${twoX}`,
    `4x Scope:     ${fourX}`,
    `Sniper Scope: ${sniper}`,
    `Free Look:    ${freeLook}`,
    `Recommended Fire Button Size: ${device.fireBtn}`
  ].join('\n');

  localStorage.setItem('ff_sens_prefs', JSON.stringify({
    device: deviceSelect.value,
    mode: dragStyleSelect.value,
    range: base
  }));
}

function loadSavedSensitivity() {
  try {
    const saved = JSON.parse(localStorage.getItem('ff_sens_prefs'));
    if (saved) {
      if (devices[saved.device]) deviceSelect.value = saved.device;
      if (saved.mode) dragStyleSelect.value = saved.mode;
      if (saved.range) styleRange.value = saved.range;
    }
  } catch (_) {}
}

copyButton.addEventListener('click', () => {
  navigator.clipboard.writeText(sensitivityOutput.value).then(() => {
    showToast('Sensitivity preset copied to clipboard!');
  });
});

resetSensButton.addEventListener('click', () => {
  deviceSelect.value = 'itel';
  dragStyleSelect.value = 'onetap';
  styleRange.value = 155;
  renderSensitivity();
  showToast('Reset to default 200-scale preset');
});

// 5. REFLEX & REACTION DRILL
let drillRunning = false;
let drillTimerId = null;
let timeLeft = 20;
let hits = 0;
let spawnTime = 0;
let reactionTimes = [];
let bestScore = Number(localStorage.getItem('ff_drill_best') || 0);
drillBestEl.textContent = bestScore;

function spawnTarget() {
  const padding = 36;
  const maxX = drillArena.clientWidth - padding;
  const maxY = drillArena.clientHeight - padding;
  const x = Math.floor(Math.random() * (maxX - padding)) + padding;
  const y = Math.floor(Math.random() * (maxY - padding)) + padding;

  drillTarget.style.left = `${x}px`;
  drillTarget.style.top = `${y}px`;
  drillTarget.classList.add('visible');
  spawnTime = performance.now();
}

function endDrill() {
  drillRunning = false;
  clearInterval(drillTimerId);
  drillTarget.classList.remove('visible');

  if (hits > bestScore) {
    bestScore = hits;
    localStorage.setItem('ff_drill_best', bestScore);
    drillBestEl.textContent = bestScore;
  }

  const avg = reactionTimes.length
    ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
    : 0;

  drillOverlay.innerHTML = `
    <p><strong>Drill Complete!</strong> You hit <strong>${hits}</strong> targets${avg ? ` (${avg} ms avg)` : ''}.</p>
    <button id="restartDrillBtn" class="button"><i class="bx bx-refresh"></i> Play Again</button>
  `;
  drillOverlay.classList.remove('hidden');
  document.getElementById('restartDrillBtn').addEventListener('click', startDrill);
}

function startDrill() {
  drillRunning = true;
  timeLeft = 20;
  hits = 0;
  reactionTimes = [];
  drillTimeEl.textContent = '20s';
  drillHitsEl.textContent = '0';
  drillReactionEl.textContent = '-- ms';
  drillOverlay.classList.add('hidden');

  spawnTarget();
  drillTimerId = setInterval(() => {
    timeLeft -= 1;
    drillTimeEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) endDrill();
  }, 1000);
}

drillTarget.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (!drillRunning) return;
  const rt = Math.round(performance.now() - spawnTime);
  reactionTimes.push(rt);
  hits += 1;
  drillHitsEl.textContent = hits;
  const avg = Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length);
  drillReactionEl.textContent = `${avg} ms`;
  spawnTarget();
});

startDrillBtn.addEventListener('click', startDrill);

// Event Listeners
roleSelect.addEventListener('change', renderRole);
[activeCharSelect, passive1Select, passive2Select, passive3Select].forEach((el) => {
  el.addEventListener('change', () => renderCharacterCombo());
});
weaponASelect.addEventListener('change', renderWeaponComparison);
weaponBSelect.addEventListener('change', renderWeaponComparison);
deviceSelect.addEventListener('change', renderSensitivity);
dragStyleSelect.addEventListener('change', renderSensitivity);
styleRange.addEventListener('input', renderSensitivity);

// Boot
populateCharacterSelects();
populateWeapons();
loadSavedSensitivity();
renderRole();
renderCharacterCombo();
renderWeaponComparison();
renderWeaponLibrary();
renderSensitivity();