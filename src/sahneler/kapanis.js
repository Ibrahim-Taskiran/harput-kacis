// Sahibi: IBRAHIM. Bond üç anahtarla kapıya varınca başlar: oyun kazanılmıştır, gerisi hikâyedir.
// Önce bölümün kendi haritasında konuşma, sonra HK.VeSon'da kapının karşıdan kapanması.
for (const ad of ['sur', 'ic', 'kanat']) HK.DOSYALAR['fn_' + ad] = `./assets/gorsel/final/${ad}.webp`;

HK.Kapanis = {
  async baslat(oyun) {
    oyun.durdu = true;
    const h = oyun.harita, kapi = h.kapiYeri, b = oyun.bond, H = oyun.harput, kam = oyun.cameras.main;
    const y = kapi.y + 0.5, { W, H: BOY } = HK.AYAR.ekran;
    const bekle = ms => new Promise(r => oyun.time.delayedCall(ms, r));
    b.ad = 'bond'; b.resim.setAngle(0);
    const dur = (k, aci) => k.resim.setTexture(HK.kisiDoku(k.ad, aci, 0, false)).setFlipX(Math.cos(aci) - Math.sin(aci) < -0.01);
    // Bond kendi sınıfından, diğerleri HK.Harput kişisi; ikisi de adım atarak yürür
    const yuru = (k, x, y, sure) => new Promise(r => oyun.tweens.add({
      targets: { x: k.x, y: k.y }, x, y, duration: sure,
      onUpdate: (_, h) => H.yurut(k, h.x, h.y), onComplete: () => { H.yurut(k, x, y); dur(k, k.aci || 0); r(); }
    }));

    // Kovalama biter: göstergeler, koniler ve meşale hattı kalkar, sinema şeritleri iner
    oyun.children.list.filter(n => n.scrollFactorX === 0 && n.depth >= 14000).forEach(n => n.setVisible(false));
    oyun.children.list.filter(n => n.type === 'Container' && n.depth === 9600).forEach(n => n.setVisible(false));   // yarım kalan nöbetçi sözleri
    H.hat.forEach(k => H.sil(k));
    for (const n of oyun.nobetciler) { [n.resim, n.isik, n.isaret].forEach(r => r.setVisible(false)); n.g.clear(); n.cubuk.clear(); }
    [oyun.isaret, H.bayilt, H.ok].forEach(n => n.setVisible(false));
    const serit = [0, 1].map(alt => oyun.add.rectangle(W / 2, 0, W, 52, 0x000000).setOrigin(0.5, alt).setScrollFactor(0).setDepth(18000)), inis = { boy: 0 };
    oyun.tweens.add({ targets: inis, boy: 52, duration: 500 });
    // Kamera yakınlaşınca şeritler ekranın kenarında aynı boyda kalır
    const seritKoy = () => serit.forEach((r, alt) => r.setScale(1 / kam.zoom, inis.boy / 52 / kam.zoom).setY(BOY / 2 + (alt ? 1 : -1) * BOY / 2 / kam.zoom));
    oyun.events.on('postupdate', seritKoy); oyun.events.once('shutdown', () => oyun.events.off('postupdate', seritKoy));

    h.degistir(kapi.x, kapi.y, '.'); H.kapiGuncelle(); h.isikVer(); HK.ses('kapi');
    const dis = HK.ekrana(kapi.x + 1.2, y);
    kam.stopFollow(); kam.setFollowOffset(0, 0); kam.pan(dis.x - 40, dis.y - 62, 1700, 'Sine.easeInOut'); kam.zoomTo(1.7, 1700, 'Sine.easeInOut');
    await yuru(b, kapi.x - 0.4, y, 450);
    await Promise.all([yuru(b, kapi.x + 2.5, y, 1100), bekle(450).then(() => yuru(H.banu, kapi.x + 0.98, y, 1100))]);
    dur(b, Math.PI); dur(H.banu, 0);
    await bekle(350);
    oyun.balon(H.banu, 'Ben ailemi, evimi bırakamam.', 2500);
    // Arkada Belek Gazi ve meşaleler belirir
    const gelen = [H.kisi('belek', kapi.x - 5, y, true), H.kisi('nobetci', kapi.x - 5.6, y - 1.1, true), H.kisi('nobetci', kapi.x - 5.6, y + 1.1, true)];
    gelen.forEach(k => yuru(k, k.x + 2.6, k.y, 2600));
    await bekle(2650);
    oyun.balon(H.banu, 'Sen zamanın varken kaç, kurtar kendini.', 2900);
    await bekle(3000);
    // Bond açık yola bakar, sonra Banu'ya döner
    dur(b, 0); await bekle(1100);
    dur(b, Math.PI); await bekle(450);
    oyun.balon(b, 'Sensiz kont olacağıma, sana mahkûm olurum.', 3000);
    await bekle(3000);
    kam.fadeOut(350, 0, 0, 0);
    kam.once('camerafadeoutcomplete', () => oyun.scene.start('VeSon'));
  }
};

