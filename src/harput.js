// Sahibi: IBRAHIM. Harput'a özgü yapılar ve kişiler: Eğri Minare, kale kapısı, Belek Gazi, meşale hattı.
// Görseller Blender'dan; HK.Yukle bunları açılışta yükler.
Object.assign(HK.DOSYALAR, {
  minare: './assets/gorsel/harput/minare.png',
  kapi: './assets/gorsel/harput/kapi.png',
  kapiAcik: './assets/gorsel/harput/kapi_acik.png'
});
// Surların kendi taşları: [ad, karenin ortasının altında kalan piksel]
HK.SUR = {
  sur_zemin0: 25, sur_zemin1: 25, sur_zemin2: 25, sur_yol0: 25, sur_yol1: 25,
  sur_duvar0: 24, sur_duvar1: 24, sur_kuzey: 24, sur_bati: 24, sur_dogu: 24, sur_burc: 24,
  sur_guney0: 260, sur_guney1: 260, sur_ucurum_x: 260, sur_ucurum_y: 260, sur_ucurum_k: 260
};
for (const ad in HK.SUR) HK.DOSYALAR[ad] = `./assets/gorsel/harput/${ad}.png`;
HK.DOSYALAR.sur_ova = './assets/gorsel/harput/sur_ova.jpg';

