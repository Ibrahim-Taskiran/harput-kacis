// Sahibi: HUSEYIN. Bütün dokular burada. Kod dokuları adıyla çağırır:
// zemin, disari, duvar, duvarAlcak, sut, sutun, kapi, bond, nobetci, banu, anahtar, mektup
// Hazır görsel koymak için: dosyayı assets/gorsel/ altına at, DOSYALAR'a ekle. Aynı adlı geçici çizim devre dışı kalır.
// Görsel kare tabanlıysa genişliği 96 piksel olmalı ve alt kenarı karenin alt köşesine değmeli.
HK.DOSYALAR = {
  // zemin: './assets/gorsel/paket/zemin.png',
};
HK.Yukle = class extends Phaser.Scene {
  constructor() { super('Yukle'); }
  preload() {
    for (const [ad, yol] of Object.entries(HK.DOSYALAR)) this.load.image(ad, yol);
    this.load.on('loaderror', d => console.warn('Görsel bulunamadı:', d.src));
  }
  create() {
    const { W, H } = HK.AYAR.kare;
    const doku = (ad, w, h, ciz) => {
      if (this.textures.exists(ad)) return;
      const g = this.make.graphics({ add: false }); ciz(g); g.generateTexture(ad, w, h); g.destroy();
    };
    const cokgen = (g, renk, n) => { g.fillStyle(renk); g.fillPoints(n.map(([x, y]) => ({ x, y })), true); };
    const blok = (ad, yuk, ust, sol, sag) => doku(ad, W, H + yuk, g => {
      cokgen(g, sol, [[0, H / 2], [W / 2, H], [W / 2, H + yuk], [0, H / 2 + yuk]]);
      cokgen(g, sag, [[W, H / 2], [W / 2, H], [W / 2, H + yuk], [W, H / 2 + yuk]]);
      cokgen(g, ust, [[W / 2, 0], [W, H / 2], [W / 2, H], [0, H / 2]]);
    });
    const dortgen = (ad, renk, cizgi) => doku(ad, W, H, g => {
      cokgen(g, cizgi, [[W / 2, 0], [W, H / 2], [W / 2, H], [0, H / 2]]);
      cokgen(g, renk, [[W / 2, 1.5], [W - 3, H / 2], [W / 2, H - 1.5], [3, H / 2]]);
    });
    dortgen('zemin', 0x8d8a96, 0x77747f);
    dortgen('disari', 0xa39a72, 0x938a63);
    blok('duvar', 46, 0xb0a89c, 0x7a7268, 0x91887c);
    blok('duvarAlcak', 10, 0xb0a89c, 0x7a7268, 0x91887c);
    blok('sut', 46, 0xfff3d6, 0xd9c9a3, 0xeadcb8);
    blok('sutun', 60, 0xc2b8a8, 0x8a8175, 0xa3998b);
    blok('kapi', 46, 0x9a6a3a, 0x6b4522, 0x7f5530);
    const kisi = (ad, govde, sarik, kusak) => doku(ad, 40, 64, g => {
      g.fillStyle(0x000000, 0.35); g.fillEllipse(20, 59, 28, 10);
      g.fillStyle(govde); g.fillRoundedRect(9, 24, 22, 35, 7);
      g.fillStyle(kusak); g.fillRect(9, 38, 22, 6);
      g.fillStyle(0xe2b48c); g.fillCircle(20, 16, 9);
      g.fillStyle(sarik); g.fillRoundedRect(10, 4, 20, 9, 4);
    });
    kisi('bond', 0x2d2d38, 0x1b1b22, 0xd23b3b);
    kisi('nobetci', 0x3f6fae, 0xe8e2d2, 0x274a78);
    kisi('banu', 0x8f3f6b, 0xf0d9e6, 0xe0b34a);
    doku('anahtar', 30, 34, g => {
      g.lineStyle(4, 0xffd45e); g.strokeCircle(9, 12, 6);
      g.fillStyle(0xffd45e); g.fillRect(14, 10, 14, 4); g.fillRect(24, 12, 4, 7); g.fillRect(18, 12, 3, 5);
    });
    doku('mektup', 30, 30, g => {
      g.fillStyle(0xf6ecd0); g.fillRect(3, 6, 24, 17); g.fillStyle(0xb03030); g.fillCircle(15, 15, 3.5);
    });
    // Geliştirirken: index.html?bolum=3 doğrudan o bölümü açar
    const b = Number(new URLSearchParams(location.search).get('bolum'));
    HK.BOLUMLER[b] ? this.scene.start('Oyun', { bolum: b }) : this.scene.start('Baslangic');
  }
};
