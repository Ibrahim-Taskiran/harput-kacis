// Sahibi: BARAN. Minyatür teması: başlangıç, nasıl oynanır, duraklatma, yakalandın, güneş doğdu ve bitiş menüleri.
// ekranlar.js, hd.js ve (gelirse) menu.js'teki menülerin yerine geçer; o dosyalara dokunmaz. Eski menülere dönmek için index.html'deki satırını silmek yeter.
// Her şey DOMContentLoaded'da bağlanır; bu yüzden index.html'de nerede yüklendiği önemli değildir.
document.addEventListener('DOMContentLoaded', () => {
  const { W, H } = HK.AYAR.ekran;
  const ALTIN = '#e9b23f', KOYU = '#1a1a3a', KIRMIZI = '#c23a2a', YESIL = '#2f6b43', CINI = '#17706d', BASLIK = '#ffd873';
  const RESIMLER = ['gece', 'nasil', 'yakalandi', 'gunes', 'bitis', 'ay', 'bulut', 'bond', 'bond_saskin', 'bond_uzgun', 'bond_el', 'nobetci', 'nobetci_kizgin', 'banu', 'banu_uzgun', 'orcik'];

  // ---------- Yükleme ----------
  const Y = HK.Yukle.prototype, yukle = Y.preload, kur = Y.create;
  Y.preload = function () {
    yukle.call(this);
    for (const ad of RESIMLER) this.load.image('mn-' + ad, `./assets/gorsel/menu/${ad}.webp`);
    this.load.font('Kurale', './assets/yazi/kurale.woff2', 'woff2');
    this.load.font('AlegreyaSans', './assets/yazi/alegreyasans.woff2', 'woff2', { weight: '500' });
    this.load.font('AlegreyaSans', './assets/yazi/alegreyasans_kalin.woff2', 'woff2', { weight: '700' });
  };
  Y.create = function () {
    this.scene.add('MenuDuraklat', HK.MenuDuraklat, false);
    kur.call(this);
  };
  for (const [ad, notalar] of [['tik', [[880, 0.05, 0.05]]], ['sec', [[523, 0.12, 0.1], [784, 0.2, 0.1]]]]) {
    if (!HK.SESLER[ad]) HK.SESLER[ad] = (c, h, t) => notalar.forEach(([f, sure, guc], i) => HK.nota(c, h, t + i * 0.06, { f, sure, tur: 'triangle', guc }));
  }

  // ---------- Parçalar ----------
  const yazi = (s, x, y, m, boy, renk = '#ffffff', ek = {}) => s.add.text(x, y, m, { fontFamily: 'Kurale', fontSize: boy, color: renk, ...ek });
  const metin = (s, x, y, m, boy, renk = '#ffffff', ek = {}) => yazi(s, x, y, m, boy, renk, { fontFamily: 'AlegreyaSans', fontStyle: '700', lineSpacing: 2, ...ek });
  const zemin = (s, ad) => s.add.image(0, 0, 'mn-' + ad).setOrigin(0).setDisplaySize(W, H);
  // Kişi: ayağı (x, y)'de durur, hafifçe nefes alır
  const kisi = (s, ad, x, y, boy, ters = false) => {
    const r = s.add.image(x, y, 'mn-' + ad).setOrigin(0.5, 0.9625).setFlipX(ters), k = boy / r.height;
    r.setScale(k);
    s.tweens.add({ targets: r, scaleY: k * 1.015, duration: 1500 + Math.random() * 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    return r;
  };
  const YILDIZLAR = [[436, 58], [486, 88], [482, 196], [906, 66], [908, 186], [462, 262], [410, 236]];
  const parla = s => YILDIZLAR.forEach(([x, y], i) => {
    const n = s.add.star(x, y, 4, 2.4, 9, 0xfff3b0).setAlpha(0);
    s.tweens.add({ targets: n, alpha: 0.9, scale: { from: 0.7, to: 1.15 }, duration: 900 + i * 130, delay: i * 420, yoyo: true, repeat: -1, repeatDelay: 1400 });
  });
  const anahtar = (s, x, y, var_) => {
    const g = s.add.graphics({ x, y }).setScale(0.9);
    g.lineStyle(6, var_ ? 0xe9b23f : 0x5e74c0).strokeCircle(12, 12, 9).lineBetween(21, 12, 51, 12).lineBetween(42, 12, 42, 23).lineBetween(51, 9, 51, 26);
    return g;
  };
  // Uçları sivri düğme (kartuş). Dokusu 2 kat boyda çizilir, bir kez üretilir
  const kartus = (s, en, renk, secili) => {
    const boy = 54, ad = `mn-k-${en}-${secili ? 'secili' : renk}`;
    if (s.textures.exists(ad)) return ad;
    const d = s.textures.createCanvas(ad, en * 2, (boy + 10) * 2), c = d.getContext();
    const yol = new Path2D(`M22 3H${en - 22}Q${en - 20} 16 ${en - 3} 27Q${en - 20} 38 ${en - 22} 51H22Q20 38 3 27Q20 16 22 3z`);
    c.scale(2, 2);
    c.fillStyle = secili ? ALTIN : renk; c.fill(yol);
    c.strokeStyle = secili ? KOYU : ALTIN; c.lineWidth = 3; c.stroke(yol);
    if (secili) { c.fillStyle = KIRMIZI; c.beginPath(); c.moveTo(en / 2 - 9, 51); c.lineTo(en / 2, 60); c.lineTo(en / 2 + 9, 51); c.fill(); }
    c.translate(en * 0.025, boy * 0.1); c.scale(0.95, 0.8);
    c.strokeStyle = secili ? KIRMIZI : ALTIN; c.lineWidth = 1.6; c.stroke(yol);
    d.refresh();
    return ad;
  };
  // Ok tuşları / W S, Enter / Space ve fareyle gezilen menü. ogeler: { ad, sag, renk, is }; sag: sağda duran değeri veren işlev
  const menu = (s, x, y, en, ogeler, { ara = 61, kap } = {}) => {
    const m = { aktif: false, secili: 0 }, k = s.input.keyboard;
    const dugmeler = ogeler.map((o, i) => {
      const yuz = s.add.image(0, 0, kartus(s, en, o.renk, false)).setScale(0.5).setOrigin(0.5, 27 / 64);
      const ad = yazi(s, o.sag ? -en / 2 + 38 : 0, -1, o.ad, 25).setOrigin(o.sag ? 0 : 0.5, 0.5), sag = o.sag && yazi(s, en / 2 - 38, -1, '', 25).setOrigin(1, 0.5);
      const d = { o, yuz, ad, sag, kap: s.add.container(x + en / 2, y + i * ara + 27, [yuz, ad, ...(sag ? [sag] : [])]).setDepth(20).setAlpha(0) };
      if (kap) kap.add(d.kap);
      yuz.setInteractive({ useHandCursor: true }).on('pointerover', () => sec(i)).on('pointerdown', () => { sec(i); bas(); });
      s.tweens.add({ targets: d.kap, alpha: 1, x: { from: x + en / 2 - 24, to: x + en / 2 }, delay: 60 * i, duration: 260, ease: 'Cubic.easeOut' });
      return d;
    });
    const boya = () => dugmeler.forEach((d, i) => {
      const sc = i === m.secili, renk = sc ? KOYU : '#ffffff';
      d.yuz.setTexture(kartus(s, en, d.o.renk, sc)); d.ad.setColor(renk);
      if (d.sag) d.sag.setText(d.o.sag()).setColor(renk);
    });
    const sec = i => { i = (i + ogeler.length) % ogeler.length; if (!m.aktif || i === m.secili) return; m.secili = i; HK.ses('tik'); boya(); };
    const bas = () => { if (!m.aktif) return; HK.ses('sec'); ogeler[m.secili].is(m); if (dugmeler[0].kap.active) boya(); };
    // Basılı kalan tuş tekrar tekrar iş yapmasın
    const tus = e => {
      if (e.repeat || !m.aktif) return;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') sec(m.secili - 1);
      else if (e.code === 'ArrowDown' || e.code === 'KeyS') sec(m.secili + 1);
      else if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') bas();
    };
    m.kapat = () => { m.aktif = false; k.off('keydown', tus); };
    k.on('keydown', tus); boya();
    s.time.delayedCall(180, () => { m.aktif = true; });        // menüyü açan tuş aynı anda düğmeye basmasın
    return m;
  };
  const git = (s, m, ad, veri) => { m.kapat(); s.cameras.main.fadeOut(260); s.cameras.main.once('camerafadeoutcomplete', () => s.scene.start(ad, veri)); };
  const sesOgesi = s => ({ ad: 'Ses', sag: () => s.sound.mute ? 'Kapalı' : 'Açık', renk: CINI, is: () => { s.sound.mute = !s.sound.mute; } });
  const dakika = sn => `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`;

  // ---------- Nasıl oynanır ----------
  const TUSLAR = [['W A S D', 'Yürü, ok tuşları da olur', 0xc23a2a], ['Shift', 'Sessiz yürü', 0x17706d], ['Space', 'Atıl', 0x2f6b43], ['Q', 'Taş at, nöbetçiyi sese çek', 0xc23a2a],
    ['F', 'Orcik ye, gizli taş ve kapıları gör', 0x17706d], ['E', 'Etkileşim, arkadan yakala', 0x2f6b43], ['Esc', 'Duraklat', 0xc23a2a]];
  const nasil = (s, ust) => {
    ust.aktif = false;
    const kap = s.add.container(0, 0).setDepth(100), g = s.add.graphics();
    kap.add([zemin(s, 'nasil').setInteractive(), g, yazi(s, 56, 46, 'Nasıl oynanır', 44, KOYU),
      metin(s, 402, 48, 'Gün doğmadan üç anahtarı bul, nöbetçilere yakalanma,\nkapıdan kaç.', 20, '#ffe7b0'), kisi(s, 'bond_el', 131, 463, 232)]);
    TUSLAR.forEach(([ad, is, renk], i) => {
      const y = 112 + i * 46;
      g.lineStyle(2, 0x46589f).lineBetween(402, y, 902, y);
      g.fillStyle(renk).fillRoundedRect(402, y + 6, 108, 36, 18).lineStyle(2, 0xe9b23f).strokeRoundedRect(402, y + 6, 108, 36, 18);
      kap.add([yazi(s, 456, y + 23, ad, 20).setOrigin(0.5), metin(s, 528, y + 24, is, 20, '#ffffff', { fontStyle: '500' }).setOrigin(0, 0.5)]);
    });
    kap.add(s.add.image(856, 319, 'mn-orcik').setScale(0.13).setAngle(38));
    // Bond'un taşı yay çizip düşer, düştüğü yerden ses halkası yayılır
    const yol = new Phaser.Curves.QuadraticBezier(new Phaser.Math.Vector2(172, 262), new Phaser.Math.Vector2(240, 130), new Phaser.Math.Vector2(286, 404));
    yol.getSpacedPoints(16).forEach(n => g.fillStyle(0x1a1a3a, 0.75).fillCircle(n.x, n.y, 1.7));
    const tas = s.add.star(172, 262, 6, 7.5, 9, 0x8c93b8).setStrokeStyle(2, 0x1a1a3a), halka = s.add.ellipse(286, 408, 20, 9).setStrokeStyle(3, 0x1a1a3a).setAlpha(0);
    kap.add([halka, tas]);
    s.tweens.addCounter({ from: 0, to: 1, duration: 900, repeat: -1, repeatDelay: 900, ease: 'Sine.easeIn',
      onUpdate: t => { if (!tas.active) return t.stop(); const n = yol.getPoint(t.getValue()); tas.setPosition(n.x, n.y).setAngle(t.getValue() * 300); } });
    s.tweens.add({ targets: halka, scale: { from: 1, to: 5 }, alpha: { from: 0.9, to: 0 }, delay: 900, duration: 800, repeat: -1, repeatDelay: 1000 });
    const kapat = () => {
      alt.kapat(); s.input.keyboard.off('keydown-ESC', kapat); s.tweens.killTweensOf([halka, tas]);
      s.tweens.add({ targets: kap, alpha: 0, duration: 140, onComplete: () => { kap.destroy(); ust.aktif = true; } });
    };
    const alt = menu(s, 402, 442, 200, [{ ad: 'Geri', renk: YESIL, is: kapat }], { kap });
    s.input.keyboard.on('keydown-ESC', kapat);
    s.tweens.add({ targets: kap, alpha: { from: 0, to: 1 }, duration: 180 });
  };
  const nasilOgesi = s => ({ ad: 'Nasıl oynanır', renk: KIRMIZI, is: m => nasil(s, m) });

  // ---------- Başlangıç: kesitte üç bölüm birden görünür ----------
  HK.Baslangic.prototype.create = function () {
    HK.muzik.sus(); HK.kilik = 'bond';
    zemin(this, 'gece'); this.cameras.main.fadeIn(400);
    parla(this);
    this.add.image(436, 122, 'mn-ay').setScale(0.5);
    this.tweens.add({ targets: this.add.image(362, 184, 'mn-bulut').setScale(0.5), x: 384, duration: 7000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    kisi(this, 'banu', 814, 233, 94); kisi(this, 'nobetci', 698, 233, 96); kisi(this, 'bond', 712, 502, 108);
    // Avludaki nöbetçi halının üstünde gidip gelir
    const n = kisi(this, 'nobetci', 664, 353, 104);
    this.tweens.add({ targets: n, x: 758, duration: 4200, hold: 900, yoyo: true, repeat: -1, repeatDelay: 900, onYoyo: () => n.setFlipX(true), onRepeat: () => n.setFlipX(false) });
    const t = [yazi(this, 64, 50, "Harput Kalesi'nden", 40, BASLIK), yazi(this, 62, 88, 'Kaçış', 96, BASLIK, { padding: { bottom: 8 } })];
    this.tweens.add({ targets: t, alpha: { from: 0, to: 1 }, duration: 500 });
    metin(this, 68, 222, 'Karanlıkta göremezsin,\naydınlıkta saklanamazsın.', 20, '#eaf0ff');
    menu(this, 62, 288, 300, [
      { ad: 'Başla', renk: YESIL, is: m => { this.registry.set({ yakalanma: 0, toplam: 0, belekGitti: false, kaleIciGirildi: false }); git(this, m, 'Acilis'); } },
      nasilOgesi(this), sesOgesi(this)
    ]);
  };

  // ---------- Duraklatma: oyunun üstünde ayrı sahne; bulunduğun kat parlak kalır ----------
  const KATLAR = { 1: { kutu: [490, 376, 440, 134], bond: [712, 502, 108], ad: [502, 390] }, 2: { kutu: [510, 250, 400, 112], bond: [709, 354, 104], ad: [520, 262] }, 3: { kutu: [530, 92, 360, 144], bond: [692, 233, 88], ad: [540, 126] } };
  HK.MenuDuraklat = class extends Phaser.Scene {
    constructor() { super('MenuDuraklat'); }
    create() {
      const o = this.scene.get('Oyun'), kat = KATLAR[o.bolum];
      zemin(this, 'gece').setInteractive(); parla(this);
      kisi(this, 'banu', 814, 233, 94);
      const g = this.add.graphics().setDepth(2);
      for (const b of [1, 2, 3]) if (b !== o.bolum) g.fillStyle(0x0c1236, 0.62).fillRect(...KATLAR[b].kutu);
      g.lineStyle(5, 0xfff07a).strokeRect(...kat.kutu);
      kisi(this, 'bond', ...kat.bond).setDepth(3);
      const ok = this.add.triangle(kat.bond[0], kat.bond[1] - kat.bond[2] * 0.86 - 10, 0, 0, 24, 0, 12, 16, 0xfff07a).setStrokeStyle(2, 0x1a1a3a).setDepth(3);
      this.tweens.add({ targets: ok, y: ok.y - 7, duration: 480, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      for (const b of [1, 2, 3]) metin(this, ...KATLAR[b].ad, `${b}. ${HK.BOLUMLER[b].ad}`, 18, '#ffffff', { backgroundColor: KOYU, padding: { x: 10, y: 3 } }).setDepth(3);
      yazi(this, 62, 46, 'Duraklatıldı', 52, BASLIK);
      yazi(this, 66, 114, `${o.bolum}. ${o.tanim.ad}`, 24);
      metin(this, 66, 150, `${o.saat.evre().ad}, ${dakika(Math.ceil(o.saat.kalan))} kaldı`, 20, '#eaf0ff');
      o.anahtarlar.forEach((v, i) => anahtar(this, 250 + i * 56, 118, v));
      const devam = () => { m.kapat(); o.input.keyboard.resetKeys(); this.scene.resume('Oyun'); this.scene.stop(); };
      const m = menu(this, 62, 196, 330, [
        { ad: 'Devam et', renk: YESIL, is: devam },
        { ad: 'Bölümü yeniden başlat', renk: KIRMIZI, is: () => { m.kapat(); this.scene.stop(); o.scene.restart({ bolum: o.bolum, kalan: o.girisKalan }); } },
        { ...nasilOgesi(this), renk: YESIL }, sesOgesi(this),
        { ad: 'Ana menü', renk: KIRMIZI, is: () => { m.kapat(); this.scene.stop('Oyun'); this.scene.start('Baslangic'); } }
      ], { ara: 60 });
      this.input.keyboard.on('keydown-ESC', () => m.aktif && devam());
      this.cameras.main.fadeIn(160);
    }
  };
  HK.Oyun.prototype.duraklat = function () {
    if (this.bitti || this.durdu) return;
    this.scene.pause(); this.scene.launch('MenuDuraklat');
  };

  // ---------- Yakalandın / Güneş doğdu ----------
  HK.Kaybetme.prototype.create = function (veri) {
    const gunes = veri.neden === 'Güneş doğdu', ad = HK.BOLUMLER[veri.bolum].ad;
    zemin(this, gunes ? 'gunes' : 'yakalandi'); this.cameras.main.fadeIn(350);
    const ogeler = [
      { ad: 'Tekrar dene', renk: YESIL, is: m => git(this, m, 'Oyun', { bolum: veri.bolum, kalan: veri.kalan }) },
      { ad: 'Ana menü', renk: gunes ? KIRMIZI : CINI, is: m => git(this, m, 'Baslangic') }
    ];
    if (gunes) {
      kisi(this, 'bond_uzgun', 470, 487, 230);
      yazi(this, 62, 52, veri.neden, 68, KOYU);
      metin(this, 66, 146, `Saklanacak gölge kalmadı.\n${ad} baştan başlıyor.`, 22, KOYU);
      menu(this, 62, 230, 300, ogeler, { ara: 64 });
      return;
    }
    const orta = n => n.setOrigin(0.5, 0);
    // Nöbetçi yandan girer, Bond irkilip zıplar
    const n = kisi(this, 'nobetci_kizgin', 90, 484, 380), b = kisi(this, 'bond_saskin', 800, 479, 340);
    this.tweens.add({ targets: n, x: 190, duration: 420, ease: 'Back.easeOut' });
    this.tweens.add({ targets: b, y: 452, delay: 260, duration: 170, yoyo: true, ease: 'Quad.easeOut' });
    const t = orta(yazi(this, W / 2, 86, veri.neden, 64, BASLIK));
    this.tweens.add({ targets: t, scale: { from: 1.5, to: 1 }, alpha: { from: 0, to: 1 }, duration: 320, ease: 'Back.easeOut' });
    orta(metin(this, W / 2, 182, `${ad} baştan başlıyor.`, 22));
    menu(this, 340, 230, 280, ogeler, { ara: 64 });
    orta(metin(this, W / 2, 366, `Yakalanma: ${this.registry.get('yakalanma') || 0}`, 20, '#ffe7b0'));
  };

  // ---------- Bitiş ----------
  HK.Bitis.prototype.create = function () {
    const r = this.registry, sn = Math.round(r.get('toplam') || 0);
    zemin(this, 'bitis'); this.cameras.main.fadeIn(900);
    kisi(this, 'bond_uzgun', 659, 480, 226); kisi(this, 'banu_uzgun', 749, 480, 226, true);
    yazi(this, 62, 44, 'Ve Son', 84, BASLIK);
    [['Süre', dakika(sn)], ['Yakalanma', String(r.get('yakalanma') || 0)]].forEach(([ad, deger], i) => {
      metin(this, 66 + i * 165, 162, ad, 19, '#eaf0ff', { fontStyle: '500' }); yazi(this, 66 + i * 165, 180, deger, 42, BASLIK);
    });
    metin(this, 66, 258, 'Baran, Hüseyin, İbrahim', 23);
    metin(this, 66, 296, "Eğri Minare 1122'de henüz yoktu.\nHarput'suz olmazdı.", 18, '#dfe8ff', { fontStyle: '500' });
    menu(this, 62, 408, 300, [{ ad: 'Yeniden oyna', renk: YESIL, is: m => git(this, m, 'Baslangic') }]);
  };
});
