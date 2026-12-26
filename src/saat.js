// Sahibi: IBRAHIM. Tek gece saati, evreler ve üstteki gökyüzü şeridi.
HK.Saat = class {
  constructor(oyun, kalan) {
    this.oyun = oyun; this.kalan = kalan;
    const sabit = n => n.setScrollFactor(0);
    this.g = sabit(oyun.add.graphics()).setDepth(15000);
    this.yazi = sabit(oyun.add.text(HK.AYAR.ekran.W / 2, 54, '', { fontFamily: 'sans-serif', fontSize: 15, color: '#f0e6d2', stroke: '#05060c', strokeThickness: 4 })).setOrigin(0.5).setDepth(15001);
    this.parlama = sabit(oyun.add.rectangle(0, 0, HK.AYAR.ekran.W, HK.AYAR.ekran.H, 0xffd9b0)).setOrigin(0).setDepth(14000).setAlpha(0);
    this.sonEvre = this.evre(); this.uyarildi = false;
  }
  evre() { const e = HK.AYAR.evreler; return e.find(v => this.kalan > v.bit) || e[e.length - 1]; }
  // 3. anahtardan sonra: HK.AYAR.saat.final
  sabitle(sn) { this.kalan = sn; }
  guncelle(dt) {
    this.kalan = Math.max(0, this.kalan - dt);
    const r = this.oyun.registry; r.set('toplam', (r.get('toplam') || 0) + dt);
    const e = this.evre();
    if (e.bit > 0 && this.kalan - e.bit < HK.AYAR.saat.uyari && !this.uyarildi) {
      this.uyarildi = true; HK.ses('horoz'); this.oyun.yazi('Gökyüzü ağarıyor, gölgeler kısalacak!');
    }
    if (e !== this.sonEvre) {
      this.sonEvre = e; this.uyarildi = false; this.oyun.events.emit('evre', e);
      this.oyun.tweens.add({ targets: this.parlama, alpha: { from: 0.35, to: 0 }, duration: 900 });
    }
    this.ciz();
    if (this.kalan <= 0) this.oyun.kaybet('Güneş doğdu');
  }
  ciz() {
    const { W } = HK.AYAR.ekran, { evreler, saat } = HK.AYAR, g = this.g;
    const en = 420, boy = 28, x0 = W / 2 - en / 2, y0 = 12, p = 1 - this.kalan / saat.toplam;
    const safak = evreler[evreler.length - 2].bit, simdi = this.evre();
    g.clear();
    // Her evre kendi rengiyle bir dilim; içinde bulunulan dilim parlak
    const renkler = [0x0c1440, 0x26336f, 0x7a5a8c, 0xf2a37e, 0xffd0a0];
    let sol = 0;
    evreler.forEach((e, i) => {
      const sag = 1 - e.bit / saat.toplam;
      g.fillGradientStyle(renkler[i], renkler[i + 1], renkler[i], renkler[i + 1], e === simdi ? 1 : 0.55).fillRect(x0 + sol * en, y0, (sag - sol) * en, boy);
      if (i) g.lineStyle(1, 0xf0e6d2, 0.6).lineBetween(x0 + sol * en, y0, x0 + sol * en, y0 + boy);
      sol = sag;
    });
    g.fillStyle(0xffffff, 0.7);
    for (let i = 0; i < 12; i++) g.fillRect(x0 + 10 + i * 19, y0 + 4 + (i * 7) % 18, 2, 2);
    g.lineStyle(2, 0xd9c9a3).strokeRect(x0, y0, en, boy);
    // Ay alçalır, şafakta yerini yükselen güneşe bırakır
    if (this.kalan > safak) {
      const a = p / (1 - safak / saat.toplam);
      g.fillStyle(0xf3f0e4).fillCircle(x0 + en * p, y0 + 8 + a * 14, 9);
    } else g.fillStyle(0xffd45e).fillCircle(x0 + en * p, y0 + boy - 4 - (1 - this.kalan / safak) * 18, 11);
    const sn = Math.ceil(this.kalan);
    this.yazi.setText(`${simdi.ad}  ${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`);
    this.yazi.setColor(this.kalan < 20 ? '#ff6b57' : '#f0e6d2');
  }
};
