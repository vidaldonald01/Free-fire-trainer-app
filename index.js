// DOM Elements
const tabButtons = document.querySelectorAll('.tab-button');
const sectionPanels = document.querySelectorAll('.section-panel');

// Role and character selectors
const roleSelect = document.getElementById('roleSelect');
const roleOutput = document.getElementById('roleOutput');
const characterSelect = document.getElementById('characterSelect');
const skillStyleSelect = document.getElementById('skillStyleSelect');
const skillOutput = document.getElementById('skillOutput');

// Weapon selectors
const weaponASelect = document.getElementById('weaponASelect');
const weaponBSelect = document.getElementById('weaponBSelect');
const weaponOutput = document.getElementById('weaponOutput');
const weaponLibraryOutput = document.getElementById('weaponLibraryOutput');

// Sensitivity selectors
const deviceSelect = document.getElementById('deviceSelect');
const styleRange = document.getElementById('styleRange');
const sensitivityOutput = document.getElementById('sensitivityOutput');
const copyButton = document.getElementById('copyButton');

// Tab Navigation Logic
function switchTab(sectionId) {
  sectionPanels.forEach((panel) => panel.classList.remove('active'));
  tabButtons.forEach((btn) => btn.classList.remove('active'));

  const targetSection = document.getElementById(sectionId);
  const targetButton = document.querySelector(`[data-section="${sectionId}"]`);

  if (targetSection) {
    targetSection.classList.add('active');
  }
  if (targetButton) {
    targetButton.classList.add('active');
    targetButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const sectionId = button.getAttribute('data-section');
    switchTab(sectionId);
  });
});

// Data structures
const roles = {
  attacker: {
    title: 'Attacker',
    summary: 'Lead the fight and keep pressure on the enemy with fast entries.',
    improvement: [
      'Push with confidence but watch flanks and cover escape routes.',
      'Use hit-and-run tactics to force enemy repositioning.',
      'Keep your inventory stocked with mobility and damage items.'
    ]
  },
  defender: {
    title: 'Defender',
    summary: 'Hold key areas, support team defense, and punish enemy advances.',
    improvement: [
      'Secure high ground or chokepoints that funnel opponents.',
      'Communicate enemy movement and prepare counter-fire.',
      'Choose defensive gear that enhances cover play and resistance.'
    ]
  },
  support: {
    title: 'Support',
    summary: 'Keep teammates alive, control pace, and supply the team in fights.',
    improvement: [
      'Stay near teammates while keeping safe cover positions.',
      'Prioritize revival tools, healing, and utility items.',
      'Call out the best rotation path and heal timing in combat.'
    ]
  },
  sniper: {
    title: 'Sniper',
    summary: 'Create openings from long range and eliminate high-value targets.',
    improvement: [
      'Stay patient and strike when the enemy exposes themselves.',
      'Use elevation for sightline control and good hiding spots.',
      'Rotate after a kill to avoid becoming the immediate target.'
    ]
  },
  rush: {
    title: 'Rush',
    summary: 'Explode into battles quickly and overwhelm opponents with speed.',
    improvement: [
      'Choose fast weapons and close-range equipment.',
      'Time your entry on enemies who are distracted or grouped.',
      'Avoid getting trapped; always mark a retreat path.'
    ]
  }
};

