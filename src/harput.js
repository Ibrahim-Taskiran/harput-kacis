// Sahibi: IBRAHIM. Harput'a özgü yapılar ve kişiler: Eğri Minare, kale kapısı, Belek Gazi, meşale hattı.
// Görseller Blender'dan; HK.Yukle bunları açılışta yükler.
Object.assign(HK.DOSYALAR, {
  minare: './assets/gorsel/harput/minare.png',
  kapi: './assets/gorsel/harput/kapi.png',
  kapiAcik: './assets/gorsel/harput/kapi_acik.png'
});

HK.Harput = class {
  constructor(oyun, tanim) {
    this.oyun = oyun; this.tanim = tanim;
    this.belekDokusu();
    if (tanim.minare) {
      const e = HK.ekrana(...tanim.minare);
      this.minare = oyun.add.image(e.x, e.y, 'minare').setOrigin(0.5, 1).setScale(0.62).setDepth(-1500);
      this.minareBoya();
      oyun.events.on('evre', this.minareBoya, this);
      oyun.events.once('shutdown', () => oyun.events.off('evre', this.minareBoya, this));
    }
    const z = oyun.harita.esyalar.find(e => e.tur === 'Z');
    this.banuYeri = z && { x: z.x, y: z.y };
  }
  minareBoya() {
    const { ton, ortam } = this.oyun.saat.evre(), isik = Math.max(0.45, ortam);
    const [r, g, b] = ton.map(t => Math.min(255, Math.round(255 * isik * t)));
    this.minare.setTint((r << 16) | (g << 8) | b);
  }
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
