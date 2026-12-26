// Sahibi: HUSEYIN. Bölümlere eşya, şamdan ve oda ışığı ekler. Bölüm tanımında:
//   dekor: [{ doku: 'masa', x: 2, y: 6 }]                 eşya karesine girilmez, arkası görünmez
//   samdanlar: [[1, 3]]                                    yalnız görüntü, üstünden geçilir
//   (E ile çalışan nokta eklemek için: harita.nokta(x, y, 'E  Dinle', () => { ... }))
//   isiklar: [{ x, y, yaricap, guc, oda: [x1, y1, x2, y2] }]   odanın içinde kalan ışık
HK.ESYALAR = ['masa', 'sandik', 'fici', 'ficilar', 'sandiklar', 'yigin', 'sandalye'];
for (const ad of HK.ESYALAR) HK.DOSYALAR[ad] = `./assets/gorsel/paket/${ad}.png`;

HK.Harita = class extends HK.Harita {
  constructor(oyun, tanim) {
    super(oyun, tanim);
    this.dolu = new Set();
    this.dekorlar = [];
    this.isiklar = tanim.isiklar || [];
    this.gezenIsik = null;            // sahnelerde yürüyen kişinin ışığı: { x, y, yaricap, guc }
    for (const { doku, x, y } of tanim.dekor || []) {
      const e = HK.ekrana(x + 0.5, y + 0.5), r = oyun.add.image(e.x, e.y, doku).setDepth(x + y + 1);
      r.setOrigin(0.5, (r.height - HK.AYAR.kare.H / 2) / r.height);
      this.dolu.add(x + ',' + y);
      this.dekorlar.push({ x: x + 0.5, y: y + 0.5, r });
      // Aynı karedeki belge eşyanın üstünde durur
      for (const k of this.esyalar) if (k.x === x + 0.5 && k.y === y + 0.5) { k.resim.y -= 22; k.resim.setDepth(x + y + 1.1); }
    }
  }
  engel(x, y) { return super.engel(x, y) || (!!this.dolu && this.dolu.has(Math.floor(x) + ',' + Math.floor(y))); }
  aydinlik(x, y) {
    let en = super.aydinlik(x, y);
    for (const i of this.gezenIsik ? [...this.isiklar, this.gezenIsik] : this.isiklar) {
      if (i.oda && (x < i.oda[0] || y < i.oda[1] || x > i.oda[2] || y > i.oda[3])) continue;
      en = Math.max(en, i.guc * (1 - Math.hypot(x - i.x, y - i.y) / i.yaricap));
    }
    return en;
  }
  isikVer() {
    super.isikVer();
    // Alevler ilk çizimde yakılır: HK.alev'in dokuları o zaman hazırdır
    if (!this.yandi) { this.yandi = true; (this.oyun.tanim.samdanlar || []).forEach(([x, y]) => this.samdan(x, y)); }
    const ton = this.oyun.saat.evre().ton;
    for (const d of this.dekorlar) {
      const l = this.aydinlik(d.x, d.y), [r, g, b] = ton.map(t => Math.min(255, Math.round(255 * l * (0.5 + t / 2))));
      d.r.setTint((r << 16) | (g << 8) | b);
    }
  }
  // Bond yaklaşınca yazısı çıkan, E ile çalışan görünmez nokta. Kaldırmak için dönen değer noktaSil'e verilir.
  nokta(x, y, yazi, is) {
    const n = { tur: 'nokta', x: x + 0.5, y: y + 0.5, yazi, is, resim: this.oyun.add.image(0, 0, 'mektup').setVisible(false) };
    this.esyalar.unshift(n);
    return n;
  }
  noktaSil(n) { n.resim.destroy(); this.esyalar = this.esyalar.filter(e => e !== n); }
  // Kapalı kapı gibi sonradan kalkacak engel; dönen işlev kaldırır
  engelKoy(x, y, doku) {
    const e = HK.ekrana(x + 0.5, y + 0.5), r = this.oyun.add.image(e.x, e.y, doku).setDepth(x + y + 1);
    r.setOrigin(0.5, (r.height - HK.AYAR.kare.H / 2) / r.height);
    const d = { x: x + 0.5, y: y + 0.5, r };
    this.dolu.add(x + ',' + y); this.dekorlar.push(d);
    return () => { r.destroy(); this.dolu.delete(x + ',' + y); this.dekorlar = this.dekorlar.filter(k => k !== d); };
  }
  samdan(x, y) {
    const o = this.oyun, e = HK.ekrana(x + 0.5, y + 0.5), der = x + y + 0.9;
    o.add.ellipse(e.x, e.y, 18, 8, 0x2a1b10).setDepth(der);
    o.add.rectangle(e.x, e.y - 17, 4, 34, 0x8a6a34).setDepth(der);
    if (HK.alev) HK.alev(o, e.x, e.y - 38, 0.6, der + 0.01);
  }
};
