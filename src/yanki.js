// Sahibi: BARAN. Q ile taş atma. Taş yalnız ses çıkarır: nöbetçiyi çeker, arkası boş süt taşını çınlatır. Etrafı göstermez.
// Etrafı görmek için orcik yenir (orcik.js).
HK.Yanki = class {
  constructor(oyun) {
    this.oyun = oyun;
    this.halkalar = [];
    this.dolular = [];              // vurulan dolu taşlar, kısa süre soluk çerçeveyle görünür
    this.bekleme = 0;
    this.orcik = new HK.Orcik(oyun);
    this.g = oyun.add.graphics().setDepth(-400);
    oyun.input.keyboard.on('keydown-Q', () => this.at());
  }
  at() {
    const o = this.oyun;
    if (o.durdu || o.bitti || this.bekleme > 0) return;
    const A = HK.AYAR.yanki, i = o.input.activePointer;
    const d = o.cameras.main.getWorldPoint(i.x, i.y), hedef = HK.izgaraya(d.x, d.y);
    const aci = Math.atan2(hedef.y - o.bond.y, hedef.x - o.bond.x);
    const mesafe = Math.min(A.menzil, HK.uzaklik(hedef, o.bond));
    // Taş ilk duvarda durur
    let x = o.bond.x, y = o.bond.y;
    for (let m = 0; m < mesafe; m += 0.1) {
      const nx = x + Math.cos(aci) * 0.1, ny = y + Math.sin(aci) * 0.1;
      if (o.harita.engel(nx, ny)) break;
      x = nx; y = ny;
    }
    this.bekleme = A.bekleme;
    const a = HK.ekrana(o.bond.x, o.bond.y), b = HK.ekrana(x, y);
    const tas = o.add.circle(a.x, a.y - 30, 4, 0xe8dcc0).setDepth(9000);
    o.tweens.add({ targets: tas, x: b.x, y: b.y, duration: 260, onComplete: () => { tas.destroy(); this.dus(x, y); } });
  }
  dus(x, y) {
    const o = this.oyun, A = HK.AYAR.yanki;
    this.halkalar.push({ x, y, t: 0, ses: true });
    o.events.emit('ses', { x, y, yaricap: A.yaricap, kaynak: 'tas' });
    if (o.nobetciler.some(n => n.durum !== 'baygin' && HK.uzaklik(n, { x, y }) <= A.yaricap)) HK.replik();
    // En yakın süt taşı ses verir: arkası boşsa çınlar, doluysa tok
    const uzak = k => Math.hypot(k.x + 0.5 - x, k.y + 0.5 - y);
    const tas = [...o.harita.bul('O'), ...o.harita.bul('S')].filter(k => uzak(k) < 1.6).sort((p, q) => uzak(p) - uzak(q))[0];
    const bos = tas && o.harita.al(tas.x, tas.y) === 'O';
    HK.ses(bos ? 'cin' : 'tok');
    if (bos) {
      o.harita.bulundu.add(tas.x + ',' + tas.y);
      o.yazi('Çınn! Bu taşın arkası boş.');
    } else if (tas) {
      this.dolular.push({ x: tas.x, y: tas.y, t: 0 });
      o.yazi('Tok. Bu taş dolu.');
    }
  }
  // (x,y) ne kadar aydınlandı: 0-1. Taşın ses halkası aydınlatmaz; orcik ve LD'nin gösterdiği yer aydınlatır
  acik(x, y) {
    const A = HK.AYAR.yanki;
    let en = this.orcik.acik(x, y);
    for (const h of this.halkalar) {
      if (h.ses) continue;
      const cap = Math.min(1, h.t / 0.35) * A.yaricap;
      if (Math.hypot(x - h.x, y - h.y) <= cap) en = Math.max(en, Math.min(1, (A.sure + 0.35 - h.t) / 0.5));
    }
    return Math.max(0, en);
  }
  guncelle(dt) {
    const A = HK.AYAR.yanki;
    this.bekleme = Math.max(0, this.bekleme - dt);
    this.orcik.guncelle(dt);
    this.g.clear();
    this.halkalar = this.halkalar.filter(h => (h.t += dt) < (h.ses ? 0.9 : A.sure + 0.35));
    for (const h of this.halkalar) {
      const r = Math.min(1, h.t / (h.ses ? 0.8 : 0.35)) * A.yaricap, n = [];    // ses halkası: nöbetçinin duyduğu alan
      for (let i = 0; i < 40; i++) n.push({ x: h.x + Math.cos(i * Math.PI / 20) * r, y: h.y + Math.sin(i * Math.PI / 20) * r });
      this.g.lineStyle(2, 0xf4e6c2, 0.7 * (1 - h.t / (h.ses ? 0.9 : A.sure + 0.35)));
      HK.zemineCiz(this.g, n); this.g.strokePath();
    }
    this.dolular = this.dolular.filter(k => (k.t += dt) < A.sure);
    for (const k of this.dolular) {
      this.g.lineStyle(3, 0x8a8fa8, 0.8 * (1 - k.t / A.sure)); HK.kareCiz(this.g, k.x, k.y); this.g.strokePath();
    }
    for (const ad of this.oyun.harita.bulundu) {
      const [x, y] = ad.split(',').map(Number);
      if (this.oyun.harita.al(x, y) !== 'O') continue;
      this.g.lineStyle(3, 0xffe9a8, 0.9); HK.kareCiz(this.g, x, y); this.g.strokePath();
    }
  }
};