const characters = {
  // Active Skill Characters
  alok: { label: 'Alok', type: 'Active', skill: 'Drop the Beat', skills: { aggressive: 'Rush fights with speed boost and healing.', balanced: 'Balance mobility and team support.', support: 'Keep team healed and protected.' }, combo: 'Alok + K for dual healing' },
  k: { label: 'K', type: 'Active', skill: 'Master and Apprentice', skills: { aggressive: 'Close-range burst with damage recovery.', balanced: 'Conservative mid-range play.', support: 'Crossfire backup for teammates.' }, combo: 'K + Alok for recovery' },
  shirou: { label: 'Shirou', type: 'Active', skill: 'Shadowclone', skills: { aggressive: 'Mirror enemies and burst them down.', balanced: 'Use clones for repositioning.', support: 'Block damage for teammates.' }, combo: 'Shirou + Chrono for utility' },
  skyler: { label: 'Skyler', type: 'Active', skill: 'Gloo Wall Bounce', skills: { aggressive: 'Blink through barriers and attack.', balanced: 'Use walls for cover and rotations.', support: 'Create safe zones for team.' }, combo: 'Skyler + Alok for zone control' },
  chrono: { label: 'Chrono', type: 'Active', skill: 'Time Capsule', skills: { aggressive: 'Push forward with damage immunity.', balanced: 'Escape danger while healing.', support: 'Protect downed teammates temporarily.' }, combo: 'Chrono + Wukong for aggression' },
  jota: { label: 'Jota', type: 'Active', skill: 'Sustained Damage', skills: { aggressive: 'Heal while damaging enemies heavily.', balanced: 'Mix offense and survival.', support: 'Self-heal while supporting fire.' }, combo: 'Jota + K for burst damage' },
  hayato: { label: 'Hayato', type: 'Active', skill: 'Evade', skills: { aggressive: 'Dodge and counter-attack swiftly.', balanced: 'Dodge key abilities.', support: 'Avoid damage for team survival.' }, combo: 'Hayato + Shirou for agility' },
  andrew: { label: 'Andrew', type: 'Active', skill: 'Adrenaline Rush', skills: { aggressive: 'Sprint speed boost for rushes.', balanced: 'Rotate faster between zones.', support: 'Lead team rotations safely.' }, combo: 'Andrew + Alok for mobility' },
  moco: { label: 'Moco', type: 'Active', skill: 'Hacker\'s Eye', skills: { aggressive: 'See and tag enemies through walls.', balanced: 'Track enemy positions.', support: 'Provide intel to team.' }, combo: 'Moco + any sniper' },
  wukong: { label: 'Wukong', type: 'Active', skill: 'Camouflage', skills: { aggressive: 'Turn invisible for surprise attacks.', balanced: 'Escape hairy situations.', support: 'Revive teammates unseen.' }, combo: 'Wukong + Skyler for escape' },
  fiamma: { label: 'Fiamma', type: 'Active', skill: 'Dash', skills: { aggressive: 'Dash forward and deal burst damage.', balanced: 'Quick repositioning.', support: 'Create distance from threats.' }, combo: 'Fiamma + K for offense' },
  dimitri: { label: 'Dimitri', type: 'Active', skill: 'Companion', skills: { aggressive: 'Summon drone for extra firepower.', balanced: 'Drone covers your position.', support: 'Drone watches team flanks.' }, combo: 'Dimitri + any support' },
  ling: { label: 'Ling', type: 'Active', skill: 'Wall Jump', skills: { aggressive: 'Wall jump for aerial angles.', balanced: 'Reach high ground quickly.', support: 'Escape to safe positions.' }, combo: 'Ling + Skyler for mobility' },
  kapella: { label: 'Kapella', type: 'Active', skill: 'Healing Aura', skills: { aggressive: 'Boost team damage while healing.', balanced: 'Maintain team health.', support: 'Pure support focused healing.' }, combo: 'Kapella + K for dual recovery' },
  
  // Support Skill Characters
  laura: { label: 'Laura', type: 'Support', skill: 'Intermediate Gliding', skills: { aggressive: 'Glide for positioning advantage.', balanced: 'Safe rotations with gliding.', support: 'Help downed teammates safely.' }, combo: 'Laura + Skyler for movement' },
  caroline: { label: 'Caroline', type: 'Support', skill: 'Gloo Grenade', skills: { aggressive: 'Block rushing enemies with gloo.', balanced: 'Create cover while moving.', support: 'Protect team with barriers.' }, combo: 'Caroline + Skyler for walls' },
  kelly: { label: 'Kelly', type: 'Support', skill: 'Dash', skills: { aggressive: 'Sprint faster into fights.', balanced: 'Quick rotations between zones.', support: 'Lead team to safety.' }, combo: 'Kelly + Andrew for sprint' },
  athanor: { label: 'Athanor', type: 'Support', skill: 'Sentry Gun', skills: { aggressive: 'Place gun to suppress enemies.', balanced: 'Cover team flanks with sentry.', support: 'Defend downed teammates.' }, combo: 'Athanor + Dimitri for coverage' },
  steffie: { label: 'Steffie', type: 'Support', skill: 'Reflector Shield', skills: { aggressive: 'Reflect shots at enemies.', balanced: 'Take reduced damage.', support: 'Protect teammates from fire.' }, combo: 'Steffie + K for defense' },
  xayne: { label: 'Xayne', type: 'Support', skill: 'Xtreme Encounter', skills: { aggressive: 'Boost defense during close combat.', balanced: 'Balanced offense and defense.', support: 'Survive long team fights.' }, combo: 'Xayne + K for durability' },
  notora: { label: 'Notora', type: 'Support', skill: 'Teleport', skills: { aggressive: 'Blink to flanks for attacks.', balanced: 'Quick repositioning.', support: 'Escape from threats safely.' }, combo: 'Notora + Wukong for evasion' },
  rafael: { label: 'Rafael', type: 'Support', skill: 'Dealing Damage Reduction', skills: { aggressive: 'Reduce enemy damage to team.', balanced: 'Soften incoming damage.', support: 'Minimize team casualties.' }, combo: 'Rafael + Xayne for defense' },
  dasha: { label: 'Dasha', type: 'Support', skill: 'Healing Pulse', skills: { aggressive: 'Heal nearby teammates while attacking.', balanced: 'Sustain team and fight.', support: 'Focus on team healing.' }, combo: 'Dasha + Alok for healing' },
  kitty: { label: 'Kitty', type: 'Support', skill: 'Purr', skills: { aggressive: 'Reduce fall damage for rushes.', balanced: 'Safe vertical positioning.', support: 'Team can drop from heights safely.' }, combo: 'Kitty + Ling for aerial play' }
};

