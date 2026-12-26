// 3. bölüm: Surlar. Sahibi: İbrahim
window.HK = window.HK || {};
HK.bolumler = HK.bolumler || {};

HK.bolumler[3] = {
  ad: 'Surlar',
  enAzSure: 90,
  // # duvar, . zemin, K kapı, , dışarısı, boşluk: hiçbir şey
  harita: [
    '##########################      ',
    '#...........#..#.........#      ',
    '#...........#..#......#..#      ',
    '#........................#,,,,,,',
    '#....#...#...............#,,,,,,',
    '#........................K,,,,,,',
    '#................#.......#,,,,,,',
    '##########################      ',
  ],
  bond: { x: 1.5, y: 5.5 },
  // Devriye: iki uç arasında gidip gelir.
  nobetciler: [
    { devriye: [{ x: 3.5, y: 3.5 }, { x: 11.5, y: 3.5 }] },
    { devriye: [{ x: 18.5, y: 1.5 }, { x: 18.5, y: 6.5 }] },
    { devriye: [{ x: 23.5, y: 6.5 }, { x: 23.5, y: 1.5 }] },
  ],
  golgeler: [[3, 0], [7, 0], [11, 0], [5, 4], [9, 4]],
  // Kuleden kapıya uzanan tek şerit
  minare: [
    [13, 3], [14, 3], [15, 3], [16, 3], [16, 4], [17, 4], [18, 4], [19, 4], [20, 4],
    [20, 5], [21, 5], [22, 5], [23, 5], [24, 5],
  ],
  banu: { x: 13.5, y: 1.5 },
  kapi: { x: 25, y: 5 },

  konusma: [
    { kim: 'Banu', metin: 'Beni kaçırmaya seni mi yolladılar?' },
    { kim: 'Bond', metin: 'Banu... Komutanın kızı sen misin?' },
    { kim: 'Banu', metin: 'Sana söyleyemedim. Artık biliyorsun.' },
    { kim: 'Banu', metin: 'Surun anahtarı bende. Seninle geliyorum.' },
  ],

  kur(oyun) {
    HK.minare(oyun, 12, -2);
    const p = HK.ekrana(this.banu.x, this.banu.y);
    this.durum = {
      asama: 'kule', // kule, konusma, kosu, bitti
      e: oyun.input.keyboard.addKey('E'),
      basili: 0,
      kapiAcik: false,
      ipucu: null,
      banu: { ...this.banu, adim: 0, gorsel: oyun.add.image(p.x, p.y, 'banu').setOrigin(0.5, 1).setDepth(this.banu.x + this.banu.y) },
    };
  },

  // dt saniyedir
  guncelle(oyun, dt) {
    const d = this.durum, bond = oyun.bond;
    const uzak = (n) => Math.hypot(n.x - bond.x, n.y - bond.y);

    if (d.asama === 'kule' && uzak(d.banu) < 1.3) {
      this.ipucuVer(oyun, 'E: Konuş');
      if (Phaser.Input.Keyboard.JustDown(d.e)) this.konus(oyun);
    }
    if (d.asama !== 'kosu') return;

    this.banuKossun(d.banu, dt);
    if (d.kapiAcik) {
      if (bond.x >= this.kapi.x + 1) this.kazan(oyun);
      return;
    }
    const kapida = uzak({ x: this.kapi.x + 0.5, y: this.kapi.y + 0.5 }) < 1.4;
    if (kapida) this.ipucuVer(oyun, oyun.anahtarlar.size === 3 ? 'E basılı tut: Kapıyı aç' : 'Üç anahtar gerekiyor');
    d.basili = kapida && d.e.isDown && oyun.anahtarlar.size === 3 ? d.basili + dt : 0;
    if (d.basili >= 1.5) {
      d.kapiAcik = true;
      oyun.harita.ac(this.kapi.x, this.kapi.y);
      HK.ses('kapi');
    }
  },

  ipucuVer(oyun, metin) {
    if (this.durum.ipucu === metin) return;
    this.durum.ipucu = metin;
    oyun.yazi(metin);
  },

  konus(oyun) {
    this.durum.asama = 'konusma';
    oyun.saat.dur();
    HK.konusma(oyun, this.konusma, () => {
      oyun.anahtarlar.add(3);
      HK.ses('anahtar');
      oyun.saat.sabitle(45);
      oyun.saat.devam();
      oyun.yazi('Minarenin gölgesinden kapıya koş!');
      this.durum.asama = 'kosu';
    });
  },

  // Banu gölge boyunca önden koşar, kapının önünde bekler.
  banuKossun(b, dt) {
    const kare = this.minare[b.adim];
    if (!kare) return;
    const dx = kare[0] + 0.5 - b.x, dy = kare[1] + 0.5 - b.y, yol = Math.hypot(dx, dy), adim = 3.2 * dt;
    if (yol <= adim) {
      b.x += dx; b.y += dy; b.adim++;
    } else {
      b.x += dx / yol * adim; b.y += dy / yol * adim;
    }
    const p = HK.ekrana(b.x, b.y);
    b.gorsel.setPosition(p.x, p.y).setDepth(b.x + b.y);
  },

  kazan(oyun) {
    this.durum.asama = 'bitti';
    oyun.saat.dur();
    oyun.kontrol = false;
    oyun.yazi('Kapı açıldı');
    oyun.time.delayedCall(1500, () => HK.kapanis(oyun, () => oyun.events.emit('bitti')));
  },
};
