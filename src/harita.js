// Sahibi: BARAN. Metin ızgarasını okur, çizer, çarpışma ve yol bulma sağlar.
// #  duvar          .  zemin           ' ' boşluk
// S  süt taşı       O  oynak süt taşı (yankıyla bulunur, E ile açılır)
// D  sütun/burç (gölge düşürür)        m  şafakta minare gölgesi düşen zemin
// K  kapı           d  kapının dışı    B  Bond'un başlangıcı
// A  anahtar        M  mektup/belge    Z  Umay
HK.Harita = class {
  constructor(oyun, tanim) {
    this.oyun = oyun;
    HK.muzik.cal(oyun.bolum === 3 ? 'yalniz' : 'hareketli');
    oyun.events.once('shutdown', () => HK.muzik.sus());
    // Bölümün kendi kişileri ve görünümü. Ardından ışık hemen verilir: açılış konuşmasında oyun durur, yoksa taşlar aydınlık kalır
    if (tanim.kur) oyun.events.once('create', () => { tanim.kur(oyun); oyun.harita.isikVer(); });
    this.kareler = tanim.harita.map(s => s.split(''));
    this.boy = this.kareler.length;
    this.en = Math.max(...this.kareler.map(s => s.length));
    this.resimler = [];
    this.esyalar = [];
    this.bulundu = new Set();       // yankıyla bulunan oynak taşlar
    for (let y = 0; y < this.boy; y++) for (let x = 0; x < this.en; x++) this.kareKur(x, y);
  }
  al(x, y) { return (this.kareler[Math.floor(y)] || [])[Math.floor(x)] || ' '; }
  engel(x, y) { return '#SODK '.includes(this.al(x, y)); }
  tasMi(k) { return '#SODK'.includes(k); }

  // Kameraya bakan ön duvarlar alçak çizilir ki arkasını kapatmasın
  onDuvar(x, y) {
    const bos = (a, b) => !'#SO '.includes(this.al(a, b));
    return !bos(x + 1, y) && !bos(x, y + 1) && !bos(x + 1, y + 1);
  }
  kareKur(x, y) {
    const k = this.al(x, y);
    if (k === ' ') return;
    if (k === 'B') { this.baslangic = { x: x + 0.5, y: y + 0.5 }; this.kareler[y][x] = '.'; }
    if ('AMZ'.includes(k)) {
      const e = HK.ekrana(x + 0.5, y + 0.5);
      const doku = { A: 'anahtar', M: 'mektup', Z: 'banu' }[k];
      const resim = this.oyun.add.image(e.x, e.y, doku).setOrigin(0.5, 0.92).setDepth(x + y + 1);
      this.esyalar.push({ tur: k, x: x + 0.5, y: y + 0.5, resim });
      this.kareler[y][x] = '.';
    }
    this.ciz(x, y);
  }
  ciz(x, y) {
    const k = this.al(x, y);
    const e = HK.ekrana(x + 0.5, y + 0.5);
    const ekle = (doku, derinlik) => {
      const r = this.oyun.add.image(e.x, e.y, doku).setDepth(derinlik);
      // Dokunun altındaki eşkenar dörtgen kareye oturur
      r.setOrigin(0.5, (r.height - HK.AYAR.kare.H / 2) / r.height);
      this.resimler.push({ x, y, r, sut: doku === 'sut' });
    };
    ekle(k === 'd' ? 'disari' : 'zemin', -1000);
    if (this.tasMi(k)) {
      const doku = { S: 'sut', O: 'sut', D: 'sutun', K: 'kapi' }[k] || (this.onDuvar(x, y) ? 'duvarAlcak' : 'duvar');
      ekle(doku, x + y + 1);
    }
  }
  // Bir kareyi değiştirir (oynak taşın açılması, kapının açılıp kapanması)
  degistir(x, y, yeni) {
    this.resimler = this.resimler.filter(k => {
      if (k.x === x && k.y === y) { k.r.destroy(); return false; }
      return true;
    });
    this.kareler[y][x] = yeni;
    this.ciz(x, y);
  }
  bul(harf) {
    const sonuc = [];
    this.kareler.forEach((s, y) => s.forEach((k, x) => { if (k === harf) sonuc.push({ x, y }); }));
    return sonuc;
  }
  // İki nokta arası duvar var mı?
  gorusAcik(a, b) {
    const n = Math.ceil(HK.uzaklik(a, b) / 0.1);
    for (let i = 1; i < n; i++) {
      if (this.engel(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false;
    }
    return true;
  }
  // Kare kare en kısa yol (nöbetçinin sese gitmesi için)
  yol(a, b) {
    const bas = [Math.floor(a.x), Math.floor(a.y)], son = [Math.floor(b.x), Math.floor(b.y)];
    if (this.engel(son[0], son[1])) return [];
    const ad = (x, y) => x + ',' + y, once = new Map([[ad(...bas), null]]), sira = [bas];
    while (sira.length) {
      const [x, y] = sira.shift();
      if (x === son[0] && y === son[1]) {
        const yol = [];
        for (let k = [x, y]; k; k = once.get(ad(...k))) yol.unshift({ x: k[0] + 0.5, y: k[1] + 0.5 });
        return yol.slice(1);
      }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (!this.engel(nx, ny) && !once.has(ad(nx, ny))) { once.set(ad(nx, ny), [x, y]); sira.push([nx, ny]); }
      }
    }
    return [];
  }
  // Noktanın aydınlığı: 0 (karanlık) - 1 (görünür)
  aydinlik(x, y) {
    const { bond, saat, yanki } = this.oyun, evre = saat.evre();
    const u = Math.hypot(x - bond.x, y - bond.y);
    let isik = evre.ortam;
    if (u < evre.gorus + 1) isik = Math.max(isik, Math.min(1, evre.gorus + 1 - u) * (1 - 0.3 * Math.min(1, u / (evre.gorus + 1))));
    return Math.max(isik, yanki.acik(x, y) * 0.95);
  }
  isikVer() {
    const ton = this.oyun.saat.evre().ton;
    // Süt taşı gece tonunu almaz, krem rengi hep seçilir
    const renk = (l, sut) => {
      const c = (sut ? [1.05, 0.98, 0.84] : ton).map(t => Math.min(255, Math.round(255 * l * t)));
      return (c[0] << 16) | (c[1] << 8) | c[2];
    };
    for (const k of this.resimler) k.r.setTint(renk(this.aydinlik(k.x + 0.5, k.y + 0.5), k.sut));
    for (const e of this.esyalar) e.resim.setAlpha(this.aydinlik(e.x, e.y) > 0.4 ? 1 : 0);
  }
};
