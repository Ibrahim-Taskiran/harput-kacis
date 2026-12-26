// Sahibi: IBRAHIM. Bütün hareketler: kişi kareleri, gölge, toz, taş, kapı, anahtar, konuşma portresi.
// Oyun kuralına dokunmaz; ekip arkadaşlarının sınıflarını sarar, sonra yalnız görüntüyü değiştirir.
(function () {
  // eylem: [ilk kare, kare sayısı]. Sayfada sıra = yön * N + kare
  const E = { dur: [0, 8], yuru: [8, 12], sinsi: [20, 8], vur: [28, 6], at: [34, 6] };
  HK.KARE = {
    bond: { N: 40, ...E }, yoresel: { N: 40, ...E },
    nobetci: { N: 30, dur: [0, 12], yuru: [12, 12], irkil: [24, 6] },
    banu: { N: 26, dur: [0, 8], yuru: [8, 12], el: [20, 6] },
    belek: { N: 20, dur: [0, 8], yuru: [8, 12] }
  };
  const yonBul = aci => {
    const x = Math.abs(Math.cos(aci) - Math.sin(aci)), y = Math.cos(aci) + Math.sin(aci), e = Math.atan2(y, x) * 180 / Math.PI;
    return e > 68 ? 0 : e > 20 ? 1 : e > -20 ? 2 : 3;   // 0 önden, 1 çapraz, 2 yandan, 3 arkadan
  };
  const koy = (r, ad, yon, eylem, i) => {
    const [ilk, n] = HK.KARE[ad][eylem];
    r.setTexture('s-' + ad, `${yon}_${ilk + (Math.floor(i) % n + n) % n}`);
    r.kisi = ad; r.yon = yon;
    return r;
  };
  // Kişiyi ızgaradaki açıya döndürüp eylemin i. karesini gösterir
  HK.kare = (r, ad, aci, eylem, i) => {
    const c = Math.cos(aci) - Math.sin(aci);
    if (Math.abs(c) > 0.01) r.setFlipX(c < 0);
    return koy(r, ad === 'bond' && r.scene.scene.key === 'Oyun' ? HK.kilik : ad, yonBul(aci), eylem, i);
  };
  HK.kisiDoku = ad => 's-' + (ad === 'bond' ? HK.kilik || 'bond' : ad);
  // Menü ve açılış için: kendi kendine oynar
  HK.oynat = (s, r, ad, eylem, yon, hiz = 10) => {
    const t0 = s.time.now, oyna = () => r.active && koy(r, ad, yon, eylem, (s.time.now - t0) / 1000 * hiz);
    s.events.on('update', oyna); s.events.once('shutdown', () => s.events.off('update', oyna));
    oyna();
    return r;
  };

  const an = o => o.time.now / 1000;
  const golgele = (o, r) => {
    const g = o.add.image(0, 0, 'yergolge');
    const izle = () => {
      if (!r.active) { g.destroy(); return o.events.off('postupdate', izle); }
      g.setPosition(r.golgeX ?? r.x, (r.yerY ?? r.y) - 1).setDepth(r.depth - 0.02).setVisible(r.visible).setAlpha(r.alpha * 0.5).setScale(r.golgeEn || 1, 1);
    };
    o.events.on('postupdate', izle); o.events.once('shutdown', () => o.events.off('postupdate', izle));
    return r;
  };

  // ---------- Bond ----------
  const bondCiz = (o, dt) => {
    const b = o.bond, r = b.resim, aci = Math.atan2(b.yon.y, b.yon.x), sessiz = b.tus.SHIFT.isDown;
    b.gidis = (b.gidis || 0) + (b.hareketli ? dt * (sessiz ? 1.6 / 0.95 * 8 : 3 / 1.45 * 12) : 0);
    if (!b.atiliyor) r.setAngle(0);
    if (b.eylem && (b.eylem.t += dt) >= b.eylem.sure) b.eylem = null;
    if (b.eylem) HK.kare(r, 'bond', b.eylem.aci, b.eylem.ad, b.eylem.t / b.eylem.sure * 6);
    else if (b.atiliyor) HK.kare(r, 'bond', aci, 'yuru', 0);
    else if (b.hareketli) HK.kare(r, 'bond', aci, sessiz ? 'sinsi' : 'yuru', b.gidis);
    else if (o.kapiBasili > 0) {                                  // kapıya omuz verir
      const k = o.harita.kapiYeri;
      HK.kare(r, 'bond', Math.atan2(k.y + 0.5 - b.y, k.x + 0.5 - b.x), 'vur', 2 + Math.floor(o.kapiBasili * 6) % 2);
    } else HK.kare(r, 'bond', aci, 'dur', an(o) * 6);
  };
  const eylem = (b, ad, sure, aci, bas = 0) => { b.eylem = { ad, sure, aci, t: sure * bas / 6 }; };
  const at = HK.Yanki.prototype.at;
  HK.Yanki.prototype.at = function () {
    const once = this.bekleme, o = this.oyun; at.call(this);
    if (this.bekleme <= once) return;
    const i = o.input.activePointer, d = o.cameras.main.getWorldPoint(i.x, i.y), h = HK.izgaraya(d.x, d.y);
    eylem(o.bond, 'at', 0.42, Math.atan2(h.y - o.bond.y, h.x - o.bond.x), 2);
  };
  const dus = HK.Yanki.prototype.dus;
  HK.Yanki.prototype.dus = function (x, y) {
    dus.call(this, x, y);
    const o = this.oyun, e = HK.ekrana(x, y);
    if (o.kirinti) { o.kirinti.emitParticleAt(e.x, e.y - 6, 9); o.toz.emitParticleAt(e.x, e.y, 5); }
  };

  // ---------- Nöbetçi ----------
  const yakala = HK.Nobetci.prototype.arkadanYakala;
  HK.Nobetci.prototype.arkadanYakala = function (b) {
    const oldu = yakala.call(this, b);
    if (oldu) eylem(b, 'vur', 0.45, Math.atan2(this.y - b.y, this.x - b.x), 1);
    return oldu;
  };
  const ciz = HK.Nobetci.prototype.ciz;
  HK.Nobetci.prototype.ciz = function (goruyor) {
    ciz.call(this, goruyor);
    const o = this.oyun, r = this.resim, t = an(o), dt = Math.min(o.game.loop.delta, 50) / 1000, baygin = this.durum === 'baygin';
    if (this.faz === undefined) { this.faz = Math.random() * 12; this.yat = 0; golgele(o, r); }
    const irkildi = this.fark > 0 || (this.durum === 'ses' && this.dur > 0);
    this.irk = irkildi ? (this.irk || 0) + dt : 0;
    const e = { x: r.x, y: r.y };
    if (irkildi) HK.kare(r, 'nobetci', this.aci, 'irkil', Math.min(5, this.irk / 0.07));
    else if (baygin || this.yat > 0) HK.kare(r, 'nobetci', this.aci, 'irkil', 2);
    else if (this.yuruyor) HK.kare(r, 'nobetci', this.aci, 'yuru', this.yurunen / 0.95 * 12);
    else HK.kare(r, 'nobetci', this.aci, 'dur', this.durum === 'bak' ? 11 : t * 5 + this.faz);
    // Yığılır, uyanmadan hemen önce kıpırdar, sonra doğrulur
    this.yat = Phaser.Math.Clamp(this.yat + (baygin && this.sayac > 0.3 ? dt / 0.5 : -dt / 0.5), 0, 1);
    const p = baygin ? Phaser.Math.Easing.Bounce.Out(this.yat) : Phaser.Math.Easing.Sine.InOut(this.yat), ters = r.flipX ? -1 : 1;
    const kipir = baygin && this.sayac < 2 ? Math.sin(t * 22) * 2.5 : 0;
    r.setAngle(-ters * (84 * p + kipir)).setScale(1, 1 + (p === 1 ? 0.025 * Math.sin(t * 2.6) : 0));
    r.setPosition(e.x + ters * 30 * p, e.y - (irkildi ? 11 * Math.sin(Math.PI * Math.min(1, this.irk / 0.26)) : 0) + 4 * p);
    r.yerY = e.y + 4 * p; r.golgeX = e.x; r.golgeEn = 1 + 1.1 * p;
    // İşaret: belirince patlar, uyurken süzülür
    const yazi = this.isaret.text;
    if (yazi !== this.eskiYazi) { this.eskiYazi = yazi; this.isaretT = t; }
    const gecen = t - this.isaretT;
    this.isaret.setScale(1 + 1.1 * Math.exp(-gecen * 9)).setAlpha(1).setAngle(0);
    if (yazi === 'z') { const d = gecen % 1.5 / 1.5; this.isaret.setPosition(e.x + ters * (52 + 10 * Math.sin(d * 6)), e.y - 16 - 34 * d).setScale(0.6 + 0.6 * d).setAlpha(1 - d).setAngle(14 * Math.sin(d * 6)); }
    else this.isaret.y -= 6 + 3 * Math.abs(Math.sin(gecen * 7));
  };

  // ---------- Banu, Belek Gazi, meşale hattı ----------
  const kisi = HK.Harput.prototype.kisi;
  HK.Harput.prototype.kisi = function (...a) {
    const k = kisi.apply(this, a);
    k.son = -1; k.faz = Math.random() * 8;
    HK.kare(k.resim, k.ad, 0, 'dur', 0); golgele(this.oyun, k.resim);
    (this.kisiler = this.kisiler || []).push(k);
    return k;
  };
  HK.Harput.prototype.yurut = function (k, x, y) {
    const dx = x - k.x, dy = y - k.y, u = Math.hypot(dx, dy);
    k.x = x; k.y = y; k.yol = (k.yol || 0) + u;
    if (u) k.aci = Math.atan2(dy, dx);
    if (u > 1e-5) { k.son = this.oyun.time.now; HK.kare(k.resim, k.ad, k.aci, 'yuru', k.yol / (k.ad === 'banu' || k.ad === 'bond' ? 1.3 : 0.95) * 12); }
    this.yerlestir(k);
  };

  // ---------- Sahne ----------
  const O = HK.Oyun.prototype, kur = O.create;
  O.create = function (veri) {
    kur.call(this, veri);
    const o = this, { W, H } = HK.AYAR.ekran, h = o.harita;
    golgele(o, o.bond.resim);
    o.toz = o.add.particles(0, 0, 'zerre', { speed: { min: 8, max: 34 }, angle: { min: 180, max: 360 }, scale: { start: 0.55, end: 1.5 }, alpha: { start: 0.3, end: 0 }, tint: 0xb9a98c, lifespan: 480, emitting: false }).setDepth(-420);
    o.kirinti = o.add.particles(0, 0, 'kirinti', { speed: { min: 50, max: 130 }, angle: { min: 210, max: 330 }, gravityY: 420, rotate: { min: 0, max: 360 }, scale: { start: 1, end: 0.4 }, lifespan: 460, emitting: false }).setDepth(9050);
    const sesle = s => {
      if (s.kaynak !== 'adim' && s.kaynak !== 'atilma') return;
      const e = HK.ekrana(s.x, s.y); o.toz.emitParticleAt(e.x, e.y, s.kaynak === 'adim' ? 3 : 12);
    };
    o.events.on('ses', sesle);
    // Açılan kapı ya da oynak taş yere gömülür
    const degistir = h.degistir;
    h.degistir = (x, y, yeni) => {
      const eski = h.al(x, y), k = h.resimler.filter(q => q.x === x && q.y === y).pop();
      const hayalet = k && yeni === '.' && (eski === 'O' || (eski === 'K' && !o.tanim.sur)) &&
        o.add.image(k.r.x, k.r.y, k.r.texture.key, k.r.frame.name).setOrigin(k.r.originX, k.r.originY).setDepth(k.r.depth).setTint(k.r.tintTopLeft);
      degistir.call(h, x, y, yeni);
      if (yeni !== '.') return;
      const e = HK.ekrana(x + 0.5, y + 0.5);
      o.cameras.main.shake(260, 0.004); o.toz.emitParticleAt(e.x, e.y, 16); o.kirinti.emitParticleAt(e.x, e.y - 10, 8);
      if (hayalet) o.tweens.add({ targets: hayalet, y: hayalet.y + 74, scaleY: 0.5, alpha: 0, duration: 620, ease: 'Quad.easeIn', onComplete: () => hayalet.destroy() });
    };
    // Eşyalar süzülür ve parlar, kuledeki Banu canlıdır
    for (const e of h.esyalar) {
      if (e.tur === 'Z') { golgele(o, e.resim); continue; }
      e.taban = e.resim.displayOriginY;
      e.hale = o.add.image(e.resim.x, e.resim.y - 6, 'hale').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc24a).setDepth(e.resim.depth - 0.01);
      e.resim.once('destroy', () => e.hale.destroy());
    }
    o.gosterge = o.add.graphics().setScrollFactor(0).setDepth(15000);
    o.tasTusu = HK.tus(o, 34, H - 32, 'Q').setScrollFactor(0).setDepth(15001);
    o.tasYazi.setPosition(66, H - 43).setFontSize(17).setDepth(15002);
    const sonra = () => canlandir(o);
    o.events.on('postupdate', sonra);
    o.events.once('shutdown', () => { o.events.off('postupdate', sonra); o.events.off('ses', sesle); });
    if (!veri || veri.kalan === undefined || o.bolum > 1) bolumKarti(o);
  };
  function canlandir(o) {
    const t = an(o), b = o.bond, H = o.harput, dt = Math.min(o.game.loop.delta, 50) / 1000;
    if (!o.durdu && !o.bitti) bondCiz(o, dt);
    // Konuşma ve kapanışta duranlar nefes alır
    if (o.durdu) {
      if (b.resim.active && !(o.time.now - (b.son || -1e4) < 90)) { b.resim.setAngle(0); koy(b.resim, HK.kilik, b.resim.yon ?? 1, 'dur', t * 6); }
      for (const n of o.nobetciler) if (n.resim.visible && n.yat === 0) koy(n.resim, 'nobetci', n.resim.yon ?? 1, 'dur', t * 5 + n.faz);
    }
    for (const k of H.kisiler || []) {
      if (!k.resim.active || o.time.now - k.son < 90) continue;
      if (k.el) HK.kare(k.resim, k.ad, Math.PI / 4, 'el', t * 9);
      else koy(k.resim, k.ad, k.resim.yon ?? 1, 'dur', t * (k.ad === 'nobetci' ? 5 : 6) + k.faz);
      if (k.isik) H.yerlestir(k);
    }
    for (const e of o.harita.esyalar) {
      if (e.tur === 'Z') { HK.kare(e.resim, 'banu', Math.PI / 4, HK.uzaklik(e, b) < 5 && !o.durdu ? 'el' : 'dur', t * (HK.uzaklik(e, b) < 5 ? 8 : 6)); continue; }
      e.resim.displayOriginY = e.taban + 7 + 5 * Math.sin(t * 2.6);
      e.hale.setAlpha(e.resim.alpha * (0.45 + 0.15 * Math.sin(t * 4))).setScale(0.5);
    }
    o.tasYazi.setText(o.tasYazi.text.replace(/^Q\s+t/, 'T'));
    for (const n of [o.gosterge, o.tasTusu, o.tasYazi]) n.setVisible(!o.portre);
    const g = o.gosterge.clear(), y = o.yanki, dolu = 1 - y.bekleme / HK.AYAR.yanki.bekleme, yy = HK.AYAR.ekran.H - 32;
    g.fillStyle(0x0b1022, 0.75).fillRoundedRect(12, yy - 20, 170, 40, 10).lineStyle(1.5, 0xc9a24a, 0.7).strokeRoundedRect(12, yy - 20, 170, 40, 10);
    g.lineStyle(3, dolu >= 1 ? 0xffd45e : 0x7f8cc0, 1).beginPath().arc(34, yy, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * dolu).strokePath();
    if (o.portre) portreCiz(o, t);
  }
  // Bölüm başında adı büyük yazar
  function bolumKarti(o) {
    const { W } = HK.AYAR.ekran, y = 190, ad = o.tanim.ad.toLocaleUpperCase('tr'), sabit = n => n.setScrollFactor(0).setDepth(16000);
    const c = [
      sabit(o.add.image(W / 2, y, 'serit')),
      sabit(o.add.text(W / 2, y - 27, `BÖLÜM ${['I', 'II', 'III'][o.bolum - 1]}`, { fontFamily: 'Dugme', fontSize: 15, color: '#c9a24a' }).setOrigin(0.5)),
      sabit(o.add.text(W / 2, y + 8, ad, { fontFamily: 'Baslik', fontSize: 44, color: '#ffe3a0' }).setOrigin(0.5).setShadow(0, 3, '#05060c', 8, false, true))
    ];
    c[0].setScale(0, 1); c[1].setAlpha(0); c[2].setAlpha(0).setScale(1.25);
    o.tweens.add({ targets: c[0], scaleX: 1, duration: 520, ease: 'Cubic.easeOut' });
    o.tweens.add({ targets: c[1], alpha: 1, duration: 400, delay: 300 });
    o.tweens.add({ targets: c[2], alpha: 1, scale: 1, duration: 600, delay: 250, ease: 'Cubic.easeOut' });
    o.tweens.add({ targets: c, alpha: 0, duration: 500, delay: 2300, onComplete: () => c.forEach(n => n.destroy()) });
  }
  // Anahtar elden göstergeye uçar
  const ver = O.anahtarVer;
  O.anahtarVer = function () {
    ver.call(this);
    const o = this, yuva = o.yuva[o.bolum - 1], kam = o.cameras.main, x = o.bond.resim.x - kam.scrollX, y = o.bond.resim.y - 50 - kam.scrollY;
    const a = o.add.image(x, y, 'anahtar').setScrollFactor(0).setDepth(15500).setScale(0.4), hale = o.add.image(x, y, 'hale').setScrollFactor(0).setDepth(15499).setTint(0xffc24a).setBlendMode(Phaser.BlendModes.ADD).setScale(0.2);
    yuva.setAlpha(0.2);
    o.tweens.chain({ tweens: [
      { targets: [a, hale], y: y - 40, scale: 1.9, duration: 420, ease: 'Back.easeOut' },
      { targets: [a, hale], x: yuva.x, y: yuva.y, scale: 1, angle: 360, duration: 620, delay: 180, ease: 'Cubic.easeIn' }
    ], onComplete: () => {
      a.destroy(); yuva.setAlpha(1);
      o.tweens.add({ targets: yuva, scale: { from: 1.8, to: 1 }, duration: 420, ease: 'Bounce.easeOut' });
      o.tweens.add({ targets: hale, scale: 1.4, alpha: 0, duration: 420, onComplete: () => hale.destroy() });
    } });
  };
  // Yakalanınca Bond ellerini kaldırır, kamera yaklaşır
  const kaybet = O.kaybet;
  O.kaybet = function (neden) {
    if (this.bitti) return;
    kaybet.call(this, neden);
    if (neden === 'Yakalandın') HK.kare(this.bond.resim.setAngle(0), 'bond', Math.PI / 4, 'at', 2);
    this.cameras.main.zoomTo(1.25, 350, 'Sine.easeIn');
  };

  // ---------- Konuşma ----------
  const konusma = HK.konusma;
  HK.konusma = (o, satirlar, sonra) => {
    const n0 = o.children.list.length;
    konusma(o, satirlar, sonra);
    const yeni = o.children.list.slice(n0), portre = yeni.find(n => n.type === 'Image'), kutu = yeni.find(n => n.type === 'Rectangle');
    if (!portre) return;
    const { W, H } = HK.AYAR.ekran;
    const zemin = o.add.image(W / 2, H - 76, 'kutu').setScrollFactor(0).setDepth(19999);
    kutu.setAlpha(0).once('destroy', () => { o.portre = null; o.tweens.add({ targets: zemin, alpha: 0, y: H - 50, duration: 160, onComplete: () => zemin.destroy() }); });
    o.tweens.add({ targets: zemin, scaleX: { from: 0.9, to: 1 }, alpha: { from: 0, to: 1 }, duration: 220, ease: 'Back.easeOut' });
    o.portre = { r: portre, doku: null, t: 0 };
  };
  // Portre soldan girer, konuşurken kıpırdar
  function portreCiz(o, t) {
    const p = o.portre, r = p.r, { H } = HK.AYAR.ekran;
    if (!r.active || !r.texture.key.startsWith('yuz-')) return;
    if (r.texture.key !== p.doku) { p.doku = r.texture.key; p.t = t; }
    const g = t - p.t, k = Phaser.Math.Easing.Back.Out(Math.min(1, g / 0.32)), s = 205 / r.height, soz = g < 1.6 ? 1 : 0.15;
    r.setPosition(145 - 70 * (1 - k), H - 17).setAlpha(Math.min(1, g / 0.18)).setAngle(soz * 1.3 * Math.sin(g * 7))
      .setScale(s * (1 - 0.012 * soz * Math.sin(g * 15)), s * (1 + 0.02 * soz * Math.sin(g * 15) + 0.006 * Math.sin(t * 2.4)));
  }

  // ---------- Açılış ----------
  const A = HK.Acilis.prototype, yol = A.yol, hucre = A.hucre;
  A.yol = function () { const l = yol.call(this); HK.oynat(this, l[l.length - 1], 'bond', 'yuru', 1, 15); return l; };
  A.hucre = function () {
    const l = hucre.call(this), kisiler = l.filter(n => n.type === 'Image');
    HK.oynat(this, kisiler[0], 'bond', 'dur', 1, 6); HK.oynat(this, kisiler[1], 'nobetci', 'dur', 1, 5);
    return l;
  };
})();
