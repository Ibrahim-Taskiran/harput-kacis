// Sahibi: BARAN. Üç görsel, üç cümle, 13,5 saniye. Herhangi bir tuşla ya da tıklamayla geçilir.
HK.Acilis = class extends Phaser.Scene {
  constructor() { super('Acilis'); }
  create() {
    const { W, H } = HK.AYAR.ekran;
    HK.muzik.cal('hareketli');
    this.bitti = false; this.sira = 0; this.resim = null;
    this.kareler = [
      [() => this.kale(), 'Yıl 1122. Urfa Kontu\'nun gözü Harput Kalesi\'ndeydi.'],
      [() => this.yol(), 'Kimseye güvenmedi, casus kılığında kaleye kendisi girdi.\nGörevi: kalenin sırlarını çalmak, Belek Gazi\'nin kızını kaçırmak.'],
      [() => this.hucre(), 'Daha ilk gece yakalandı.']
    ];
    this.metin = this.add.text(W / 2, 436, '', { fontFamily: 'Georgia, serif', fontSize: 25, color: '#f0e6d2', align: 'center', lineSpacing: 8 }).setOrigin(0.5);
    this.add.text(W / 2, H - 24, 'Geçmek için bir tuşa bas', { fontFamily: 'sans-serif', fontSize: 14, color: '#8a8fa8' }).setOrigin(0.5);
    this.goster();
    this.time.addEvent({ delay: 4500, loop: true, callback: () => this.goster() });
    // Başla'ya basan tuş hâlâ basılıysa sahne hemen geçilmesin
    this.time.delayedCall(250, () => {
      this.input.keyboard.once('keydown', () => this.bitir());
      this.input.once('pointerdown', () => this.bitir());
    });
  }
  goster() {
    if (this.sira >= this.kareler.length) return this.bitir();
    const [ciz, yazi] = this.kareler[this.sira++], eski = this.resim;
    if (eski) this.tweens.add({ targets: eski, alpha: 0, duration: 500, onComplete: () => eski.destroy() });
    this.resim = this.add.container(0, 0, ciz()).setAlpha(0);
    this.metin.setText(yazi).setAlpha(0);
    this.tweens.add({ targets: [this.resim, this.metin], alpha: 1, duration: 600 });
  }
  bitir() {
    if (this.bitti) return;
    this.bitti = true;
    this.scene.start('Oyun', { bolum: 1 });
  }

  // ---------- Görseller: 960 x 370, üstte ----------
  gokyuzu(g, ust, alt) { g.fillGradientStyle(ust, ust, alt, alt, 1).fillRect(0, 0, HK.AYAR.ekran.W, 370); }
  cokgen(g, renk, n, alfa = 1) { g.fillStyle(renk, alfa).fillPoints(n.map(([x, y]) => ({ x, y })), true); }
  // Mazgallı sur parçası
  sur(g, renk, x, y, en, boy) {
    g.fillStyle(renk).fillRect(x, y, en, boy);
    for (let i = 0; i + 10 <= en; i += 20) g.fillRect(x + i, y - 10, 10, 10);
  }
  mesale(x, y, boy = 1) {
    const isik = this.add.circle(x, y, 20 * boy, 0xff9a3c, 0.22), alev = this.add.circle(x, y, 4 * boy, 0xffb04a);
    this.tweens.add({ targets: isik, scale: 1.35, alpha: 0.12, duration: 260 + x % 90, yoyo: true, repeat: -1 });
    return [isik, alev];
  }
  kale() {
    const g = this.add.graphics();
    this.gokyuzu(g, 0x070b22, 0x1d2856);
    g.fillStyle(0xdfe6f5, 0.12).fillCircle(745, 88, 58).fillStyle(0xdfe6f5).fillCircle(745, 88, 34);
    for (let i = 0; i < 46; i++) g.fillStyle(0xdfe6f5, 0.25 + (i % 4) * 0.15).fillRect((i * 211) % 960, (i * 97) % 190, 2, 2);
    this.cokgen(g, 0x141b3c, [[0, 330], [170, 270], [330, 300], [620, 250], [960, 310], [960, 370], [0, 370]]);
    this.cokgen(g, 0x0a0e22, [[120, 370], [270, 246], [350, 226], [640, 222], [730, 262], [860, 370]]);
    this.sur(g, 0x232a4c, 300, 168, 350, 70);
    this.sur(g, 0x2b3359, 280, 128, 60, 118); this.sur(g, 0x2b3359, 446, 104, 80, 132); this.sur(g, 0x2b3359, 622, 134, 60, 112);
    g.fillStyle(0x0a0e22).fillRect(472, 192, 28, 46).fillCircle(486, 192, 14);
    return [g, ...this.mesale(458, 196), ...this.mesale(514, 196), ...this.mesale(310, 160), ...this.mesale(652, 164)];
  }
  yol() {
    const g = this.add.graphics();
    this.gokyuzu(g, 0x0a1030, 0x33406f);
    this.cokgen(g, 0x1a2246, [[0, 270], [260, 220], [480, 250], [700, 176], [960, 236], [960, 370], [0, 370]]);
    this.sur(g, 0x2b3359, 660, 140, 100, 44); this.sur(g, 0x323b66, 650, 118, 24, 66); this.sur(g, 0x323b66, 746, 118, 24, 66);
    this.cokgen(g, 0x0c1129, [[0, 316], [420, 290], [960, 306], [960, 370], [0, 370]]);
    this.cokgen(g, 0x3b4470, [[210, 370], [400, 370], [560, 292], [700, 186], [690, 186], [530, 288]]);
    const bond = this.add.image(300, 352, 'bond').setOrigin(0.5, 0.92);
    bond.setScale(150 / bond.height);
    this.tweens.add({ targets: bond, x: 350, y: 342, duration: 4500 });
    this.tweens.add({ targets: bond, angle: { from: -2, to: 2 }, duration: 380, yoyo: true, repeat: -1 });
    return [g, ...this.mesale(710, 160, 0.6), bond];
  }
  hucre() {
    const g = this.add.graphics(), on = this.add.graphics();
    g.fillStyle(0x0a0d1c).fillRect(0, 0, 960, 370);
    for (let y = 0; y < 6; y++) for (let x = -1; x < 11; x++) g.fillStyle((x * 3 + y) % 4 ? 0x171c36 : 0x1c2240).fillRect(x * 96 + (y % 2) * 48 + 2, y * 50 + 2, 92, 46);
    g.fillStyle(0x0f1329).fillRect(0, 300, 960, 70);
    g.fillStyle(0x3b4a86).fillRect(430, 50, 100, 70);
    this.cokgen(g, 0x5b6db0, [[430, 120], [530, 120], [610, 350], [390, 350]], 0.3);
    g.fillStyle(0x0a0d1c); for (let i = 0; i < 4; i++) g.fillRect(446 + i * 22, 50, 5, 70);
    const bond = this.add.image(511, 340, 'bond').setOrigin(0.5, 0.92), bekci = this.add.image(790, 356, 'nobetci').setOrigin(0.5, 0.92).setFlipX(true);
    bond.setScale(130 / bond.height); bekci.setScale(165 / bekci.height);
    on.fillStyle(0x05060c); for (let i = 0; i < 9; i++) on.fillRect(250 + i * 58, 0, 9, 370);
    on.fillRect(250, 40, 473, 9).fillRect(250, 318, 473, 9);
    return [g, bond, on, ...this.mesale(880, 130, 1.4), bekci];
  }
};
