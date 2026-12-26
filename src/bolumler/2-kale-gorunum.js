// Sahibi: BARAN. 2. bölümün Harput görünümü. Haritaya, nöbetçilere ve hikâyeye dokunmaz; onlar 2-kale-ici.js dosyasında (Hüseyin).
// Taşlar Blender'da üretildi: assets/gorsel/kale ve assets/gorsel/zindan (2 kat boy). Yardımcılar 1-zindan.js'ten gelir.
(function () {
  const Z = HK.BOLUMLER[1], B = HK.BOLUMLER[2], ON = 'kl_';
  const DOSYA = ['sur0', 'sur1', 'alcak_sur0', 'alcak_sur1', 'saray0', 'saray1', 'saray2', 'alcak_saray0', 'ev0', 'ev1', 'ev2', 'evp', 'alcak_ev0', 'avlu0', 'avlu1', 'avlu2', 'avlu3',
    'oda0', 'oda1', 'yar_x0', 'yar_x1', 'yar_y0', 'yar_y1', 'yar_k', 'kapi_x', 'kapi_x_acik', 'sutun', 'direk', 'log', 'burc', 'burc_on'];
  document.addEventListener('DOMContentLoaded', () => DOSYA.forEach(ad => { HK.DOSYALAR[ON + ad] = `./assets/gorsel/kale/${ad}.png`; }));

  const YAR = 369;                                  // uçurum görselinde kare ortasının altında kalan piksel
  const giydir = (r, ad, alt = 48) => { r.setTexture((DOSYA.includes(ad) ? ON : 'zn_') + ad); return r.setScale(0.5).setOrigin(0.5, 1 - alt / r.height); };
  const odada = (x, y) => x >= 1 && x <= 10 && y >= 3 && y <= 7;           // Belek Gazi'nin odası, kapı eşiği dahil
  const gecitte = (x, y) => x >= 1 && x <= 3 && y >= 9 && y <= 13;         // gizli geçit
  const evde = (x, y) => x >= 12 && x <= 15 && y >= 9 && y <= 12;          // avludaki Harput evi
  const DIREK = [[13, 13], [10, 9], [8, 12], [19, 9]];                     // bunlar ahşap direk, diğer gölgeler taş sütun
  const PENCERE = [[13, 12], [15, 11]];
  // yuz: 'x' sağa bakan yüz, 'y' sola bakan yüz
  const MESALE = [[10, 3, 'x'], [10, 7, 'x'], [15, 10, 'x'], [6, 8, 'y'], [0, 15, 'x']];

  const cins = (h, x, y) => {
    if (x === 0 || y === 0 || x === h.en - 1 || y === h.boy - 1) return 'sur';
    if (evde(x, y)) return 'ev';
    if ((y === 2 || y === 8 || y === 1) && x <= 10 || x === 10 && y <= 8) return 'saray';
    return 'moloz';
  };
  const tasGiydir = (h, k) => {
    const { x, y, r } = k, ad = r.texture.key, n = (x * 7 + y * 13 + x * y) % 12;
    if (/hali/.test(ad)) return r;                                           // odanın kilimi kalır
    if (r.depth < -500) return odada(x, y) ? giydir(r, 'oda' + n % 2, 50) : gecitte(x, y) ? giydir(r, 'zemin' + n % 4, 50) : giydir(r, 'avlu' + n % 4, 50);
    if (/sutun/.test(ad)) return giydir(r, DIREK.some(([a, b]) => a === x && b === y) ? 'direk' : 'sutun');
    if (/sut/.test(ad)) return giydir(r, 'sut0');
    if (/kapi/.test(ad)) return giydir(r, 'kapi_x');
    const c = cins(h, x, y), alcak = /lcak/.test(ad);
    if (c === 'moloz') return giydir(r, alcak ? 'alcak_moloz' + n % 2 : 'moloz' + n % 4);
    if (alcak) return giydir(r, 'alcak_' + c + (c === 'sur' ? n % 2 : 0));
    if (c === 'ev') return giydir(r, PENCERE.some(([a, b]) => a === x && b === y) ? 'evp' : 'ev' + n % 3);
    return giydir(r, c === 'sur' ? 'sur' + n % 2 : 'saray' + n % 3);
  };

  B.kur = oyun => {
    const h = oyun.harita, { x: kx, y: ky } = h.kapiYeri, ciz = h.ciz;
    const koy = (ad, x, y, derinlik, alt) => { const e = HK.ekrana(x, y); return giydir(oyun.add.image(e.x, e.y, 'zemin').setDepth(derinlik), ad, alt); };
    h.resimler.forEach(k => tasGiydir(h, k));
    for (const d of h.dekorlar || []) if (/kapi/.test(d.r.texture.key)) giydir(d.r, 'kapi_x');     // odanın kapalı kapısı
    h.ciz = (x, y) => {
      const n = h.resimler.length; ciz.call(h, x, y);
      h.resimler.slice(n).forEach(k => tasGiydir(h, k));
      if (x === kx && y === ky && h.al(x, y) !== 'K') h.resimler.push({ x, y, r: koy('kapi_x_acik', x + 0.5, y + 0.5, x + y + 1.3) });
    };

    // Kale kayalığın üstünde: ön kenarlardan aşağı sur ayağı ve uçurum iner
    const ek = [], X = h.en - 1, Y = h.boy - 1;
    const as = (ad, x, y, derinlik, alt, kis = 1) => ek.push({ x, y, kis, r: koy(ad, x, y, derinlik, alt) });
    for (let x = 0; x < X; x++) as('yar_y' + x % 2, x + 0.5, Y + 0.5, x + Y + 0.98, YAR, 0.9);
    for (let y = 0; y < Y; y++) as('yar_x' + y % 2, X + 0.5, y + 0.5, X + y + 0.98, YAR, 0.9);
    as('yar_k', X + 0.5, Y + 0.5, X + Y + 0.98, YAR, 0.9);
    // Köşe burçları
    as('burc', 0.6, 0.6, 1.4, 100); as('burc', X + 0.4, 0.4, X + 1.6, 100); as('burc_on', 0.4, Y + 0.6, Y + 1.7, 417);
    // Evin damındaki loğ taşı: toprak damı sıkıştırmaya yarar
    const dam = HK.ekrana(13.6, 10.6);
    ek.push({ x: 14.5, y: 12.5, kis: 1, r: giydir(oyun.add.image(dam.x, dam.y - 66, 'zemin').setDepth(28.5), 'log') });
    as('gulle', 22.45, 13.4, 35.6, 48); as('testi', 11.45, 13.4, 24.6, 48); as('testi', 21.3, 1.3, 22.4, 48);

    const isiklar = MESALE.map(([x, y, yuz]) => {
      as('mesale_' + yuz, x + 0.5, y + 0.5, x + y + 1.003);
      const m = { x: x + 0.5 + (yuz === 'x' ? 0.66 : 0), y: y + 0.5 + (yuz === 'y' ? 0.66 : 0) }, e = HK.ekrana(m.x, m.y);
      Z.alev(oyun, e.x, e.y - 59, x + y + 1.01);
      return m;
    });
    // Arka surdaki meşaleler HK.hava'dan gelir, burada yalnız ışıkları var
    for (let x = 2; x < X; x++) if (x % 5 === 2 && h.al(x, 0) === '#' && h.al(x, 1) === '.') isiklar.push({ x: x + 0.5, y: 1.05 });

    // Meşale çevresi ve oda sıcak, avlu ay ışığında
    const AY = [1.00, 0.95, 0.90], YARICAP = 2.8, guc = (x, y) => {
      let en = 0;
      for (const m of isiklar) { const u = Math.hypot(x - m.x, y - m.y); if (u < YARICAP && h.gorusAcik(m, { x, y })) en = Math.max(en, 1 - u / YARICAP); }
      return en;
    };
    let kareGuc = new Map(), duvarGuc = new Map(), acik = -1;
    const oku = (m, ad, f) => { let g = m.get(ad); if (g === undefined) m.set(ad, g = f()); return g; };
    const aydinlik = h.aydinlik, isikVer = h.isikVer;
    h.aydinlik = (x, y) => Math.max(aydinlik.call(h, x, y), 0.8 * oku(kareGuc, Math.floor(x) * 100 + Math.floor(y), () => guc(Math.floor(x) + 0.5, Math.floor(y) + 0.5)));
    h.isikVer = () => {
      // Gizli bir yer açılınca ışığın geçtiği yerler değişir
      if (acik !== h.bulundu.size) { acik = h.bulundu.size; kareGuc = new Map(); duvarGuc = new Map(); }
      isikVer.call(h);
      const t = 0.93 + 0.07 * Math.sin(oyun.time.now / 90) * Math.sin(oyun.time.now / 37), ton = oyun.saat.evre().ton;
      const boya = (r, l, g) => {
        const w = Math.min(1, g * 1.6);                      // uzaklaştıkça yumuşak söner
        const c = [1.12, 0.84, 0.52].map((s, i) => Math.min(255, Math.round(255 * (l * (ton[i] * 0.55 + AY[i] * 0.45) * (1 - w) + s * Math.max(l, Math.min(1, g * 1.25) * t) * w))));
        r.setTint((c[0] << 16) | (c[1] << 8) | c[2]);
      };
      for (const k of h.resimler) {
        if (k.sut) continue;
        const l = h.aydinlik(k.x + 0.5, k.y + 0.5), oda = odada(k.x, k.y) || (k.y === 2 && k.x <= 9) || (k.x === 0 && k.y > 2 && k.y < 8) ? 0.28 * l : 0;
        boya(k.r, l, Math.max(oda, oku(duvarGuc, k.x * 100 + k.y, () => Z.duvarGucu(h, k, guc))));
      }
      for (const k of ek) { if (k.g === undefined) k.g = guc(k.x, k.y); boya(k.r, h.aydinlik(k.x, k.y) * k.kis, k.g); }
    };
  };
})();
