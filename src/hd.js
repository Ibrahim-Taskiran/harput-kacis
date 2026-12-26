// Sahibi: IBRAHIM. Görünüm katmanı: 2 kat net çizim, referanslardan kesilen kişiler, ışık ve sis, kapak manzarası.
// Oyun kuralı içermez. Dosyalar 2 kat büyük tutulur, oyunda yarı boyda görünür.
(function () {
  const HD = ['harput', 'kisi'];
  const KISILER = ['bond', 'yoresel', 'nobetci', 'banu', 'belek'], YUZLER = ['bond', 'yoresel', 'nobetci', 'banu'];
  const yol = (klasor, ad) => `./assets/gorsel/${klasor}/${ad}.webp`;
  for (const ad of KISILER) HK.DOSYALAR['s-' + ad] = yol('kisi', ad);
  for (const ad of YUZLER) HK.DOSYALAR['p-' + ad] = yol('kisi', 'portre_' + ad);
  for (const ad of ['buyuk_bond', 'buyuk_nobetci', 'buyuk_banu']) HK.DOSYALAR[ad] = yol('kisi', ad);
  HK.DOSYALAR.kapak = yol('harput', 'kapak');
  HK.DOSYALAR.anahtar = yol('harput', 'anahtar');

  // Dokuyu yarı boyda gösterir ama bütün piksellerini kullanır
  const yarila = doku => {
    const f = doku.get();
    f.width /= 2; f.height /= 2; f.data.sourceSize.w /= 2; f.data.sourceSize.h /= 2;   // realWidth buradan okunur
    f.halfWidth /= 2; f.halfHeight /= 2; f.cutWidth /= 2; f.cutHeight /= 2;
    f.centerX /= 2; f.centerY /= 2;
  };

  // Oyun 960x540 koordinatında kalır, tuval 1920x1080 çizilir
  const keskinlestir = oyun => {
    const r = oyun.renderer, gl = r.gl;
    if (!gl || r.hd) return;
    r.hd = true;
    for (const ad of ['scissor', 'viewport']) { const eski = gl[ad].bind(gl); gl[ad] = (x, y, w, h) => eski(x * 2, y * 2, w * 2, h * 2); }
    oyun.canvas.width = r.width * 2; oyun.canvas.height = r.height * 2;
    gl.viewport(0, 0, r.width, r.height); gl.scissor(0, 0, r.width, r.height);
  };
  const yaz = Phaser.GameObjects.GameObjectFactory.prototype.text;
  Phaser.GameObjects.GameObjectFactory.prototype.text = function (...a) { return yaz.apply(this, a).setResolution(2); };

  // ---------- Yükleme ----------
  const Y = HK.Yukle.prototype, onYukle = Y.preload, kur = Y.create;
  Y.preload = function () {
    keskinlestir(this.game);
    const { W, H } = HK.AYAR.ekran, cubuk = this.add.graphics();
    HK.metin(this, H / 2 - 30, 'Harput uyanıyor...', 24, '#ffd45e');
    this.load.on('progress', p => cubuk.clear().fillStyle(0x222a48).fillRect(W / 2 - 150, H / 2 + 10, 300, 6).fillStyle(0xffd45e).fillRect(W / 2 - 150, H / 2 + 10, 300 * p, 6));
    onYukle.call(this);
  };
  Y.create = function () {
    const t = this.textures;
    for (const [ad, dosya] of Object.entries(HK.DOSYALAR)) if (HD.some(k => dosya.includes(`/${k}/`)) && t.exists(ad)) yarila(t.get(ad));
    const kes = (kaynak, ad, x, y, w, h) => {
      if (t.exists(ad)) t.remove(ad);
      const d = t.createCanvas(ad, w, h);
      d.getContext().drawImage(t.get(kaynak).getSourceImage(), x, y, w, h, 0, 0, w, h); d.refresh(); yarila(d);
    };
    for (const ad of KISILER) {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) kes('s-' + ad, `${ad}_${r}_${c}`, c * 192, r * 176, 192, 176);
      kes('s-' + ad, ad, 0, 176, 192, 176);
    }
    for (const ad of YUZLER) for (let i = 0; i < 4; i++) kes('p-' + ad, `yuz-${ad}-${i}`, i * 280, 0, 280, 290);
    isikDokulari(t);
    kur.call(this);
  };

  // Ekranda baktığı yöne göre kare: 0 önden, 1 çapraz, 2 yandan, 3 arkadan. Sol yön aynalanır.
  HK.kisiDoku = (ad, aci, yol, yuruyor) => {
    const x = Math.abs(Math.cos(aci) - Math.sin(aci)), y = Math.cos(aci) + Math.sin(aci), e = Math.atan2(y, x) * 180 / Math.PI;
    const yon = e > 68 ? 0 : e > 20 ? 1 : e > -20 ? 2 : 3;
    return `${ad === 'bond' ? HK.kilik || 'bond' : ad}_${yon}_${yuruyor ? 1 + Math.floor(yol * 5) % 8 : 0}`;
  };
  // Konuşanın portresi. satir.yuz: 0 sakin, 1 şaşkın, 2 şüpheli (nöbetçide bağıran), 3 üzgün
  HK.yuz = satir => {
    const ad = { Bond: HK.kilik || 'bond', Banu: 'banu', 'Nöbetçi': 'nobetci' }[satir.kim];
    return ad && `yuz-${ad}-${satir.yuz || 0}`;
  };

  // ---------- Işık dokuları ----------
  function isikDokulari(t) {
    const yap = (ad, w, h, ciz) => { if (t.exists(ad)) return; const d = t.createCanvas(ad, w, h); ciz(d.getContext()); d.refresh(); };
    const yumusak = (c, x, y, r, renk, a) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${renk},${a})`); g.addColorStop(1, `rgba(${renk},0)`);
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    };
    yap('zerre', 16, 16, c => yumusak(c, 8, 8, 8, '255,255,255', 1));
    yap('hale', 256, 256, c => { yumusak(c, 128, 128, 128, '255,255,255', 0.5); yumusak(c, 128, 128, 60, '255,255,255', 0.35); });
    yap('karartma', 480, 270, c => {
      c.scale(480, 270); const g = c.createRadialGradient(0.5, 0.5, 0.32, 0.5, 0.5, 0.78);
      g.addColorStop(0, 'rgba(3,4,12,0)'); g.addColorStop(1, 'rgba(3,4,12,.82)'); c.fillStyle = g; c.fillRect(0, 0, 1, 1);
    });
    // Kenarları birbirine uyan sis
    yap('sis', 512, 512, c => {
      const r = new Phaser.Math.RandomDataGenerator(['harput']);
      for (let i = 0; i < 60; i++) {
        const x = r.between(0, 512), y = r.between(0, 512), b = r.between(50, 130);
        for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) yumusak(c, x + dx, y + dy, b, '255,255,255', 0.13);
      }
    });
    yap('huzme', 960, 540, c => {
      for (const [x, w, a] of [[620, 90, 0.2], [760, 150, 0.16], [930, 110, 0.22], [1080, 200, 0.14]]) {
        const g = c.createLinearGradient(x, 0, x - 420, 540); g.addColorStop(0, `rgba(255,220,160,${a})`); g.addColorStop(1, 'rgba(255,220,160,0)');
        c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w - 420, 540); c.lineTo(x - 520, 540); c.fill();
      }
    });
  }

  // Titreyen alev ve etrafındaki ışık
  HK.alev = (s, x, y, boy = 1, derinlik = 0, kay = 1) => {
    const ADD = Phaser.BlendModes.ADD;
    const hale = s.add.image(x, y, 'hale').setBlendMode(ADD).setTint(0xff8a2a).setScale(0.8 * boy).setAlpha(0.55).setDepth(derinlik).setScrollFactor(kay);
    s.tweens.add({ targets: hale, scale: 0.92 * boy, alpha: 0.4, duration: 170 + Math.random() * 160, yoyo: true, repeat: -1 });
    const p = s.add.particles(x, y, 'zerre', {
      speedY: { min: -46 * boy, max: -20 * boy }, speedX: { min: -7 * boy, max: 7 * boy }, scale: { start: 1.1 * boy, end: 0 },
      tint: [0xffe9a0, 0xffa23a, 0xff5a1e], lifespan: 480, frequency: 45, blendMode: 'ADD'
    }).setDepth(derinlik + 0.01).setScrollFactor(kay);
    return [hale, p];
  };
  const sis = (s, renk, alfa, derinlik, hiz) => {
    const { W, H } = HK.AYAR.ekran, k = s.add.tileSprite(0, 0, W, H, 'sis').setOrigin(0).setScrollFactor(0).setDepth(derinlik).setTint(renk).setAlpha(alfa);
    const kaydir = (_, ms) => { k.tilePositionX = s.cameras.main.scrollX * 0.9 + s.time.now * hiz; k.tilePositionY = s.cameras.main.scrollY * 0.9; };
    s.events.on('update', kaydir); s.events.once('shutdown', () => s.events.off('update', kaydir));
    return k;
  };
  const ucusan = (s, renk, sure, siklik) => s.add.particles(0, 0, 'zerre', {
    x: { min: 0, max: HK.AYAR.ekran.W }, y: { min: 0, max: HK.AYAR.ekran.H }, speedX: { min: -14, max: 14 }, speedY: { min: -16, max: -3 },
    scale: { min: 0.12, max: 0.32 }, alpha: { onUpdate: (p, k, t) => Math.sin(t * Math.PI) * 0.7 }, tint: renk, lifespan: sure, frequency: siklik, blendMode: 'ADD'
  }).setScrollFactor(0).setDepth(12500);

  // ---------- Bölüm havası ----------
  HK.hava = oyun => {
    const { W, H } = HK.AYAR.ekran, h = oyun.harita, b = oyun.bolum;
    oyun.add.image(W / 2, H / 2, 'karartma').setDisplaySize(W, H).setScrollFactor(0).setDepth(13000).setAlpha(b === 3 ? 0.65 : 1);
    ucusan(oyun, b === 1 ? [0x9fb6ff, 0x6f86c8] : [0xffd98a, 0xffb45a], 5200, b === 1 ? 190 : 150);
    sis(oyun, b === 1 ? 0x8fa6e0 : b === 2 ? 0x9a9fd0 : 0xd8d0e8, b === 3 ? 0.12 : 0.2, 9000, 0.008);
    const hale = oyun.add.image(0, 0, 'hale').setBlendMode(Phaser.BlendModes.ADD).setTint(0x6f8cff).setAlpha(0.3).setScale(1.15, 0.58).setDepth(-440);
    const izle = () => { const r = oyun.bond && oyun.bond.resim; if (r) hale.setPosition(r.x, r.y); };
    oyun.events.on('postupdate', izle); oyun.events.once('shutdown', () => oyun.events.off('postupdate', izle));
    // Arka duvardaki meşaleler
    if (b !== 3) for (let x = 2; x < h.en - 1; x++) {
      if (x % 5 !== 2 || h.al(x, 0) !== '#' || h.al(x, 1) !== '.') continue;
      const e = HK.ekrana(x + 0.5, 1.02);
      oyun.add.rectangle(e.x, e.y - 26, 4, 16, 0x3a2414).setDepth(x + 1.3);
      HK.alev(oyun, e.x, e.y - 37, 0.62, x + 1.35);
    } else {
      for (const { x, y } of h.bul('D')) sancak(oyun, x, y);
      oyun.events.on('evre', safak); oyun.events.once('shutdown', () => oyun.events.off('evre', safak));
    }
    function safak(e) { if (e.golge === 0) gunDogumu(oyun); }
  };
  // Burçların tepesinde dalgalanan sancak
  function sancak(s, x, y) {
    const e = HK.ekrana(x + 0.5, y + 0.5), g = s.add.graphics({ x: e.x, y: e.y - 80 }).setDepth(x + y + 1.02);
    const dalga = () => {
      const t = s.time.now / 260 + x;
      g.clear().lineStyle(2.5, 0x4a3524).lineBetween(0, 0, 0, -44);
      for (let i = 0; i < 9; i++) {
        const a = i * 3.6, y1 = Math.sin(t + i * 0.7) * i * 0.35, y2 = Math.sin(t + (i + 1) * 0.7) * (i + 1) * 0.35, u = 20 - i * 1.5, v = 20 - (i + 1) * 1.5;
        const c = Phaser.Display.Color.GetColor(150 + 22 * Math.sin(t + i * 0.7), 32, 36);
        g.fillStyle(c).fillPoints([{ x: a, y: -44 + y1 }, { x: a + 3.8, y: -44 + y2 }, { x: a + 3.8, y: -44 + v + y2 }, { x: a, y: -44 + u + y1 }], true);
      }
      g.setAlpha(Math.max(0.35, s.harita.aydinlik(x + 0.5, y + 0.5)));
    };
    s.events.on('postupdate', dalga); s.events.once('shutdown', () => s.events.off('postupdate', dalga));
  }
  // Şafak: ışık huzmeleri ve havalanan kuşlar
  function gunDogumu(s) {
    const { W, H } = HK.AYAR.ekran, isik = s.add.image(W / 2, H / 2, 'huzme').setScrollFactor(0).setDepth(12000).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    s.tweens.add({ targets: isik, alpha: 1, duration: 2500 });
    s.tweens.add({ targets: isik, alpha: 0.72, delay: 2500, duration: 2200, yoyo: true, repeat: -1 });
    for (let i = 0; i < 11; i++) {
      const k = s.add.graphics({ x: -60 - i * 26 - Math.random() * 40, y: 330 + (i % 4) * 28 }).setScrollFactor(0.4).setDepth(11800), hiz = 90 + Math.random() * 30;
      s.tweens.add({ targets: k, x: k.x + W * 2.6, y: k.y - 420, duration: 11000 + i * 260, delay: 500, onComplete: () => k.destroy(),
        onUpdate: () => { const c = Math.sin(s.time.now / hiz + i) * 5; k.clear().lineStyle(2, 0x1c1622).beginPath().moveTo(-7, -c).lineTo(0, 0).lineTo(7, -c).strokePath(); } });
    }
  }

  // ---------- Kapak, kaybetme ve bitiş ----------
  HK.manzara = (s, gok, ay) => {
    const { W, H } = HK.AYAR.ekran, ad = s.scene.key, ADD = Phaser.BlendModes.ADD, gokR = Phaser.Display.Color.HexStringToColor(gok).color;
    const koyu = Phaser.Display.Color.IntegerToColor(gokR).darken(62).color;
    s.add.graphics().fillGradientStyle(koyu, koyu, gokR, gokR, 1).fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) {
      const y = s.add.rectangle((i * 211) % W, (i * 97) % 260, i % 9 ? 1.5 : 2.5, i % 9 ? 1.5 : 2.5, 0xffffff, 0.25 + (i % 5) * 0.13);
      if (i % 4 === 0) s.tweens.add({ targets: y, alpha: 0.05, duration: 900 + i * 17, yoyo: true, repeat: -1 });
    }
    s.add.image(W * 0.76, 135, 'hale').setTint(ay).setBlendMode(ADD).setScale(1.9).setAlpha(0.7);
    s.add.circle(W * 0.76, 135, 44, ay);
    s.add.circle(W * 0.76 - 13, 125, 8, 0x000000, 0.07); s.add.circle(W * 0.76 + 15, 146, 12, 0x000000, 0.06);
    sis(s, gokR, 0.5, 0, 0.012);
    const kale = s.add.image(W / 2, H + 62, 'kapak').setOrigin(0.5, 1);
    if (ad === 'Kaybetme') kale.setTint(0xc98a7a);
    // Pencere ve kapı ışığı nefes alır
    for (const [x, y, b] of [[480, 385, 1.2], [204, 330, 0.8], [756, 330, 0.8]]) {
      const i = s.add.image(x, y, 'hale').setTint(0xff8a2a).setBlendMode(ADD).setScale(b).setAlpha(0.4);
      s.tweens.add({ targets: i, alpha: 0.2, duration: 420 + x, yoyo: true, repeat: -1 });
    }
    sis(s, 0xb9c4ee, 0.22, 0, 0.02);
    ucusan(s, [0xffd98a, 0xff9a4a], 6000, 120).setDepth(1);
    s.add.graphics().fillGradientStyle(0x05060c, 0x05060c, 0x05060c, 0x05060c, 0, 0, 0.92, 0.92).fillRect(0, H - 170, W, 170);
    s.add.graphics().fillGradientStyle(0x05060c, 0x05060c, 0x05060c, 0x05060c, 0.6, 0.6, 0, 0).fillRect(0, 0, W, 190);
    const kisi = (doku, x, boy, cevir) => {
      const k = s.add.image(cevir ? x + 60 : x - 60, H + 14, doku).setOrigin(0.5, 1).setFlipX(cevir).setAlpha(0);
      k.setScale(boy / k.height);
      s.tweens.add({ targets: k, x, alpha: 1, duration: 800, ease: 'Cubic.easeOut' });
      s.tweens.add({ targets: k, scaleY: k.scaleY * 1.012, duration: 1700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    };
    if (ad === 'Baslangic') { kisi('buyuk_bond', 118, 372, false); kisi('buyuk_nobetci', 850, 372, true); }
    else if (ad === 'Kaybetme') {
      const b = HK.kilik || 'bond';
      if (gok === '#b9654a') kisi(`yuz-${b}-3`, 480, 260, false);
      else { kisi(`yuz-${b}-1`, 330, 260, false); kisi('yuz-nobetci-2', 640, 270, true); }
    }
  };
  HK.metin = (eski => (s, y, yazi, boy, renk) => {
    const m = eski(s, y, yazi, boy, renk);
    return m.setDepth(5).setShadow(0, 3, '#05060c', 8, true, true);
  })(HK.metin);
  HK.dugme = (eski => (s, y, yazi, tikla) => {
    const d = eski(s, y, yazi, tikla).setShadow(0, 0, '#000', 0, false, false);
    const hale = s.add.image(d.x, d.y, 'hale').setTint(0xffb84a).setBlendMode(Phaser.BlendModes.ADD).setScale(1.5, 0.6).setAlpha(0.5).setDepth(4);
    s.tweens.add({ targets: hale, alpha: 0.2, duration: 900, yoyo: true, repeat: -1 });
    return d;
  })(HK.dugme);

  // Bitişte arkada kale, iki yanda ayrılmayan ikili
  const bitis = HK.Bitis.prototype.create;
  HK.Bitis.prototype.create = function () {
    const { W, H } = HK.AYAR.ekran;
    this.add.image(W / 2, H + 40, 'kapak').setOrigin(0.5, 1).setTint(0x3a3550).setAlpha(0.55);
    sis(this, 0x8f9ad0, 0.2, 0, 0.012); ucusan(this, [0xffd98a], 6000, 160).setDepth(1);
    this.add.image(120, H, `yuz-yoresel-3`).setOrigin(0.5, 1).setScale(1.5); this.add.image(W - 120, H, 'yuz-banu-3').setOrigin(0.5, 1).setScale(1.5);
    this.cameras.main.fadeIn(900);
    bitis.call(this);
  };
  // Açılışın ilk karesi de aynı kale
  HK.Acilis.prototype.kale = function () {
    const g = this.add.graphics(), { W } = HK.AYAR.ekran;
    this.gokyuzu(g, 0x070b22, 0x2a3a78);
    const ay = this.add.image(770, 70, 'hale').setTint(0xdfe6f5).setScale(1.3), kale = this.add.image(W / 2, 470, 'kapak').setOrigin(0.5, 1);
    this.tweens.add({ targets: kale, scale: 1.07, duration: 5200 });
    return [g, ay, this.add.circle(770, 70, 30, 0xdfe6f5), kale, this.add.rectangle(0, 370, W, 170, 0x000000).setOrigin(0)];
  };
})();
