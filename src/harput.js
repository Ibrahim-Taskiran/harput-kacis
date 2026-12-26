// Sahibi: IBRAHIM. Harput'a özgü yapılar ve kişiler: Eğri Minare, kale kapısı, Belek Gazi, meşale hattı.
// Görseller Blender'dan; HK.Yukle bunları açılışta yükler.
// Her bölümün kendi taşları. Değer: karenin ortasının altında kalan piksel
HK.TASLAR = { minare: 0, surKapi: 24, surKapiAcik: 24, sur_ova: 0 };
const dizi = (on, n, alt) => { for (let i = 0; i < n; i++) HK.TASLAR[on + i] = alt; };
for (const t of ['zin', 'avl']) { dizi(t + '_zemin', 4, 25); dizi(t + '_duvar', 3, 24); dizi(t + '_alcak', 2, 24); HK.TASLAR[t + '_sutun'] = HK.TASLAR[t + '_kapi'] = 24; }
HK.TASLAR.zin_sut = 24;
for (let x = 0; x < 3; x++) dizi('avl_hali' + x, 2, 25);
dizi('sur_zemin', 3, 25); dizi('sur_yol', 2, 25); dizi('sur_duvar', 2, 24); dizi('sur_guney', 2, 260);
for (const ad of ['kuzey', 'bati', 'dogu', 'burc']) HK.TASLAR['sur_' + ad] = 24;
for (const ad of ['x', 'y', 'k']) HK.TASLAR['sur_ucurum_' + ad] = 260;
for (const ad in HK.TASLAR) HK.DOSYALAR[ad] = `./assets/gorsel/harput/${{ surKapi: 'kapi', surKapiAcik: 'kapi_acik' }[ad] || ad}.webp`;

