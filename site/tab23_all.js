// EP23 v4 shot tables (sentence index = CUE index in cue23_<part>.js). I=image, C=host card (icons on spoken words), M=map, Y=year/number, Q=quote, T=title, B=typewriter
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const TABS = {
p0: [['B', 0, -0.3, 'APRIL 30, 1975', 'SAIGON'],
 ['I', 1, 0, 'palace.jpg', .55, .5],
 ['I', 2, 0, 'tank843b.jpg', .5, .5], ['I', 2, 3.6, 'palace2.jpg', .6, .5],
 ['C', 3, 0, [['soldiers', 'soldier', 880, 520, 1.7], ['flag', 'flagvn', 1250, 470, 1.3]]],
 ['I', 4, 0, 'troops_huey.jpg', .5, .5], ['I', 4, 2.8, 'heli_over2.jpg', .5, .5],
 ['I', 5, 0, 'airevac.jpg', .5, .5],
 ['I', 6, 0, 'heli_over.jpg'],
 ['C', 7, 0, [['richest', 'money', 900, 500, 1.1], ['powerful', 'tank', 1300, 500, 1.2], ['country', 'flagus', 1620, 470, 1.1]]],
 ['Y', 8, 0, 'lbj_troops.jpg', '543,000', 'AMERICAN SOLDIERS IN VIETNAM'], ['I', 8, 2.6, 'air_assault.jpg', .5, .5],
 ['I', 9, 0, 'b52.jpg', .5, .4], ['Y', 9, 2.7, 'arclight.jpg', '7,000,000 TONS', 'OF BOMBS'],
 ['I', 10, 0, 'farmers.jpg'], ['C', 10, 2.6, [['farmers', 'hat', 900, 500, 1.1], ['rice', 'rice', 1250, 500, 1.1], ['mexico', N('≈ NEW MEXICO', PINK), 1250, 300, .8]]],
 ['C', 11, 0, [['strangest', 'q5', 1200, 480, 1.3]], 'strangest'],
 ['I', 12, 0, 'dakto.jpg', .5, .5], ['C', 12, 1.6, [['won', 'check', 900, 500, 1.1], ['every', 'check', 1200, 500, 1.1], ['battle', 'check', 1500, 500, 1.1]]],
 ['Q', 13, 0, 'jungle_fire.jpg', '"How do you lose a war... when you almost never lose a battle?"', ''],
 ['I', 14, 0, 'jmc.jpg', .5, .5], ['I', 14, 3.2, 'jmc_us.jpg', .5, .4],
 ['I', 15, 0, 'hill742.jpg', .5, .5],
 ['Y', 16, 0, 'oss1945.jpg', '1945', 'THIRTY YEARS EARLIER'], ['I', 16, 2.6, 'ho1946.jpg'],
 ['I', 17, 0, 'trumbull.jpg', .5, .5], ['I', 17, 3.0, 'declaration.jpg'],
 ['T', 17, 6.4, "WHY COULDN'T AMERICA", 'WIN IN VIETNAM?']],
};
const TAB = TABS[PART] || [];
