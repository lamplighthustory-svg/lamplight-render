// EP28 v4 shot tables (sentence index = CUE index in cue28_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter, K=dark portrait
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const CAL = [1.86, 50.95], DOV = [1.31, 51.13], LON = [-0.13, 51.51], PAR = [2.35, 48.86], BOU = [1.61, 50.73];
Object.assign(CAPS, {
 'p0_000.jpg': 'GERMAN HEINKEL He 111 BOMBERS · 1940', 'p0_023.jpg': 'GERMAN DORNIER BOMBERS OVER LONDON · SEPTEMBER 1940', 'p0_024.jpg': 'DORNIER Do 17s OVER WEST HAM · 1940',
 'p0_002.jpg': 'No. 11 GROUP OPERATIONS ROOM · RAF UXBRIDGE', 'p0_004.jpg': 'WAAF PLOTTERS · No. 11 GROUP OPERATIONS ROOM', 'p0_005.jpg': 'FIGHTER COMMAND OPERATIONS ROOM · 1940',
 'p0_006.jpg': 'SECTOR OPERATIONS ROOM · RAF FIGHTER COMMAND', 'p0_007.jpg': 'No. 11 GROUP OPERATIONS ROOM, UXBRIDGE · PAINTING',
 'p0_009.jpg': 'WINSTON CHURCHILL · PRIME MINISTER', 'p0_030.jpg': 'WINSTON CHURCHILL · SECOND WORLD WAR', 'p0_031.jpg': 'WINSTON CHURCHILL · SECOND WORLD WAR',
 'p0_017.jpg': 'THE STRAIT OF DOVER · FROM SPACE', 'p0_035.jpg': 'THE WHITE CLIFFS OF DOVER · PHOTOCHROM, c. 1900', 'p0_036.jpg': "SHAKESPEARE CLIFF, DOVER · PHOTOCHROM, c. 1900",
 'p0_033.jpg': 'THE CLIFFS OF DOVER · A. W. FINCH', 'p0_019.jpg': 'RAF SPITFIRE PILOT · 1940', 'p0_021.jpg': 'SPITFIRES OF No. 610 SQUADRON · 1940', 'p0_022.jpg': 'REFUELLING A SPITFIRE',
 'p0_026.jpg': 'HITLER IN PARIS · JUNE 23, 1940', 'p0_025.jpg': 'HITLER IN PARIS · JUNE 23, 1940', 'p0_001.jpg': 'GUN-CAMERA FILM · BATTLE OF BRITAIN',
});
Object.assign(I4, {
  quest: () => `<text y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="150" fill="#ffc840" stroke="#1e140d" stroke-width="6" paint-order="stroke">?</text>`,
  iron: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-6" y="-80" width="10" height="150" fill="#5a3a22"/><rect x="4" y="-78" width="120" height="78" fill="#d8d8d0"/><path d="M50 -72 H78 V-53 H118 V-25 H78 V-6 H50 V-25 H10 V-53 H50Z" fill="#fff"/><path d="M56 -66 H72 V-47 H112 V-31 H72 V-12 H56 V-31 H16 V-47 H56Z" fill="#1e1e1e" stroke="none"/></g>`,
  phone: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-56 30 Q-56 0 -30 -6 L30 -6 Q56 0 56 30 L56 60 L-56 60Z" fill="#2a2a2a"/><circle cy="28" r="18" fill="#e8e0c8"/><path d="M-70 -30 Q-70 -60 -40 -60 L40 -60 Q70 -60 70 -30 L50 -20 Q40 -40 0 -40 Q-40 -40 -50 -20Z" fill="#3a3a3a"/></g>`,
  board: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-90" y="-60" width="180" height="120" rx="6" fill="#7aa06a"/><path d="M-90 -10 Q-30 -30 10 10 Q50 40 90 20 V60 H-90Z" fill="#3a6a9a"/>${[[-50, -30, '#c8102e'], [-20, -36, '#c8102e'], [30, 30, '#2a2a2a'], [60, 24, '#2a2a2a'], [44, 46, '#2a2a2a']].map(([x, y, c]) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="${c}"/>`).join('')}</g>`,
  lights: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-90" y="-60" width="180" height="120" rx="6" fill="#3a2a1a"/>${[-60, -20, 20, 60].map(x => [-30, 0, 30].map(y => `<circle cx="${x}" cy="${y}" r="11" fill="#ff4030"/>`).join('')).join('')}</g>`,
});
const TABS = {
p0: [['B', 0, -0.3, 'SEPTEMBER 15, 1940', 'LONDON · THE BATTLE OF BRITAIN'],
 ['I', 1, 0, 'p0_000.jpg', .5, .5],
 ['I', 1, 1.9, 'p0_023.jpg', .5, .5],
 ['I', 2, 0, 'p0_002.jpg', .5, .6],
 ['I', 2, 2.8, 'p0_004.jpg', .5, .5],
 ['I', 3, 0, 'p0_006.jpg', .4, .5],
 ['C', 4, 0, [['british', 'flaguk', 1000, 500, 1.3], ['fighter', 'plane', 1250, 500, 1.3], ['air', 'lights', 1500, 500, 1.2]], 'air'],
 ['I', 5, 0, 'p0_030.jpg', .5, .35],
 ['I', 5, 2.4, 'p0_007.jpg', .5, .5],
 ['Y', 6, 0, 'p0_005.jpg', 'THERE ARE NONE', 'EVERY SQUADRON IN THE AIR'],
 ['I', 6, 3.3, 'p0_026.jpg', .5, .4],
 ['M', 7, 0, { r: 'chan', glow: [{ lon: 2.6, lat: 50.3, r: 260, sx: 1.4, sy: 1, at: .2, c: '#e8180f' }], lab: [['FRANCE', 2.9, 50.15, .2, 64], ['BRITAIN', -0.9, 51.75, .6, 64, '#ffd040']], z0: 1.0, z1: 1.06 }],
 ['M', 8, 0, { r: 'chan', arrows: [{ from: CAL, to: DOV, at: .3 }], pins: [['CALAIS', CAL[0], CAL[1], .2, 60, 30], ['DOVER', DOV[0], DOV[1], .5, -70, -20]], lab: [['21 MILES', 0.95, 50.78, 1.0, 72, '#ffd040']], z0: 1.15, z1: 1.3, cx: 1100, cy: 480 }],
 ['Q', 9, 0, 'p0_035.jpg', '"So why couldn\'t Hitler cross twenty-one miles of water?"', ''],
 ['C', 10, 0, [['game', 'board', 1150, 500, 1.6]], 'game'],
 ['Y', 11, 0, 'p0_004.jpg', '1974', 'THE INVASION, PLAYED OUT'],
 ['C', 11, 2.6, [['british', 'flaguk', 1000, 500, 1.3], ['german', 'iron', 1300, 500, 1.3]]],
 ['C', 12, 0, [['move', 'board', 1150, 500, 1.6]], 'move'],
 ['C', 13, 0, [['ended', 'quest', 1150, 520, 1.5]]],
 ['I', 14, 0, 'p0_019.jpg', .5, .4],
 ['I', 15, 0, 'p0_024.jpg', .5, .5],
 ['T', 15, 2.1, "WHY COULDN'T HITLER CROSS", '21 MILES OF WATER?']],
};
const TAB = TABS[PART] || [];
