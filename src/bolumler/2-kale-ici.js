// Sahibi: HUSEYIN. Harita işaretleri src/harita.js dosyasının başında.
// Akış: komutanın odası (sol üst) -> belge anahtarın yerini söyler -> odanın kapısının tam karşısındaki
// ak taşın (16,3) arkasında gizli ambar ve anahtar -> sağdaki kapı.
// İkinci yol: (4,10) taşının arkasındaki geçit, komutanın odasına içeriden çıkar.
HK.BOLUMLER[2] = {
  ad: 'Kale içi',
  ipucu: 'Önce komutanın odasına gir. Anahtarın yeri belgede yazıyor.',
  gizli: true,
  harita: [
    '######################',
    '#......#........######',
    '#.M....#..D...D.S....#',
    '#...............O..A.#',
    '#......#........S....#',
    '##O#####..D..D..######',
    '#...#................#',
    '###.#..D...###..D....#',
    '#...S......###.......#',
    '#.###......S##....D..#',
    '#...O..D...###.......#',
    '#####.........D......#',
    '#...S................#',
    '#.....D....D.....D...K',
    '#....................#',
    '#.B......D....D......#',
    '######################'
  ],
  nobetciler: [
    { yol: [[7, 14], [17, 14]] },
    { yol: [[8, 4], [15, 4]] },
    { yol: [[19, 6], [19, 12]] }
  ],
  baslangicKonusmasi: [
    { kim: 'Bond', metin: 'Üç nöbetçi, bir ben. Haksızlık. Onlara biraz avans vereyim.' },
    { kim: 'Bond', metin: 'Yanlarında koşarsam duyarlar. Shift ile parmak ucunda.' }
  ],
  mektup: [
    { kim: 'Belge', metin: 'Avlunun anahtarı, bu odanın kapısının tam karşısındaki ak taşın ardında.' },
    { kim: 'Belge', metin: 'Komutanın kızı sur kulesinde tutulsun. Surun anahtarı ondadır.' },
    { kim: 'Bond', metin: 'Yanında bir de mektup var. Bu yazıyı bir yerden... Neyse. İş iştir.' }
  ]
};
