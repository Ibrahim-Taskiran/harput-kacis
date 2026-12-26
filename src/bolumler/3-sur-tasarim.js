// Sahibi: BARAN. 3. bölümün (Surlar) yeni haritası. Hikâye, kule konuşması ve final 3-surlar.js ile harput.js'te (İbrahim), oraya dokunmaz (yalnız final koşusunda Banu'nun yürüyüşü burada).
// Batı burcundan iki yol çıkar: üstteki kapı sur yoluna, alttaki kapı mühimmat odasına. O odanın duvarındaki taş çınlar ve güney yoluna açılır.
// Kapının önündeki x 19-24, y 3-5 kareleri boş kalmalı: kapanış sahnesinde Belek Gazi oradan gelir.
(function () {
  const B = HK.BOLUMLER[3];
  Object.assign(B, {
    ipucu: 'Kuleye iki yol var: üstte sur yolu, altta duvarı çınlayan mühimmat odası.',
    harita: [
      '##########################    ',
      '#.....#......#...#.......#dddd',
      '#.B...#......#.Z.#..##...#dddd',
      '#............#...#.......#dddd',
      '#.....#......##.##....mmmKdddd',
      '###.###..D..mmmmmmmmmmm..#dddd',
      '#.....#......D......##...#dddd',
      '#.....O....##.....D.##...#dddd',
      '#.....#....##............#dddd',
      '##########################    '
    ],
    banuYolu: [[15, 5], [22, 5], [24, 5]],
    nobetciler: [
      { yol: [[8, 1], [8, 7]] },                // 1: sur yolu
      { yol: [[14, 8], [23, 8]] },              // 2: güney yolu
      { yol: [[23, 5], [12, 5]] }               // 3: kulenin önü
    ],
    // İki kareye iki kare mancınık; sol üst karesi. Arkası görünmez, siper olur
    mancinik: [[10, 2]],
    mangallar: [[11, 5], [18, 1], [5, 1]],
    // Üstünden geçilmez: [görsel, x, y]
    yiginlar: [['gulle', 1, 8], ['gulle', 2, 8], ['silahlik', 1, 6], ['testi', 5, 6], ['gulle', 12, 1], ['silahlik', 7, 8], ['silahlik', 18, 3], ['gulle', 24, 1], ['testi', 24, 2]],
    isiklar: [[11, 5], [18, 1], [5, 1]].map(([x, y]) => ({ x: x + 0.5, y: y + 0.5, yaricap: 3.4, guc: 0.8 }))
  });
  // Eşyalar Blender'da üretildi. Mancınık, mangal ve mızraklık sur klasöründe; gülle ile testi zindandan
  const SUR = ['mancinik', 'mangal', 'silahlik'];
  document.addEventListener('DOMContentLoaded', () => SUR.forEach(ad => { HK.DOSYALAR['sr_' + ad] = `./assets/gorsel/sur/${ad}.png`; }));
  B.kur = oyun => {
    const h = oyun.harita, esya = [];
    // x, y: ızgaradaki orta nokta. alt: orta noktanın altında kalan piksel (2 kat boyda)
    const koy = (ad, x, y, derinlik, alt = 48) => {
      const e = HK.ekrana(x, y), r = oyun.add.image(e.x, e.y, (SUR.includes(ad) ? 'sr_' : 'zn_') + ad).setScale(0.5).setDepth(derinlik);
      esya.push({ x, y, r: r.setOrigin(0.5, 1 - alt / r.height) });
      return e;
    };
    const kapat = (x, y) => h.dolu && h.dolu.add(x + ',' + y);
    for (const [x, y] of B.mancinik) {
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) kapat(x + a, y + b);
      koy('mancinik', x + 1, y + 1, x + y + 2.9, 110);
    }
    for (const [ad, x, y] of B.yiginlar) { kapat(x, y); koy(ad, x + 0.5, y + 0.5, x + y + 1); }
    for (const [x, y] of B.mangallar) {
      kapat(x, y);
      const e = koy('mangal', x + 0.5, y + 0.5, x + y + 1);
      HK.BOLUMLER[1].alev(oyun, e.x, e.y - 40, x + y + 1.01);
    }
    const isikVer = h.isikVer;
    h.isikVer = () => {
      isikVer.call(h);
      const ton = oyun.saat.evre().ton;
      for (const { x, y, r } of esya) {
        const l = Math.min(1, h.aydinlik(x, y) + 0.08), c = ton.map((t, i) => Math.min(255, Math.round(255 * l * (t * 0.5 + [1.08, 0.98, 0.86][i] * 0.5))));
        r.setTint((c[0] << 16) | (c[1] << 8) | c[2]);
      }
    };
  };
  // ---------- Bütün bölümler ----------
  // Bond her yerde 1. bölümdeki kılığıyla görünür.
  // Ayrıca animasyon.js her eşyada bir parıltı (hale) bekler; gizli yerden sonradan çıkan anahtara da verilir, yoksa oyun durur.
  const H = HK.Harput;
  HK.Harput = class extends H {
    constructor(oyun, ...a) {
      super(oyun, ...a);
      HK.kilik = 'bond';
      const parilti = () => {
        if (!HK.KARE) return;
        for (const e of oyun.harita.esyalar) {
          if (e.hale || e.tur === 'Z') continue;
          e.taban = e.resim.displayOriginY;
          e.hale = oyun.add.image(e.resim.x, e.resim.y - 6, 'hale').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc24a).setDepth(e.resim.depth - 0.01).setVisible(e.tur !== 'nokta');
          e.resim.once('destroy', () => e.hale.destroy());
        }
      };
      oyun.events.on('postupdate', parilti);          // animasyon.js'in dinleyicisinden önce eklenir, önce çalışır
      oyun.events.once('shutdown', () => oyun.events.off('postupdate', parilti));
    }
    // Final koşusu: Banu önden gitmez, Bond'un bastığı yerden bir adım arkasından gelir. Bond hızlanırsa o da hızlanıp yetişir
    banuKos(dt) {
      const o = this.oyun, b = o.bond, k = this.banu, ARA = 0.9;
      if (!this.iz) { this.iz = o.harita.yol(k, b); o.balon(k, 'Arkandayım, koş!'); }
      if (HK.uzaklik(this.iz[this.iz.length - 1] || k, b) > 0.12) this.iz.push({ x: b.x, y: b.y });
      let onceki = k, yol = 0;
      for (const n of this.iz) { yol += HK.uzaklik(onceki, n); onceki = n; }
      const fark = yol - ARA;
      if (fark > 0.04) {
        let adim = Math.min(fark, Math.min(8, fark * 5) * dt), { x, y } = k;
        while (adim > 0 && this.iz.length) {
          const [n] = this.iz, u = HK.uzaklik(n, { x, y });
          if (u <= adim) { x = n.x; y = n.y; adim -= u; this.iz.shift(); }
          else { x += (n.x - x) / u * adim; y += (n.y - y) / u * adim; adim = 0; }
        }
        this.yurut(k, x, y);
      }
      // Belek Gazi yaklaşınca bir kez uyarır
      if (!this.uyardi && this.hat[0].x > 1 && b.x - this.hat[0].x < 5) { this.uyardi = true; o.balon(k, 'Bond, çabuk!'); }
    }
  };
})();
