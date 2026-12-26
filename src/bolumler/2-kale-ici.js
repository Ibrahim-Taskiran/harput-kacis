// Sahibi: HUSEYIN. Harita işaretleri src/harita.js, eşyalar src/dekor.js, gizli yerler src/gizli.js dosyasının başında.
// Akış: Belek Gazi odasından çıkıp surlara gider -> odaya gir (avludaki kapı ya da (4,13) taşının arkasındaki geçit)
// -> masadaki belge -> odanın kuzey duvarındaki ak taşlardan çınlayanın (5,2) arkasında 2. anahtar -> sağdaki kapı.
HK.BOLUMLER[2] = {
  ad: 'Kale içi',
  ipucu: 'Belek Gazi\'nin odasına gir. Anahtar duvarda saklı.',
  hali: [4, 4],
  harita: [
    '########################',
    '#####A#####............#',
    '###S#O#S###...D....D...#',
    '#.........#............#',
    '#.........#............#',
    '#......................#',
    '#.M.......#...D...D....#',
    '#.........#............#',
    '##O########............#',
    '#...#....D..####..D....#',
    '###.#.......####.......#',
    '#...S.......S###.....D.#',
    '#.###...D...####.......#',
    '#...O...........D......#',
    '#####..................#',
    '#.....D....D......D....K',
    '#......................#',
    '#.B.......D.....D......#',
    '########################'
  ],
  dekor: [
    { doku: 'masa', x: 2, y: 6 }, { doku: 'sandik', x: 1, y: 4 }, { doku: 'sandalye', x: 8, y: 3 },
    { doku: 'fici', x: 8, y: 7 }, { doku: 'sandiklar', x: 9, y: 7 },
    { doku: 'ficilar', x: 22, y: 1 }, { doku: 'sandiklar', x: 11, y: 1 }, { doku: 'yigin', x: 1, y: 15 }, { doku: 'fici', x: 22, y: 17 }
  ],
  samdanlar: [[1, 3], [9, 3], [1, 7]],
  isiklar: [{ x: 5.5, y: 5, yaricap: 11, guc: 0.85, oda: [0, 1.9, 11, 8] }],
  nobetciler: [
    { yol: [[7, 16], [20, 16]] },
    { yol: [[12, 3], [12, 8]] },
    { yol: [[20, 3], [20, 13]] }
  ],
  mektup: [
    { kim: 'Belge', metin: 'Avlunun anahtarı, odamdaki ak taşlardan birinin ardına konsun. Belek.' },
    { kim: 'Belge', metin: 'Komutanın kızı sur kulesinde tutulsun. Surun anahtarı ondadır.' },
    { kim: 'Bond', metin: 'Yanında bir de mektup var. Bu yazıyı bir yerden... Neyse. İş iştir.' }
  ],

  // Bölüm açılışı: Belek Gazi nöbetçiyle konuşur, meşalesiyle avludan geçip surlara çıkar.
  // Oyun ve saat durur. Yürürken E / Space / Enter geçer. Yakalanıp baştan başlayınca yeniden oynamaz.
  giris(oyun, sonra) {
    if (oyun.registry.get('belekGoruldu')) return sonra();
    oyun.registry.set('belekGoruldu', true);
    const h = oyun.harita, H = oyun.harput, kam = oyun.cameras.main, kapi = h.kapiYeri;
    const belek = H.kisi('belek', 5.5, 5, true), kapidaki = oyun.nobetciler[1];
    const yol = h.yol(belek, { x: kapi.x - 0.5, y: kapi.y + 0.5 });
    let yuruyor = false, selam = false;
    this.portreKes(oyun);
    oyun.durdu = true;
    h.gezenIsik = { x: belek.x, y: belek.y, yaricap: 5, guc: 1 };
    kam.stopFollow(); kam.centerOn(belek.resim.x, belek.resim.y + 20);

    const bitir = () => {
      oyun.events.off('update', kare);
      tuslar.forEach(t => oyun.input.keyboard.off(t, bitir));
      if (h.al(kapi.x, kapi.y) !== 'K') h.degistir(kapi.x, kapi.y, 'K');
      HK.ses('kapi');
      H.sil(belek); gec.destroy();
      h.gezenIsik = null; h.isikVer();
      kam.startFollow(oyun.bond.resim, true, 0.12, 0.12);
      HK.konusma(oyun, [
        { kim: 'Bond', metin: 'Odası boş kaldı. Demek anahtarı duvara soracağız.' },
        { kim: 'Bond', metin: 'Yanlarında koşarsam duyarlar. Shift ile parmak ucunda.' }
      ], sonra);
    };
    const kare = (_, ms) => {
      if (yuruyor) {
        const hedef = yol[0] || { x: kapi.x + 0.6, y: kapi.y + 0.5 }, u = HK.uzaklik(hedef, belek), adim = Math.min(u, 4.2 * Math.min(ms, 50) / 1000);
        if (!yol.length && h.al(kapi.x, kapi.y) === 'K') { h.degistir(kapi.x, kapi.y, '.'); HK.ses('kapi'); }
        if (u > 0.02) H.yurut(belek, belek.x + (hedef.x - belek.x) / u * adim, belek.y + (hedef.y - belek.y) / u * adim);
        else if (yol.length) yol.shift();
        else return bitir();
        if (!selam && HK.uzaklik(belek, kapidaki) < 3.2) { selam = true; oyun.balon(kapidaki, 'Baş üstüne beyim!'); }
      } else H.yerlestir(belek);
      h.gezenIsik.x = belek.x; h.gezenIsik.y = belek.y;
      h.isikVer();
      kapidaki.ciz(false);
    };
    const tuslar = ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'];
    const gec = HK.metin(oyun, HK.AYAR.ekran.H - 30, 'Geçmek için E', 14, '#8a8fa8').setScrollFactor(0).setDepth(20000).setVisible(false);
    oyun.events.on('update', kare);
    oyun.events.once('shutdown', () => oyun.events.off('update', kare));

    oyun.time.delayedCall(900, () => HK.konusma(oyun, [
      { kim: 'Belek Gazi', metin: 'Kontun casusu hücresinden kaçmış. Surlara çıkıyorum.' },
      { kim: 'Nöbetçi', metin: 'Avlunun anahtarı ne olacak beyim?', yuz: 1 },
      { kim: 'Belek Gazi', metin: 'Yerinde dursun. Yerini bir ben bilirim, bir de bu duvar.' }
    ], () => {
      oyun.durdu = true;     // konuşma kutusu oyunu yeniden başlatır
      yuruyor = true;
      kam.startFollow(belek.resim, true, 0.09, 0.09);
      gec.setVisible(true);
      oyun.time.delayedCall(250, () => { if (gec.active) tuslar.forEach(t => oyun.input.keyboard.on(t, bitir)); });
    }));
  },
  // Belek Gazi'nin konuşma portresi, yürüyen görselinin üst yarısından
  portreKes(oyun) {
    const t = oyun.textures;
    if (t.exists('portre-belek') || !t.exists('s-belek')) return;
    const d = t.createCanvas('portre-belek', 220, 220), c = d.getContext(), g = c.createLinearGradient(0, 0, 0, 220);
    g.addColorStop(0, '#3a2a1c'); g.addColorStop(1, '#14100e');
    c.fillStyle = g; c.fillRect(0, 0, 220, 220);
    c.imageSmoothingQuality = 'high';
    c.drawImage(t.get('s-belek').getSourceImage(), 60, 0, 72, 72, 0, 6, 220, 220);
    d.refresh();
  }
};
HK.PORTRE['Belek Gazi'] = 'portre-belek';