const weaponGroups = {
  pistols: [
    { key: 'g18', label: 'G18', damage: 26, range: 'Short', fireRate: 95, accuracy: 'Low', note: 'Fast pistol ideal for burst close-range finishers.' },
    { key: 'm500', label: 'M500', damage: 78, range: 'Short', fireRate: 48, accuracy: 'Medium', note: 'High one-shot damage for quick pistol kills.' },
    { key: 'deserteagle', label: 'Desert Eagle', damage: 70, range: 'Short', fireRate: 40, accuracy: 'Medium', note: 'Powerful sidearm good for finishing damaged enemies.' },
    { key: 'magnum', label: 'Magnum', damage: 82, range: 'Short', fireRate: 35, accuracy: 'Low', note: 'Extreme pistol damage with slower fire rate.' }
  ],
  smgs: [
    { key: 'ump', label: 'UMP', damage: 35, range: 'Short', fireRate: 82, accuracy: 'Medium', note: 'Close-range spray with good mobility.' },
    { key: 'mp40', label: 'MP40', damage: 33, range: 'Short', fireRate: 83, accuracy: 'Medium', note: 'Fast TTK for aggressive play.' },
    { key: 'p90', label: 'P90', damage: 30, range: 'Short', fireRate: 92, accuracy: 'Medium', note: 'Excellent for fast strafing and rush attacks.' },
    { key: 'm12', label: 'M12', damage: 29, range: 'Short', fireRate: 91, accuracy: 'Medium', note: 'Quick bursts with easy handling.' },
    { key: 'mp5', label: 'MP5', damage: 34, range: 'Short', fireRate: 84, accuracy: 'Medium', note: 'Balanced SMG for tight-area fights.' },
    { key: 'pp19', label: 'PP-19', damage: 32, range: 'Short', fireRate: 86, accuracy: 'Medium', note: 'Great for aggressive players who want fast bursts.' }
  ],
  rifles: [
    { key: 'ak', label: 'AK', damage: 48, range: 'Medium', fireRate: 65, accuracy: 'Moderate', note: 'High damage AR well suited for mid-range fights.' },
    { key: 'm4a1', label: 'M4A1', damage: 42, range: 'Long', fireRate: 73, accuracy: 'High', note: 'Reliable all-rounder with strong stability.' },
    { key: 'scar', label: 'SCAR', damage: 44, range: 'Long', fireRate: 72, accuracy: 'High', note: 'Easy to control and versatile.' },
    { key: 'an94', label: 'AN94', damage: 46, range: 'Long', fireRate: 70, accuracy: 'High', note: 'Solid mid-range performance with low recoil.' },
    { key: 'famas', label: 'FAMAS', damage: 43, range: 'Long', fireRate: 71, accuracy: 'High', note: 'Great for aggressive long-range engagements.' },
    { key: 'xm8', label: 'XM8', damage: 40, range: 'Long', fireRate: 76, accuracy: 'High', note: 'Balanced power and handling for medium fights.' },
    { key: 'aug', label: 'AUG', damage: 45, range: 'Long', fireRate: 69, accuracy: 'High', note: 'Accurate rifle for stable mid-range control.' }
  ],
  shotguns: [
    { key: 'm1014', label: 'M1014', damage: 90, range: 'Very short', fireRate: 55, accuracy: 'Low', note: 'Deadly at point blank with a wide spread.' },
    { key: 's686', label: 'S686', damage: 88, range: 'Short', fireRate: 60, accuracy: 'Medium', note: 'Double-barrel burst for fast close-range kills.' },
    { key: 'spas12', label: 'SPAS12', damage: 92, range: 'Very short', fireRate: 50, accuracy: 'Low', note: 'High damage but slower next shot reload.' },
    { key: 'mag7', label: 'MAG-7', damage: 95, range: 'Very short', fireRate: 52, accuracy: 'Low', note: 'One-shot power if you can land the hit.' },
    { key: 'm1887', label: 'M1887', damage: 85, range: 'Short', fireRate: 65, accuracy: 'Low', note: 'Fast pump-action shotgun for aggressive play.' }
  ],
  snipers: [
    { key: 'awm', label: 'AWM', damage: 100, range: 'Very long', fireRate: 38, accuracy: 'Very high', note: 'Top-tier sniper for one-shot eliminations.' },
    { key: 'kar98k', label: 'Kar98K', damage: 95, range: 'Very long', fireRate: 40, accuracy: 'Very high', note: 'Classic bolt-action sniper with huge damage.' },
    { key: 'dragunov', label: 'Dragunov', damage: 84, range: 'Long', fireRate: 52, accuracy: 'High', note: 'Semi-auto sniper for faster follow-up shots.' },
    { key: 'm82b', label: 'M82B', damage: 92, range: 'Very long', fireRate: 34, accuracy: 'Very high', note: 'Strong anti-armor sniper with heavy impact.' },
    { key: 'sks', label: 'SKS', damage: 86, range: 'Very long', fireRate: 45, accuracy: 'High', note: 'Versatile DMR-like sniper for mid-range targets.' }
  ],
  lmgs: [
    { key: 'm249', label: 'M249', damage: 44, range: 'Long', fireRate: 90, accuracy: 'Low', note: 'Suppressive fire weapon with massive ammo capacity.' },
    { key: 'scarl', label: 'SCAR-L', damage: 43, range: 'Long', fireRate: 70, accuracy: 'High', note: 'Sturdy LMG with strong stability and firepower.' }
  ],
  special: [
    { key: 'bow', label: 'Archery Bow', damage: 80, range: 'Long', fireRate: 'Low', accuracy: 'High', note: 'Special ranged weapon with quiet one-shot potential.' },
    { key: 'flamebow', label: 'Flame Bow', damage: 85, range: 'Long', fireRate: 'Low', accuracy: 'High', note: 'Fire arrow variant good for stealth attacks.' }
  ]
};

