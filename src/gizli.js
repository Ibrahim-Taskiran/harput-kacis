// Sahibi: HUSEYIN. Oynak süt taşının (O) arkasındaki yerler taş atılıp yankısı duyulana kadar dolu duvar görünür.
// Bütün bölümlerde çalışır, haritada ayrıca işaret gerekmez: Bond'un başlangıçtan yürüyerek ulaşamadığı her yer gizlidir.
// Bir bölümde kapatmak için tanımına gizli: false yazılır.
// Oynak taşın kendisi de çınlayana kadar sıradan duvar gibi durur, çınlayınca süt rengine döner. Dolu süt taşları (S)
// hep sıradan duvardır. Taşın düştüğü yerden görünen ve TAS_DUYMA kareden yakın oynak taşlar çınlar.
// tasIci: { '5,2': 'anahtar' } -> anahtar o taşın içindedir, taş açılınca oyukta belirir.
const TAS_DUYMA = 3;
HK.Harita = class extends HK.Harita {
  constructor(oyun, tanim) {
    super(oyun, { ...tanim, harita: tanim.harita.map(s => s.replace(/S/g, '#')) });
    this.tasIci = { ...tanim.tasIci };
    const ekle = this.bulundu.add.bind(this.bulundu);
    // Taş çınlayınca yanki.js buraya ekler; o anda taş süt rengine döner, arkası da görünür olur
    this.bulundu.add = k => {
      if (this.bulundu.has(k)) return this.bulundu;
      ekle(k);
      const [x, y] = k.split(',').map(Number);
      if (this.al(x, y) === 'O') this.degistir(x, y, 'O');
      this.goster(k);
      return this.bulundu;
    };
    const dinle = s => { if (s.kaynak === 'tas') this.cinlat(s); };
    oyun.events.on('ses', dinle);
    oyun.events.once('shutdown', () => oyun.events.off('ses', dinle));
    this.gizliKareler = new Map();    // 'x,y' -> gerçek işaret
    this.gizliEsyalar = [];
    if (tanim.gizli !== false) this.gizle();
  }
  // Bulunmamış oynak taş düz duvar gibi çizilir
  ciz(x, y) {
    if (this.al(x, y) !== 'O' || this.bulundu.has(x + ',' + y)) return super.ciz(x, y);
    this.kareler[y][x] = '#';
    super.ciz(x, y);
    this.kareler[y][x] = 'O';
  }
  cinlat(s) {
    for (const { x, y } of this.bul('O')) {
      const k = x + ',' + y;
      if (this.bulundu.has(k) || Math.hypot(x + 0.5 - s.x, y + 0.5 - s.y) > TAS_DUYMA) continue;
      if (!this.komsular(x, y).some(([p, q]) => !this.engel(p, q) && this.gorusAcik(s, { x: p + 0.5, y: q + 0.5 }))) continue;
      this.bulundu.add(k);
      HK.ses('cin');
      this.oyun.yazi('Çınn! Bu taşın arkası boş.');
    }
  }
  degistir(x, y, yeni) {
    const acildi = this.al(x, y) === 'O' && yeni === '.', tur = this.tasIci && this.tasIci[x + ',' + y];
    super.degistir(x, y, yeni);
    if (!acildi || !tur) return;
    delete this.tasIci[x + ',' + y];
    // Yandaki duvar kapatmasın diye oyuğun ağzında durur
    const e = HK.ekrana(x + 0.3, y + 0.8), resim = this.oyun.add.image(e.x, e.y - 14, tur).setOrigin(0.5, 0.92).setDepth(x + y + 2.005);
    this.oyun.tweens.add({ targets: resim, y: resim.y - 8, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.esyalar.push({ tur: tur === 'anahtar' ? 'A' : 'M', x: x + 0.5, y: y + 0.5, resim });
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
