// Sahibi: HUSEYIN. Harita işaretleri src/harita.js dosyasının başında.
// Komutanın odası solda üstte. İki yol: avludan (6,3) kapısına, ya da çınlayan süt taşının (4,9) arkasındaki geçitten.
HK.BOLUMLER[2] = {
  ad: 'Kale içi',
  ipucu: 'Sütun gölgesinde durursan seni ancak çok yakından görürler.',
  harita: [
    '##################',
    '#.....#..D....D..#',
    '#.M...#..........#',
    '#.A..............#',
    '#.....#..........#',
    '##.####..D...D...#',
    '#...#............#',
    '###.S.D....D.....#',
    '#...#............#',
    '#.#.O.........D..K',
    '#...S............#',
    '#####.D.....D....#',
    '#.B.......D......#',
    '##################'
  ],
  nobetciler: [
    { yol: [[6, 10], [13, 10]] },
    { yol: [[8, 3], [14, 3]] },
    { yol: [[15, 5], [15, 11]] }
  ],
  baslangicKonusmasi: [
    { kim: 'Bond', metin: 'Üç nöbetçi, bir ben. Haksızlık. Onlara biraz avans vereyim.' }
  ],
  mektup: [
    { kim: 'Belge', metin: 'Komutanın kızı sur kulesinde tutulsun. Surun anahtarı ondadır.' },
    { kim: 'Bond', metin: 'Yanında bir de mektup var. Bu yazıyı bir yerden... Neyse. İş iştir.' }
  ]
};