const weapons = Object.values(weaponGroups).flat().reduce((result, weapon) => {
  result[weapon.key] = weapon;
  return result;
}, {});

const devices = {
  itel: { label: 'Itel', multiplier: 0.94 },
  tecno: { label: 'Tecno', multiplier: 0.93 },
  samsung: { label: 'Samsung', multiplier: 1.00 },
  xiaomi: { label: 'Xiaomi', multiplier: 1.00 },
  oppo: { label: 'Oppo', multiplier: 0.98 },
  realme: { label: 'Realme', multiplier: 0.97 },
  vivo: { label: 'Vivo', multiplier: 0.98 },
  mobile: { label: 'Generic mobile', multiplier: 1.00 },
  tablet: { label: 'Tablet', multiplier: 0.92 },
  lowDpi: { label: 'Low DPI mouse', multiplier: 0.85 },
  highDpi: { label: 'High DPI mouse', multiplier: 0.92 }
};

// Role Improver Functions
function renderRole() {
  const role = roles[roleSelect.value];
  roleOutput.innerHTML = `
    <h3>${role.title}</h3>
    <p>${role.summary}</p>
    <h4>Improvement plan</h4>
    <ul>${role.improvement.map((item) => `<li>${item}</li>`).join('')}</ul>
    <p><strong>Tip:</strong> practice one improvement point each game for consistent progress.</p>
  `;
}

// Character Builder Functions
function populateCharacters() {
  const keys = Object.keys(characters);
  characterSelect.innerHTML = keys.map((key) => `<option value="${key}">${characters[key].label}</option>`).join('');
}

