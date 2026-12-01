// EP26 v4 shot tables (sentence index = CUE index in cue26_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter, K=dark portrait
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const P38 = [[124.2, 38.0], [129.2, 38.0]];
const DMZ = [[126.1, 37.72], [126.7, 37.95], [127.1, 38.25], [127.6, 38.3], [128.1, 38.42], [128.4, 38.62]];
const KLAB = (a) => [['CHINA', 121.5, 41.6, a, 56], ['NORTH KOREA', 127.0, 40.3, a + .3, 50], ['SOUTH KOREA', 128.0, 36.3, a + .6, 50], ['JAPAN', 135.5, 35.2, a + .9, 50]];
Object.assign(CAPS, {
 'p0_002.jpg': 'ARMISTICE SIGNING · PANMUNJOM, 1953', 'p0_006.jpg': 'GEN. W. K. HARRISON SIGNS THE ARMISTICE · 1953', 'p0_001.jpg': 'UN DELEGATION · PANMUNJOM, 1953',
 'p0_000.jpg': 'THE ARMISTICE · KOREAN AND CHINESE COPY, 1953', 'p0_004.jpg': 'KOREAN ARMISTICE AGREEMENT · 1953', 'p0_005.jpg': 'REPORTERS AT THE ARMISTICE BUILDING · 1953',
 'p0_047.jpg': 'US MARINES · KOREA, WINTER 1950', 'p0_034.jpg': 'REFUGEES ON A WRECKED BRIDGE · MAX DESFOR, 1950', 'p0_048.jpg': 'TANKS IN THE SNOW · DECEMBER 1950',
 'p0_067.jpg': 'NORTH KOREAN TANKS ENTER SEOUL · 1950', 'p0_049.jpg': 'BITTER COLD · KOREA, 1950', 'p0_044.jpg': '', 'p0_025.jpg': 'PRISONER EXCHANGE · PANMUNJOM, 1953',
 'p0_020.jpg': 'CHINESE SOLDIERS SURRENDER · KOREA', 'p0_026.jpg': '', 'p0_033.jpg': '"YOU ARE CROSSING THE 38th PARALLEL" · 1950', 'p0_042.jpg': 'CHOSIN RESERVOIR · 1950',
 'p0_029.jpg': 'THE DEMILITARIZED ZONE · TODAY',
});
Object.assign(I4, {
  flagnk: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-6" y="-80" width="10" height="150" fill="#5a3a22"/><rect x="4" y="-78" width="120" height="78" fill="#024fa2"/><rect x="4" y="-66" width="120" height="54" fill="#fff" stroke="none"/><rect x="4" y="-62" width="120" height="46" fill="#ed1c27" stroke="none"/><circle cx="44" cy="-39" r="17" fill="#fff" stroke="none"/><path d="M44 -53 L48 -43 L58 -43 L50 -36 L53 -26 L44 -32 L35 -26 L38 -36 L30 -43 L40 -43Z" fill="#ed1c27" stroke="none"/><rect x="4" y="-78" width="120" height="78" fill="none"/></g>`,
  flagsk: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-6" y="-80" width="10" height="150" fill="#5a3a22"/><rect x="4" y="-78" width="120" height="78" fill="#fff"/><path d="M48 -39 A16 16 0 0 1 80 -39 A8 8 0 0 1 64 -39 A8 8 0 0 0 48 -39Z" fill="#cd2e3a" stroke="none"/><path d="M48 -39 A16 16 0 0 0 80 -39 A8 8 0 0 1 64 -39 A8 8 0 0 0 48 -39Z" fill="#0047a0" stroke="none"/><g stroke-width="5"><path d="M18 -66 L30 -56 M14 -62 L26 -52 M10 -58 L22 -48 M98 -56 L110 -66 M102 -52 L114 -62 M106 -48 L118 -58 M18 -12 L30 -22 M14 -16 L26 -26 M98 -22 L110 -12 M102 -26 L114 -16"/></g></g>`,
});
const TABS = {
p0: [['B', 0, -0.3, 'JULY 27, 1953', 'PANMUNJOM, KOREA'],
 ['I', 1, 0, 'p0_002.jpg', .5, .5],
 ['I', 2, 0, 'p0_042.jpg', .5, .5],
 ['I', 3, 0, 'p0_006.jpg', .5, .5],
 ['I', 4, 0, 'p0_001.jpg', .5, .4],
 ['I', 5, 0, 'p0_000.jpg'],
 ['I', 6, 0, 'p0_004.jpg'],
 ['I', 7, 0, 'p0_002.jpg', .3, .55, ''],
 ['C', 8, 0, [['word', 'X', 1150, 500, 1.5]], 'word'],
 ['I', 9, 0, 'p0_005.jpg', .5, .5],
 ['Y', 10, 0, 'p0_047.jpg', '1950 - 1953', 'THREE YEARS OF WAR'],
 ['I', 11, 0, 'p0_034.jpg', .5, .4],
 ['M', 12, 0, { r: 'kor', lines: [{ pts: P38, at: .2, c: '#ffffff', w: 6 }, { pts: DMZ, at: 1.4, c: '#e8180f', w: 10 }], lab: KLAB(.3).concat([['38th PARALLEL', 125.2, 38.45, .6, 34], ['1953', 129.6, 38.9, 1.8, 44, '#ffd040']]), z0: 1.15, z1: 1.3 }],
 ['C', 13, 0, [['strange', 'q5', 1150, 480, 1.4]], 'strange'],
 ['I', 14, 0, 'p0_048.jpg', .5, .5],
 ['C', 15, 0, [['north', 'flagnk', 700, 500, 1.0], ['south', 'flagsk', 980, 500, 1.0], ['americans', 'flagus', 1260, 500, 1.0], ['china', 'flagcn', 1540, 500, 1.0]]],
 ['I', 18, 0, 'p0_067.jpg', .5, .5],
 ['I', 19, 0, 'p0_049.jpg'],
 ['Q', 20, 0, 'p0_044.jpg', '"So why couldn\'t anyone win the Korean War?"', ''],
 ['I', 21, 0, 'p0_025.jpg', .5, .5],
 ['C', 22, 0, [['land', 'mtn', 1000, 500, 1.2], ['land', 'X', 1320, 500, 1.2]]],
 ['I', 23, 0, 'p0_020.jpg', .5, .5],
 ['Y', 24, 0, 'p0_026.jpg', '21 AMERICANS', 'REFUSED TO COME HOME'],
 ['B', 25, 0, 'AUGUST 1945', 'WASHINGTON, D.C.'],
 ['I', 26, 0, 'p0_033.jpg', .5, .5],
 ['M', 26, 3.0, { r: 'kor', lines: [{ pts: P38, at: .3, c: '#ffd040', w: 9 }], lab: KLAB(.1).concat([['38th PARALLEL', 125.2, 38.45, 1.0, 34]]), z0: 1.15, z1: 1.25 }],
 ['T', 26, 6.4, "WHY COULDN'T ANYONE WIN", 'THE KOREAN WAR?']],
};
const TAB = TABS[PART] || [];
