// Sahibi: IBRAHIM. Harput'a özgü yapılar ve kişiler: Eğri Minare, kale kapısı, Belek Gazi, meşale hattı.
// Görseller Blender'dan; HK.Yukle bunları açılışta yükler.
Object.assign(HK.DOSYALAR, {
  minare: './assets/gorsel/harput/minare.png',
  surKapi: './assets/gorsel/harput/kapi.png',   // 1 ve 2. bölüm kendi kapısını kullanır
  surKapiAcik: './assets/gorsel/harput/kapi_acik.png'
});
// Surların kendi taşları: [ad, karenin ortasının altında kalan piksel]
HK.SUR = {
  surKapi: 24,
  sur_zemin0: 25, sur_zemin1: 25, sur_zemin2: 25, sur_yol0: 25, sur_yol1: 25,
  sur_duvar0: 24, sur_duvar1: 24, sur_kuzey: 24, sur_bati: 24, sur_dogu: 24, sur_burc: 24,
  sur_guney0: 260, sur_guney1: 260, sur_ucurum_x: 260, sur_ucurum_y: 260, sur_ucurum_k: 260
};
for (const ad in HK.SUR) HK.DOSYALAR[ad] ||= `./assets/gorsel/harput/${ad}.png`;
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
    this.hisKur();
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
    else if (tur === 'kapi') this.dokuVer(r, 'surKapi');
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
  // Kişiyi yürütür: yürüyüş karesini seçer, olmayanı (Belek Gazi) hafifçe sallar
  yurut(k, x, y) {
    const dx = x - k.x, dy = y - k.y, u = Math.hypot(dx, dy);
    k.x = x; k.y = y; k.yol = (k.yol || 0) + u;
    const ad = k.resim.texture.key.replace(/(Arka)?[12]?$/, '');
    if (ad === 'belek') k.resim.setAngle(Math.sin(k.yol * 6) * 3);
    else k.resim.setTexture(HK.kisiDoku(ad, Math.atan2(dy, dx), k.yol, u > 0)).setFlipX(dx - dy < 0);
    this.yerlestir(k);
  }

  // Oyun hissi: hedef oku, tehlike kızıllığı, bayıltma ipucu
  hisKur() {
    const o = this.oyun, { W, H } = HK.AYAR.ekran, sabit = n => n.setScrollFactor(0).setDepth(14500);
    this.kizil = sabit(o.add.graphics()).setAlpha(0);
    for (let i = 0; i < 12; i++) this.kizil.lineStyle(8, 0xff2a1a, 0.5 * (1 - i / 12)).strokeRect(i * 8, i * 8, W - i * 16, H - i * 16);
    this.bayilt = o.add.text(0, 0, 'E  Bayılt', { fontFamily: 'sans-serif', fontSize: 15, fontStyle: 'bold', color: '#1a1320', backgroundColor: '#ff9a5a', padding: { x: 7, y: 3 } }).setOrigin(0.5).setDepth(9600).setVisible(false);
    if (!this.tanim.sur) return;
    this.hedefYazi = sabit(o.add.text(20, 50, '', { fontFamily: 'sans-serif', fontSize: 15, color: '#f0e6d2', stroke: '#05060c', strokeThickness: 4 }));
    this.ok = o.add.triangle(0, 0, 0, 0, 0, 16, 20, 8, 0xffd45e).setDepth(9400);
  }
  // Hüseyin'in arkadanYakala koşulunun aynısı, yalnız ipucu göstermek için
  bayiltilir(n) {
    const o = this.oyun, b = o.bond;
    if (n.durum === 'baygin' || HK.uzaklik(b, n) > HK.AYAR.nobetci.yakalamaMesafe || !o.harita.gorusAcik(n, b)) return false;
    if (o.golge.minareMi(b.x, b.y) || o.golge.minareMi(n.x, n.y)) return false;
    return Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(b.y - n.y, b.x - n.x) - n.aci)) >= Math.PI * 0.55;
  }
  hisGuncelle(dt) {
    const o = this.oyun, b = o.bond, kam = o.cameras.main;
    this.bondYol = (this.bondYol || 0) + (b.hareketli ? dt * (b.tus.SHIFT.isDown ? 1.6 : 3) : 0);
    b.resim.setTexture(HK.kisiDoku('bond', Math.atan2(b.yon.y, b.yon.x), this.bondYol, b.hareketli));

    const tehlike = Math.max(...o.nobetciler.map(n => n.fark));
    if (tehlike > 0 && !this.tehlike) kam.shake(160, 0.005);
    this.tehlike = tehlike;
    this.kizil.setAlpha(tehlike * (0.8 + 0.2 * Math.sin(o.time.now / 60)));

    const n = o.nobetciler.find(k => this.bayiltilir(k));
    this.bayilt.setVisible(!!n);
    if (n) { const e = HK.ekrana(n.x, n.y); this.bayilt.setPosition(e.x, e.y - 88); }
    for (const k of o.nobetciler) {
      if (k.durum === 'baygin' && !k.bayildi) this.bayilmaEfekti(k);
      k.bayildi = k.durum === 'baygin';
    }
    if (this.ok) this.hedefGoster();
  }
  bayilmaEfekti(n) {
    const o = this.oyun, e = HK.ekrana(n.x, n.y);
    o.cameras.main.shake(140, 0.008);
    o.yazi(`Nöbetçi bayıldı, ${HK.AYAR.nobetci.baygin} saniyen var!`);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, s = o.add.star(e.x, e.y - 30, 5, 3, 7, 0xffd45e).setDepth(9500);
      o.tweens.add({ targets: s, x: e.x + Math.cos(a) * 46, y: e.y - 30 + Math.sin(a) * 28, alpha: 0, angle: 180, duration: 480, onComplete: () => s.destroy() });
    }
  }
  hedefGoster() {
    const o = this.oyun, k = o.harita.kapiYeri, kos = o.anahtarlar[2];
    const hedef = kos ? { x: k.x + 0.5, y: k.y + 0.5 } : this.banuYeri, uzak = HK.uzaklik(hedef, o.bond);
    this.hedefYazi.setText(kos ? 'Hedef: Kapıya koş!' : 'Hedef: Kuledeki kıza ulaş');
    const a = HK.ekrana(o.bond.x, o.bond.y), h = HK.ekrana(hedef.x, hedef.y), aci = Math.atan2(h.y - a.y, h.x - a.x);
    const r = 62 + 4 * Math.sin(o.time.now / 150);
    this.ok.setVisible(uzak > 2.5).setPosition(a.x + Math.cos(aci) * r, a.y - 24 + Math.sin(aci) * r).setRotation(aci);
  }
  sil(k) { k.resim.destroy(); if (k.isik) k.isik.destroy(); }

  // Kapı açılınca karesi zemin olur; üstüne açık kanatlı kemeri koyar
  kapiGuncelle() {
    if (!this.tanim.sur) return;
    const { harita } = this.oyun, k = harita.kapiYeri, acik = harita.al(k.x, k.y) !== 'K';
    if (acik !== !!this.acikKapi) harita.resimler.filter(t => t.x === k.x && t.y === k.y).forEach(t => this.surTasi(t));
    if (acik && !this.acikKapi) {
      const e = HK.ekrana(k.x + 0.5, k.y + 0.5);
      // Eşikteki kişinin önünde, dışarı çıkanın arkasında kalır
      this.acikKapi = this.oyun.add.image(e.x, e.y + HK.AYAR.kare.H / 2, 'surKapiAcik').setOrigin(0.5, 1).setDepth(k.x + k.y + 1.45);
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
    this.hisGuncelle(dt);
    // Kamera biraz yukarı bakar ki surun arkasındaki minare kadraja girsin
    if (this.minare) o.cameras.main.setFollowOffset(0, 80);
    if (!this.banuYeri || !o.anahtarlar[2]) return;
    if (!this.hat) this.finaliBaslat();
    this.banuKos(dt);
    // Süre bitince hat tam kapının önünde olur
    const p = 1 - Math.min(1, o.saat.kalan / HK.AYAR.saat.final), x = 0.5 + p * (o.harita.kapiYeri.x - 0.5);
    for (const k of this.hat) {
      this.yurut(k, x - Math.abs(k.y - 4.5) * 0.15, k.y);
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
      this.yurut(b, h.x, h.y); this.banuYolu.shift();
      if (!this.banuYolu.length) { this.yurut(b, b.x, b.y); this.oyun.balon(b, 'Bond, çabuk!'); }
    } else this.yurut(b, b.x + (h.x - b.x) / u * adim, b.y + (h.y - b.y) / u * adim);
  }
};
