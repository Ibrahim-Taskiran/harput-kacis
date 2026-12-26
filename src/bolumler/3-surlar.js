// Sahibi: IBRAHIM. Kapı (K) kameraya bakan sağ kenarda, dışı (d) görünür kalmalı.
HK.BOLUMLER[3] = {
  ad: 'Surlar',
  ipucu: 'Burçların gölgesinde saklan. Shift ile nöbetçinin arkasına sokul, E ile bayılt.',
  sur: true,            // kendi taşları: HK.Harput.surKur
  minare: [15, 0],
  banuYolu: [[15, 5], [22, 5], [24, 5]],   // kuleden kapıya, minare gölgesi boyunca
  harita: [
    '##########################    ',
    '#.....#.......#Z.#.......#dddd',
    '#.B...#D......#..#.......#dddd',
    '#.....#....#..#.##..D....#dddd',
    '#..D..#.D..#..........mmmKdddd',
    '#..........#mmmmmmmmmmmmm#dddd',
    '#....D.....#..D..........#dddd',
    '##########################    '
  ],
  // 3. nöbetçi minare gölgesinin içinde yürür: karşıdan gelince yana çekilmek gerekir
  nobetciler: [
    { yol: [[9, 5], [2, 5]] },
    { yol: [[13, 1], [13, 6]] },
    { yol: [[23, 5], [16, 5]] }
  ],
  kuleKonusmasi: [
    { kim: 'Banu', metin: 'Kalemizi gözetleyen casus sen miydin?', yuz: 1 },
    { kim: 'Bond', metin: '...Sen. Mektuptaki yazı seninmiş.', yuz: 1 },
    { kim: 'Banu', metin: 'Al, surun anahtarı. Geliyorum seninle.', yuz: 2 },
    { kim: 'Nöbetçi', metin: 'Belek Gazi geliyor! Kapıları tutun!', yuz: 2 }
  ]
};
