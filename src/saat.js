// Sahibi: IBRAHIM. Tek gece saati, evreler ve üstteki gökyüzü şeridi.
HK.Saat = class {
  constructor(oyun, kalan) {
    this.oyun = oyun; this.kalan = kalan;
    this.g = oyun.add.graphics().setScrollFactor(0).setDepth(15000);
    this.yazi = oyun.add.text(HK.AYAR.ekran.W / 2, 44, '', { fontFamily: 'sans-serif', fontSize: 15, color: '#f0e6d2' }).setOrigin(0.5).setScrollFactor(0).setDepth(15001);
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
    if (e !== this.sonEvre) { this.sonEvre = e; this.uyarildi = false; this.oyun.events.emit('evre', e); }
    this.ciz();
    if (this.kalan <= 0) this.oyun.kaybet('Güneş doğdu');
  }
  ciz() {
    const { W } = HK.AYAR.ekran, en = 420, x0 = W / 2 - en / 2, p = 1 - this.kalan / HK.AYAR.saat.toplam;
    this.g.clear();
    this.g.fillGradientStyle(0x0c1440, 0xf2a37e, 0x0c1440, 0xf2a37e, 0.95).fillRect(x0, 14, en, 16);
    this.g.lineStyle(2, 0xd9c9a3).strokeRect(x0, 14, en, 16);
    this.g.fillStyle(p > 0.85 ? 0xffd45e : 0xf3f0e4).fillCircle(x0 + en * p, 22, 11);
    const sn = Math.ceil(this.kalan);
    this.yazi.setText(`${this.evre().ad}  ${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`);
    this.yazi.setColor(this.kalan < 20 ? '#ff6b57' : '#f0e6d2');
  }
};