HK.Harput = class {
  constructor(oyun, tanim) {
    this.oyun = oyun; this.tanim = tanim;
    this.belekDokusu();
    this.boyanan = [];   // [resim, en az ışık]: evrenin rengini alan arka plan parçaları
    if (tanim.sur) this.surKur();
    if (tanim.minare) {
      const e = HK.ekrana(...tanim.minare);
      this.minare = oyun.add.image(e.x, e.y, 'minare').setOrigin(0.5, 1).setScale(0.62).setDepth(-1500);
      this.boyanan.push([this.minare, 0.45]);
    }
    this.boya();
    oyun.events.on('evre', this.boya, this);
    oyun.events.once('shutdown', () => oyun.events.off('evre', this.boya, this));
    const z = oyun.harita.esyalar.find(e => e.tur === 'Z');
    this.banuYeri = z && { x: z.x, y: z.y };
  }
  boya() {
    const { ton, ortam } = this.oyun.saat.evre();
    for (const [resim, enAz, enCok = 1] of this.boyanan) {
      const isik = Math.min(enCok, Math.max(enAz, ortam));
      const [r, g, b] = ton.map(t => Math.min(255, Math.round(255 * isik * t)));
      resim.setTint((r << 16) | (g << 8) | b);
    }
  }
  // Surun tepesi: aşağıda Harput evleri, çevrede mazgallı korkuluk, dışarıda uçurum
  surKur() {
    const o = this.oyun, h = o.harita, { W, H } = HK.AYAR.ekran;
    // Yavaş kaydığı için çok aşağıda görünür
    this.boyanan.push([o.add.image(W / 2 + 110, H / 2 + 90, 'sur_ova').setScrollFactor(0.2).setDepth(-3000), 0.28, 0.72]);
    for (const k of h.resimler) this.surTasi(k);
    for (const { x, y } of h.bul('d')) {
      const sag = h.al(x + 1, y) === ' ', on = h.al(x, y + 1) !== 'd';
      if (!sag && !on) continue;
      const e = HK.ekrana(x + 0.5, y + 0.5), r = o.add.image(e.x, e.y, 'zemin').setDepth(-1100 + x + y);
      this.dokuVer(r, sag && on ? 'sur_ucurum_k' : sag ? 'sur_ucurum_x' : 'sur_ucurum_y');
      this.boyanan.push([r, 0.3]);
    }
  }
  surTasi({ x, y, r }) {
    const h = this.oyun.harita, n = (x * 7 + y * 13 + x * y) % 6, tur = r.texture.key;
    if (tur === 'zemin') this.dokuVer(r, 'sur_zemin' + n % 3);
    else if (tur === 'disari') this.dokuVer(r, 'sur_yol' + n % 2);
    else if (tur === 'sutun') this.dokuVer(r, 'sur_burc');
    else if (tur === 'duvar' || tur === 'duvarAlcak') {
      this.dokuVer(r, y === h.boy - 1 ? 'sur_guney' + n % 2 : y === 0 ? 'sur_kuzey' : x === 0 ? 'sur_bati'
        : x === h.bul('d')[0].x - 1 ? 'sur_dogu' : 'sur_duvar' + n % 2);
    }
  }
  dokuVer(r, ad) { r.setTexture(ad); r.setOrigin(0.5, 1 - HK.SUR[ad] / r.height); }
  belekDokusu() {
    if (this.oyun.textures.exists('belek')) return;
    const g = this.oyun.make.graphics({ add: false });
    g.fillStyle(0x000000, 0.35).fillEllipse(24, 67, 36, 10);
    g.fillStyle(0x6e1f2a).fillTriangle(24, 24, 4, 67, 44, 67);          // kaftan
    g.fillStyle(0x1f4a44).fillRoundedRect(14, 28, 20, 38, 6);
    g.fillStyle(0xd9a441).fillRect(14, 44, 20, 5);
    g.fillStyle(0xd9a07a).fillCircle(24, 20, 9);
    g.fillStyle(0x3a2a20).fillTriangle(17, 23, 31, 23, 24, 35);         // sakal
    g.fillStyle(0x8c96a3).fillTriangle(13, 13, 35, 13, 24, 0);          // miğfer
    g.fillStyle(0xd9a441).fillRect(13, 12, 22, 3);
    g.generateTexture('belek', 48, 72); g.destroy();
  }
  // Izgarada duran kişi: { x, y, resim, isik }. Meşaleliyse yanında ışık taşır.
  kisi(doku, x, y, mesale) {
    const k = { x, y, resim: this.oyun.add.image(0, 0, doku).setOrigin(0.5, 0.92) };
    if (mesale) k.isik = this.oyun.add.graphics().setBlendMode(Phaser.BlendModes.ADD);
    this.yerlestir(k);
    return k;
  }
  yerlestir(k) {
    const e = HK.ekrana(k.x, k.y);
    k.resim.setPosition(e.x, e.y).setDepth(k.x + k.y);
    if (!k.isik) return;
    const t = 1 + 0.12 * Math.sin(this.oyun.time.now / 70 + k.y * 3);
    k.isik.clear().setPosition(e.x, e.y).setDepth(k.x + k.y + 0.01);
    k.isik.fillStyle(0xff8a2a, 0.13).fillEllipse(0, 0, 150 * t, 75 * t).fillEllipse(0, 0, 90 * t, 45 * t);
    k.isik.fillStyle(0xff8a2a, 0.9).fillCircle(16, -48, 7 * t).fillStyle(0xffe08a, 1).fillCircle(16, -47, 4 * t);
  }
  sil(k) { k.resim.destroy(); if (k.isik) k.isik.destroy(); }

  // Kapı açılınca karesi zemin olur; üstüne açık kanatlı kemeri koyar
  kapiGuncelle() {
    const { harita } = this.oyun, k = harita.kapiYeri, acik = harita.al(k.x, k.y) !== 'K';
    if (this.tanim.sur && acik !== !!this.acikKapi) harita.resimler.filter(t => t.x === k.x && t.y === k.y).forEach(t => this.surTasi(t));
    if (acik && !this.acikKapi) {
      const e = HK.ekrana(k.x + 0.5, k.y + 0.5);
      // Eşikteki kişinin önünde, dışarı çıkanın arkasında kalır
      this.acikKapi = this.oyun.add.image(e.x, e.y + HK.AYAR.kare.H / 2, 'kapiAcik').setOrigin(0.5, 1).setDepth(k.x + k.y + 1.45);
    } else if (!acik && this.acikKapi) { this.acikKapi.destroy(); this.acikKapi = null; }
  }

  // 3. anahtardan sonra: Banu önden koşar, Belek Gazi'nin meşale hattı saatle birlikte kapıya yaklaşır
  finaliBaslat() {
    const { harita } = this.oyun;
    this.banu = this.kisi('banu', this.banuYeri.x, this.banuYeri.y);
    let son = this.banuYeri; this.banuYolu = [];
    for (const [x, y] of this.tanim.banuYolu) {
      const hedef = { x: x + 0.5, y: y + 0.5 };
      this.banuYolu.push(...harita.yol(son, hedef)); son = hedef;
    }
    this.hat = [];
    for (let y = 1; y < harita.boy - 1; y++) this.hat.push(this.kisi(y === 4 ? 'belek' : 'nobetci', 0, y + 0.5, true));
  }
  guncelle(dt) {
    const o = this.oyun;
    this.kapiGuncelle();
    // Kamera biraz yukarı bakar ki surun arkasındaki minare kadraja girsin
    if (this.minare) o.cameras.main.setFollowOffset(0, 80);
    if (!this.banuYeri || !o.anahtarlar[2]) return;
    if (!this.hat) this.finaliBaslat();
    this.banuKos(dt);
    // Süre bitince hat tam kapının önünde olur
    const p = 1 - Math.min(1, o.saat.kalan / HK.AYAR.saat.final), x = 0.5 + p * (o.harita.kapiYeri.x - 0.5);
    for (const k of this.hat) {
      k.x = x - Math.abs(k.y - 4.5) * 0.15;
      this.yerlestir(k);
      const gorunur = !o.harita.engel(k.x, k.y);
      k.resim.setVisible(gorunur); k.isik.setVisible(gorunur);
    }
    if (o.bond.x <= x) o.kaybet('Yakalandın');
  }
  banuKos(dt) {
    const h = this.banuYolu[0], b = this.banu;
    if (!h) return;
    const u = HK.uzaklik(h, b), adim = HK.AYAR.banuHiz * dt;
    if (u <= adim) {
      b.x = h.x; b.y = h.y; this.banuYolu.shift();
      if (!this.banuYolu.length) this.oyun.balon(b, 'Bond, çabuk!');
    } else { b.x += (h.x - b.x) / u * adim; b.y += (h.y - b.y) / u * adim; }
    this.yerlestir(b);
  }
};
