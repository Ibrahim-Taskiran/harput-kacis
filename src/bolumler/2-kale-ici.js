// Sahibi: HUSEYIN. Harita işaretleri src/harita.js, eşyalar src/dekor.js, gizli yerler src/gizli.js dosyasının başında.
// Akış: Belek Gazi odasında, kapısı kapalı -> avluda orcik yiyip gizli taşı (4,13) bul, gizli geçide gir -> geçidin
// sonunda, odaya açılan taşın (2,8) önünde dinle -> asker Bond'un kaçtığını haber verir, ikisi çıkar -> taşı aç, odayı
// araştır: belge ipucu verir -> kuzey duvarında orcikle bulunan taşın (5,2) içinde 2. anahtar -> sağdaki kapı.
HK.BOLUMLER[2] = {
  ad: 'Kale içi',
  ipucu: 'Belek Gazi\'nin odasına gizli bir yol bul. Orcik ye, duvarlardaki gizli taşı ara (F).',
  hali: [4, 4],
  harita: [
    '########################',
    '###########............#',
    '#####O#####...D....D...#',
    '#.........#............#',
    '#.........#............#',
    '#......................#',
    '#.M.......#...D...D....#',
    '#.........#............#',
    '##O########............#',
    '#...#....D..####..D....#',
    '###.#.......####.......#',
    '#...#.......####.....D.#',
    '#.###...D...####.......#',
    '#...O...........D......#',
    '#####..................#',
    '#.....D....D......D....K',
    '#......................#',
    '#.B.......D.....D......#',
    '########################'
  ],
  tasIci: { '5,2': 'anahtar' },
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
    { kim: 'Belge', metin: 'Avlunun anahtarı eskisi gibi dursun: sütün sakladığı yerde. Belek.' },
    { kim: 'Bond', metin: 'Sütün sakladığı yer... Zindanda bulduğum taş da süt gibi aktı.' },
    { kim: 'Belge', metin: 'Kızım bu gece sur kulesinde kalsın. Surun anahtarı ondadır. Belek.' },
    { kim: 'Bond', metin: 'Bir de mektup var. Bu yazıyı bir yerden... Neyse. İş iştir.' }
  ],

  // Bölüm başlarken: Belek Gazi odasındadır. Bond onu bir kez dinlediyse (yakalanıp dönünce) oda boştur.
  giris(oyun, sonra) {
    this.portreKes(oyun);
    this.arastir(oyun);
    const kayit = oyun.registry;
    if (kayit.get('belekGitti')) return oyun.yazi('Belek Gazi çıktı. Odasını araştır: gizli mektupları ve anahtarı bul.', 6000);

    const h = oyun.harita, H = oyun.harput, belek = H.kisi('belek', 5.5, 5, true);
    const kapiyiAc = h.engelKoy(10, 5, 'kapi');
    H.dokuVer(h.dekorlar[h.dekorlar.length - 1].r, 'avl_kapi');
    const titret = () => H.yerlestir(belek);
    oyun.events.on('update', titret);
    oyun.events.once('shutdown', () => oyun.events.off('update', titret));

    const noktalar = [[2, 8], [1, 8], [3, 8]].map(([x, y]) => h.nokta(x, y, 'E  Dinle', () => {
      noktalar.forEach(n => h.noktaSil(n));
      kayit.set('belekGitti', true);
      oyun.events.off('update', titret);
      this.dinle(oyun, belek, kapiyiAc);
    }));
    noktalar.push(h.nokta(10, 5, 'E', () => oyun.yazi('Kapı kapalı, içeride biri var. Başka bir yol bulmalı.')));

    if (kayit.get('kaleIciGirildi')) return sonra();
    kayit.set('kaleIciGirildi', true);
    HK.konusma(oyun, [
      { kim: 'Bond', metin: 'Belek Gazi\'nin odasında ışık var, kapısı da kapalı.' },
      { kim: 'Bond', metin: 'Ama bu kalede her duvar dolu değil. Orcik yiyip bir bakayım.' },
      { kim: 'Bond', metin: 'Askerlerin yanında koşarsam duyarlar. Shift ile parmak ucunda.' }
    ], sonra);
  },

  // Odadaki eşyalara bakılabilir. Sandıkta kalenin sırları ve Gazi'nin mektupları var, casusun asıl işi bunlar:
  // almadan çıkış kapısı açılmaz (cikisEngeli). Anahtar hiçbirinde değil.
  sandik: [
    { kim: 'Bond', metin: 'Kilidi bile yok. Gazi kendine fazla güveniyor.' },
    { kim: 'Belge', metin: 'Harput Kalesi: surların zayıf yerleri, nöbet saatleri, erzak ambarları.' },
    { kim: 'Bond', metin: 'Bu kaleyi almak için bana lazım olan her şey.' },
    { kim: 'Belge', metin: 'Urfa Kontu yakında bir oyun çevirecek. Gözünüz kapılarda olsun. Belek.' },
    { kim: 'Bond', metin: 'Geç kaldın Gazi. Kont çoktan içeride.' }
  ],
  cikisEngeli: oyun => oyun.mektuplar ? null : 'Mektupları almadan gitmem. Boşuna mı yakalandım?',
  arastir(oyun) {
    oyun.mektuplar = false;
    const sandik = oyun.harita.nokta(1, 4, 'E  Sandığı aç', () => {
      oyun.harita.noktaSil(sandik);
      HK.ses('kapi');
      HK.konusma(oyun, this.sandik, () => { oyun.mektuplar = true; HK.ses('anahtar'); oyun.yazi('Gizli mektuplar sende!'); });
    });
    const bak = (x, y, metin) => oyun.harita.nokta(x, y, 'E  Bak', () => oyun.yazi(metin, 3500));
    bak(8, 7, 'Fıçıda pekmez var. Anahtar yok.');
    bak(9, 7, 'Sandıklar boş. Anahtarı bu kadar kolay yere koymaz.');
  },

  // Dinleme sahnesi. Oyun ve saat durur, yürüyüşler E / Space / Enter ile geçilir.
  dinle(oyun, belek, kapiyiAc) {
    const h = oyun.harita, H = oyun.harput, kam = oyun.cameras.main, kapidaki = oyun.nobetciler[1];
    const asker = H.kisi('nobetci', 10.5, 5.5, false), tuslar = ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'];
    const gec = HK.metin(oyun, HK.AYAR.ekran.H - 30, 'Geçmek için E', 14, '#8a8fa8').setScrollFactor(0).setDepth(20000).setVisible(false);
    let yuruyen = [], varinca = null, selam = false, sahneBitti = false;
    oyun.durdu = true;
    oyun.isaret.setVisible(false);
    h.gezenIsik = { x: belek.x, y: belek.y, yaricap: 5, guc: 1 };

    // Herkesi yolunda yürütür: isler = [[kisi, yol, hiz, gecikme sn]]
    const yurut = (isler, sonra) => {
      yuruyen = isler.map(([k, yol, hiz, bekle = 0]) => ({ k, yol: [...yol], hiz, bekle }));
      varinca = sonra;
      oyun.time.delayedCall(250, () => { if (varinca === sonra) { gec.setVisible(true); tuslar.forEach(t => oyun.input.keyboard.on(t, atla)); } });
    };
    const atla = () => {
      if (!varinca) return;
      for (const y of yuruyen) if (y.yol.length) { const s = y.yol[y.yol.length - 1]; H.yurut(y.k, s.x, s.y); }
      bitti();
    };
    const bitti = () => {
      const s = varinca;
      varinca = null; yuruyen = [];
      gec.setVisible(false);
      tuslar.forEach(t => oyun.input.keyboard.off(t, atla));
      s();
    };
    const kare = (_, ms) => {
      if (sahneBitti) return;
      const dt = Math.min(ms, 50) / 1000;
      for (const y of yuruyen) {
        if ((y.bekle -= dt) > 0 || !y.yol.length) continue;
        const [n] = y.yol, u = HK.uzaklik(n, y.k), adim = y.hiz * dt;
        if (u <= adim) { H.yurut(y.k, n.x, n.y); y.yol.shift(); if (!y.yol.length) H.yurut(y.k, n.x, n.y); }
        else H.yurut(y.k, y.k.x + (n.x - y.k.x) / u * adim, y.k.y + (n.y - y.k.y) / u * adim);
      }
      H.yerlestir(belek);
      h.gezenIsik.x = belek.x; h.gezenIsik.y = belek.y;
      h.isikVer();
      if (varinca && yuruyen.length && yuruyen.every(y => !y.yol.length)) bitti();
      else if (!selam && belek.x > 10 && HK.uzaklik(belek, kapidaki) < 3.2) { selam = true; oyun.balon(kapidaki, 'Beyim!'); }
    };
    oyun.events.on('update', kare);
    oyun.events.once('shutdown', () => oyun.events.off('update', kare));

    kam.stopFollow();
    const oda = HK.ekrana(6, 5.5);
    kam.pan(oda.x, oda.y + 20, 700, 'Sine.easeInOut');
    kapiyiAc(); HK.ses('kapi');

    // 1. Asker koşarak girer
    yurut([[asker, [{ x: 7, y: 5.2 }], 4.5, 0.6]], () => HK.konusma(oyun, [
      { kim: 'Nöbetçi', metin: 'Beyim! Zindandaki casus kaçmış!', yuz: 2 },
      { kim: 'Belek Gazi', metin: 'Nasıl kaçar? Zindandaki askerler ne işe yarıyor!' },
      { kim: 'Nöbetçi', metin: 'Muhafızları bayıltıp anahtarı çalmış beyim.', yuz: 1 },
      { kim: 'Belek Gazi', metin: 'Küçük casusu hafife aldık. Herkese bunun hesabını soracağım!' },
      { kim: 'Belek Gazi', metin: 'Uzağa gidemez, hâlâ kalenin içinde.' },
      { kim: 'Belek Gazi', metin: 'Kapılar tutulsun, surlarda meşaleler yansın! Gün doğmadan onu kendim bulacağım.' },
      { kim: 'Nöbetçi', metin: 'Baş üstüne beyim!' }
    ], () => {
      oyun.durdu = true;     // konuşma kutusu oyunu yeniden başlatır
      // 2. İkisi odanın kapısından çıkar, karanlıkta kaybolur; kamera hemen Bond'a döner
      yurut([[belek, h.yol(belek, { x: 13.5, y: 5.5 }), 4.2], [asker, h.yol(asker, { x: 12.5, y: 5.5 }), 4.2, 0.7]], () => {
        oyun.tweens.add({ targets: [belek.resim, belek.isik, asker.resim], alpha: 0, duration: 450, onComplete: () => {
          sahneBitti = true;
          oyun.events.off('update', kare);
          H.sil(belek); H.sil(asker); gec.destroy();
          h.gezenIsik = null; h.isikVer();
          kam.startFollow(oyun.bond.resim, true, 0.12, 0.12);
          HK.konusma(oyun, [
            { kim: 'Bond', metin: 'Beni aramaya çıktı, odasını da bana bıraktı. İnce düşünmüş.' },
            { kim: 'Bond', metin: 'Şu taşı çekip içeri gireyim. Avlu kapısının anahtarı buralarda olmalı.' }
          ], () => oyun.yazi('Odayı araştır: gizli mektupları ve avlunun anahtarını bul.', 6000));
        } });
      });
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
