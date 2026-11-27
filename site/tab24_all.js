// EP24 v4 shot tables (sentence index = CUE index in cue24_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const AF = { kabul: [69.17, 34.53], jalal: [70.45, 34.43], kandahar: [65.71, 31.61], herat: [62.2, 34.35], ghazni: [68.42, 33.55], balkh: [66.9, 36.76], bamiyan: [67.83, 34.82], center: [66.2, 33.9] };
const AFG = [[61.2,35.6],[62.3,35.3],[63.1,35.9],[64.5,36.3],[65.6,37.3],[66.5,37.4],[67.8,37.2],[68.9,37.3],[69.5,37.6],[70.3,37.7],[71.0,38.4],[71.5,37.9],[71.3,37.0],[72.7,37.0],[74.9,37.2],[74.6,37.0],[72.6,36.7],[71.2,36.1],[71.6,35.1],[70.9,34.0],[69.9,34.0],[70.3,33.3],[69.3,32.0],[69.0,31.1],[67.8,31.6],[66.9,31.3],[66.4,30.0],[64.9,29.6],[62.5,29.4],[60.9,29.8],[61.6,31.4],[60.9,31.5],[60.6,33.2],[60.9,34.3],[61.2,35.6]];
const AFGLOW = (at) => ({ lon: AF.center[0], lat: AF.center[1], r: 250, sx: 1.5, sy: .85, at: at || .2, seed: 3 });
const TABS = {
p0: [['B', 0, -0.3, 'JANUARY 13, 1842', 'JALALABAD, AFGHANISTAN'],
 ['I', 1, 0, 'gandamak.jpg', .5, .5], ['I', 1, 4.2, 'remnants.jpg', .5, .5],
 ['I', 2, 0, 'jfort2.jpg', .5, .5],
 ['I', 3, 0, 'remnants.jpg', .58, .4, 'DR. WILLIAM BRYDON · ARMY SURGEON'],
 ['C', 4, 0, [['sword', 'sword', 960, 500, 1.4]]],
 ['C', 5, 0, [['magazine', 'paper', 860, 500, 1.2], ['saved', 'check', 1260, 500, 1.2]]],
 ['Y', 6, 0, 'snowmtn.jpg', '16,000 PEOPLE', 'LEFT KABUL · JANUARY 6, 1842'], ['I', 6, 4.2, 'salang.jpg', .5, .5],
 ['I', 7, 0, 'landikotal.jpg', .5, .5],
 ['I', 8, 0, 'jfort.jpg', .5, .5],
 ['Y', 9, 0, 't62out.jpg', 'FEBRUARY 15, 1989', 'THE LAST SOVIET TROOPS LEAVE'], ['I', 9, 3.8, 't62out.jpg', .45, .5],
 ['Y', 10, 0, 'evac2.jpg', 'AUGUST 30, 2021', 'THE LAST AMERICANS LEAVE'], ['I', 10, 2.6, 'lastsoldier.jpg'],
 ['C', 11, 0, [['british', 'flaguk', 760, 500, 1.3], ['soviet', 'flagsu', 1130, 500, 1.3], ['states', 'flagus', 1500, 500, 1.3]]],
 ['I', 15, 0, 'evac.jpg', .5, .5], ['C', 15, 2.6, [['without', 'X', 1150, 480, 1.5]]],
 ['Q', 16, 0, 'mtn1.jpg', '"So why couldn\'t any empire conquer Afghanistan?"', ''],
 ['C', 17, 0, [['surprise', 'q5', 1200, 480, 1.3]], 'surprise'],
 ['I', 18, 0, 'hksat.jpg', .5, .5],
 ['M', 19, 0, { r: 'afg', lines: [{ pts: AFG, at: .1, c: '#e8180f', w: 8 }], glow: [AFGLOW(.2)], arrows: [{ from: [57.0, 30.5], to: [63.0, 32.5], at: 1.2 }, { from: [67.0, 39.3], to: [67.5, 36.0], at: 1.9 }, { from: [74.5, 31.0], to: [70.5, 33.6], at: 2.6 }], lab: [['AFGHANISTAN', 66.0, 33.4, .5, 64]] }],
 ['C', 20, 0, [['hard', 'mtn', 1150, 500, 1.4]]],
 ['I', 21, 0, 'elder.jpg', .22, .4, 'AN OLD SAYING'], ['I', 21, 3.3, 'village.jpg', .5, .5],
 ['C', 22, 0, [['everything', 'check', 1150, 500, 1.4]]],
 ['I', 23, 0, 'mtn1.jpg', .5, .5],
 ['I', 24, 0, 'snowmtn.jpg', .5, .5],
 ['T', 24, 3.4, "WHY COULDN'T ANY EMPIRE", 'CONQUER AFGHANISTAN?']],
};
const TAB = TABS[PART] || [];
