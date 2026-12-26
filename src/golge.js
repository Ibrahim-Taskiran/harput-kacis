// Kısalan gölgeler. Sahibi: İbrahim
window.HK = window.HK || {};

HK.Golge = class {
  // kaynaklar: gölge düşüren duvar kareleri [[x, y], ...]; gölge +y yönüne uzar.
  // minare: şafakta kalan tek gölgenin kareleri.
  constructor(oyun, kaynaklar = [], minare = []) {
    this.oyun = oyun;
    this.kaynaklar = kaynaklar;
    this.minare = new Set(minare.map(([x, y]) => x + ',' + y));
    // Zeminin üstünde, x + y derinliğindeki kişilerin altında kalmalı.
    this.cizim = oyun.add.graphics().setDepth(0.1);
    const kur = () => this.kur();
    const titre = () => { this.titreme = 3; };
    oyun.events.on('evre', kur);
    oyun.events.on('evreYaklasiyor', titre);
    // Sahne yeniden başlayınca Phaser bu dinleyicileri kendisi silmez.
    oyun.events.once('shutdown', () => {
      oyun.events.off('evre', kur);
      oyun.events.off('evreYaklasiyor', titre);
    });
    this.kur();
  }

  kur() {
    const boy = this.oyun.saat.evre().golge;
    this.titreme = 0;
    this.cizim.setAlpha(1);
    this.safak = boy === 0;
    this.kareler = this.safak ? this.minare : new Set();
    if (!this.safak) {
      for (const [x, y] of this.kaynaklar) {
        for (let i = 1; i <= boy && !this.oyun.harita.engel(x + 0.5, y + i + 0.5); i++) {
          this.kareler.add(x + ',' + (y + i));
        }
      }
    }
    this.ciz();
  }

  guncelle(dt) {
    if (this.titreme <= 0) return;
    this.titreme = Math.max(0, this.titreme - dt);
    this.cizim.setAlpha(this.titreme ? 0.65 + 0.35 * Math.sin(this.titreme * 25) : 1);
  }

  icinde(x, y) { return this.kareler.has(Math.floor(x) + ',' + Math.floor(y)); }

  minareMi(x, y) { return this.safak && this.icinde(x, y); }

  ciz() {
    const g = this.cizim.clear().fillStyle(0x05070f, 0.6);
    for (const kare of this.kareler) {
      const [x, y] = kare.split(',').map(Number);
      g.fillPoints([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(([a, b]) => HK.ekrana(a, b)), true);
    }
  }
};
