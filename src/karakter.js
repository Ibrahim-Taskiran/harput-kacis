// Sahibi: BARAN. Bütün bölümlerdeki kişilerin sade çizimleri: papyonlu Bond, mavi nöbetçi, Umay, Belek Gazi (LD ve K1 1-zindan.js'te aynı stilde).
// hd.js ve animasyon.js'in beklediği doku ve kare adlarını aynen üretir; yürüme, sinsi yürüme, atma, irkilme gibi hareketler bu çizimlerle oynar.
// hd.js'ten hemen sonra yüklenmeli. Menüdeki büyük kişileri, Belek'in siluetini ve yakalanma ekranındaki portreleri de çizer.
(function () {
  const EN = 192, BOY = 176;                 // bir kare, 2 kat boyda (hd.js ile aynı)
  const TEN = '#e0ac7e';
  const cok = (c, renk, n) => { c.fillStyle = renk; c.beginPath(); n.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
  const daire = (c, renk, x, y, r, ry) => { c.fillStyle = renk; c.beginPath(); c.ellipse(x, y, r, ry || r, 0, 0, Math.PI * 2); c.fill(); };
  const cizgi = (c, renk, kalin, ...n) => { c.strokeStyle = renk; c.lineWidth = kalin; c.lineCap = c.lineJoin = 'round'; c.beginPath(); n.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };

  // 48 x 76 ölçüsünde, ayaklar y = 69'da
  const KISI = {
    bond: {
      govde: '#1d2233', koyu: '#10131f', arka: '#241a14',
      bas: c => cok(c, '#241a14', [[14, 18], [16, 9], [27, 7], [34, 13], [33, 18], [26, 13]]),
      on: c => { cok(c, '#dfe4ee', [[20, 28], [28, 28], [24, 38]]); cok(c, '#c8322f', [[20, 29], [24, 31], [28, 29], [28, 34], [24, 32], [20, 34]]); }
    },
    nobetci: {
      govde: '#3f6fae', koyu: '#274a78', arka: '#7f8aa0',
      bas: c => cok(c, '#aab3c4', [[14, 18], [17, 9], [24, 2], [31, 9], [34, 18]]),
      hep: c => { c.fillStyle = '#8a6238'; c.fillRect(39, 6, 3, 62); cok(c, '#d5dbe6', [[40.5, -1], [45, 10], [36, 10]]); }
    },
    banu: {
      govde: '#8f3f6b', koyu: '#662b4c', arka: '#e39ab8', etek: true,
      bas: c => cok(c, '#e39ab8', [[13, 30], [14, 12], [24, 6], [34, 12], [35, 30], [31, 27], [31, 14], [17, 14], [17, 27]])
    },
    belek: {
      govde: '#6e1f2a', koyu: '#50141d', arka: '#7a838f', etek: true,
      bas: c => { cok(c, '#8c96a3', [[13, 15], [16, 8], [24, 0], [32, 8], [35, 15]]); c.fillStyle = '#d9a441'; c.fillRect(13, 13, 22, 3); },
      on: c => { cok(c, '#1f4a44', [[19, 28], [29, 28], [30, 60], [18, 60]]); cok(c, '#3a2a20', [[17, 22], [31, 22], [28, 30], [24, 35], [20, 30]]); },
      hep: c => { c.fillStyle = '#d9a441'; c.fillRect(13, 44, 22, 4); }
    }
  };
  // Yalnız büyük boyda görünen ayrıntılar: kollar, yaka, kemer
  const el = (c, x, y) => daire(c, TEN, x, y, 2.3);
  KISI.bond.ince = c => {
    cok(c, '#2b3350', [[20, 28], [17.5, 30], [22.5, 42], [24, 38]]); cok(c, '#232a44', [[28, 28], [30.5, 30], [25.5, 42], [24, 38]]);
    daire(c, '#3a4468', 24, 46, 0.8); daire(c, '#3a4468', 24, 51, 0.8);
    cizgi(c, '#262d45', 4.2, [16.5, 31], [12.5, 40], [12.3, 48]); cizgi(c, '#181c2c', 4.2, [31.5, 31], [35.5, 40], [35.7, 48]);
    el(c, 12.3, 51); el(c, 35.7, 51);
  };
  KISI.nobetci.ince = c => {
    c.fillStyle = '#6b4a2c'; c.fillRect(12.6, 45, 22.8, 3); c.fillStyle = '#d9b25a'; c.fillRect(22.3, 44.5, 3.4, 4);
    cizgi(c, '#4a7dbf', 4.4, [16.5, 31], [12, 39], [12, 46]); cizgi(c, '#2f588c', 4.4, [31.5, 31], [36, 37], [39, 40]);
    el(c, 12, 49); el(c, 40.5, 40.5);
  };
  KISI.banu.ince = c => {
    cok(c, '#d184a4', [[16, 27], [32, 27], [34, 32], [24, 36], [14, 32]]);
    cizgi(c, '#a24a7b', 4.2, [16.5, 33], [14, 41], [21, 46]); cizgi(c, '#75335a', 4.2, [31.5, 33], [34, 41], [27, 46]);
    el(c, 23, 46.5); el(c, 25.5, 46.5);
    cizgi(c, '#e39ab8', 1, [10, 62], [38, 62]);
  };
  KISI.yoresel = KISI.bond;                  // Bond kılık değiştirmez

  // Yüz çizgileri. Başın ortası 0,0 ve yarıçapı 31 x 37. ifade: 0 sakin, 1 şaşkın, 2 şüpheli (nöbetçi bağırır), 3 üzgün
  const KIL = { bond: '#241a14', yoresel: '#241a14', nobetci: '#2d2018', banu: '#3a2418', belek: '#3a2a20' };
  const yay = (c, renk, kalin, x1, y1, x2, y2, x3, y3) => { c.strokeStyle = renk; c.lineWidth = kalin; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y2, x3, y3); c.stroke(); };
  const yuzCiz = (c, ad, ifade, kirp) => {
    const kil = KIL[ad], bond = kil === KIL.bond, kalin = ad === 'banu' ? 3 : 4.5;
    for (const y of [-1, 1]) {                                             // y: -1 soldaki göz, 1 sağdaki
      const x = 12 * y;
      if (kirp) { yay(c, kil, 2.5, x - 6, -1, x, 2, x + 6, -1); }
      else {
        daire(c, '#fff', x, -1, ifade === 1 ? 7 : 6, [4.6, 7, 3.4, 4.4][ifade]);
        daire(c, ad === 'banu' ? '#4a2c17' : '#2b2b2b', x + (ifade === 2 ? 2.4 : 0), ifade === 3 ? 0.6 : -1, ifade === 1 ? 2.6 : 3.1);
      }
      const ic = [-10, -17, -7, -15][ifade], dis = [bond && y > 0 ? -16 : -10.5, -15, -13, -9][ifade];   // kaşın iç ve dış ucu
      yay(c, kil, kalin, x - 8 * y, ic, x, (ic + dis) / 2 - (ifade === 1 ? 4 : 1.5), x + 8 * y, dis);
    }
    yay(c, 'rgba(130,70,40,.55)', 2.4, 1, 3, 5, 10, 0, 11);                // burun
    const agiz = { nobetci: 26, belek: 27 }[ad] || 21;
    if (ifade === 1 || (ifade === 2 && ad === 'nobetci')) { daire(c, '#5a1f1c', 0, agiz + 2, ifade === 1 ? 5 : 9, ifade === 1 ? 6 : 8); if (ifade === 2) { c.fillStyle = '#fff'; c.fillRect(-6, agiz - 4.5, 12, 3); } }
    else if (ifade === 3) yay(c, '#8d4a35', 3, -9, agiz + 4, 0, agiz - 4, 9, agiz + 4);
    else if (ifade === 2) yay(c, '#8d4a35', 3, -6, agiz + 1, 0, agiz + 1, 8, agiz - 1);
    else if (bond) yay(c, '#8d4a35', 3, -10, agiz, 6, agiz + 5, 14, agiz - 5);
    else yay(c, ad === 'banu' ? '#a03a3a' : '#8d4a35', 3.4, -8, agiz, 0, agiz + 5, 8, agiz);
    if (ad === 'nobetci') cok(c, kil, [[-24, 19], [-17, 12], [0, 9], [17, 12], [24, 19], [14, 21], [0, 17], [-14, 21]]);
    if (ad === 'banu' && ifade === 3) for (const x of [-13, 13]) { cok(c, '#bfe3ff', [[x, 6], [x + 3, 14], [x - 3, 14]]); daire(c, '#bfe3ff', x, 14.5, 3); }
  };

  HK.kisiParca = { KISI, TEN, yuzCiz, cok, daire, cizgi };                   // giriş sinematiği aynı parçalarla çizer (acilis-kisi.js)

  // Konuşma portresi, 160 x 160 ölçüsünde. Baş 80,70'te
  const GOGUS = [[[18, 160], [32, 122], [62, 110], [80, 110], [80, 160]], [[142, 160], [128, 122], [98, 110], [80, 110], [80, 160]]];
  const portreCiz = (c, ad, ifade) => {
    const k = KISI[ad], bond = k === KISI.bond;
    const [acik, koyu] = bond ? ['#2f3857', '#222942'] : [k.govde, k.koyu];
    c.save(); c.beginPath(); c.roundRect(10, 0, 140, 160, [0, 0, 26, 26]); c.clip();
    if (ad === 'banu') cok(c, '#c47a9b', [[40, 60], [120, 60], [124, 128], [36, 128]]);
    cok(c, acik, GOGUS[0]); cok(c, koyu, GOGUS[1]);
    cizgi(c, 'rgba(255,255,255,.16)', 2, [18, 160], [32, 122], [62, 110]);
    if (ad === 'nobetci') { for (const x of [38, 54, 106, 122]) cizgi(c, 'rgba(20,40,75,.45)', 2, [x, 124], [x, 160]); cok(c, '#c9b48a', [[60, 109], [100, 109], [92, 124], [80, 130], [68, 124]]); }
    if (ad === 'belek') { cok(c, '#1f4a44', [[62, 110], [98, 110], [102, 160], [58, 160]]); cok(c, '#d9a441', [[56, 110], [63, 110], [59, 160], [51, 160]]); cok(c, '#d9a441', [[104, 110], [97, 110], [101, 160], [109, 160]]); }
    c.fillStyle = '#c48e63'; c.fillRect(66, 90, 28, 26);
    if (bond) {
      cok(c, '#dfe4ee', [[62, 111], [98, 111], [92, 160], [68, 160]]);
      cok(c, '#3d4870', [[62, 109], [49, 116], [56, 134], [70, 160], [74, 160]]); cok(c, '#333c60', [[98, 109], [111, 116], [104, 134], [90, 160], [86, 160]]);
      cok(c, '#c8322f', [[62, 112], [80, 120], [98, 112], [98, 130], [80, 122], [62, 130]]); cok(c, '#93211f', [[76, 116], [84, 116], [84, 126], [76, 126]]);
      daire(c, '#9aa3ba', 80, 140, 1.8); daire(c, '#9aa3ba', 80, 152, 1.8);
      daire(c, '#d09a6c', 49, 72, 5, 8); daire(c, '#d09a6c', 111, 72, 5, 8);
    }
    daire(c, TEN, 80, 70, 31, 37);
    c.save(); c.beginPath(); c.ellipse(80, 70, 31, 37, 0, 0, 7); c.clip(); c.fillStyle = 'rgba(140,75,40,.13)'; c.fillRect(80, 30, 40, 80); c.restore();
    if (ad === 'belek') cok(c, '#3a2a20', [[49, 72], [58, 88], [80, 84], [102, 88], [111, 72], [108, 100], [94, 122], [80, 130], [66, 122], [52, 100]]);
    c.save(); c.translate(80, 70); yuzCiz(c, ad, ifade, false); c.restore();
    if (ad === 'belek') cok(c, '#2a1d16', [[58, 90], [66, 82], [80, 80], [94, 82], [102, 90], [92, 90], [80, 87], [68, 90]]);
    if (bond) cok(c, '#241a14', [[47, 66], [48, 38], [66, 24], [98, 25], [113, 42], [113, 66], [104, 48], [72, 44]]);
    if (ad === 'nobetci' || ad === 'belek') {
      const [bir, iki, serit] = ad === 'belek' ? ['#a3acb8', '#7d8794', '#d9a441'] : ['#b7c0d0', '#929db2', '#7f8aa0'];
      cok(c, bir, [[45, 58], [50, 34], [80, 8], [80, 58]]); cok(c, iki, [[115, 58], [110, 34], [80, 8], [80, 58]]);
      cok(c, serit, [[43, 48], [117, 48], [117, 58], [43, 58]]);
      for (const x of [52, 66, 80, 94, 108]) daire(c, ad === 'belek' ? '#7a1f1c' : '#d5dbe6', x, 53, 2.4);
      if (ad === 'nobetci') { cok(c, '#8d98ad', [[43, 57], [52, 57], [54, 92], [44, 98]]); cok(c, '#77829a', [[117, 57], [108, 57], [106, 92], [116, 98]]); }
    }
    if (ad === 'banu') {
      cok(c, '#3a2418', [[50, 62], [60, 42], [80, 34], [100, 42], [110, 62], [98, 50], [80, 44], [62, 50]]);
      cok(c, '#e39ab8', [[38, 126], [42, 46], [80, 18], [80, 38], [51, 56], [54, 112]]); cok(c, '#d387a7', [[122, 126], [118, 46], [80, 18], [80, 38], [109, 56], [106, 112]]);
      cok(c, '#e39ab8', [[38, 124], [54, 104], [80, 114], [80, 142], [52, 138]]); cok(c, '#d387a7', [[122, 124], [106, 104], [80, 114], [80, 142], [108, 138]]);
    }
    c.restore();
  };

  // eylem: dur, yuru, sinsi, vur, at, irkil, el. p: hareketin neresinde, 0-1
  const kisiCiz = (c, ad, yon, eylem, p, golge, buyuk, kirp) => {
    const k = KISI[ad], arka = yon === 3, d = Math.sin(p * Math.PI * 2), tepe = Math.sin(p * Math.PI);
    let sol = 0, sag = 0, yukari = 0, egim = 0, boy = 1, kol = null;
    if (eylem === 'dur') yukari = 0.35 + 0.35 * d;
    if (eylem === 'yuru') { sol = Math.max(0, d) * 6; sag = Math.max(0, -d) * 6; yukari = 1.5 * Math.abs(d); egim = 1.6 * d; }
    if (eylem === 'sinsi') { sol = Math.max(0, d) * 4; sag = Math.max(0, -d) * 4; egim = 7; boy = 0.93; }
    if (eylem === 'vur') { egim = 9 * tepe; kol = [[31, 33], [38 + 5 * tepe, 38 - 3 * tepe]]; }
    if (eylem === 'at') { const a = -2.4 + 3 * p; egim = -6 + 14 * p; kol = [[31, 32], [31 + 13 * Math.cos(a), 32 + 13 * Math.sin(a)]]; }
    if (eylem === 'irkil') { yukari = 7 * tepe; egim = -5 * tepe; }
    if (eylem === 'el') { kol = [[31, 32], [38 + 2.5 * d, 17]]; yukari = 0.6 * Math.abs(d); }
    if (golge) daire(c, 'rgba(0,0,0,.35)', 24, 68, 17, 7);
    c.save();
    c.translate(24, 69); c.rotate(egim * Math.PI / 180); c.scale(1, boy); c.translate(-24, -69);
    cok(c, k.koyu, [[14, 50], [24, 50], [23, 69 - sol], [16, 69 - sol]]);
    cok(c, k.koyu, [[24, 50], [34, 50], [32, 69 - sag], [25, 69 - sag]]);
    c.translate(0, -yukari);
    if (k.etek) { cok(c, k.govde, [[16, 28], [32, 28], [39, 65], [9, 65]]); cok(c, k.koyu, [[24, 28], [32, 28], [39, 65], [24, 65]]); }
    else { cok(c, k.govde, [[16, 28], [32, 28], [37, 58], [11, 58]]); cok(c, k.koyu, [[24, 28], [32, 28], [37, 58], [24, 58]]); }
    daire(c, arka ? k.arka : TEN, 24, 19, 9);
    if (!arka && k.on) k.on(c);
    if (buyuk) { c.save(); c.translate(24, 19.5); c.scale(0.27, 0.25); yuzCiz(c, ad, buyuk - 1, kirp); c.restore(); }
    k.bas(c);
    if (k.hep) k.hep(c);
    if (buyuk && k.ince) k.ince(c);
    if (kol) { cizgi(c, k.govde, 5, ...kol); daire(c, TEN, kol[1][0], kol[1][1], 2.8); }
    c.restore();
  };
  // Doku k kat çizilir, k'de bir boyda görünür (hd.js'teki yarila)
  const yarila = (f, k = 2) => {
    f.width /= k; f.height /= k; f.data.sourceSize.w /= k; f.data.sourceSize.h /= k;
    f.halfWidth /= k; f.halfHeight /= k; f.cutWidth /= k; f.cutHeight /= k; f.centerX /= k; f.centerY /= k;
  };
  const tuval = (t, ad, en, boy, k, ciz) => {
    if (t.exists(ad)) t.remove(ad);
    const d = t.createCanvas(ad, en, boy); ciz(d.getContext(), d); d.refresh(); if (k) yarila(d.get(), k);
  };
  // Karenin içinde ayaklar, resmin 0.92 yüksekliğindeki tutma noktasına gelir
  const kare = (c, x, y, ...cizim) => {
    c.save(); c.beginPath(); c.rect(x, y, EN, BOY); c.clip(); c.translate(x, y); c.scale(2, 2); c.translate(24, BOY / 2 * 0.92 - 69.5);
    kisiCiz(c, ...cizim); c.restore();
  };
  const tekKare = (t, doku, ...cizim) => {
    if (t.exists(doku)) t.remove(doku);
    const d = t.createCanvas(doku, EN, BOY); kare(d.getContext(), 0, 0, ...cizim); d.refresh(); yarila(d.get());
  };
  const yap = t => {
    for (const ad of Object.keys(KISI)) {
      if (HK.KARE && HK.KARE[ad]) {
        // animasyon.js'in sayfası: kare adı "yön_sıra", sayfada satır başına 16 kare
        const { N, ...eylemler } = HK.KARE[ad], sayfa = 's-' + ad;
        if (t.exists(sayfa)) t.remove(sayfa);
        const d = t.createCanvas(sayfa, EN * 16, BOY * Math.ceil(N * 4 / 16)), c = d.getContext();
        for (let yon = 0; yon < 4; yon++) for (const [eylem, [ilk, n]] of Object.entries(eylemler)) for (let i = 0; i < n; i++) {
          const sira = yon * N + ilk + i, x = sira % 16 * EN, y = Math.floor(sira / 16) * BOY;
          kare(c, x, y, ad, yon, eylem, i / n, false);
          yarila(d.add(`${yon}_${ilk + i}`, 0, x, y, EN, BOY));
        }
        d.refresh();
      } else for (let yon = 0; yon < 4; yon++) for (let i = 0; i < 9; i++) tekKare(t, `${ad}_${yon}_${i}`, ad, yon, i ? 'yuru' : 'dur', i ? (i - 1) / 8 : 0, true);
      tekKare(t, ad, ad, 0, 'dur', 0, !HK.KARE);
    }
  };
  // Menü, yakalanma ve bitiş ekranındaki büyük kişiler; siluet; portreler
  const buyukler = t => {
    const EN2 = 480, BOY2 = 704, U = 9;
    for (const ad of ['bond', 'yoresel', 'nobetci', 'banu']) {
      const n = HK.KARE && HK.KARE[ad] ? HK.KARE[ad].dur[1] : 0;
      if (n) tuval(t, 'b-' + ad, EN2 * 4, BOY2 * Math.ceil(n / 4), 0, (c, d) => {
        for (let i = 0; i < n; i++) {
          const x = i % 4 * EN2, y = Math.floor(i / 4) * BOY2;
          c.save(); c.translate(x + EN2 / 2 - 24 * U, y + BOY2 * 0.92 - 69 * U); c.scale(U, U);
          kisiCiz(c, ad, 0, 'dur', i / n, false, 1, i === n - 2); c.restore();
          yarila(d.add(String(i), 0, x, y, EN2, BOY2));
        }
      });
      if (t.exists('buyuk_' + ad)) tuval(t, 'buyuk_' + ad, 48 * U, 71 * U, 2, c => { c.scale(U, U); c.translate(0, 1.5); kisiCiz(c, ad, 0, 'dur', 0, false, 1); });
    }
    // Belek ateşin önünde: koyu gövde, kenarında alev ışığı
    if (t.exists('siluet')) tuval(t, 'siluet', 460, 640, 2, c => {
      const sekil = document.createElement('canvas'); sekil.width = 460; sekil.height = 640;
      const g = sekil.getContext('2d'), boya = renk => { g.globalCompositeOperation = 'source-in'; g.fillStyle = renk; g.fillRect(0, 0, 460, 640); };
      g.save(); g.translate(14, 6); g.scale(9, 9); kisiCiz(g, 'belek', 0, 'dur', 0.75, false);
      cizgi(g, '#000', 5, [16, 31], [9, 42], [9, 49]); cizgi(g, '#000', 5, [32, 31], [39, 42], [39, 49]);
      cizgi(g, '#000', 2, [39, 47], [43, 56], [46, 60]); g.restore();
      const isik = g.createLinearGradient(0, 0, 0, 640); isik.addColorStop(0, '#d9762a'); isik.addColorStop(1, '#ffa544'); boya(isik);
      c.save(); c.shadowColor = 'rgba(255,130,40,.9)'; c.shadowBlur = 14; c.drawImage(sekil, 0, 0); c.restore();
      const kor = g.createLinearGradient(0, 0, 0, 640); kor.addColorStop(0, '#120a0a'); kor.addColorStop(1, '#2a1408'); boya(kor);
      c.save(); c.translate(230, 320); c.scale(0.965, 0.985); c.drawImage(sekil, -230, -320); c.restore();
    });
    for (const ad of Object.keys(KISI)) for (let i = 0; i < 4; i++) tuval(t, `yuz-${ad}-${i}`, 560, 560, 3.5, c => { c.scale(3.5, 3.5); portreCiz(c, ad, i); });
    tuval(t, 'portre-belek', 320, 320, 2, c => { c.scale(2, 2); portreCiz(c, 'belek', 0); });
  };
  // Belek Gazi de herkes gibi büyük portreyle konuşur
  const yuz = HK.yuz;
  HK.yuz = satir => satir.kim === 'Belek Gazi' ? `yuz-belek-${satir.yuz || 0}` : yuz(satir);
  const Y = HK.Yukle.prototype, kur = Y.create;
  Y.create = function () { kur.call(this); yap(this.textures); buyukler(this.textures); };
})();
