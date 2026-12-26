// Sahibi: HUSEYIN. Oynak süt taşının (O) arkasındaki yerler taş atılıp yankısı duyulana kadar dolu duvar görünür.
// Açmak için bölüm tanımına yazılır: gizli: true
// Bond'un başlangıçtan yürüyerek ulaşamadığı her kare gizli sayılır, ayrıca işaretlemek gerekmez.
HK.Harita = class extends HK.Harita {
  constructor(oyun, tanim) {
    super(oyun, tanim);
    this.gizliKareler = new Map();    // 'x,y' -> gerçek işaret
    this.gizliEsyalar = [];
    if (tanim.gizli) this.gizle();
  }
  komsular(x, y) { return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]; }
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
      if (!this.engel(x, y) && !acik.has(ad(x, y))) this.gizliKareler.set(ad(x, y), k);
    }));
    this.esyalar = this.esyalar.filter(e => {
      if (!this.gizliKareler.has(ad(Math.floor(e.x), Math.floor(e.y)))) return true;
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
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        if (this.al(x + i, y + j) !== ' ') cizilecek.add((x + i) + ',' + (y + j));
      }
    }
    for (const a of cizilecek) { const [x, y] = a.split(',').map(Number); this.degistir(x, y, this.kareler[y][x]); }
  }
  goster(tas) {
    const sira = [tas.split(',').map(Number)], acilan = new Set(), taslar = [];
    while (sira.length) {
      for (const [x, y] of this.komsular(...sira.pop())) {
        const a = x + ',' + y;
        if (this.al(x, y) === 'O' && !this.bulundu.has(a) && acilan.size) taslar.push(a);
        if (!this.gizliKareler.has(a) || acilan.has(a)) continue;
        acilan.add(a); sira.push([x, y]);
      }
    }
    if (!acilan.size) return;
    this.yaz(acilan, a => this.gizliKareler.get(a));
    this.gizliEsyalar = this.gizliEsyalar.filter(e => {
      if (!acilan.has(Math.floor(e.x) + ',' + Math.floor(e.y))) return true;
      e.resim.setVisible(true); this.esyalar.push(e);
      return false;
    });
    acilan.forEach(a => this.gizliKareler.delete(a));
    // Geçidin öbür ucundaki oynak taş içeriden belli olur
    taslar.forEach(a => this.bulundu.add(a));
  }
};