HK.Harput = class {
  constructor(oyun, tanim) {
    this.oyun = oyun; this.tanim = tanim;
    HK.kilik = oyun.bolum === 1 ? 'bond' : 'yoresel';   // Bond kale içine yöresel kılıkla girer
    this.giyin();
    HK.hava(oyun);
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
  // Harita sonradan bir kareyi yeniden çizerse o da giydirilir
  giyin() {
    const h = this.oyun.harita, ciz = h.ciz;
    h.resimler.forEach(k => this.tasGiydir(k));
    h.ciz = (x, y) => { const n = h.resimler.length; ciz.call(h, x, y); h.resimler.slice(n).forEach(k => this.tasGiydir(k)); };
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
    for (const { x, y } of h.bul('d')) {
      const sag = h.al(x + 1, y) === ' ', on = h.al(x, y + 1) !== 'd';
      if (!sag && !on) continue;
      const e = HK.ekrana(x + 0.5, y + 0.5), r = o.add.image(e.x, e.y, 'zemin').setDepth(-1100 + x + y);
      this.dokuVer(r, sag && on ? 'sur_ucurum_k' : sag ? 'sur_ucurum_x' : 'sur_ucurum_y');
      this.boyanan.push([r, 0.3]);
    }
  }
  // Haritanın genel taşını bölümün kendi taşına çevirir
  tasGiydir({ x, y, r }) {
    const h = this.oyun.harita, b = this.oyun.bolum, n = (x * 7 + y * 13 + x * y) % 12, tur = r.texture.key;
    if (b === 3) return this.surTasi(x, y, r, n, tur);
    const t = b === 1 ? 'zin' : 'avl';
    if (tur === 'zemin') {
      const [hx, hy] = this.tanim.hali ? [x - this.tanim.hali[0], y - this.tanim.hali[1]] : [-1, -1];   // odada kilim
      this.dokuVer(r, hx >= 0 && hx < 3 && hy >= 0 && hy < 2 ? `avl_hali${hx}${hy}` : t + '_zemin' + n % 4);
    } else if (tur === 'duvar') this.dokuVer(r, t + '_duvar' + n % 3);
    else if (tur === 'duvarAlcak') this.dokuVer(r, t + '_alcak' + n % 2);
    else if (tur === 'sut') this.dokuVer(r, 'zin_sut');
    else if (tur === 'sutun' || tur === 'kapi') this.dokuVer(r, t + '_' + tur);
  }
  surTasi(x, y, r, n, tur) {
    const h = this.oyun.harita;
    if (tur === 'zemin') this.dokuVer(r, 'sur_zemin' + n % 3);
    else if (tur === 'disari') this.dokuVer(r, 'sur_yol' + n % 2);
    else if (tur === 'sutun') this.dokuVer(r, 'sur_burc');
    else if (tur === 'kapi') this.dokuVer(r, 'surKapi');
    else if (tur === 'duvar' || tur === 'duvarAlcak') {
      this.dokuVer(r, y === h.boy - 1 ? 'sur_guney' + n % 2 : y === 0 ? 'sur_kuzey' : x === 0 ? 'sur_bati'
        : x === h.bul('d')[0].x - 1 ? 'sur_dogu' : 'sur_duvar' + n % 2);
    }
  }
  dokuVer(r, ad) { r.setTexture(ad); r.setOrigin(0.5, 1 - HK.TASLAR[ad] / r.height); }
  // Izgarada duran kişi: { x, y, resim, isik }. Meşaleliyse yanında ışık taşır.
  kisi(doku, x, y, mesale) {
    const k = { ad: doku, x, y, resim: this.oyun.add.image(0, 0, doku).setOrigin(0.5, 0.92) };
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
    if (u) k.aci = Math.atan2(dy, dx);
    k.resim.setTexture(HK.kisiDoku(k.ad, k.aci || 0, k.yol, u > 0)).setFlipX(Math.cos(k.aci || 0) - Math.sin(k.aci || 0) < -0.01);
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
    if (acik && !this.acikKapi) {
      const e = HK.ekrana(k.x + 0.5, k.y + 0.5);
      // Eşikteki kişinin önünde, dışarı çıkanın arkasında kalır
      this.acikKapi = this.oyun.add.image(e.x, e.y + HK.AYAR.kare.H / 2, 'surKapiAcik').setOrigin(0.5, 1).setDepth(k.x + k.y + 1.45);
    } else if (!acik && this.acikKapi) { this.acikKapi.destroy(); this.acikKapi = null; }
  }

  // 3. anahtardan sonra: Umay Bond'u izler, Belek Gazi'nin meşale hattı saatle birlikte kapıya yaklaşır
  finaliBaslat() {
    const { harita } = this.oyun;
    this.banu = this.kisi('banu', this.banuYeri.x, this.banuYeri.y);
    this.iz = [];                    // Bond'un geçtiği yerler
    // Kovalayanlar: Belek Gazi önde, iki asker arkasında. Batı burcunun kapısından çıkar, yoldan gelirler
    const A = HK.AYAR.kovalama, [bx, by] = A.cikis, bas = { x: bx + 0.5, y: by + 0.5 };
    this.hat = ['belek', 'nobetci', 'nobetci'].map(ad => this.kisi(ad, bas.x, bas.y, true));
    this.hatIz = [bas];             // Belek Gazi'nin bastığı yerler; askerler bunun üstünden gelir
    this.hatCiksin();
  }
  // Belek Gazi Bond'a giden en kısa yolda adim kadar ilerler, ama yolda en az ara kare kalır
  gaziKos(adim, ara) {
    const { harita, bond } = this.oyun, g = this.hat[0];
    const yol = harita.yol(g, bond);
    // İkisi aynı ya da komşu karedeyse doğrudan yürür
    if (yol.length < 2 && harita.gorusAcik(g, bond)) yol.splice(0, yol.length, { x: bond.x, y: bond.y });
    let boy = 0, a = g;
    for (const n of yol) { boy += HK.uzaklik(a, n); a = n; }
    adim = Math.min(adim, boy - ara);
    let { x, y } = g;
    while (adim > 0.0001 && yol.length) {
      const n = yol[0], u = Math.hypot(n.x - x, n.y - y);
      if (u <= adim) { x = n.x; y = n.y; adim -= u; yol.shift(); }
      else { x += (n.x - x) / u * adim; y += (n.y - y) / u * adim; adim = 0; }
    }
    if (x !== g.x || y !== g.y) this.hatIz.push({ x, y });
    if (this.hatIz.length > 400) this.hatIz.splice(0, 200);
    this.hatDiz();
  }
  hatDiz() {
    const iz = this.hatIz;
    this.hat.forEach((k, sira) => {
      let kalan = sira * 0.9, i = iz.length - 1, n = iz[i];
      while (i > 0 && kalan > 0) {
        const d = HK.uzaklik(iz[i], iz[i - 1]);
        if (d >= kalan) { const t = kalan / d; n = { x: iz[i].x + (iz[i - 1].x - iz[i].x) * t, y: iz[i].y + (iz[i - 1].y - iz[i].y) * t }; kalan = 0; }
        else { kalan -= d; n = iz[--i]; }
      }
      this.yurut(k, n.x, n.y);
      k.resim.setVisible(kalan <= 0); k.isik.setVisible(kalan <= 0);     // sırası gelmeyen henüz kapıdan çıkmadı
    });
  }
  // Anahtar alınınca Belek Gazi ve askerleri meşalelerle görünür. Kamera onlara bakıp Bond'a döner; oyun ve saat durur
  hatCiksin() {
    const o = this.oyun, A = HK.AYAR.kovalama, kam = o.cameras.main;
    o.durdu = true;
    o.isaret.setVisible(false);
    o.saat.guncelle(0);             // şafak hemen söksün, gölgeler silinsin
    this.hatDiz();
    const e = HK.ekrana(A.cikis[0] + 0.5 + A.sahne * 0.8, A.cikis[1] + 1);
    let onceki = 0;
    kam.stopFollow(); kam.pan(e.x, e.y, 550, 'Sine.easeInOut');
    o.tweens.add({
      targets: { u: 0 }, u: A.sahne, delay: 350, duration: 1400,
      onUpdate: (_, h) => { this.gaziKos(h.u - onceki, 1); onceki = h.u; o.harita.isikVer(); },
      onComplete: () => {
        kam.pan(o.bond.resim.x, o.bond.resim.y - 80, 450, 'Sine.easeInOut');
        o.time.delayedCall(470, () => { kam.startFollow(o.bond.resim, true, 0.12, 0.12, 0, 80); o.durdu = false; });
      }
    });
  }
  guncelle(dt) {
    const o = this.oyun;
    this.kapiGuncelle();
    this.hisGuncelle(dt);
    // Kamera biraz yukarı bakar ki surun arkasındaki minare kadraja girsin
    if (this.minare) o.cameras.main.setFollowOffset(0, 80);
    if (!this.banuYeri || !o.anahtarlar[2]) return;
    if (!this.hat) return this.finaliBaslat();
    this.banuKos(dt);
    this.kovala(dt);
  }
  // En kısa yoldan arkasından koşarlar, duvardan geçmezler. Arayı önce korur, süre geçtikçe kapatırlar
  kovala(dt) {
    const o = this.oyun, A = HK.AYAR.kovalama, b = o.bond;
    const gecen = HK.AYAR.saat.final - o.saat.kalan;
    this.gaziKos(A.hiz * dt, A.ara * Math.max(0, 1 - gecen / A.kapatma));
    if (this.hat.some(k => k.resim.visible && HK.uzaklik(k, b) < 0.75 && o.harita.gorusAcik(k, b))) o.kaybet('Yakalandın');
  }
  // Umay Bond'un bastığı yerlerden, bir kare arkasından gelir; köşelerde duvara girmez
  banuKos(dt) {
    const o = this.oyun, b = this.banu, bond = o.bond, son = this.iz[this.iz.length - 1] || b;
    if (HK.uzaklik(son, bond) > 0.15) this.iz.push({ x: bond.x, y: bond.y });
    let onde = 0, onceki = b;
    for (const n of this.iz) { onde += HK.uzaklik(n, onceki); onceki = n; }
    // Bond atılırsa ya da uzaklaşırsa yetişmek için hızlanır
    let adim = Math.min(Math.max(0, onde - HK.AYAR.banuAra), (onde > 2.5 ? 1.6 : 1) * HK.AYAR.banuHiz * dt);
    if (adim < 0.001) {
      if (this.banuYuruyor) { this.yurut(b, b.x, b.y); this.banuYuruyor = false; }
      this.bekleyen = (this.bekleyen || 0) + dt;
      if (this.bekleyen > 1.5 && !this.seslendi) { this.seslendi = true; o.balon(b, 'Bond, çabuk!'); }
      return;
    }
    this.bekleyen = 0; this.banuYuruyor = true;
    let x = b.x, y = b.y;
    while (adim > 0 && this.iz.length) {
      const h = this.iz[0], u = Math.hypot(h.x - x, h.y - y);
      if (u <= adim) { x = h.x; y = h.y; adim -= u; this.iz.shift(); }
      else { x += (h.x - x) / u * adim; y += (h.y - y) / u * adim; adim = 0; }
    }
    this.yurut(b, x, y);
  }
};
