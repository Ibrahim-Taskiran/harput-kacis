// Sahibi: BARAN. Giriş ve final sinematiğindeki kişiler. Beden, baş, yüz ve renkler oyunun kendi çizimidir (karakter.js, HK.kisiParca);
// burada yalnız oyunda olmayan duruşlar eklenir: tırmanma, el kaldırma, çömelme, mızrak indirme.
// Ölçü karakter.js ile aynı: ortası x = 24, ayaklar y = 69. Kişi hep sağa bakar çizilir, sol yön aynalanır.
(function () {
  const U = 6, EN = 124, BOY = 100, X0 = 38, Y0 = 23;      // tuval birimi; ayakların tuvaldeki yeri (62, 92)
  const KOL = { bond: ['#262d45', '#181c2c', 4.2], nobetci: ['#4a7dbf', '#2f588c', 4.4], belek: ['#7d2632', '#50141d', 4.4], banu: ['#a24a7b', '#75335a', 4.2] };
  // Omuzdan ele iki parça; dirsek dışa kırılır
  const uzuv = (cizgi, c, renk, kalin, a, b, boy, kiv) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0.01, Math.hypot(dx, dy)), k = Math.sqrt(Math.max(0, boy * boy - u * u / 4)) * kiv;
    cizgi(c, renk, kalin, a, [(a[0] + b[0]) / 2 - dy / u * k, (a[1] + b[1]) / 2 + dx / u * k], b);
  };
  // P: arka, yol (yürünen kare), yuruyor, comel 0-1, sol/sag (el yeri), ayak [[x,y],[x,y]], ifade, goz (kapalı), mesale 0-1, mizrak (radyan), golge, t
  const ciz = (c, ad, P) => {
    const { KISI, TEN, yuzCiz, cok, daire, cizgi } = HK.kisiParca, k = KISI[ad], [kolSol, kolSag, kalin] = KOL[ad];
    const d = P.yuruyor ? Math.sin(P.yol * 5 / 8 * Math.PI * 2) : 0, yukari = P.yuruyor ? 1.5 * Math.abs(d) : 0.35 + 0.35 * Math.sin(P.t / 420);
    c.setTransform(U, 0, 0, U, 0, 0); c.clearRect(0, 0, EN, BOY); c.translate(X0, Y0);
    if (P.golge !== false) daire(c, 'rgba(0,0,0,.35)', 24, 68, 17, 7);
    c.save();
    c.translate(24, 69); c.rotate(1.6 * d * Math.PI / 180); c.scale(1, 1 - 0.2 * (P.comel || 0)); c.translate(-24, -69);
    if (P.ayak) P.ayak.forEach((a, i) => uzuv(cizgi, c, k.koyu, 7, [i ? 28 : 20, 53], a, 7.6, i ? -1 : 1));
    else {
      const sol = Math.max(0, d) * 6, sag = Math.max(0, -d) * 6;
      cok(c, k.koyu, [[14, 50], [24, 50], [23, 69 - sol], [16, 69 - sol]]); cok(c, k.koyu, [[24, 50], [34, 50], [32, 69 - sag], [25, 69 - sag]]);
    }
    c.translate(0, -yukari);
    const mesaleli = P.mesale !== undefined;
    const el = [P.sol || (ad === 'banu' ? [22.8, 46.5] : mesaleli ? [10.5, 39] : [12.3, 50 + d]), P.sag || (ad === 'banu' ? [25.6, 46.5] : ad === 'nobetci' ? [40.5, 40.5] : [35.7, 50 - d])];
    const kollar = () => el.forEach(([x, y], i) => {
      const yan = i ? 1 : -1;
      uzuv(cizgi, c, i ? kolSag : kolSol, kalin, [24 + yan * 7.5, 31], [x, y], 9.8, yan * (y < 28 ? 1 : -1) * (P.arka && y < 28 ? -1 : 1));
      daire(c, TEN, x, y, 2.4);
    });
    if (P.arka) kollar();
    if (k.etek) { cok(c, k.govde, [[16, 28], [32, 28], [39, 65], [9, 65]]); cok(c, k.koyu, [[24, 28], [32, 28], [39, 65], [24, 65]]); }
    else { cok(c, k.govde, [[16, 28], [32, 28], [37, 58], [11, 58]]); cok(c, k.koyu, [[24, 28], [32, 28], [37, 58], [24, 58]]); }
    daire(c, P.arka ? k.arka : TEN, 24, 19, 9);
    if (!P.arka) {
      if (k.on) k.on(c);
      c.save(); c.translate(24, 19.5); c.scale(0.27, 0.25); 
      if (P.ifade === 2) {
        // Sinirli: çatık kalın kaşlar, kapalı ağız (oyunun 2. ifadesinde nöbetçi bağırır)
        yuzCiz(c, 'belek', 2, P.goz);
        for (const y of [-1, 1]) cizgi(c, '#2d2018', 6, [y * 4, -5], [y * 21, -15]);
        if (ad === 'nobetci') cok(c, '#2d2018', [[-24, 22], [-17, 13], [0, 9], [17, 13], [24, 22], [14, 21], [0, 17], [-14, 21]]);
      } else yuzCiz(c, ad, P.ifade || 0, P.goz);
      c.restore();
    }
    k.bas(c);
    if (ad === 'belek') k.hep(c);
    if (ad === 'nobetci') {
      c.fillStyle = '#6b4a2c'; c.fillRect(12.6, 45, 22.8, 3);
      if (!P.arka) { c.fillStyle = '#d9b25a'; c.fillRect(22.3, 44.5, 3.4, 4); }
      c.save(); c.translate(40.5, 40.5); c.rotate(P.mizrak || 0); c.translate(-40.5, -40.5); k.hep(c); c.restore();
    }
    if (!P.arka) kollar();
    if (mesaleli) {
      // Oyundaki meşalenin aynı iki halkası, elde kısa bir sapla
      const [x, y] = el[0], t = P.mesale * (1 + 0.12 * Math.sin(P.t / 70));
      cizgi(c, '#5e3a1f', 2.4, [x, y + 5], [x, y - 11]); daire(c, TEN, x, y, 2.4);
      if (t > 0.02) { daire(c, '#ff8a2a', x, y - 14, 6 * t); daire(c, '#ffe08a', x, y - 13, 3.5 * t); }
    }
    c.restore();
  };
  let sira = 0;
  HK.sinemaKisi = (sahne, ad) => {
    const doku = 'sinema-' + sira++, t = sahne.textures.createCanvas(doku, EN * U, BOY * U), c = t.getContext();
    const resim = sahne.add.image(0, 0, doku).setOrigin(0.5, (Y0 + 69) / BOY).setScale(1 / U);
    resim.once('destroy', () => sahne.textures.remove(doku));
    return { resim, ciz: P => { ciz(c, ad, P); t.refresh(); } };
  };
})();