function renderCharacter() {
  const char = characters[characterSelect.value];
  const style = skillStyleSelect.value;
  skillOutput.innerHTML = `
    <h3>${char.label}</h3>
    <p><strong>Type:</strong> ${char.type} | <strong>Skill:</strong> ${char.skill}</p>
    <h4>Recommended for ${style.charAt(0).toUpperCase() + style.slice(1)} playstyle</h4>
    <p>${char.skills[style]}</p>
    <h4>Best combo</h4>
    <p>${char.combo}</p>
  `;
}

// Weapon Comparator Functions
function populateWeapons() {
  const groupedOptions = Object.entries(weaponGroups).map(([group, list]) => {
    const label = group.charAt(0).toUpperCase() + group.slice(1);
    return `<optgroup label="${label}">${list.map((weapon) => `<option value="${weapon.key}">${weapon.label}</option>`).join('')}</optgroup>`;
  }).join('');

  weaponASelect.innerHTML = groupedOptions;
  weaponBSelect.innerHTML = groupedOptions;
  weaponBSelect.value = 'ak';
}

function renderWeaponLibrary() {
  weaponLibraryOutput.innerHTML = Object.entries(weaponGroups).map(([group, list]) => {
    const label = group.charAt(0).toUpperCase() + group.slice(1);
    return `
      <div class="weapon-group">
        <h4>${label}</h4>
        <ul>${list.map((weapon) => `<li><strong>${weapon.label}</strong> � ${weapon.note}</li>`).join('')}</ul>
      </div>
    `;
  }).join('');
}

function renderWeaponComparison() {
  const a = weapons[weaponASelect.value];
  const b = weapons[weaponBSelect.value];

  if (a.label === b.label) {
    weaponOutput.innerHTML = `<p>Select two different weapons to compare their strengths.</p>`;
    return;
  }

  weaponOutput.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Stat</th>
          <th>${a.label}</th>
          <th>${b.label}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Damage</td><td>${a.damage}</td><td>${b.damage}</td></tr>
        <tr><td>Range</td><td>${a.range}</td><td>${b.range}</td></tr>
        <tr><td>Fire rate</td><td>${a.fireRate}</td><td>${b.fireRate}</td></tr>
        <tr><td>Accuracy</td><td>${a.accuracy}</td><td>${b.accuracy}</td></tr>
      </tbody>
    </table>
    <p><strong>${a.label} note:</strong> ${a.note}</p>
    <p><strong>${b.label} note:</strong> ${b.note}</p>
  `;
}

// Sensitivity Generator Functions
function getSpeedLabel(value) {
  if (value < 100) return 'Calm';
  if (value < 160) return 'Balanced';
  return 'Fast';
}

function renderSensitivity() {
  const device = devices[deviceSelect.value];
  const base = Number(styleRange.value);
  const strength = getSpeedLabel(base);
  const general = Math.min(200, Math.round(base * device.multiplier));
  const redDot = Math.min(200, Math.round(general * 0.95));
  const twoX = Math.min(200, Math.round(general * 0.88));
  const fourX = Math.min(200, Math.round(general * 0.78));
  const sniper = Math.min(200, Math.round(general * 0.70));

  sensitivityOutput.value = `Device: ${device.label}\nSpeed: ${strength} (${base})\n\nGeneral: ${general}\nRed Dot: ${redDot}\n2x Scope: ${twoX}\n4x Scope: ${fourX}\nSniper Scope: ${sniper}`;
}

function copySensitivity() {
  const text = sensitivityOutput.value;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    copyButton.textContent = 'Copied!';
    setTimeout(() => { copyButton.textContent = 'Copy sensitivity'; }, 1400);
  });
}

// Event Listeners
roleSelect.addEventListener('change', renderRole);
skillStyleSelect.addEventListener('change', renderCharacter);
characterSelect.addEventListener('change', renderCharacter);
weaponASelect.addEventListener('change', renderWeaponComparison);
weaponBSelect.addEventListener('change', renderWeaponComparison);
deviceSelect.addEventListener('change', renderSensitivity);
styleRange.addEventListener('input', renderSensitivity);
copyButton.addEventListener('click', copySensitivity);

// Initialize
populateCharacters();
populateWeapons();
renderWeaponLibrary();
renderRole();
renderCharacter();
renderWeaponComparison();
renderSensitivity();
