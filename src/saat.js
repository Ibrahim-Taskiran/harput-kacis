// Gecenin saati ve gökyüzü şeridi. Sahibi: İbrahim
window.HK = window.HK || {};

HK.GECE = 300;
// Bir evre, kalan süre "bitis" değerine inince biter.
HK.EVRELER = [
  { ad: 'Gece',          bitis: 200, gorus: 2.5, golge: 3, nobetci: 4, ton: 0x141c44 },
  { ad: 'Ay alçalıyor',  bitis: 100, gorus: 4,   golge: 2, nobetci: 5, ton: 0x2a3468 },
  { ad: 'Alacakaranlık', bitis: 45,  gorus: 6,   golge: 1, nobetci: 6, ton: 0x6a5a86 },
  { ad: 'Şafak',         bitis: 0,   gorus: 99,  golge: 0, nobetci: 7, ton: 0xe6b0b4 },
];

HK.Saat = class {
  constructor(oyun, kalan = HK.GECE) {
    this.oyun = oyun;
    this.kalan = kalan;
    this.duruyor = false;
    this.simdiki = this.evre();
    this.uyarilan = null;
    this.cizim = oyun.add.graphics().setScrollFactor(0).setDepth(1000);
    this.metin = oyun.add.text(oyun.scale.width / 2, 58, '', {
      fontFamily: 'Georgia, serif', fontSize: '18px', color: '#ffffff', stroke: '#000000', strokeThickness: 3,
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(1001);
    this.ciz();
  }

  evre() {
    return HK.EVRELER.find((e) => this.kalan > e.bitis) || HK.EVRELER[HK.EVRELER.length - 1];
  }

  dur() { this.duruyor = true; }
  devam() { this.duruyor = false; }

  // Final koşusu: herkes aynı süreyle başlar.
  sabitle(saniye) {
    this.kalan = saniye;
    this.evreyiDenetle();
    this.ciz();
  }

  // dt saniyedir
  guncelle(dt) {
    if (this.duruyor || this.kalan <= 0) return;
    this.kalan = Math.max(0, this.kalan - dt);
    this.evreyiDenetle();
    const e = this.simdiki;
    if (e.bitis > 0 && this.kalan - e.bitis <= 3 && this.uyarilan !== e) {
      this.uyarilan = e;
      HK.ses('horoz');
      this.oyun.events.emit('evreYaklasiyor');
    }
    this.ciz();
    if (this.kalan === 0) this.oyun.kaybet('Güneş doğdu');
  }

  evreyiDenetle() {
    const yeni = this.evre();
    if (yeni === this.simdiki) return;
    this.simdiki = yeni;
    this.oyun.events.emit('evre', yeni);
  }

  // Ay soldan sağa alçalır, şafakta sağdan güneş yükselir.
  ciz() {
    const g = this.cizim.clear();
    const en = 360, boy = 44, sol = (this.oyun.scale.width - en) / 2, ust = 10;
    const p = 1 - this.kalan / HK.GECE;
    g.fillStyle(this.simdiki.ton, 0.95).fillRect(sol, ust, en, boy);
    g.fillStyle(0xdfe6f5).fillCircle(sol + 14 + p * (en - 60), ust + 12 + p * 20, 8);
    const safak = HK.EVRELER[2].bitis;
    if (this.kalan < safak) {
      const y = 1 - this.kalan / safak;
      g.fillStyle(0xff9a3c).fillCircle(sol + en - 20, ust + boy - 10 - y * 22, 10);
    }
    g.lineStyle(1, 0xffffff, 0.35);
    for (const e of HK.EVRELER) {
      const x = sol + (1 - e.bitis / HK.GECE) * en;
      g.lineBetween(x, ust + boy - 8, x, ust + boy);
    }
    g.lineStyle(2, 0x0a0d1c).strokeRect(sol, ust, en, boy);
    this.metin.setText(Math.ceil(this.kalan) + ' sn').setColor(this.kalan <= 10 ? '#ff7a5c' : '#ffffff');
  }
};
