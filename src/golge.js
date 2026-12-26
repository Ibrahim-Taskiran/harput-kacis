// Sahibi: IBRAHIM. Sütunların (D) gölgesi evreye göre kısalır. Şafakta yalnız minare gölgesi (m) kalır.
HK.Golge = class {
  constructor(oyun) {
    this.oyun = oyun;
    this.g = oyun.add.graphics().setDepth(-600);
    this.hesapla();
    oyun.events.on('evre', this.hesapla, this);
    oyun.events.on('update', this.goster, this);
    oyun.events.once('shutdown', () => { oyun.events.off('evre', this.hesapla, this); oyun.events.off('update', this.goster, this); });
  }
  hesapla() {
    const h = this.oyun.harita, evre = this.oyun.saat.evre();
    this.kareler = new Set();
    for (const s of h.bul('D')) {
      for (let i = 1; i <= evre.golge && !h.engel(s.x + i, s.y); i++) this.kareler.add((s.x + i) + ',' + s.y);
    }
    if (evre.golge === 0) for (const k of h.bul('m')) this.kareler.add(k.x + ',' + k.y);
    this.g.clear();
    for (const k of this.kareler) {
      const [x, y] = k.split(',').map(Number);
      this.g.fillStyle(0x0a1030, 0.72); HK.kareCiz(this.g, x, y); this.g.fillPath();
      this.g.lineStyle(1.5, 0x7d98ff, 0.55); HK.kareCiz(this.g, x, y, 0.06); this.g.strokePath();
    }
  }
  // Gölgeler kısalmadan önce titrer; Bond gölgedeyken maviye döner
  goster() {
    const { saat, bond } = this.oyun, kala = saat.kalan - saat.evre().bit;
    const titrer = saat.evre().bit > 0 && kala < HK.AYAR.saat.uyari;
    this.g.setAlpha(titrer ? 0.6 + 0.4 * Math.sin(kala * 20) : 1);
    if (this.icinde(bond.x, bond.y) && !bond.atiliyor) bond.resim.setTint(0x7d98ff); else bond.resim.clearTint();
  }
  icinde(x, y) { return this.kareler.has(Math.floor(x) + ',' + Math.floor(y)); }
  minareMi(x, y) { return this.oyun.harita.al(x, y) === 'm' && this.icinde(x, y); }
};
