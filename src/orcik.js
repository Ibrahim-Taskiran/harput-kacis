// Sahibi: BARAN. Orcik: cevizli Harput tatlısı. F ile yenir; Bond bir süre karanlıkta etrafını görür, gizli taşları ve kapıları bulur. Etkisi bitince zamanla yeniden dolar.
// Taş artık yalnız ses çıkarır (yanki.js); etrafı gösteren tek şey budur. Süreler ve yarıçap ayarlar.js'te.
(function () {
  const doku = t => {
    if (t.exists('orcik')) return;
    const d = t.createCanvas('orcik', 72, 104), c = d.getContext();
    const daire = (renk, x, y, r, ry) => { c.fillStyle = renk; c.beginPath(); c.ellipse(x, y, r, ry, 0, 0, 7); c.fill(); };
    c.scale(2, 2); c.translate(18, 27); c.rotate(0.28);
    c.strokeStyle = '#e9dcc0'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -17); c.quadraticCurveTo(-5, -25, 1, -24); c.quadraticCurveTo(5, -23, 0, -17); c.stroke();
    const boncuk = [[-13, 5], [-6.5, 6.4], [0.5, 6.9], [7.5, 6.5], [14, 5.2]];   // ipe dizili cevizler
    for (const [y, r] of boncuk) daire('#3d1a0c', 0, y, r + 1.4, r * 0.86 + 1.4);
    for (const [y, r] of boncuk) { daire('#8a4420', 0, y, r, r * 0.86); daire('#a85a2c', -r * 0.15, y - r * 0.12, r * 0.72, r * 0.6); daire('#e0a064', -r * 0.38, y - r * 0.32, r * 0.24, r * 0.17); }
    d.refresh();
    const f = d.get();                           // 2 kat çizilir, yarı boyda görünür
    for (const k of ['width', 'height', 'halfWidth', 'halfHeight', 'cutWidth', 'cutHeight', 'centerX', 'centerY']) f[k] /= 2;
    f.data.sourceSize.w /= 2; f.data.sourceSize.h /= 2;
  };

  HK.Orcik = class {
    constructor(oyun) {
      this.oyun = oyun;
      this.kalan = 0;                            // etkisinin bitmesine kalan sn
      this.bekleme = 0;                          // dolmasına kalan sn, 0 iken yenebilir. Her bölüme dolu girilir
      this.t = 0;
      doku(oyun.textures);
      this.g = oyun.add.graphics().setDepth(-399);
      this.gostergeKur();
      oyun.input.keyboard.on('keydown-F', () => this.ye());
      const ciz = () => this.ciz();
      oyun.events.on('postupdate', ciz); oyun.events.once('shutdown', () => oyun.events.off('postupdate', ciz));
    }
    gostergeKur() {
      const o = this.oyun, y = HK.AYAR.ekran.H - 32, sabit = (n, d) => n.setScrollFactor(0).setDepth(d);
      this.kutu = sabit(o.add.graphics(), 15000);
      this.tus = HK.tus ? sabit(HK.tus(o, 214, y, 'F'), 15001) : sabit(o.add.text(214, y, 'F', { fontFamily: 'sans-serif', fontSize: 16, color: '#f0e6d2' }).setOrigin(0.5), 15001);
      this.simge = sabit(o.add.image(248, y, 'orcik').setScale(0.62), 15001);
      this.yazi = sabit(o.add.text(264, y, '', { fontFamily: 'sans-serif', fontSize: 17, color: '#f0e6d2' }).setOrigin(0, 0.5), 15002);
    }
    ye() {
      const o = this.oyun, A = HK.AYAR.orcik;
      if (o.durdu || o.bitti || this.kalan > 0) return;
      if (this.bekleme > 0) return o.yazi(`Orcik doluyor. ${Math.ceil(this.bekleme)} sn sonra yiyebilirsin.`, 1500);
      this.kalan = A.sure; this.bekleme = A.dolma; this.t = 0;
      HK.ses('orcikYe');
      const r = o.bond.resim, s = o.add.image(r.x, r.y - 84, 'orcik').setDepth(9550).setScale(0.9);
      o.tweens.add({ targets: s, y: r.y - 58, scale: 0.15, alpha: { from: 1, to: 0.2 }, duration: 420, ease: 'Back.easeIn', onComplete: () => s.destroy() });
      if (!o.registry.get('orcikTatti')) { o.registry.set('orcikTatti', true); o.balon(o.bond, 'Oh! Gözüm açıldı.'); }
    }
    // (x,y) orcikle ne kadar aydınlandı: 0-1
    acik(x, y) {
      if (this.kalan <= 0) return 0;
      const A = HK.AYAR.orcik, b = this.oyun.bond, u = Math.hypot(x - b.x, y - b.y), kenar = Math.min(1, this.t / 0.4) * A.yaricap + 1 - u;
      return kenar <= 0 ? 0 : Math.min(1, kenar) * Math.min(1, this.kalan / 1.2) * (1 - 0.25 * u / A.yaricap);
    }
    // yanki.js her karede çağırır; konuşmada ve duraklatmada süre işlemez
    guncelle(dt) {
      if (this.oyun.durdu) return;
      this.t += dt;
      if (this.kalan > 0) {
        this.kalan = Math.max(0, this.kalan - dt);
        this.oyun.harita.orcikleBul(this.oyun.bond, Math.min(1, this.t / 0.7) * HK.AYAR.orcik.yaricap);   // halka büyüdükçe
      }
      else if (this.bekleme > 0 && (this.bekleme = Math.max(0, this.bekleme - dt)) === 0) {
        HK.ses('orcikDoldu');
        this.oyun.tweens.add({ targets: this.simge, scale: { from: 1.1, to: 0.62 }, duration: 420, ease: 'Bounce.easeOut' });
      }
    }
    ciz() {
      const o = this.oyun, A = HK.AYAR.orcik, H = HK.AYAR.ekran.H, y = H - 32;
      // Yenince Bond'un çevresinde büyüyen altın halka
      this.g.clear();
      if (this.kalan > 0 && this.t < 0.7) {
        const r = this.t / 0.7 * A.yaricap, n = [];
        for (let i = 0; i < 40; i++) n.push({ x: o.bond.x + Math.cos(i * Math.PI / 20) * r, y: o.bond.y + Math.sin(i * Math.PI / 20) * r });
        this.g.lineStyle(3, 0xffc86a, 0.8 * (1 - this.t / 0.7)); HK.zemineCiz(this.g, n); this.g.strokePath();
      }
      // Tuşun çevresindeki halka: yerken boşalır, sonra yavaşça dolar
      const etkin = this.kalan > 0, dolu = etkin ? this.kalan / A.sure : 1 - this.bekleme / A.dolma, k = this.kutu.clear();
      k.fillStyle(0x0b1022, 0.75).fillRoundedRect(192, y - 20, 172, 40, 10).lineStyle(1.5, 0xc9a24a, 0.7).strokeRoundedRect(192, y - 20, 172, 40, 10);
      k.lineStyle(3, etkin ? 0xff9a3c : dolu >= 1 ? 0xffd45e : 0x7f8cc0, 1).beginPath().arc(214, y, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * dolu).strokePath();
      this.yazi.setText(etkin ? `Etkin: ${Math.ceil(this.kalan)}` : this.bekleme > 0 ? `Doluyor: ${Math.ceil(this.bekleme)}` : 'Orcik hazır');
      this.simge.setAlpha(etkin ? 1 : 0.35 + 0.65 * dolu);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    Object.assign(HK.SESLER, {
      orcikDoldu(c, h, t) { HK.nota(c, h, t, { f: 587, sure: 0.12, tur: 'triangle', guc: 0.12 }); HK.nota(c, h, t + 0.08, { f: 880, sure: 0.22, tur: 'triangle', guc: 0.12 }); },
      orcikYe(c, h, t) {
        for (const [i, f] of [190, 150, 175].entries()) HK.nota(c, h, t + i * 0.09, { f, sure: 0.06, tur: 'square', guc: 0.06 });
        for (const [i, f] of [392, 523, 784].entries()) HK.nota(c, h, t + 0.3 + i * 0.08, { f, sure: 0.4, tur: 'sine', guc: 0.09 });
      }
    });
    // "Nasıl oynanır" ekranı: taşın yeni anlamı ve orcik satırı
    const nasil = HK.nasil;
    if (nasil) HK.nasil = (s, kapandi) => {
      nasil(s, kapandi);
      const kap = s.children.list.filter(n => n.type === 'Container' && n.depth === 100).pop();
      if (!kap) return;
      for (const n of kap.list) if (n.type === 'Text') {
        if (n.text === 'Yankı yolu gösterir, nöbetçiyi çeker') n.setText('Ses çıkarır, nöbetçi oraya gider');
        if (n.text === 'Kapatmak için bir tuşa bas') n.setY(490).setFontSize(14);
      }
      doku(s.textures);
      const { W } = HK.AYAR.ekran;
      kap.add([HK.tus(s, W / 2 - 208, 466, 'F'), s.add.image(W / 2 - 176, 466, 'orcik').setScale(0.55),
        s.add.text(W / 2 - 158, 465, 'ORCİK YE: karanlıkta görürsün, gizli taş ve kapıları bulursun', { fontFamily: 'Metin', fontSize: 15, color: '#ffd98a' }).setOrigin(0, 0.5)]);
    };
  });
})();
