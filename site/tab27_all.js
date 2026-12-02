// EP27 v4 shot tables (sentence index = CUE index in cue27_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter, K=dark portrait
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const JER = [35.23, 31.78], CLER = [3.08, 45.78], CPL = [28.98, 41.01], HAT = [35.45, 32.80];
Object.assign(CAPS, {
 'p0_000.jpg': 'THE BATTLE OF HATTIN · FRENCH MANUSCRIPT, 15th CENTURY', 'p0_001.jpg': 'THE BATTLE OF HATTIN · DRAWING',
 'p0_009.jpg': 'THE BATTLE OF HATTIN, 1187 · MEDIEVAL MANUSCRIPT', 'p0_011.jpg': 'THE HILLS ABOVE THE SEA OF GALILEE · OLD PHOTO',
 'p0_012.jpg': 'THE SEA OF GALILEE · OLD PHOTO', 'p0_112.jpg': 'CRUSADER KNIGHTS · C.-P. LARIVIÈRE, 1844', 'p0_101.jpg': 'GUSTAVE DORÉ · HISTORY OF THE CRUSADES, 1877',
 'p0_007.jpg': "SALADIN'S ARMY TAKES THE TRUE CROSS · MATTHEW PARIS, 13th CENTURY", 'p0_003.jpg': 'SALADIN · SULTAN OF EGYPT AND SYRIA',
 'p0_117.jpg': 'THE SIEGE OF JERUSALEM, 1099 · MEDIEVAL MANUSCRIPT', 'p0_023.jpg': 'JERUSALEM · MAP FROM ABOUT 1200',
 'p0_116.jpg': 'THE SIEGE OF JERUSALEM · MEDIEVAL MANUSCRIPT', 'p0_027.jpg': 'EMPEROR FREDERICK II · 13th-CENTURY MANUSCRIPT',
 'p0_118.jpg': 'JERUSALEM · MEDIEVAL MANUSCRIPT', 'p0_104.jpg': 'THE COUNCIL OF CLERMONT, 1095 · 15th-CENTURY MANUSCRIPT', 'p0_105.jpg': 'POPE URBAN II PREACHES THE CRUSADE · 15th CENTURY',
});
Object.assign(I4, {
  flag: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-6" y="-80" width="10" height="150" fill="#5a3a22"/><path d="M4 -78 L120 -78 L100 -40 L120 0 L4 0Z" fill="#f2ead8"/><path d="M50 -78 V0 M4 -39 H112" stroke="#c8102e" stroke-width="14"/><path d="M4 -78 L120 -78 L100 -40 L120 0 L4 0Z" fill="none"/></g>`,
  flagm: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-6" y="-80" width="10" height="150" fill="#5a3a22"/><path d="M4 -78 L120 -78 L100 -40 L120 0 L4 0Z" fill="#2a7a3a"/><path d="M70 -54 A20 20 0 1 0 70 -24 A15 15 0 1 1 70 -54Z" fill="#f2ead8" stroke="none"/></g>`,
  crescent: () => `<g stroke="#1e140d" stroke-width="4"><path d="M20 -60 A62 62 0 1 0 20 60 A48 48 0 1 1 20 -60Z" fill="#2a9a4a"/></g>`,
  castle: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-80 70 V-20 H-60 V-40 H-44 V-20 H-28 V-40 H-12 V-20 H12 V-40 H28 V-20 H44 V-40 H60 V-20 H80 V70Z" fill="#b8a888"/><path d="M-80 -20 V-70 H-70 V-60 H-60 V-70 H-50 V-20Z M50 -20 V-70 H60 V-60 H70 V-70 H80 V-20Z" fill="#a89878"/><path d="M-18 70 V30 Q0 10 18 30 V70Z" fill="#3a2a1a"/></g>`,
  bag: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-20 -50 L20 -50 L10 -34 Q60 -10 50 40 Q40 70 0 70 Q-40 70 -50 40 Q-60 -10 -10 -34Z" fill="#c8a050"/><path d="M-24 -34 L24 -34" stroke-width="8" stroke="#7a5a2a"/></g>`,
  money: () => `<g stroke="#1e140d" stroke-width="4">${[[-40, 30], [0, 30], [40, 30], [-20, -4], [20, -4], [0, -38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="26" fill="#ffc840"/><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#c89020" stroke-width="3"/>`).join('')}</g>`,
  sword: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-7 -86 L7 -86 L7 30 L-7 30Z" fill="#d8dde4"/><path d="M-7 -86 L0 -100 L7 -86Z" fill="#d8dde4"/><rect x="-36" y="30" width="72" height="12" rx="4" fill="#8a6a2a"/><rect x="-6" y="42" width="12" height="34" fill="#5a3a22"/><circle cy="82" r="9" fill="#8a6a2a"/></g>`,
  fire: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M0 70 Q-56 60 -50 6 Q-46 -30 -20 -50 Q-22 -20 -4 -14 Q-8 -50 20 -80 Q22 -40 44 -20 Q62 10 50 40 Q36 70 0 70Z" fill="#e8501a"/><path d="M0 64 Q-26 58 -24 26 Q-20 0 -4 -10 Q0 14 14 12 Q30 30 22 48 Q14 64 0 64Z" fill="#ffc840"/></g>`,
  bottle: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-14 -76 L14 -76 L14 -56 Q40 -40 40 0 L40 56 Q40 70 26 70 L-26 70 Q-40 70 -40 56 L-40 0 Q-40 -40 -14 -56Z" fill="#8a5a32"/><rect x="-18" y="-90" width="36" height="16" rx="4" fill="#5a3a22"/><path d="M-40 10 L40 10" stroke="#5a3a22" stroke-width="6"/></g>`,
  sun: () => `<g stroke="#1e140d" stroke-width="4"><circle r="38" fill="#ffc840"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -52 L10 -76 L-10 -76Z" fill="#ff9a20" transform="rotate(${a})"/>`).join('')}</g>`,
  shieldx: () => `<g stroke="#1e140d" stroke-width="4"><path d="M-50 -70 L50 -70 L50 0 Q50 50 0 76 Q-50 50 -50 0Z" fill="#f2ead8"/><path d="M0 -70 L0 70 M-50 -16 L50 -16" stroke="#c8102e" stroke-width="18"/><path d="M-50 -70 L50 -70 L50 0 Q50 50 0 76 Q-50 50 -50 0Z" fill="none"/></g>`,
  quest: () => `<text y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="150" fill="#ffc840" stroke="#1e140d" stroke-width="6" paint-order="stroke">?</text>`,
});
const TABS = {
p0: [['B', 0, -0.3, 'JULY 4, 1187', 'HORNS OF HATTIN · GALILEE'],
 ['I', 1, 0, 'p0_000.jpg', .5, .5],
 ['Y', 2, 0, 'p0_009.jpg', 'ONE DAY', 'TO LOSE A KINGDOM'],
 ['I', 3, 0, 'p0_011.jpg', .5, .5],
 ['Y', 3, 2.7, 'p0_012.jpg', '~20,000', 'SOLDIERS · NO WATER'],
 ['I', 4, 0, 'p0_112.jpg', .5, .4],
 ['C', 5, 0, [['night', 'bottle', 1060, 500, 1.4], ['water', 'X', 1330, 500, 1.4]], 'water'],
 ['C', 6, 0, [['grass', 'fire', 1060, 500, 1.4], ['fire', 'fire', 1330, 500, 1.6]]],
 ['I', 7, 0, 'p0_001.jpg', .5, .5],
 ['I', 8, 0, 'p0_007.jpg', .5, .5],
 ['I', 9, 0, 'p0_003.jpg', .5, .3],
 ['M', 10, 0, { r: 'eujr', arrows: [{ from: CLER, to: CPL, at: .4, c: '#e8180f' }, { from: CPL, to: JER, at: 1.6, c: '#e8180f' }],
   pins: [['JERUSALEM', JER[0], JER[1], 2.4, 0, 0]], lab: [['EUROPE', 4, 44.3, .2, 54], ['CONSTANTINOPLE', 28.98, 42.4, 1.2, 34], ['1099', 18, 34, 2.8, 70, '#ffd040']], z0: 1.0, z1: 1.12 }],
 ['I', 11, 0, 'p0_117.jpg', .5, .4],
 ['C', 12, 0, [['lose', 'crown', 1060, 500, 1.4], ['everything', 'X', 1330, 500, 1.4]], 'lose'],
 ['Q', 13, 0, 'p0_023.jpg', '"So why couldn\'t the crusaders keep Jerusalem?"', ''],
 ['I', 14, 0, 'p0_116.jpg', .5, .5],
 ['I', 15, 0, 'p0_027.jpg', .5, .4],
 ['C', 16, 0, [['single', 'sword', 1060, 500, 1.4], ['battle', 'X', 1330, 500, 1.4]], 'battle'],
 ['Y', 17, 0, 'p0_118.jpg', '1244', 'LOST AGAIN'],
 ['I', 18, 0, 'p0_104.jpg', .5, .4],
 ['I', 19, 0, 'p0_105.jpg', .5, .4],
 ['T', 19, 2.8, "WHY COULDN'T THE", 'CRUSADERS KEEP JERUSALEM?']],
};
const TAB = TABS[PART] || [];
