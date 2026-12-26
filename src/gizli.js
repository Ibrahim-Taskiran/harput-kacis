// Sahibi: HUSEYIN. Oynak süt taşının (O) arkasındaki yerler taş atılıp yankısı duyulana kadar dolu duvar görünür.
// Bütün bölümlerde çalışır, haritada ayrıca işaret gerekmez: Bond'un başlangıçtan yürüyerek ulaşamadığı her yer gizlidir.
// Bir bölümde kapatmak için tanımına gizli: false yazılır.
HK.Harita = class extends HK.Harita {
  constructor(oyun, tanim) {
    super(oyun, tanim);
    this.gizliKareler = new Map();    // 'x,y' -> gerçek işaret
    this.gizliEsyalar = [];
    if (tanim.gizli !== false) this.gizle();
  }
  // Nöbetçiler buna bakar: gizli yerdeki nöbetçi ortaya çıkana kadar bekler
  gizliMi(x, y) { return this.gizliKareler.has(Math.floor(x) + ',' + Math.floor(y)); }
  komsular(x, y) { return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]; }
  cevre(x, y) {
    const k = [];
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) k.push([x + i, y + j]);
    return k;
  }
  gizle() {
    const ad = (x, y) => x + ',' + y, b = this.baslangic;
    const sira = [[Math.floor(b.x), Math.floor(b.y)]], acik = new Set([ad(...sira[0])]);
    while (sira.length) {
      for (const [x, y] of this.komsular(...sira.pop())) {
        // Kapının dışı da başından beri görünür
        if (acik.has(ad(x, y)) || (this.engel(x, y) && this.al(x, y) !== 'K')) continue;
        acik.add(ad(x, y)); sira.push([x, y]);
      }
    }
    this.kareler.forEach((s, y) => s.forEach((k, x) => {
      if (acik.has(ad(x, y))) return;
      // İçerideki sütun ve süt taşları da gizlenir; açık yere bakan taşlar görünür kalır
      const icte = 'SOD'.includes(k) && !this.cevre(x, y).some(([p, q]) => acik.has(ad(p, q)));
      if (!this.engel(x, y) || icte) this.gizliKareler.set(ad(x, y), k);
    }));
    if (!this.gizliKareler.size) return;
    this.esyalar = this.esyalar.filter(e => {
      if (!this.gizliMi(e.x, e.y)) return true;
      e.resim.setVisible(false); this.gizliEsyalar.push(e);
      return false;
    });
    this.yaz([...this.gizliKareler.keys()], () => '#');
    // Taş çınlayınca yanki.js buraya ekler; o anda arkası da görünür olur
    const ekle = this.bulundu.add.bind(this.bulundu);
    this.bulundu.add = k => { ekle(k); this.goster(k); return this.bulundu; };
  }
  // Kareleri değiştirir, komşu duvarların boyu da değişebileceği için hepsini yeniden çizer
  yaz(adlar, isaret) {
    const cizilecek = new Set();
    for (const a of adlar) {
      const [x, y] = a.split(',').map(Number);
      this.kareler[y][x] = isaret(a);
      for (const [p, q] of [[x, y], ...this.cevre(x, y)]) if (this.al(p, q) !== ' ') cizilecek.add(p + ',' + q);
    }
    for (const a of cizilecek) { const [x, y] = a.split(',').map(Number); this.degistir(x, y, this.kareler[y][x]); }
  }
  goster(tas) {
    const blokMu = a => 'SOD'.includes(this.gizliKareler.get(a));
    const sira = [tas.split(',').map(Number)], acilan = new Set();
    while (sira.length) {
      for (const [x, y] of this.komsular(...sira.pop())) {
        const a = x + ',' + y;
        if (!this.gizliKareler.has(a) || acilan.has(a) || blokMu(a)) continue;
        acilan.add(a); sira.push([x, y]);
      }
    }
    if (!acilan.size) return;
    // Açılan yere bakan sütun ve taşlar da ortaya çıkar
    for (const a of [...acilan]) {
      for (const [x, y] of this.cevre(...a.split(',').map(Number))) if (blokMu(x + ',' + y)) acilan.add(x + ',' + y);
    }
    this.yaz(acilan, a => this.gizliKareler.get(a));
    acilan.forEach(a => this.gizliKareler.delete(a));
    this.gizliEsyalar = this.gizliEsyalar.filter(e => {
      if (this.gizliMi(e.x, e.y)) return true;
      e.resim.setVisible(true); this.esyalar.push(e);
      return false;
    });
    if (this.oyun.golge) this.oyun.golge.hesapla();   // yeni görünen sütunların gölgesi
    // Geçidin öbür ucu zaten bilinen bir yere çıkıyorsa oradaki taş içeriden belli olur
    for (const { x, y } of this.bul('O')) {
      const k = this.komsular(x, y);
      if (k.some(([p, q]) => acilan.has(p + ',' + q)) && !k.some(([p, q]) => this.gizliMi(p, q)) && !this.bulundu.has(x + ',' + y)) this.bulundu.add(x + ',' + y);
    }
  }
};
