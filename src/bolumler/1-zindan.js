// Sahibi: BARAN. Harita işaretleri src/harita.js dosyasının başında.
HK.BOLUMLER[1] = {
  ad: 'Zindan',
  ipucu: 'Q: farenin gösterdiği yere taş at. Yankı sana yolu gösterir.',
  harita: [
    '##############',
    '#...##.......#',
    '#.B.O........#',
    '#...##..D....#',
    '######.......K',
    '#....#....D..#',
    '#.A..O.......#',
    '#....S.......#',
    '#....S..D....#',
    '##############'
  ],
  // yol: [x, y] kareleri arasında gidip gelir. Tek nokta verilirse durur, bak: derece (0 = +x yönü, 90 = +y yönü)
  nobetciler: [
    { yol: [[9, 4]], bak: 0 },
    { yol: [[7, 7], [12, 7]] }
  ],
  baslangicKonusmasi: [
    { kim: 'Bond', metin: 'Adım Bond. Urfa Bond.' },
    { kim: 'Nöbetçi', metin: 'İyi. Çorban soğuyor.' }
  ]
};
