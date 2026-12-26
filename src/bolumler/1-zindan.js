// Sahibi: BARAN. Harita işaretleri src/harita.js dosyasının başında.
// Sol üst hücre, ortada dar koridor, sol altta gizli oda (anahtar), sağda merdiven kapısı.
// Üstteki nöbetçinin arkası koridora dönük; onu geçen kapıya kestirmeden iner.
HK.BOLUMLER[1] = {
  ad: 'Zindan',
  ipucu: 'Q: farenin gösterdiği yere taş at. Ak taşların yankısını dinle.',
  harita: [
    '##############',
    '#...####.....#',
    '#.B.O........#',
    '#...##..####.#',
    '######..##...K',
    '#...##..##...#',
    '#A..S....D...#',
    '#...O........#',
    '#...S........#',
    '##############'
  ],
  // yol: [x, y] kareleri arasında gidip gelir. Tek nokta verilirse durur, bak: derece (0 = +x yönü, 90 = +y yönü)
  nobetciler: [
    { yol: [[9, 2]], bak: 0 },
    { yol: [[11, 7], [7, 7]] }
  ],
  baslangicKonusmasi: [
    { kim: 'Bond', metin: 'Adım Bond. Urfa Bond.' },
    { kim: 'Nöbetçi', metin: 'İyi. Çorban soğuyor.' },
    { kim: 'Nöbetçi', metin: 'Kuraklıkta su bulamamış, bu kalenin harcına süt katmışlar. Ak taşlar ondan ak.' },
    { kim: 'Bond', metin: 'Sütlü duvar. Demek bazılarının arkası boş...' }
  ]
};
