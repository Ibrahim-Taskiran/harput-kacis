// Sahibi: BARAN. Giriş sinematiği: dört sahne, yaklaşık 25 saniye. Video değildir, oyunun taşlarıyla canlı oynar. Kişiler acilis-kisi.js'te.
// Herhangi bir tuşla ya da tıklamayla geçilir. Oyun kuralı içermez.
HK.Acilis = class extends Phaser.Scene {
  constructor() { super('Acilis'); }
  create() {
    const { W, H } = HK.AYAR.ekran, kam = this.cameras.main;
    this.bitti = false;
    this.temizle();

    // Şeritler, yazılar ve karartma ayrı kamerada durur ki yakınlaşınca büyümesin
    const arayuz = [
      this.add.image(W / 2, H / 2, 'karartma').setDisplaySize(W, H),
      this.perde = this.add.rectangle(0, 0, W, H, 0x000000).setOrigin(0),
      this.add.rectangle(0, 0, W, 52, 0x000000).setOrigin(0),
      this.add.rectangle(0, H - 52, W, 52, 0x000000).setOrigin(0),
      this.metin = HK.metin(this, 446, '', 25).setAlpha(0),
      this.baslik = HK.metin(this, H / 2 - 16, "HARPUT KALESİ'NDEN KAÇIŞ", 46, '#ffd45e').setAlpha(0),
      this.add.text(W - 24, H - 26, 'Geçmek için bir tuşa bas', { fontFamily: 'sans-serif', fontSize: 13, color: '#8a8fa8' }).setOrigin(1, 0.5)
    ];
    arayuz.forEach((n, i) => n.setDepth(i));
    this.arayuz = new Set(arayuz);
    kam.setBackgroundColor('#05060c').ignore(arayuz);
    this.ustKamera = this.cameras.add(0, 0, W, H);

    HK.muzik.cal('yalniz');
    this.events.once('shutdown', () => HK.muzik.sus());
    // Başla'ya basan tuş hâlâ basılıysa sahne hemen geçilmesin
    this.time.delayedCall(250, () => {
      this.input.keyboard.once('keydown', () => this.bitir());
      this.input.once('pointerdown', () => this.bitir());
    });
    this.oynat();
    this.update();
  }
  async oynat() {
    for (const sahne of ['harput', 'surDibi', 'avlu', 'hucre']) {
      this.temizle();
      await this[sahne]();
    }
    this.bitir();
  }
  bitir() {
    if (this.bitti) return;
    this.bitti = true;
    this.scene.start('Oyun', { bolum: 1 });
  }

  // ---------- Yardımcılar ----------
  temizle() {
    // Önceki sahnenin süren hareketleri silinmiş resimlere dokunmasın
    if (this.arayuz) this.tweens.getTweens().filter(t => !t.targets.some(n => this.arayuz.has(n))).forEach(t => t.remove());
    if (this.arayuz) this.children.list.filter(n => !this.arayuz.has(n)).forEach(n => n.destroy());
    this.taslar = []; this.isiklar = []; this.kisiler = []; this.ortam = [0.3, 0.36, 0.6];
  }
  bekle(ms) { return new Promise(r => this.time.delayedCall(ms, r)); }
  oynatTween(ayar) { return new Promise(r => this.tweens.add({ ...ayar, onComplete: r })); }
  ac(sure = 500) { this.tweens.add({ targets: this.perde, alpha: 0, duration: sure }); }
  kapat(sure = 400) { return this.oynatTween({ targets: this.perde, alpha: 1, duration: sure }); }
  altYazi(yazi, sure) {
    this.tweens.killTweensOf(this.metin);
    this.metin.setText(yazi).setAlpha(0);
    this.tweens.add({ targets: this.metin, alpha: 1, duration: 450, hold: sure, yoyo: true });
  }
  // Kamerayı ızgaradaki noktaya çevirir; sure verilirse kayarak gider
  bak(x, y, yakin, sure, yukari = 40, gecis = 'Sine.easeInOut') {
    const e = HK.ekrana(x, y), k = this.cameras.main;
    if (!sure) return k.setZoom(yakin).centerOn(e.x, e.y - yukari);
    k.pan(e.x, e.y - yukari, sure, gecis, true); k.zoomTo(yakin, sure, gecis, true);
  }
  // zn_ ve kl_ görselleri 2 kat boydadır. alt: kare ortasının altında kalan piksel
  tas(ad, x, y, { yuk = 0, sira = 1, alt, yuz } = {}) {
    const hazir = HK.TASLAR[ad], zemin = /zemin|avlu|saman|_yol/.test(ad), e = HK.ekrana(x + 0.5, y + 0.5);
    const r = this.add.image(e.x, e.y - yuk, ad), kalan = alt || hazir || (zemin ? 50 : 48);
    r.setScale(hazir ? 1 : 0.5).setOrigin(0.5, 1 - kalan / r.height).setDepth(zemin ? x + y - 1000 : x + y + sira);
    this.taslar.push({ r, x, y, duvar: !zemin, yuz });
    return r;
  }
  // Duvar meşalesi. yuz: 'x' sağa bakan yüz, 'y' sola bakan yüz
  mesale(x, y, yuz) {
    this.tas('zn_mesale_' + yuz, x, y, { sira: 1.01 });
    const m = { x: x + 0.5 + (yuz === 'x' ? 0.66 : 0), y: y + 0.5 + (yuz === 'y' ? 0.66 : 0), yaricap: 4.2, guc: 1 }, e = HK.ekrana(m.x, m.y);
    HK.alev(this, e.x, e.y - 59, 0.6, x + y + 1.02);
    this.isiklar.push(m);
  }
  // poz: acilis-kisi.js'teki çizim değerleri. yuk: yerden yükseklik (piksel), on: çizim sırasına ek, mesale: 0 sönük - 1 yanan
  kisi(ad, x, y, ek) {
    const k = { ad, x, y, aci: 0, yol: 0, yuk: 0, on: 0, yuruyor: false, poz: {}, yaricap: 4, guc: 0, ...HK.sinemaKisi(this, ad), ...ek };
    this.kisiler.push(k);
    if (k.mesale !== undefined) {
      const isik = (derinlik, boy, en) => this.add.image(0, 0, 'hale').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff8a2a).setScale(boy, en).setDepth(derinlik);
      k.hale = isik(0, 0.55, 0.55); k.yer = isik(-500, 0.95, 0.48);
      this.isiklar.push(k);
    }
    return k;
  }
  kisiCiz(k) {
    const t = this.time.now, e = HK.ekrana(k.x, k.y), c = Math.cos(k.aci), s = Math.sin(k.aci), sol = c - s < -0.01;
    k.resim.setPosition(e.x, e.y - k.yuk).setDepth(k.x + k.y + k.on).setFlipX(sol);
    k.ciz({ t: t + k.x * 900, arka: c + s < -0.05, yol: k.yol, yuruyor: k.yuruyor, goz: (t + k.x * 700) % 2900 < 110, mesale: k.mesale, ...k.poz });
    if (!k.hale) return;
    const m = k.mesale * (1 + 0.08 * Math.sin(t / 70 + k.y * 3));
    k.guc = 0.95 * k.mesale;
    k.hale.setPosition(e.x + (sol ? 14 : -14), e.y - k.yuk - 44).setDepth(k.resim.depth + 0.01).setAlpha(0.28 * m);
    k.yer.setPosition(e.x, e.y - k.yuk).setAlpha(0.3 * m);
  }
  yuru(k, x, y, sure, sesli) {
    let adim = k.yol;
    k.aci = Math.atan2(y - k.y, x - k.x); k.yuruyor = true;
    return new Promise(r => this.tweens.add({
      targets: { x: k.x, y: k.y }, x, y, duration: sure,
      onUpdate: (_, h) => {
        k.yol += Math.hypot(h.x - k.x, h.y - k.y); k.x = h.x; k.y = h.y;
        if (sesli && k.yol - adim > 1) { adim = k.yol; HK.ses('adim'); }
      },
      onComplete: () => { k.x = x; k.y = y; k.yuruyor = false; r(); }
    }));
  }
  // Duvar dibindeki gölge: ızgarada a'dan b'ye, kalınlığı kx, ky
  dip(ax, ay, bx, by, kx, ky) {
    const g = this.add.graphics().setDepth(-700), [a, b, c, d] = [[ax, ay], [bx, by], [ax + kx, ay + ky], [bx + kx, by + ky]].map(n => HK.ekrana(...n));
    g.fillGradientStyle(0x02030a, 0x02030a, 0x02030a, 0x02030a, 0.6, 0.6, 0).fillTriangle(a.x, a.y, b.x, b.y, c.x, c.y);
    g.fillGradientStyle(0x02030a, 0x02030a, 0x02030a, 0x02030a, 0.6, 0, 0).fillTriangle(b.x, b.y, c.x, c.y, d.x, d.y);
  }
  // Ayak altından kalkan toz
  toz(x, y, yuk = 0, n = 10) {
    const e = HK.ekrana(x, y);
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, t = this.add.image(e.x, e.y - yuk, 'hale').setTint(0xb9a98c).setScale(0.05).setAlpha(0.5).setDepth(x + y + 8.5);
      this.tweens.add({ targets: t, x: e.x + Math.cos(a) * 34, y: e.y - yuk + Math.sin(a) * 15 - 5, scale: 0.16, alpha: 0, duration: 520, ease: 'Cubic.easeOut', onComplete: () => t.destroy() });
    }
  }
  balon(k, yazi) { HK.Oyun.prototype.balon.call(this, k, yazi); }
  gok(ust, alt) {
    const { W, H } = HK.AYAR.ekran;
    this.add.graphics().fillGradientStyle(ust, ust, alt, alt, 1).fillRect(0, 0, W, H).setScrollFactor(0).setDepth(-4000);
    for (let i = 0; i < 90; i++) this.add.rectangle((i * 211) % W, (i * 97) % H, i % 7 ? 1.3 : 2.2, i % 7 ? 1.3 : 2.2, 0xdfe6ff, 0.25 + (i % 5) * 0.13).setScrollFactor(0.05).setDepth(-3900);
  }
  sis(renk, alfa, derinlik, hiz) {
    const { W, H } = HK.AYAR.ekran, s = this.add.tileSprite(0, 0, W, H, 'sis').setOrigin(0).setScrollFactor(0).setDepth(derinlik).setTint(renk).setAlpha(alfa);
    this.tweens.add({ targets: s, tilePositionX: hiz * 30, duration: 30000 });
    return s;
  }
  ruzgar(sure) {
    const c = HK.sesBaglami();
    if (c && c.state === 'running') HK.hisirti(c, HK.sesCikisi(c), c.currentTime, { f: 260, f2: 520, sure, q: 0.8, guc: 0.09 });
  }

  // ---------- Işık: her taş, sabit ve taşınan meşalelere uzaklığına göre boyanır ----------
  update() {
    this.ustKamera.ignore(this.children.list.filter(n => !this.arayuz.has(n)));
    const t = this.time.now, titre = 0.94 + 0.06 * Math.sin(t / 90) * Math.sin(t / 37), SICAK = [1.18, 0.84, 0.5];
    for (const k of this.kisiler) this.kisiCiz(k);
    // Işık köşe köşe hesaplanır, taştan taşa yumuşak geçer
    const guc = (x, y) => {
      let en = 0;
      for (const i of this.isiklar) { const s = 1 - Math.hypot(x - i.x, y - i.y) / i.yaricap; if (s > 0) en = Math.max(en, i.guc * s * (1.6 - 0.6 * s)); }
      return en * titre;
    };
    const renk = (g, kat, ortam = this.ortam) => {
      const c = ortam.map((o, i) => Math.min(255, Math.round(255 * Math.min(1, o * kat + SICAK[i] * g))));
      return (c[0] << 16) | (c[1] << 8) | c[2];
    };
    for (const { r, x, y, duvar, yuz, kat = 1 } of this.taslar) {
      if (!duvar) r.setTint(renk(guc(x - 0.5, y + 0.5), kat), renk(guc(x + 0.5, y - 0.5), kat), renk(guc(x + 0.5, y + 1.5), kat), renk(guc(x + 1.5, y + 0.5), kat));
      else {
        // yuz: 'y' sola, 'x' sağa bakan düz duvar; verilmezse iki yüzü de görünen tek taş
        const sol = yuz === 'x' ? guc(x + 1.05, y + 2) : guc(x, y + 1.05), sag = yuz === 'y' ? guc(x + 2, y + 1.05) : guc(x + 1.05, y);
        r.setTint(renk(sol * 0.8, kat), renk(sag * 0.8, kat), renk(sol, kat * 0.8), renk(sag, kat * 0.8));
      }
    }
    const ten = this.ortam.map(o => o * 0.5 + 0.28);                      // yüzler geceden çok morarmasın
    for (const k of this.kisiler) k.resim.setTint(renk(guc(k.x, k.y) * (k.hale ? 0.42 : 0.7), 1.5, ten));
  }

  // ---------- 1: Ay, bulutlar, kale (6 sn) ----------
  async harput() {
    const kam = this.cameras.main, { W, H } = HK.AYAR.ekran, ADD = Phaser.BlendModes.ADD;
    this.gok(0x050a22, 0x35488c);
    this.add.image(690, -150, 'hale').setTint(0xaebcff).setBlendMode(ADD).setScale(2.6).setAlpha(0.75);
    this.add.circle(690, -150, 52, 0xe9eefc);
    this.add.circle(674, -162, 10, 0xb8c2de, 0.5); this.add.circle(708, -136, 15, 0xb8c2de, 0.4); this.add.circle(700, -176, 6, 0xb8c2de, 0.4);
    this.sis(0x8fa0e0, 0.4, 0, 900);
    // Uzak dağlar kaleden yavaş kayar
    const dag = (renk, kay, n) => this.add.graphics().setScrollFactor(1, kay).fillStyle(renk).fillPoints(n.map(([x, y]) => ({ x, y })), true);
    dag(0x25346b, 0.8, [[-300, 330], [-60, 235], [90, 290], [250, 215], [420, 300], [640, 230], [800, 285], [950, 210], [1260, 330], [1260, 640], [-300, 640]]);
    dag(0x18234d, 0.9, [[-300, 370], [40, 320], [220, 350], [470, 290], [760, 350], [930, 300], [1260, 370], [1260, 640], [-300, 640]]);
    this.add.image(W / 2, H / 2, 'kapak').setTint(0xb4bfee);
    for (const [x, y, b] of [[480, 335, 1.5], [480, 139, 0.35], [456, 182, 0.35], [503, 182, 0.35], [204, 262, 0.8], [756, 262, 0.8], [303, 197, 0.35], [669, 186, 0.35]]) {
      const i = this.add.image(x, y, 'hale').setTint(0xff8f34).setBlendMode(ADD).setScale(b).setAlpha(0.5);
      this.tweens.add({ targets: i, alpha: 0.26, duration: 300 + (x * 7) % 260, yoyo: true, repeat: -1 });
    }
    this.sis(0xaab8f0, 0.26, 1, -1500);
    // Ayın önünden geçen kuşlar
    for (let i = 0; i < 9; i++) {
      const k = this.add.graphics({ x: 940 + (i % 5) * 34 + i * 12, y: -70 + (i % 4) * 26 }).setDepth(2);
      this.tweens.add({ targets: k, x: k.x - 760, y: k.y - 150, duration: 5200 + i * 130, onUpdate: () => {
        const c = Math.sin(this.time.now / (85 + i * 4) + i) * 4;
        k.clear().lineStyle(2, 0x060916).beginPath().moveTo(-6, -c).lineTo(0, 0).lineTo(6, -c).strokePath();
      } });
    }
    this.ruzgar(6);
    kam.setZoom(1).centerOn(W / 2 + 60, -90);
    this.ac(900);
    kam.pan(W / 2, 268, 3300, 'Sine.easeInOut', true);
    await this.bekle(1100);
    this.altYazi('Yıl 1122. Harput Kalesi, Belek Gazi\'nin elinde.', 3400);
    await this.bekle(2200);
    // Kalenin ışıklı kapısına dalar
    kam.pan(480, 300, 2500, 'Cubic.easeIn', true); kam.zoomTo(1.9, 2500, 'Cubic.easeIn', true);
    await this.bekle(2050);
    await this.kapat(450);
  }

  // ---------- 2: Sur dibi, tırmanış (6,5 sn) ----------
  async surDibi() {
    this.ortam = [0.27, 0.35, 0.62];
    this.gok(0x060b24, 0x2a3a78);
    const ay = this.add.image(760, 120, 'hale').setTint(0xaebcff).setBlendMode(Phaser.BlendModes.ADD).setScale(1.5).setScrollFactor(0.05).setDepth(-3800);
    this.add.circle(ay.x, ay.y, 24, 0xe9eefc).setScrollFactor(0.05).setDepth(-3790);
    const m = HK.ekrana(7, -1.6);
    this.add.image(m.x, m.y, 'minare').setOrigin(0.5, 1).setScale(0.8).setDepth(-1500).setTint(0x59689c);
    for (let x = -8; x < 20; x++) {
      const n = Math.abs(x * 7) % 12;
      this.tas('zn_kesme' + n % 2, x, -1, { yuk: 67, sira: 0 });        // nöbetçinin yürüdüğü yol
      this.tas(n % 5 ? 'zn_kesme' + n % 2 : 'zn_moloz' + n % 4, x, 0, { yuz: 'y' });
      this.tas('kl_sur' + n % 2, x, 0, { yuk: 67, sira: 1.005, yuz: 'y' });
      for (let y = 1; y < 13; y++) this.tas('sur_yol' + (x * x + y * 3) % 2, x, y);
    }
    for (const x of [-2, 11]) this.tas('kl_burc', x, 0.5, { sira: 1.6, alt: 100 });
    for (const [ad, x, y] of [['zn_alcak_kaya0', 1, 6], ['zn_kaya2', 2, 7], ['zn_alcak_kaya1', 9, 5], ['zn_alcak_moloz0', 10, 5], ['zn_kaya0', 11, 5]]) this.tas(ad, x, y);
    this.dip(-8, 1, 20, 1, 0, 1.1);
    // Duvar dibinde otlar
    const ot = this.add.graphics().setDepth(-600);
    for (let i = 0; i < 130; i++) {
      const gx = (i * 5.37) % 20 - 5, gy = 1.1 + (i % 3 ? (i * 0.37) % 0.35 : (i * 1.73) % 7), n = HK.ekrana(gx, gy);
      for (let j = -2; j < 3; j++) ot.lineStyle(1.1, [0x3d4a35, 0x4d5a3c, 0x2f3b33][(i + j + 2) % 3]).lineBetween(n.x + j * 1.6, n.y, n.x + j * 3, n.y - 5 - (i * 3 + j * j) % 5);
    }
    this.mesale(2, 0, 'y'); this.mesale(9, 0, 'y');
    this.sis(0x8fa0e0, 0.24, 9000, 1200);

    const bond = this.kisi('bond', 0.6, 1.7), bekci = this.kisi('nobetci', 10.5, -0.5, { mesale: 1, yuk: 134 });
    this.bak(2, 1.6, 1.35);
    this.ac(450); this.bak(6, 0.8, 1.6, 2300, 80);
    this.altYazi('Urfa Kontu Bond, casus olarak yola çıktı.\nGörevi: Harput Kalesi\'nden bilgi almak.', 3300);
    this.yuru(bekci, -1, -0.5, 6000);
    await this.yuru(bond, 6, 1.5, 2100, true);
    bond.aci = -Math.PI * 0.75;                                           // yüzünü duvara döner
    await this.bekle(650);                                                // nöbetçi tepesinden geçer
    await this.tirman(bond);
    await this.kapat(260);
  }
  // Kanca çevrilir, fırlatılır; Bond ipe el el üstünde tırmanır, kenardan kendini çeker, mazgalın arasından atlar
  async tirman(b) {
    const UST = 134, e = HK.ekrana(6, 1.06), tepe = { x: e.x, y: e.y - UST - 11 }, ip = this.add.graphics().setDepth(14.9), kanca = { x: e.x, y: e.y - 70 };
    // Eldeki ve ayaktaki birim, ekranda pikseldir: birim y'si 69 olan nokta ayağın bastığı yerdir
    const p = b.poz, birim = y => y - (e.y - b.yuk) + 69;
    const kancaCiz = () => {
      ip.lineStyle(2.4, 0x9aa3b4).lineBetween(kanca.x, kanca.y + 5, kanca.x, kanca.y - 2);
      for (const y of [-1, 1]) ip.beginPath().moveTo(kanca.x, kanca.y + 4).lineTo(kanca.x + y * 5, kanca.y + 1).lineTo(kanca.x + y * 4.5, kanca.y - 3).strokePath();
    };
    const ipCiz = (x, y, kuyruk, sarkma = 0) => {
      const n = [];
      for (let i = 0; i <= 10; i++) { const o = i / 10; n.push({ x: kanca.x + (x - kanca.x) * o + Math.sin(o * Math.PI) * sarkma, y: kanca.y + (y - kanca.y) * o }); }
      for (let i = 1; i <= 8 && kuyruk > 0; i++) n.push({ x: x + Math.sin(this.time.now / 170 + i * 0.7) * i * 0.55, y: y + kuyruk * i / 8 });
      ip.clear().lineStyle(3, 0x3a2a18).strokePoints(n).lineStyle(1.8, 0xd8b780).strokePoints(n);
      kancaCiz();
    };
    // Başının üstünde çevirir
    Object.assign(b, { x: 6, y: 1.06, on: 8 });
    HK.ses('atilma');
    await this.oynatTween({ targets: { a: 0 }, a: Math.PI * 4, duration: 560, onUpdate: (_, h) => {
      p.sol = [13, 46]; p.sag = [33 + Math.cos(h.a) * 1.5, 7 + Math.sin(h.a)];
      kanca.x = e.x + 9 + Math.cos(h.a) * 24; kanca.y = e.y - 78 + Math.sin(h.a) * 9;
      ipCiz(e.x + 9, e.y - 62, 0);
    } });
    HK.ses('atilma');
    const ilk = { ...kanca };
    await this.oynatTween({ targets: { o: 0 }, o: 1, duration: 330, ease: 'Quad.easeOut', onUpdate: (_, h) => {
      kanca.x = ilk.x + (tepe.x - ilk.x) * h.o; kanca.y = ilk.y + (tepe.y - 4 - ilk.y) * h.o - Math.sin(h.o * Math.PI) * 26;
      p.sag = [30, 8 + 10 * h.o]; ipCiz(e.x + 6, e.y - 55, 0, 12);
    } });
    HK.ses('tok'); this.cameras.main.shake(90, 0.002); this.toz(6, 1, UST, 6);
    this.bak(6, 1.06, 2.05, 1500, 105);

    // El el üstünde: her çekişte bir el yukarı uzanır, beden ardından gelir, ayak duvara basar
    const CEKIS = 5, SON = 66, yumusak = Phaser.Math.Easing.Sine.InOut;
    p.golge = false;
    let onceki = -1;
    await this.oynatTween({ targets: { o: 0 }, o: CEKIS, duration: 1750, onUpdate: (_, h) => {
      const n = Math.min(CEKIS - 1, Math.floor(h.o)), f = h.o - n, tek = n % 2, uzan = yumusak(Math.min(1, f * 2)), cek = yumusak(Math.max(0, f * 2 - 1));
      if (n !== onceki) { onceki = n; HK.ses('adim'); }
      b.yuk = SON * (n + cek) / CEKIS;
      const yukari = 12 - 17 * uzan + 13 * cek, asagi = 2 + 13 * cek;        // uzanan el, tutunan el
      p.sol = [22.8, tek ? asagi : yukari]; p.sag = [25.2, tek ? yukari : asagi];
      const basan = [tek ? 17 : 18.5, 66 - 5 * uzan + 3 * cek], iten = [tek ? 29.5 : 31, 60 + 6 * cek];
      p.ayak = tek ? [basan, iten] : [[iten[0] - 13, iten[1]], [basan[0] + 12, basan[1]]];
      b.resim.setAngle(Math.sin(h.o * Math.PI) * 2.2);
      ipCiz(e.x, e.y - b.yuk - 55, Math.max(8, b.yuk + 40));
    } });
    b.resim.setAngle(0);
    // Kenarı tutup kendini yukarı çeker: eller taşta sabit, beden yükselir
    await this.oynatTween({ targets: b, yuk: UST, duration: 620, ease: 'Sine.easeInOut', onUpdate: () => {
      const y = Math.min(48, birim(tepe.y + 1)), o = b.yuk / UST;
      p.sol = [15, y]; p.sag = [33, y]; p.comel = Math.max(0, (o - 0.75) * 2.4); p.ayak = [[18, 66], [30, 60 + 6 * o]];
      ipCiz(e.x, tepe.y + 12, 92);
    } });
    HK.ses('adim');
    p.sol = p.sag = p.ayak = null;
    await this.oynatTween({ targets: b, y: 0.5, on: 0.9, duration: 130 });
    this.tweens.add({ targets: p, comel: 0, duration: 160 });
    this.tweens.add({ targets: b, y: -0.6, duration: 330 });
    this.tweens.add({ targets: b, yuk: UST + 26, duration: 170, yoyo: true, ease: 'Quad.easeOut' });
    await this.bekle(120);
  }

  // ---------- 3: Surun arkası, yakalanma (7 sn) ----------
  async avlu() {
    this.ortam = [0.2, 0.25, 0.47];
    this.gok(0x060b24, 0x1d2a5c);
    const kam = this.cameras.main;
    for (let x = 0; x < 18; x++) for (let y = 0; y < 14; y++) {
      const n = (x * 7 + y * 13 + x * y) % 12;
      if (x && y) this.tas('kl_avlu' + n % 4, x, y);
      else if (y === 0) { this.tas('zn_kesme' + n % 2, x, 0, { yuz: 'y' }); this.tas('kl_sur' + n % 2, x, 0, { yuk: 67, sira: 1.005, yuz: 'y' }); }
      else if (y === 3) { this.tas('kl_avlu0', x, y); this.taslar[this.taslar.length - 1].kat = 0.2; this.tas('kl_kapi_x_acik', x, y); }
      else this.tas('kl_saray' + n % 3, x, y, { yuz: 'x' });
    }
    this.tas('kl_burc', 0, 0, { sira: 1.5, alt: 100 });
    this.dip(1, 1, 18, 1, 0, 1.1); this.dip(1, 1, 1, 14, 1.1, 0);
    this.tas('kl_sutun', 2, 6); this.tas('kl_sutun', 11, 3);
    for (const [ad, x, y] of [['zn_testi', 10, 1], ['zn_testi', 11, 1], ['zn_gulle', 1, 7], ['sr_silahlik', 13, 1]]) this.tas(ad, x, y);
    this.mesale(9, 0, 'y');
    this.sis(0x8fa0e0, 0.16, 9000, 900);

    // Karanlıkta bekliyorlar, meşaleleri sönük
    const bond = this.kisi('bond', 7.4, 1.2, { yuk: 150, on: 3 }), belek = this.kisi('belek', 3.4, 2.6);
    const asker = [[5.7, 1.4], [3.4, 3.7], [5.9, 4.9]].map(([x, y]) => this.kisi('nobetci', x, y, { mesale: 0, aci: Math.atan2(1.9 - y, 7.4 - x) }));
    asker[2].aci = 0;
    const saklanan = [belek, ...asker];
    saklanan.forEach(k => k.resim.setAlpha(0));

    this.bak(8.7, 2, 1.9, 0, 70); this.ac(220);
    bond.poz.sol = [8, 24]; bond.poz.sag = [40, 24]; bond.poz.golge = false;
    this.bak(8.7, 2, 2, 620, 66);
    await this.oynatTween({ targets: bond, yuk: 0, y: 1.9, duration: 430, ease: 'Quad.easeIn' });
    HK.ses('tok'); kam.shake(110, 0.004); this.toz(7.4, 1.9);
    bond.on = 0; bond.poz = { comel: 1, sol: [12, 60], sag: [36, 52] };
    await this.bekle(230);
    bond.poz.sol = bond.poz.sag = null;
    await this.oynatTween({ targets: bond.poz, comel: 0, duration: 300, ease: 'Sine.easeOut' });
    bond.aci = 0;
    // Papyonunu düzeltir
    bond.poz.sag = [28, 32]; bond.poz.sol = [23, 32.5];
    this.balon(bond, 'Çocuk oyuncağı.');
    await this.bekle(750);
    bond.poz.sol = bond.poz.sag = null;
    await this.bekle(550);

    // Arkasında meşaleler birer birer yanar
    HK.muzik.sus(0.1);
    saklanan.forEach(k => this.tweens.add({ targets: k.resim, alpha: 1, duration: 260 }));
    this.bak(5.9, 2.7, 1.6, 750, 35);
    for (const k of asker) {
      HK.ses('atilma');
      this.tweens.add({ targets: k, mesale: 1, duration: 260, ease: 'Back.easeOut' });
      await this.bekle(190);
    }
    await this.bekle(150);
    bond.aci = Math.PI;                                                   // arkasına döner
    HK.ses('fark'); kam.shake(120, 0.004);
    this.tweens.add({ targets: bond, yuk: 9, duration: 90, yoyo: true });
    const e = HK.ekrana(bond.x, bond.y), un = this.add.text(e.x, e.y - 92, '!', { fontFamily: 'Georgia, serif', fontSize: 34, fontStyle: 'bold', color: '#ffd45e', stroke: '#1a1320', strokeThickness: 6 }).setOrigin(0.5).setDepth(9500);
    this.tweens.add({ targets: un, scale: { from: 0.3, to: 1 }, duration: 160, ease: 'Back.easeOut' });
    this.tweens.add({ targets: un, alpha: 0, delay: 650, duration: 200 });
    // Belek Gazi öne çıkar, askerler mızrak indirir
    this.yuru(belek, 4.9, 2.7, 1000);
    asker.forEach(k => this.tweens.add({ targets: k.poz, mizrak: { from: 0, to: 1.1 }, delay: 250, duration: 260 }));
    await this.bekle(850);
    // Kameraya döner: şaşkın, ellerini kaldırır
    bond.aci = Math.PI / 4; bond.poz.ifade = 1;
    const el = { y: 46 };
    this.tweens.add({ targets: el, y: 16, duration: 420, ease: 'Sine.easeOut', onUpdate: () => { bond.poz.sol = [10, el.y]; bond.poz.sag = [38, el.y]; } });
    this.altYazi('Kont daha ilk gece yakalandı.', 1350);
    await this.bekle(1750);
    await this.kapat(260);
  }

  // ---------- 4: Hücre. 1. bölümün kendi haritasından çizilir, oyun aynı yerde başlar (5 sn) ----------
  async hucre() {
    const B = HK.BOLUMLER[1], [kx, ky] = B.hucre, kam = this.cameras.main;
    this.ortam = [0.3, 0.34, 0.5];
    const h = { al: (x, y) => (B.harita[y] || '')[x] || ' ' }, bx = B.harita[ky].indexOf('B') + 0.5, by = ky + 0.5;
    for (let y = ky - 8; y < ky + 9; y++) for (let x = -4; x < 12; x++) {
      const k = h.al(x, y);
      if (k === ' ') { this.tas((x < 0 || y < 0 ? 'zn_kutle' : 'zn_onkutle') + Math.abs(x + y) % 2, x, y); continue; }
      const ekle = (ad, sira) => {
        const e = HK.ekrana(x + 0.5, y + 0.5), r = this.add.image(e.x, e.y, ad).setDepth(sira);
        B.tasGiydir(h, { x, y, r }); this.taslar.push({ r, x, y, duvar: sira > 0 });
      };
      ekle('zemin', x + y - 1000);
      if (k === 'P' || (x === kx && y === ky - 1)) { if (x !== kx || y !== ky) this.tas('zn_parmaklik', x, y); }
      else if ('#SOD'.includes(k)) ekle({ '#': HK.Harita.prototype.onDuvar.call(h, x, y) ? 'duvarAlcak' : 'duvar', D: 'sutun' }[k] || 'sut', x + y + 1);
    }
    for (const [x, y, yuz] of B.mesaleler) if (x < 12) this.mesale(x, y, yuz);
    this.isiklar.push({ x: kx + 2, y: by, yaricap: 4, guc: 0.45 });
    // Tepedeki delikten inen ay ışığı
    const e = HK.ekrana(bx, by), huzme = this.add.graphics().setBlendMode(Phaser.BlendModes.ADD).setDepth(bx + by - 0.3);
    huzme.fillGradientStyle(0x8fa6ff, 0x8fa6ff, 0x8fa6ff, 0x8fa6ff, 0.03, 0.03, 0.2, 0.2).fillTriangle(e.x + 60, e.y - 300, e.x - 46, e.y, e.x + 46, e.y);
    huzme.fillStyle(0x8fa6ff, 0.16).fillEllipse(e.x, e.y, 92, 46);
    this.sis(0x8fa0e0, 0.14, 9000, 700);

    const bond = this.kisi('bond', bx, by), bekci = this.kisi('nobetci', kx + 1.3, by, { mesale: 1 });
    bekci.aci = Math.PI; bond.poz.ifade = 1;
    this.bak(bx + 1.2, by, 1.5); this.ac(250);
    // Parmaklık iner
    const demir = this.tas('zn_parmaklik', kx, ky), yer = demir.y;
    demir.y = yer - 90;
    HK.ses('kapi');
    await this.oynatTween({ targets: demir, y: yer, duration: 420, ease: 'Quad.easeIn' });
    kam.shake(180, 0.008); HK.muzik.cal('hareketli');
    await this.bekle(350);
    bekci.aci = 0; bond.aci = Math.PI / 4; bond.poz.ifade = 0;
    this.bak(bx, by, 2.2, 2300, 30);
    this.altYazi('Gün doğmadan kaçması gerek.', 1500);
    await this.bekle(1900);
    this.tweens.add({ targets: this.perde, alpha: 0.86, duration: 600 });
    await this.bekle(350);
    this.tweens.add({ targets: this.baslik, alpha: 1, scale: { from: 0.94, to: 1 }, duration: 600 });
    await this.bekle(1700);
    this.tweens.add({ targets: this.baslik, alpha: 0, duration: 350 });
    await this.kapat(350);
  }
};
