// EP25 v4 shot tables (sentence index = CUE index in cue25_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter, K=dark portrait
const N = (txt, col) => () => `<text y="30" text-anchor="middle" font-family="${BF}" font-size="70" fill="${col || '#2a2018'}">${txt}</text>`;
const RHINE = [[6.1, 51.85], [6.6, 51.55], [6.75, 51.2], [6.95, 50.75], [7.35, 50.45], [7.6, 50.3], [7.9, 50.0], [8.25, 49.95], [8.4, 49.4], [8.3, 48.95]];
const TABS = {
p0: [['B', 0, -0.3, 'SEPTEMBER, AD 9', 'TEUTOBURG FOREST, GERMANY'],
 ['I', 1, 0, 'linden.jpg', .5, .5], ['I', 1, 2.5, 'koch.jpg'],
 ['I', 2, 0, 'fog2.jpg', .5, .5],
 ['I', 3, 0, 'fogtrail.jpg', .5, .7],
 ['I', 4, 0, 'shishkin.jpg', .5, .5],
 ['I', 5, 0, 'janssen.jpg', .5, .5],
 ['Y', 6, 0, 'fog2.jpg', '15,000 MEN', 'GONE IN THREE DAYS'],
 ['I', 7, 0, 'engr1813.jpg', .5, .5],
 ['C', 8, 0, [['worst', 'X', 1150, 500, 1.5]], 'worst'],
 ['K', 9, 0, 'hermann.jpg', 'ARMINIUS'],
 ['C', 10, 0, [['citizen', 'legion', 1150, 500, 1.3]]],
 ['C', 11, 0, [['officer', 'sword', 1150, 500, 1.4]]],
 ['C', 12, 0, [['trusted', 'check', 900, 500, 1.2], ['dinner', 'plate', 1350, 500, 1.2]]],
 ['I', 13, 0, 'augustus.jpg'], ['Q', 13, 3.2, 'augcrown.jpg', '"Quinctilius Varus, give me back my legions!"', 'AUGUSTUS · AS TOLD BY SUETONIUS'],
 ['M', 13, 8.6, { r: 'rome', glow: [{ lon: 8.0, lat: 43.0, r: 380, sx: 1.5, sy: .62, at: .1, seed: 2 }], lab: [['SPAIN', -4.0, 40.0, .3, 54], ['GAUL', 2.5, 46.5, .7, 54], ['GREECE', 22.0, 39.3, 1.1, 54], ['EGYPT', 30.5, 31.6, 1.5, 54], ['GERMANIA?', 11.5, 50.3, 2.3, 60]] }],
 ['M', 14, 0, { r: 'germ', lines: [{ pts: RHINE, at: .1, c: '#e8180f', w: 9 }], lab: [['RHINE', 7.3, 50.9, .4, 60], ['GERMANIA', 11.0, 52.2, .9, 70, '#7dd87d'], ['ROMAN GAUL', 4.2, 49.6, 1.2, 50]] }],
 ['C', 15, 0, [['roman', 'X', 1150, 500, 1.5]]],
 ['Q', 16, 0, 'fogtall.jpg', '"So why couldn\'t Rome conquer Germany?"', ''],
 ['C', 17, 0, [['surprise', 'q5', 1200, 480, 1.3]], 'surprise'],
 ['C', 18, 0, [['almost', 'check', 1150, 500, 1.4]]],
 ['I', 19, 0, 'primaporta.jpg'], ['C', 19, 2.6, [['towns', 'house', 760, 500, 1.1], ['markets', 'coin', 1150, 500, 1.1], ['gold', 'crown', 1540, 500, 1.1]]],
 ['I', 20, 0, 'stmark.jpg', .5, .5],
 ['C', 21, 0, [['twist', 'q5', 900, 480, 1.2], ['crown', 'crown', 1380, 500, 1.4]], 'twist'],
 ['I', 22, 0, 'rhine.jpg', .5, .5], ['I', 22, 2.5, 'legion.jpg', .5, .4],
 ['T', 22, 5.0, "WHY COULDN'T ROME", 'CONQUER GERMANY?']],
};
const TAB = TABS[PART] || [];
