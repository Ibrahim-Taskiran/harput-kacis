// Sahibi: BARAN. Saklanılan gölgelerin görünümü: çerçeveli mavi kare yerine zemine düşen yumuşak, koyu gölge.
// Hangi karenin gölge olduğu golge.js'te (İbrahim) hesaplanır, kural değişmez. golge.js'ten hemen sonra yüklenmeli.
(function () {
  const OLCEK = 0.5, KOYU = 'rgba(2,3,12,.8)', GOLGEDE = 0x6b7086;   // GOLGEDE: gölgedeki Bond'un rengi
  let sira = 0;
  HK.Golge = class extends HK.Golge {
    hesapla() {
      super.hesapla();
      this.g.clear();
      const o = this.oyun, h = o.harita, eski = this.resim, ad = 'golge-' + sira++, en = (h.en + h.boy) * 48, boy = (h.en + h.boy) * 24;
      const d = o.textures.createCanvas(ad, Math.ceil(en * OLCEK), Math.ceil(boy * OLCEK)), c = d.getContext();
      // Şekil tuvalin dışına çizilir, içeri yalnız bulanık gölgesi düşer: kenarlar yumuşak, yan yana kareler tek parça olur
      const UZAK = 5000;
      c.shadowColor = KOYU; c.shadowBlur = 9; c.shadowOffsetX = UZAK; c.fillStyle = '#000'; c.beginPath();
      const cok = n => n.forEach(([x, y], i) => { const e = HK.ekrana(x, y), px = (e.x + h.boy * 48) * OLCEK - UZAK, py = e.y * OLCEK; i ? c.lineTo(px, py) : c.moveTo(px, py); });
      for (const s of h.bul('D')) {
        let n = 0;
        while (this.kareler.has((s.x + n + 1) + ',' + s.y)) n++;
        if (!n) continue;
        // Sütunun gölgesi: kaideden çıkan gövde, ucunda başlık
        const x = s.x + 0.5, y = s.y + 0.5, u = s.x + n + 0.98, b = Math.min(0.55, n * 0.4);
        cok([[x, y - 0.4], [u - b, y - 0.36], [u - b + 0.12, y - 0.46], [u, y - 0.44], [u, y + 0.44], [u - b + 0.12, y + 0.46], [u - b, y + 0.36], [x, y + 0.4]]);
        c.closePath();
      }
      for (const k of this.kareler) {
        const [x, y] = k.split(',').map(Number);
        if (h.al(x, y) === 'm') { cok([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]); c.closePath(); }   // minarenin uzun gölgesi
      }
      c.fill(); d.refresh();
      this.resim = o.add.image(-h.boy * 48, 0, ad).setOrigin(0).setScale(1 / OLCEK).setDepth(-600);
      this.resim.once('destroy', () => o.textures.exists(ad) && o.textures.remove(ad));
      // Gölge bir anda değil, yavaşça kısalır
      if (eski) {
        this.beliren = 0;
        o.tweens.add({ targets: this, beliren: 1, duration: 900 });
        o.tweens.add({ targets: eski, alpha: 0, duration: 900, onComplete: () => eski.destroy() });
      } else this.beliren = 1;
    }
    goster() {
      super.goster();                            // titreme g'nin saydamlığında, Bond'un gölgede olup olmadığı renginde
      if (this.resim) this.resim.setAlpha(this.g.alpha * this.beliren);
      const r = this.oyun.bond.resim;
      if (r.tintTopLeft === 0x7d98ff) r.setTint(GOLGEDE);
    }
  };

  // "Nasıl oynanır" ekranındaki gölge kartı da aynı gölgeyi gösterir
  document.addEventListener('DOMContentLoaded', () => {
    const nasil = HK.nasil;
    if (nasil) HK.nasil = (s, kapandi) => {
      nasil(s, kapandi);
      const kap = s.children.list.filter(n => n.type === 'Container' && n.depth === 100).pop();
      if (kap) for (const n of kap.list) {
        if (n.type === 'Text' && n.text.startsWith('Mavi karede')) n.setText('Gölgede görünmezsin. Esc: duraklat');
        if (n.type === 'Image' && n.tintTopLeft === 0x7d98ff) n.setTint(GOLGEDE);
        if (n.type === 'Graphics') { n.clear(); for (let i = 0; i < 6; i++) n.fillStyle(0x02030c, 0.2).fillEllipse(0, 0, 100 - i * 9, 46 - i * 4); }
      }
    };
  });
})();
