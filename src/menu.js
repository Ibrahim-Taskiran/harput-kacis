// Sahibi: IBRAHIM. Menüler: başlangıç, nasıl oynanır, duraklatma, kaybetme, bitiş.
(function () {
  const ADD = Phaser.BlendModes.ADD, BUYUK = tr => tr.toLocaleUpperCase('tr');
  const yildiz = (c, x, y, r, renk) => {        // Selçuklu sekiz köşeli yıldızı
    c.save(); c.translate(x, y); c.fillStyle = renk;
    for (const a of [0, Math.PI / 4]) { c.save(); c.rotate(a); c.fillRect(-r * 0.71, -r * 0.71, r * 1.42, r * 1.42); c.restore(); }
    c.fillStyle = '#0b1022'; c.beginPath(); c.arc(0, 0, r * 0.36, 0, 7); c.fill(); c.restore();
  };
  const cerceve = (c, w, h, ust, alt, altin, r = 10) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, ust); g.addColorStop(1, alt);
    c.fillStyle = g; c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, r); c.fill();
    c.strokeStyle = altin; c.lineWidth = 2; c.stroke();
    c.globalAlpha = 0.45; c.lineWidth = 1; c.beginPath(); c.roundRect(8, 8, w - 16, h - 16, Math.max(2, r - 4)); c.stroke(); c.globalAlpha = 1;
  };
  HK.menuDokulari = ciz => {
    ciz('dugme0', 300, 52, c => { cerceve(c, 300, 52, 'rgba(30,38,72,.94)', 'rgba(12,16,36,.94)', '#9c7c3a'); for (const x of [20, 280]) yildiz(c, x, 26, 6, '#9c7c3a'); });
    ciz('dugme1', 300, 52, c => { cerceve(c, 300, 52, '#ffe6a3', '#d79a36', '#fff3cf'); for (const x of [20, 280]) yildiz(c, x, 26, 8, '#7a4a12'); });
    const pano = (ad, w, h) => ciz(ad, w, h, c => { cerceve(c, w, h, 'rgba(20,26,54,.96)', 'rgba(8,11,26,.97)', '#c9a24a', 16); for (const x of [20, w - 20]) for (const y of [20, h - 20]) yildiz(c, x, y, 9, '#c9a24a'); });
    pano('pano', 900, 470); pano('panoDar', 400, 400); pano('panoKart', 420, 250); pano('panoSon', 500, 470);
    ciz('kutu', 880, 124, c => { cerceve(c, 880, 124, 'rgba(22,28,58,.96)', 'rgba(9,12,28,.97)', '#c9a24a', 12); for (const [x, y] of [[16, 16], [864, 16], [16, 108]]) yildiz(c, x, y, 7, '#c9a24a'); });
    ciz('kart', 270, 168, c => { cerceve(c, 270, 168, 'rgba(44,54,98,.75)', 'rgba(20,25,52,.75)', '#6f6035'); });
    ciz('tus', 30, 30, c => { c.fillStyle = '#8b7a52'; c.beginPath(); c.roundRect(1, 3, 28, 26, 6); c.fill(); const g = c.createLinearGradient(0, 0, 0, 26); g.addColorStop(0, '#fff6dd'); g.addColorStop(1, '#e2cf9f'); c.fillStyle = g; c.beginPath(); c.roundRect(1, 1, 28, 24, 6); c.fill(); });
    ciz('serit', 620, 96, c => {
      const g = c.createLinearGradient(0, 0, 620, 0); g.addColorStop(0, 'rgba(8,10,24,0)'); g.addColorStop(0.25, 'rgba(8,10,24,.86)'); g.addColorStop(0.75, 'rgba(8,10,24,.86)'); g.addColorStop(1, 'rgba(8,10,24,0)');
      c.fillStyle = g; c.fillRect(0, 0, 620, 96);
      const a = c.createLinearGradient(0, 0, 620, 0); a.addColorStop(0, 'rgba(201,162,74,0)'); a.addColorStop(0.5, '#ffd98a'); a.addColorStop(1, 'rgba(201,162,74,0)');
      c.fillStyle = a; c.fillRect(0, 2, 620, 2); c.fillRect(0, 92, 620, 2); yildiz(c, 310, 3, 6, '#ffd98a'); yildiz(c, 310, 93, 6, '#ffd98a');
    });
    ciz('kirinti', 7, 6, c => { c.fillStyle = '#d8c8a4'; c.beginPath(); c.moveTo(0, 4); c.lineTo(3, 0); c.lineTo(7, 2); c.lineTo(5, 6); c.fill(); });
    ciz('yergolge', 46, 18, c => { c.scale(1, 18 / 46); const g = c.createRadialGradient(23, 23, 4, 23, 23, 23); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 46, 46); });
    ciz('kenar', 480, 270, c => { c.save(); c.scale(480, 270); const g = c.createRadialGradient(0.5, 0.5, 0.36, 0.5, 0.5, 0.74); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.75)'); c.fillStyle = g; c.fillRect(0, 0, 1, 1); c.restore(); });
  };

  const yazi = (s, x, y, m, boy, renk = '#f0e6d2', aile = 'Metin', ek = {}) => s.add.text(x, y, m, { fontFamily: aile, fontSize: boy, color: renk, align: 'center', lineSpacing: 4, ...ek }).setOrigin(0.5);
  const altin = t => { const g = t.context.createLinearGradient(0, 0, 0, t.height); g.addColorStop(0.15, '#fff4cf'); g.addColorStop(0.5, '#ffd05a'); g.addColorStop(0.85, '#b9741d'); return t.setFill(g); };
  // Klavye tuşu resmi; uzun adlarda genişler
  HK.tus = (s, x, y, ad) => {
    const en = Math.max(30, ad.length * 9 + 16);
    return s.add.container(x, y, [s.add.image(0, 0, 'tus').setDisplaySize(en, 30), yazi(s, 0, -2, ad, 15, '#2a1c10', 'Dugme')]);
  };
  // Ok tuşları, Enter ve fareyle gezilen menü. ogeler: [yazı ya da () => yazı, iş]
  HK.menu = (s, x, y, ogeler, { aralik = 58, kap } = {}) => {
    const m = { aktif: true, secili: 0 }, k = s.input.keyboard;
    const boya = () => dugmeler.forEach((d, i) => {
      const sec = i === m.secili;
      d.yuz.setTexture(sec ? 'dugme1' : 'dugme0'); d.metin.setText(BUYUK(typeof ogeler[i][0] === 'function' ? ogeler[i][0]() : ogeler[i][0])).setColor(sec ? '#3a2208' : '#f0dfb4');
      s.tweens.killTweensOf([d.kap, d.hale]);
      s.tweens.add({ targets: d.kap, scale: sec ? 1.08 : 1, alpha: 1, x, duration: 160, ease: 'Back.easeOut' });
      s.tweens.add({ targets: d.hale, alpha: sec ? 0.55 : 0, duration: 200 });
    });
    const sec = i => { i = (i + ogeler.length) % ogeler.length; if (!m.aktif || i === m.secili) return; m.secili = i; HK.ses('tik'); boya(); };
    const bas = i => {
      if (!m.aktif) return;
      m.secili = i; boya(); HK.ses('sec');
      ogeler[i][1](m); if (dugmeler[0].kap.active) boya();
    };
    const dugmeler = ogeler.map((o, i) => {
      const hale = s.add.image(0, 0, 'hale').setTint(0xffb84a).setBlendMode(ADD).setScale(1.7, 0.55).setAlpha(0), yuz = s.add.image(0, 0, 'dugme0'), metin = yazi(s, 0, -1, '', 20, '#fff', 'Dugme');
      const d = { hale, yuz, metin, kap: s.add.container(x, y + i * aralik, [hale, yuz, metin]).setDepth(20).setAlpha(0) };
      if (kap) kap.add(d.kap);
      yuz.setInteractive({ useHandCursor: true }).on('pointerover', () => sec(i)).on('pointerdown', () => bas(i));
      s.tweens.add({ targets: d.kap, alpha: 1, y: { from: y + i * aralik + 26, to: y + i * aralik }, delay: 90 * i, duration: 380, ease: 'Cubic.easeOut' });
      return d;
    });
    const tuslar = { 'keydown-UP': () => sec(m.secili - 1), 'keydown-W': () => sec(m.secili - 1), 'keydown-DOWN': () => sec(m.secili + 1), 'keydown-S': () => sec(m.secili + 1), 'keydown-ENTER': () => bas(m.secili), 'keydown-SPACE': () => bas(m.secili) };
    for (const t in tuslar) k.on(t, tuslar[t]);
    boya();
    return m;
  };
  const sesOgesi = s => [() => `Ses: ${s.sound.mute ? 'kapalı' : 'açık'}`, () => { s.sound.mute = !s.sound.mute; }];
  Object.assign(HK.SESLER, {
    tik(c, h, t) { HK.nota(c, h, t, { f: 880, sure: 0.05, tur: 'triangle', guc: 0.05 }); },
    sec(c, h, t) { HK.nota(c, h, t, { f: 523, sure: 0.12, tur: 'triangle', guc: 0.1 }); HK.nota(c, h, t + 0.06, { f: 784, sure: 0.2, tur: 'triangle', guc: 0.1 }); }
  });
  // Büyük boy canlı kişi; ayağı y'de durur
  const buyuk = (s, ad, x, y, boy, ters, giris = 0) => {
    const [, n] = HK.KARE[ad].dur, r = s.add.image(x + (ters ? 1 : -1) * giris, y, 'b-' + ad, '0').setOrigin(0.5, 0.92).setFlipX(ters).setScale(boy / 300).setAlpha(0), t0 = Math.random() * 3000;
    const oyna = () => r.active && r.setFrame(String(Math.floor((s.time.now + t0) / 1000 * (n === 12 ? 5 : 6)) % n));
    s.events.on('update', oyna); s.events.once('shutdown', () => s.events.off('update', oyna));
    s.tweens.add({ targets: r, x, alpha: 1, duration: 900, ease: 'Cubic.easeOut' });
    return r;
  };

  // ---------- Nasıl oynanır: her kartta hareketin kendisi oynar ----------
  HK.nasil = (s, kapandi) => {
    const { W, H } = HK.AYAR.ekran, kap = s.add.container(0, 0).setDepth(100);
    const perde = s.add.rectangle(W / 2, H / 2, W, H, 0x04050c, 0.78).setInteractive();
    kap.add([perde, s.add.image(W / 2, H / 2, 'pano'), altin(yazi(s, W / 2, 66, 'NASIL OYNANIR', 32, '#fff', 'Baslik')), yazi(s, W / 2, 482, 'Kapatmak için bir tuşa bas', 16, '#9aa0bd')]);
    const kart = (i, tuslar, baslik, alt, ciz) => {
      const x = W / 2 + (i % 3 - 1) * 282, y = 186 + Math.floor(i / 3) * 180;
      kap.add(s.add.image(x, y, 'kart')); ciz(x, y + 24);
      let sol = x - (tuslar.reduce((t, a) => t + Math.max(30, a.length * 9 + 16) + 5, -5)) / 2;
      for (const a of tuslar) { const en = Math.max(30, a.length * 9 + 16); kap.add(HK.tus(s, sol + en / 2, y - 65, a)); sol += en + 5; }
      kap.add([yazi(s, x, y + 45, baslik, 17, '#ffd98a', 'Dugme'), yazi(s, x, y + 66, alt, 15, '#d5d8e6')]);
    };
    const k = (ad, eylem, yon, x, y, hiz, ters) => { const g = s.add.image(x, y - 1, 'yergolge').setAlpha(eylem === 'yuru' && hiz < 1 ? 0 : 0.6), r = HK.oynat(s, s.add.image(x, y, 's-' + ad, '0_0').setOrigin(0.5, 0.92).setScale(0.86).setFlipX(!!ters), ad, eylem, yon, hiz); kap.add([g, r]); return r; };
    kart(0, ['W', 'A', 'S', 'D'], 'YÜRÜ', 'Koşarken adımın duyulur', (x, y) => k('bond', 'yuru', 2, x, y, 15));
    kart(1, ['SHIFT'], 'SESSİZ YÜRÜ', 'Yavaş ama duyulmaz', (x, y) => k('bond', 'sinsi', 2, x, y, 9));
    kart(2, ['Q', 'FARE'], 'TAŞ AT', 'Yankı yolu gösterir, nöbetçiyi çeker', (x, y) => {
      k('yoresel', 'at', 2, x - 40, y, 8);
      const tas = s.add.circle(x - 10, y - 50, 4, 0xe8dcc0); kap.add(tas);
      s.tweens.add({ targets: tas, x: x + 80, y: y - 4, duration: 460, repeat: -1, repeatDelay: 290 });
    });
    kart(3, ['E'], 'ARKADAN BAYILT', 'Aynı tuş kapıyı ve eşyayı da alır', (x, y) => { k('nobetci', 'dur', 2, x + 26, y, 5); k('yoresel', 'vur', 2, x - 26, y, 7); });
    kart(4, ['SPACE'], 'ATIL', 'Hızlıdır, gölge korumaz', (x, y) => {
      const r = k('bond', 'yuru', 2, x, y, 0.01).setAngle(14);
      s.tweens.add({ targets: r, x: { from: x - 85, to: x + 85 }, duration: 420, repeat: -1, repeatDelay: 700, ease: 'Cubic.easeOut' });
    });
    kart(5, ['ESC'], 'GÖLGEDE SAKLAN', 'Mavi karede görünmezsin. Esc: duraklat', (x, y) => {
      const g = s.add.graphics({ x, y: y - 14 }); g.fillStyle(0x3b57c9, 0.45).lineStyle(2, 0x7d98ff).beginPath().moveTo(0, -22).lineTo(44, 0).lineTo(0, 22).lineTo(-44, 0).closePath().fillPath().strokePath();
      kap.add(g); k('yoresel', 'dur', 1, x, y - 12, 6).setTint(0x7d98ff);
    });
    kap.setAlpha(0).setScale(0.96).setPosition(W * 0.02, H * 0.02);
    s.tweens.add({ targets: kap, alpha: 1, scale: 1, x: 0, y: 0, duration: 240, ease: 'Cubic.easeOut' });
    let bitti = false;
    const kapat = () => { if (bitti) return; bitti = true; s.input.keyboard.off('keydown', kapat); s.tweens.add({ targets: kap, alpha: 0, duration: 160, onComplete: () => { kap.destroy(); kapandi(); } }); };
    s.time.delayedCall(200, () => { if (!bitti) { s.input.keyboard.on('keydown', kapat); perde.on('pointerdown', kapat); } });
  };
  const nasilOgesi = s => ['Nasıl oynanır', m => { m.aktif = false; HK.nasil(s, () => { m.aktif = true; }); }];
  const git = (s, ad, veri) => { s.cameras.main.fadeOut(260); s.cameras.main.once('camerafadeoutcomplete', () => s.scene.start(ad, veri)); };

  // ---------- Başlangıç ----------
  HK.Baslangic.prototype.create = function () {
    const { W, H } = HK.AYAR.ekran;
    HK.muzik.sus(); HK.kilik = 'bond';
    HK.manzara(this, '#263a6b', 0xf2c063);
    this.cameras.main.fadeIn(500);
    buyuk(this, 'bond', 142, H - 4, 372, false, 90); buyuk(this, 'nobetci', W - 138, H - 4, 372, true, 90);
    altin(yazi(this, W / 2, 62, "HARPUT KALESİ'NDEN", 34, '#fff', 'Baslik')).setDepth(6).setShadow(0, 3, '#05060c', 10, false, true);
    // Harfler tek tek düşer
    const harfler = [...'KAÇIŞ'].map(h => altin(yazi(this, 0, 122, h, 84, '#fff', 'Baslik', { padding: { y: 14 } })).setDepth(6).setShadow(0, 4, '#05060c', 12, false, true));
    let sol = W / 2 - harfler.reduce((t, h) => t + h.width - 2, 0) / 2;
    harfler.forEach((h, i) => {
      h.x = sol + h.width / 2; sol += h.width - 2;
      this.tweens.add({ targets: h, y: { from: 40, to: 122 }, alpha: { from: 0, to: 1 }, delay: 150 + i * 90, duration: 520, ease: 'Bounce.easeOut' });
      this.tweens.add({ targets: h, y: 119, delay: 1300 + i * 160, duration: 1500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    });
    yazi(this, W / 2, 184, 'Karanlıkta göremezsin, aydınlıkta saklanamazsın.', 19, '#f3e2b8', 'Metin', { fontStyle: 'italic' }).setDepth(6).setShadow(0, 2, '#05060c', 8, false, true);
    HK.menu(this, W / 2, 250, [
      ['Başla', m => { m.aktif = false; this.registry.set({ yakalanma: 0, toplam: 0 }); git(this, 'Acilis'); }],
      nasilOgesi(this), sesOgesi(this),
      [() => this.scale.isFullscreen ? 'Pencereye dön' : 'Tam ekran', () => this.scale.toggleFullscreen()]
    ]);
    yazi(this, W / 2, H - 22, '↑ ↓ seç     Enter onayla', 15, '#aab0cc').setDepth(6);
  };

  // ---------- Duraklatma: oyun sahnesinin üstünde ayrı sahne ----------
  HK.Duraklat = class extends Phaser.Scene {
    constructor() { super('Duraklat'); }
    create() {
      const { W, H } = HK.AYAR.ekran, o = this.scene.get('Oyun');
      this.add.rectangle(W / 2, H / 2, W, H, 0x04050c, 0.68).setInteractive();
      const p = this.add.image(W / 2, H / 2, 'panoDar');
      this.tweens.add({ targets: p, scale: { from: 0.85, to: 1 }, alpha: { from: 0, to: 1 }, duration: 220, ease: 'Back.easeOut' });
      altin(yazi(this, W / 2, 116, 'DURAKLATILDI', 30, '#fff', 'Baslik'));
      yazi(this, W / 2, 148, `${o.bolum}. ${o.tanim.ad}`, 17, '#aab0cc');
      const devam = () => { o.input.keyboard.resetKeys(); this.scene.resume('Oyun'); this.scene.stop(); };
      const m = HK.menu(this, W / 2, 196, [
        ['Devam et', devam],
        ['Baştan başla', () => { this.scene.stop(); o.scene.restart({ bolum: o.bolum, kalan: o.girisKalan }); }],
        nasilOgesi(this), sesOgesi(this),
        ['Ana menü', () => { this.scene.stop('Oyun'); this.scene.start('Baslangic'); }]
      ], { aralik: 54 });
      this.input.keyboard.on('keydown-ESC', () => m.aktif && devam());
    }
  };
  HK.Oyun.prototype.duraklat = function () {
    if (this.bitti || this.durdu) return;
    this.scene.pause(); this.scene.launch('Duraklat');
  };

  // ---------- Kaybetme ----------
  HK.Kaybetme.prototype.create = function (veri) {
    const { W, H } = HK.AYAR.ekran, gunes = veri.neden === 'Güneş doğdu', bolum = HK.BOLUMLER[veri.bolum].ad, x = 710, y = 60;
    HK.manzara(this, gunes ? '#b9654a' : '#33192a', gunes ? 0xffdf8a : 0x8f3b32);
    this.cameras.main.fadeIn(400);
    if (gunes) this.add.image(W / 2, H / 2, 'huzme').setBlendMode(ADD).setAlpha(0.9);
    else {
      // Belek Gazi ateşin önünde belirir, elini kaldırmaz; iki nöbetçi yolu keser
      for (const [x, b] of [[150, 1.5], [390, 1.5], [270, 2.4]]) HK.alev(this, x, H - 40, b, 1);
      const b = this.add.image(270, H + 40, 'siluet').setOrigin(0.5, 1).setScale(1.45).setAlpha(0).setDepth(1.2);
      this.tweens.add({ targets: b, alpha: 1, y: H + 4, duration: 1400, ease: 'Sine.easeOut' });
      buyuk(this, 'nobetci', 78, H + 6, 300, false, 80).setDepth(2); buyuk(this, 'nobetci', 462, H + 6, 300, true, 80).setDepth(2);
    }
    if (gunes) { const p = this.add.image(270, H, `yuz-${HK.kilik || 'bond'}-3`).setOrigin(0.5, 1).setScale(2.1).setDepth(2); this.tweens.add({ targets: p, scaleY: 2.13, duration: 1500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' }); }
    this.add.image(x, y + 205, 'panoKart').setDepth(3);
    const t = yazi(this, x, y + 124, BUYUK(veri.neden), 34, gunes ? '#ffe3a0' : '#ff7a62', 'Baslik').setDepth(4);
    this.tweens.add({ targets: t, scale: { from: 1.7, to: 1 }, alpha: { from: 0, to: 1 }, duration: 420, ease: 'Bounce.easeOut' });
    yazi(this, x, y + 162, `${bolum} baştan başlıyor.`, 18, '#d5d8e6').setDepth(4);
    const tekrar = m => { m.aktif = false; git(this, 'Oyun', { bolum: veri.bolum, kalan: veri.kalan }); };
    HK.menu(this, x, y + 216, [['Tekrar dene', tekrar], ['Ana menü', m => { m.aktif = false; git(this, 'Baslangic'); }]]);
  };

  // ---------- Bitiş ----------
  HK.Bitis.prototype.create = function () {
    const { W, H } = HK.AYAR.ekran, sn = Math.round(this.registry.get('toplam') || 0), x = 650;
    HK.manzara(this, '#8a5a78', 0xffdf8a);
    this.add.image(W / 2, H / 2, 'huzme').setBlendMode(ADD).setAlpha(0.7);
    this.cameras.main.fadeIn(900);
    buyuk(this, 'yoresel', 150, H - 4, 380, false, 70).setDepth(2); buyuk(this, 'banu', 330, H - 4, 362, true, 70).setDepth(2);
    this.add.image(x, 268, 'panoSon').setDepth(3);
    altin(yazi(this, x, 86, 'The End', 50, '#fff', 'Baslik')).setDepth(4);
    const bilgi = (yx, ad, deger) => { yazi(this, yx, 158, deger, 40, '#ffe3a0', 'Dugme').setDepth(4); yazi(this, yx, 190, ad, 16, '#aab0cc').setDepth(4); };
    bilgi(x - 95, 'Süre', `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`); bilgi(x + 95, 'Yakalanma', String(this.registry.get('yakalanma') || 0));
    yazi(this, x, 246, 'Baran  ·  Hüseyin  ·  İbrahim', 22, '#f0e6d2', 'Dugme').setDepth(4);
    yazi(this, x, 284, "Eğri Minare 1122'de henüz yoktu. Harput'suz olmazdı.", 17, '#aab0cc').setDepth(4);
    HK.menu(this, x, 352, [['Yeniden oyna', m => { m.aktif = false; git(this, 'Baslangic'); }], sesOgesi(this)]);
  };
})();