// Kamera kapının tam karşısında: Bond içeri girer, döner, kapıyı kameranın yüzüne kapatır. Kapıda "Ve Son" yazar.
// Taşlar ve kapı kanadı Blender'da üretildi (assets/gorsel/final); kanatlar burada canlı döner.
HK.VeSon = class extends Phaser.Scene {
  constructor() { super('VeSon'); }
  // Blender kamerasıyla aynı bakış: x sağa, z yukarı, y kapıdan içeri; göz 9 birim geride, 1,9 yüksekte
  yer(x, y, z) { const o = 900 / (9 + y); return { x: 480 + x * o, y: 270 + (1.9 - z) * o, o }; }
  create() {
    const { W, H } = HK.AYAR.ekran, ADD = Phaser.BlendModes.ADD, tam = ad => this.add.image(W / 2, H / 2, ad).setDisplaySize(W, H);
    HK.muzik.cal('yalniz');
    this.events.once('shutdown', () => HK.muzik.sus());
    // Şafak göğü ve avlunun arkasında Eğri Minare
    this.add.graphics().fillGradientStyle(0x6f6aa0, 0x6f6aa0, 0xffc48a, 0xffc48a, 1).fillRect(0, 0, W, 260);
    this.add.image(420, 175, 'hale').setTint(0xffd79a).setBlendMode(ADD).setScale(1.3);
    this.add.image(552, 215, 'minare').setOrigin(0.5, 1).setScale(0.36).setTint(0xd9b0a4);
    tam('fn_ic').setDepth(1);
    this.kisiler = [];
    const kisi = (ad, x, y, ek) => { const k = { ad, x, y, yol: 0, yuruyor: false, arka: false, poz: {}, ...HK.sinemaKisi(this, ad), ...ek }; this.kisiler.push(k); return k; };
    const sinirli = () => ({ poz: { ifade: 2 } }), uzgun = () => ({ poz: { ifade: 3 } });
    kisi('belek', 1.38, 7.5, sinirli()); kisi('nobetci', -0.76, 9.5, sinirli()); kisi('nobetci', 0.72, 9.5, sinirli());
    const banu = kisi('banu', -0.95, 2.7, uzgun()), bond = kisi('bond', 0.35, -4.6, { arka: true, ...uzgun() });

    // Kanatlar: tuval ekranın x 300-660 arasını 3 kat boyda kaplar
    if (this.textures.exists('fn_kanatlar')) this.textures.remove('fn_kanatlar');
    this.kanat = this.textures.createCanvas('fn_kanatlar', 1080, 1620);
    this.add.image(W / 2, H / 2, 'fn_kanatlar').setDisplaySize(360, H).setDepth(20);
    this.kanatCiz(this.aci = 1.48);
    tam('fn_sur').setDepth(30);
    for (const x of [-2.55, 2.55]) { const m = this.yer(x, -0.3, 2.9); HK.alev(this, m.x, m.y, 0.8, 31); }
    this.add.image(W / 2, H / 2, 'huzme').setBlendMode(ADD).setAlpha(0.45).setDepth(40);

    // Şeritler ve perde ayrı kamerada: yakınlaşınca büyümez
    const perde = this.add.rectangle(0, 0, W, H, 0x000000).setOrigin(0).setDepth(50);
    this.arayuz = new Set([perde, ...[0, H - 52].map(y => this.add.rectangle(0, y, W, 52, 0x000000).setOrigin(0).setDepth(51))]);
    this.cameras.main.setBackgroundColor('#05060c').ignore([...this.arayuz]);
    this.ustKamera = this.cameras.add(0, 0, W, H);
    this.oynat(bond, banu, perde);
    this.update();
  }
  update() {
    this.ustKamera.ignore(this.children.list.filter(n => !this.arayuz.has(n)));
    for (const k of this.kisiler) {
      const e = this.yer(k.x, k.y, 0);
      // Kişi 2,1 birim boyunda; eşikten dışarıdaki duvarın önünde durur. Dışarısı şafakta, içerisi gölgede
      k.resim.setPosition(e.x, e.y).setScale(e.o * 2.1 / 71 / 6).setDepth(k.y < 0 ? 35 - k.y : 19 - k.y).setTint(k.y < 0 ? 0xffffff : 0xd9c8c4);
      k.ciz({ t: this.time.now + k.x * 900, arka: k.arka, yol: k.yol, yuruyor: k.yuruyor, goz: (this.time.now + k.x * 700) % 2900 < 110, mesale: k.mesale, ...k.poz });
    }
  }
  // a: 0 kapalı, yaklaşık 1,5 içeri açık. Kanat dik dilimlere bölünür, her dilim uzaklığına göre küçülür
  kanatCiz(a) {
    const c = this.kanat.getContext(), kaynak = this.textures.get('fn_kanat').getSourceImage(), N = 100, en = kaynak.width / N;
    const n = i => { const u = i / N * 1.5; return this.yer(-1.5 + u * Math.cos(a), 0.6 + u * Math.sin(a), 4.2); };
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, 1080, 1620);
    for (const yan of [1, -1]) {
      c.setTransform(3 * yan, 0, 0, 3, 540, 0);                            // sağ kanat solun aynası
      for (let i = 0; i < N; i++) { const p = n(i), q = n(i + 1); c.drawImage(kaynak, i * en, 0, en, kaynak.height, p.x - HK.AYAR.ekran.W / 2, p.y, q.x - p.x + 0.35, 4.2 * p.o); }
    }
    // İçeri dönükken gölgede kalır
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(14,8,20,${0.55 * Math.sin(a)})`; c.fillRect(0, 0, 1080, 1620);
    this.kanat.refresh();
  }
  async oynat(bond, banu, perde) {
    const kam = this.cameras.main, bekle = ms => new Promise(r => this.time.delayedCall(ms, r)), tween = ayar => new Promise(r => this.tweens.add({ ...ayar, onComplete: r }));
    this.tweens.add({ targets: perde, alpha: 0, duration: 450 });
    // Bond kameranın önünden içeri yürür
    kam.zoomTo(1.3, 3200, 'Sine.easeInOut');
    bond.yuruyor = true;
    let onceki = bond.y;
    await tween({ targets: bond, y: 2.6, x: 0, duration: 2500, ease: 'Sine.easeOut', onUpdate: () => {
      bond.yol += (bond.y - onceki) * 0.9; onceki = bond.y;
      if (Math.floor(bond.yol) !== bond.adim) { bond.adim = Math.floor(bond.yol); HK.ses('adim'); }
    } });
    bond.yuruyor = false;
    await bekle(350);
    bond.arka = false;                                                    // kameraya döner
    await bekle(700);
    // Kollarını açıp iki kanadı tutar, birlikte kapatır
    const el = { ac: 0 }, elKoy = () => { const x = 12 + el.ac * 9; bond.poz.sol = [24 - x, 48 - el.ac * 15]; bond.poz.sag = [24 + x, 48 - el.ac * 15]; };
    await tween({ targets: el, ac: 1, duration: 380, ease: 'Sine.easeOut', onUpdate: elKoy });
    kam.zoomTo(2.05, 1500, 'Cubic.easeIn');
    this.time.delayedCall(1100, () => HK.ses('kapi'));                    // gümleme 0,4 sn sonra gelir
    await tween({ targets: this, aci: 0, duration: 1500, ease: 'Cubic.easeIn', onUpdate: () => {
      this.kanatCiz(this.aci);
      const x = 4 + 17 * Math.sin(this.aci); bond.poz.sol = [24 - x, 33]; bond.poz.sag = [24 + x, 33];
    } });
    this.kanatCiz(0);
    kam.shake(320, 0.012);
    for (let i = 0; i < 16; i++) {
      const p = this.yer(-1.4 + i * 0.187, 0.3, i % 2 ? 0.1 : 2.4 + 1.7 * Math.cos((i - 7.5) / 7.5 * 1.2)), t = this.add.image(p.x, p.y, 'hale').setTint(0xd8c3a0).setScale(0.1).setAlpha(0.55).setDepth(33);
      this.tweens.add({ targets: t, y: p.y + (i % 2 ? -10 : 34), x: p.x + (i - 7.5) * 3, scale: 0.36, alpha: 0, duration: 900 + i * 30, ease: 'Cubic.easeOut' });
    }
    await bekle(900);
    // Yazı kapının tahtasında kor gibi belirir
    const o = this.yer(0, 0.55, 2.4), yazi = { fontFamily: 'Georgia, serif', fontSize: 40, fontStyle: 'bold' };
    const son = this.add.text(o.x, o.y, 'Ve Son', { ...yazi, color: '#ffd45e', stroke: '#3a1c0c', strokeThickness: 5 }).setOrigin(0.5).setResolution(5).setDepth(32).setAlpha(0);
    const kor = this.add.image(o.x, o.y, 'hale').setTint(0xff8a2a).setBlendMode(Phaser.BlendModes.ADD).setScale(0.9, 0.4).setDepth(31.5).setAlpha(0);
    this.tweens.add({ targets: kor, alpha: 0.75, duration: 900, yoyo: true, hold: 300 });
    await tween({ targets: son, alpha: 1, duration: 1100 });
    await bekle(2600);
    await tween({ targets: perde, alpha: 1, duration: 800 });
    this.scene.start('Bitis');
  }
};
