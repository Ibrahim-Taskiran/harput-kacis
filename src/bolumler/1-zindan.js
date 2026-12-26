// Sahibi: BARAN. Harita işaretleri src/harita.js dosyasının başında.
// Solda tutsak hücreleri, ortada sorgu odası, üstte koridor, sağ üstte anahtar odası, altta çıkış.
// İlk iş: hücrenin önündeki nöbetçiyi parmaklıktan bayılt, belindeki hücre anahtarını al, kapıyı aç.
// P: parmaklık. Arkası görünür, geçilmez. hucre: Bond'un kapısı, anahtarla açılır.
// İki yol var: üst koridor (2. nöbetçi) ya da sorgu odasının altındaki dar geçit (4. nöbetçi).
// Görünüm: Harput'un gerçek zindanı kayaya oyulmuş eski bir sarnıçtır. Taşlar Blender'da üretildi (assets/gorsel/zindan, 2 kat boy).
HK.ZINDAN = ['moloz0', 'moloz1', 'moloz2', 'moloz3', 'kaya0', 'kaya1', 'kaya2', 'kaya3', 'kesme0', 'kesme1', 'sut0', 'alcak_moloz0', 'alcak_moloz1',
  'alcak_kaya0', 'alcak_kaya1', 'alcak_kesme0', 'zemin0', 'zemin1', 'zemin2', 'zemin3', 'saman0', 'saman1', 'sutun', 'kapi', 'kapi_acik', 'parmaklik',
  'kutle0', 'kutle1', 'kutle2', 'onkutle0', 'onkutle1', 'testi', 'gulle', 'zincir_x', 'zincir_y', 'mesale_x', 'mesale_y'];
// gorsel.js bu dosyadan sonra yüklenir; liste, oyun açılmadan hemen önce eklenir
document.addEventListener('DOMContentLoaded', () => HK.ZINDAN.forEach(ad => { HK.DOSYALAR['zn_' + ad] = `./assets/gorsel/zindan/${ad}.png`; }));

HK.BOLUMLER[1] = {
  ad: 'Zindan',
  ipucu: 'Nöbetçinin arkası dönük. Shift ile sessizce yaklaş, E ile bayılt.',
  ipucu2: 'F: orcik ye, etrafı ve gizli taşları gör. Q: taş at, nöbetçiyi sese çek.',
  harita: [
    '             ######      ',
    '             #....#      ',
    '             #....#      ',
    '       ########O#########',
    '       #...........#....#',
    '########...........O..A.#',
    '#...#........####..#....#',
    '#...P...##.S#...#..######',
    '#####...SD..#.D.#.......#',
    '#...#.....M.....#.......#',
    '#.B.P...#...#...####....#',
    '#####...##.##...O..#....#',
    '#...#.........D.#..#D...#',
    '#...P..D.##O##..####....#',
    '#####....#...#..........#',
    '#...#....#...#..........#',
    '##############..........#',
    '             #.D........#',
    '             #####K######'
  ],
  // yol: [x, y] kareleri arasında gidip gelir. Tek nokta verilirse durur, bak: derece (0 = +x yönü, 90 = +y yönü)
  hucre: [4, 10],
  nobetciler: [
    { yol: [[4.6, 10]], bak: 0 },             // 1: hücrenin parmaklığına yaslanmış, sırtı dönük
    { yol: [[16, 4], [10, 4]] },              // 2: üst koridor
    { yol: [[17, 9], [22, 9]] },              // 3: anahtar odasının altı
    { yol: [[21, 17], [21, 14]] }             // 4: çıkış kapısı
  ],
  baslangicKonusmasi: [
    { kim: 'Bond', metin: 'Adım Bond. Urfa Bond.' },
    { kim: 'Nöbetçi', metin: 'İyi. Çorban soğuyor.' },
    { kim: 'Bond', metin: 'Bu kalenin bazı duvarları neden beyaz?' },
    { kim: 'Nöbetçi', metin: 'Kuraklıkta su bulamamış, bu kalenin harcına süt katmışlar. Ak taşlar ondan ak.' },
    { kim: 'Bond', metin: 'Sütlü duvar. Demek bazılarının arkası boş... Hücrenin anahtarı da belinde.' }
  ],
  mektup: [
    { kim: 'Belge', metin: 'Nöbet defteri: "Kapıdaki nöbetçi sese dayanamaz, gider bakar."' },
    { kim: 'Bond', metin: 'Bende de taş var.' }
  ],

  // yuz: 'x' sağa bakan yüz, 'y' sola bakan yüz. Karenin duvarına asılır.
  mesaleler: [[6, 5, 'y'], [11, 3, 'y'], [18, 3, 'y'], [16, 9, 'x'], [13, 15, 'x']],
  zincirler: [[0, 9, 'x'], [2, 5, 'y'], [0, 12, 'x']],
  esyalar: [['testi', 1.3, 9.3], ['testi', 1.35, 6.4], ['testi', 1.3, 12.35], ['gulle', 23.4, 4.6], ['testi', 23.5, 6.4], ['gulle', 17.5, 11.5], ['testi', 12.4, 14.4], ['gulle', 10.5, 14.6], ['testi', 14.5, 1.5]],
  samanli: [[2, 6], [1, 9], [1, 10], [2, 12], [1, 13], [2, 15]],
  // Hücrelerin kameraya bakan duvarları alçaktır ki Bond ve tutsaklar görünsün
  alcaklar: [[1, 8], [2, 8], [3, 8], [1, 11], [2, 11], [3, 11], [4, 11], [1, 14], [2, 14], [3, 14]],

  // Tutsaklar: x, y durduğu kare; demir parmaklık karesi. E ile konuşulur.
  tutsaklar: [
    {
      ad: 'LD', x: 3, y: 6, demir: [4, 7], giysi: 0x5a5f73, koyu: 0x3f4356, sac: 0xb9bdc9, sakal: true,
      ilk: [
        { kim: 'LD', metin: 'Yavaş yürü, taşlar dinler. Anahtar sağ üstteki odada.' },
        { kim: 'Bond', metin: 'Nereden biliyorsun?' },
        { kim: 'LD', metin: 'Yirmi yıldır aynı anahtar, aynı nöbetçi, aynı çorba.' }
      ],
      sonra: [{ kim: 'LD', metin: 'Sağ üstteki oda. Orcik ye, duvarındaki ak taşı görürsün.' }],
      is(oyun) { HK.BOLUMLER[1].anahtariGoster(oyun); }
    },
    {
      ad: 'K1', x: 3, y: 12, demir: [4, 13], giysi: 0x6b4a35, koyu: 0x4a3224, sac: 0x1d1612,
      ilk: [
        { kim: 'K1', metin: 'Ben bağırınca salondaki nöbetçiler bana koşar. Sen kaç.' },
        { kim: 'Bond', metin: 'Sesin o kadar güzel mi?' },
        { kim: 'K1', metin: 'Yok. Susturmaya koşarlar.' }
      ],
      sonra: [{ kim: 'K1', metin: 'Bir daha mı? Hazırlan.' }],
      bekleme: 30,                            // yeniden bağırabilmesi için geçen süre, sn
      is(oyun, t) { HK.BOLUMLER[1].bagir(oyun, t); }
    }
  ],

  // Sahne kurulunca harita.js çağırır
  kur(oyun) {
    this.dokular(oyun);
    this.gorunumKur(oyun);
    this.parmaklikKur(oyun);
    this.hucreKur(oyun);
    const yazi = oyun.add.text(0, 0, 'E  Konuş', { fontFamily: 'sans-serif', fontSize: 15, fontStyle: 'bold', color: '#1a1320', backgroundColor: '#ffd45e', padding: { x: 7, y: 3 } }).setOrigin(0.5).setDepth(9550).setVisible(false);
    const kisiler = this.tutsaklar.map(t => {
      const [dx, dy] = t.demir, e = HK.ekrana(t.x + 0.5, t.y + 0.5);
      const resim = oyun.add.image(e.x, e.y, 'tutsak-' + t.ad).setOrigin(0.5, 0.92).setDepth(t.x + t.y + 1);
      return { t, resim, onu: { x: dx + 0.5, y: dy + 0.5 }, konustu: false, bekle: 0 };
    });
    const yakin = () => kisiler.find(k => HK.uzaklik(k.onu, oyun.bond) < 1.5);
    const guncelle = (_, ms) => {
      if (!oyun.durdu) kisiler.forEach(k => { k.bekle = Math.max(0, k.bekle - ms / 1000); });
      kisiler.forEach((k, i) => {
        k.resim.setAlpha(oyun.harita.aydinlik(k.t.x + 0.5, k.t.y + 0.5) > 0.3 ? 1 : 0).setScale(1, 1 + 0.015 * Math.sin(oyun.time.now / 420 + i * 2));
      });
      const k = yakin();
      yazi.setVisible(!!k && !oyun.durdu && !oyun.harput.bayilt.visible);
      if (k) yazi.setPosition(k.resim.x, k.resim.y - 84);
    };
    oyun.events.on('update', guncelle);
    oyun.events.once('shutdown', () => oyun.events.off('update', guncelle));
    oyun.input.keyboard.on('keydown-E', () => {
      const k = yakin();
      if (!k || oyun.durdu || oyun.bitti || oyun.nobetciler.some(n => n.bayildi === false && n.durum === 'baygin')) return;
      if (k.bekle > 0) return oyun.yazi(`${k.t.ad} soluklanıyor. ${Math.ceil(k.bekle)} sn sonra gel.`);
      const satir = k.konustu ? k.t.sonra : k.t.ilk;
      k.konustu = true;
      HK.konusma(oyun, satir, () => { k.bekle = k.t.bekleme || 0; k.t.is(oyun, k.t); });
    });
  },
  // ---------- Görünüm ----------
  // ad: HK.ZINDAN'daki görsel. alt: kare ortasının altında kalan piksel (2 kat boyda)
  giydir(r, ad, alt = 48) { r.setTexture('zn_' + ad); r.setScale(0.5).setOrigin(0.5, 1 - alt / r.height); return r; },
  duvarBul(h, x, y) { return h.resimler.find(k => k.x === x && k.y === y && k.r.depth > 0); },
  // Duvarın cinsi: dışı kaya, orta oda ve çıkış kesme taş, gerisi moloz
  cins(h, x, y) {
    if ((x >= 8 && x <= 12 && y >= 7 && y <= 11) || (y === 18 && x >= 16 && x <= 20)) return 'kesme';
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (h.al(x + i, y + j) === ' ') return 'kaya';
    return 'moloz';
  },
  tasGiydir(h, { x, y, r }) {
    const ad = r.texture.key, n = (x * 7 + y * 13 + x * y) % 12;
    if (r.depth < -500) {
      if (this.samanli.some(([a, b]) => a === x && b === y)) return this.giydir(r, 'saman' + n % 2, 50);
      return this.giydir(r, 'zemin' + n % 4, 50);
    }
    if (/sutun/.test(ad)) return this.giydir(r, 'sutun');
    if (/sut/.test(ad)) return this.giydir(r, 'sut0');
    if (/kapi/.test(ad)) return this.giydir(r, 'kapi');
    const c = this.cins(h, x, y), alcak = /lcak/.test(ad) || this.alcaklar.some(([a, b]) => a === x && b === y);
    return this.giydir(r, alcak ? 'alcak_' + c + (c === 'kesme' ? 0 : n % 2) : c + (c === 'kesme' ? n % 2 : n % 4));
  },
  gorunumKur(oyun) {
    const h = oyun.harita, [kx, ky] = [h.kapiYeri.x, h.kapiYeri.y], ciz = h.ciz;
    h.resimler.forEach(k => this.tasGiydir(h, k));
    h.ciz = (x, y) => {
      const n = h.resimler.length; ciz.call(h, x, y);
      h.resimler.slice(n).forEach(k => this.tasGiydir(h, k));
      // Açılan çıkış kapısının kemeri yerinde kalır
      if (x === kx && y === ky && h.al(x, y) !== 'K') { const e = HK.ekrana(x + 0.5, y + 0.5); h.resimler.push({ x, y, r: this.giydir(oyun.add.image(e.x, e.y, 'zemin').setDepth(x + y + 1.3), 'kapi_acik') }); }
    };
    const koy = (ad, x, y, derinlik, alt) => { const e = HK.ekrana(x, y); return this.giydir(oyun.add.image(e.x, e.y, 'zemin').setDepth(derinlik), ad, alt); };

    // Zindanı saran kaya kütlesi: arkada yüksek, önde alçak, uzaklaştıkça karanlığa karışır
    for (let y = -4; y < h.boy + 4; y++) for (let x = -4; x < h.en + 4; x++) {
      if (h.al(x, y) !== ' ') continue;
      let uzak = 9, onde = false;
      for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (h.al(x + i, y + j) !== ' ') {
        uzak = Math.min(uzak, Math.max(Math.abs(i), Math.abs(j)));
        if (i <= 0 && j <= 0 && i >= -2 && j >= -2) onde = true;
      }
      if (uzak > 4) continue;
      const n = Math.abs(x * 5 + y * 11 + x * y), r = koy(onde ? 'onkutle' + n % 2 : 'kutle' + n % 3, x + 0.5, y + 0.5, x + y + 1);
      h.resimler.push({ x, y, r, kis: [1, 0.8, 0.5, 0.27, 0.1][uzak] });
    }
    // Duvara asılanlar ve eşyalar. Harita yeniden çizilince silinmesin diye ayrı listede durur
    const ek = [];
    for (const [x, y, yuz] of this.zincirler) ek.push({ x: x + 0.5, y: y + 0.5, r: koy('zincir_' + yuz, x + 0.5, y + 0.5, x + y + 1.002) });
    for (const [ad, x, y] of this.esyalar) ek.push({ x, y, r: koy(ad, x, y, x + y - 0.2) });
    const isiklar = this.mesaleler.map(([x, y, yuz]) => {
      ek.push({ x: x + 0.5, y: y + 0.5, r: koy('mesale_' + yuz, x + 0.5, y + 0.5, x + y + 1.003) });
      const m = { x: x + 0.5 + (yuz === 'x' ? 0.66 : 0), y: y + 0.5 + (yuz === 'y' ? 0.66 : 0) }, e = HK.ekrana(m.x, m.y);
      this.alev(oyun, e.x, e.y - 59, x + y + 1.01);
      return m;
    });
    // Meşalenin çevresi sıcak ve aydınlık
    const SICAK = [1.12, 0.97, 0.78], YARICAP = 2.7, guc = (x, y) => {
      let en = 0;
      for (const m of isiklar) { const u = Math.hypot(x - m.x, y - m.y); if (u < YARICAP && h.gorusAcik(m, { x, y })) en = Math.max(en, 1 - u / YARICAP); }
      return en;
    };
    // Meşaleler yerinde durduğu için güçleri bir kez hesaplanır
    const kareGuc = new Map(), duvarGuc = new Map();
    const oku = (m, ad, f) => { let g = m.get(ad); if (g === undefined) m.set(ad, g = f()); return g; };
    const gucu = k => oku(duvarGuc, k.x * 100 + k.y, () => this.duvarGucu(h, k, guc));
    ek.forEach(k => { k.g = guc(k.x, k.y); });
    const aydinlik = h.aydinlik, isikVer = h.isikVer;
    h.aydinlik = (x, y) => Math.max(aydinlik.call(h, x, y), 0.85 * oku(kareGuc, Math.floor(x) * 100 + Math.floor(y), () => guc(Math.floor(x) + 0.5, Math.floor(y) + 0.5)));
    h.isikVer = () => {
      isikVer.call(h);
      const t = 0.93 + 0.07 * Math.sin(oyun.time.now / 90) * Math.sin(oyun.time.now / 37), ton = oyun.saat.evre().ton;
      const boya = (r, l, g) => {
        // Taşın bal rengi gecede de seçilsin: evrenin tonu yarı yarıya uygulanır
        const c = [1.12, 0.84, 0.52].map((s, i) => Math.min(255, Math.round(255 * (l * (ton[i] * 0.45 + SICAK[i] * 0.55) * (1 - g) + s * Math.max(l, g * t) * g))));
        r.setTint((c[0] << 16) | (c[1] << 8) | c[2]);
      };
      for (const k of h.resimler) if (!k.sut) boya(k.r, h.aydinlik(k.x + 0.5, k.y + 0.5) * (k.kis || 1), k.kis ? 0 : gucu(k));
      for (const k of ek) boya(k.r, h.aydinlik(k.x, k.y), k.g);
    };
  },
  // Duvarın ışığı, baktığı komşu kareden gelir (duvarın içinden görüş açık sayılmaz)
  duvarGucu(h, k, guc) {
    if (!h.engel(k.x + 0.5, k.y + 0.5)) return guc(k.x + 0.5, k.y + 0.5);
    return Math.max(...[[1.02, 0.5], [0.5, 1.02], [1.02, 1.02]].map(([a, b]) => h.engel(k.x + a, k.y + b) ? 0 : guc(k.x + a, k.y + b)));
  },
  alev(oyun, x, y, derinlik) {
    if (HK.alev) return HK.alev(oyun, x, y, 0.5, derinlik);
    const ADD = Phaser.BlendModes.ADD, hale = oyun.add.image(x, y, 'isik').setBlendMode(ADD).setScale(0.45, 0.9).setAlpha(0.8).setDepth(derinlik);
    const dis = oyun.add.ellipse(x, y - 3, 8, 14, 0xff8a2a).setDepth(derinlik + 0.01), ic = oyun.add.ellipse(x, y - 1, 4, 8, 0xffe9a0).setDepth(derinlik + 0.02);
    oyun.tweens.add({ targets: [dis, ic], scaleY: 1.35, scaleX: 0.85, y: '-=2', duration: 130 + (x & 63), yoyo: true, repeat: -1 });
    oyun.tweens.add({ targets: hale, alpha: 0.55, duration: 210 + (x & 63), yoyo: true, repeat: -1 });
  },

  parmaklikKur(oyun) {
    const h = oyun.harita, [kx, ky] = this.hucre;
    for (const { x, y } of h.bul('P')) {
      const e = HK.ekrana(x + 0.5, y + 0.5);
      h.resimler.push({ x, y, r: this.giydir(oyun.add.image(e.x, e.y, 'zemin').setDepth(x + y + 1), 'parmaklik') });
    }
    // Kapının yanındaki duvar da parmaklık görünür, hücrenin önü açılır
    this.giydir(this.duvarBul(h, kx, ky - 1).r, 'parmaklik');
    // Tutsakların parmaklığından kimse geçemez, bakamaz
    const demir = new Set(this.tutsaklar.map(t => t.demir + '')), engel = Object.getPrototypeOf(h).engel;
    h.engel = (x, y) => demir.has(Math.floor(x) + ',' + Math.floor(y)) || engel.call(h, x, y);
  },
  // Bond'un hücresi: nöbetçiyi bayılt, düşen anahtarı al, parmaklığı aç
  hucreKur(oyun) {
    const h = oyun.harita, b = oyun.bond, n = oyun.nobetciler[0], kapi = { x: this.hucre[0], y: this.hucre[1] };
    const orta = { x: kapi.x + 0.5, y: kapi.y + 0.5 }, yeri = n.yol[0].x, kanat = this.duvarBul(h, kapi.x, kapi.y);

    let kapali = true, durum = 'belde';                    // belde | yerde | sende
    // Kapalıyken: Bond parmaklığa kadar gelir, nöbetçi içinden geçemez, hücredeki mahkûmu görmek suç sayılmaz
    const bosMu = b.bosMu, engel = h.engel;
    b.bosMu = (x, y, r = 0.24) => bosMu.call(b, x, y, r) && !(kapali && x + r > kapi.x + 0.45);
    h.engel = (x, y) => (kapali && x === kapi.x && y === kapi.y) || engel.call(h, x, y);
    for (const k of oyun.nobetciler) { const gorur = k.gorur; k.gorur = kisi => !kapali && gorur.call(k, kisi); }

    const anahtar = oyun.add.image(0, 0, 'anahtar').setScale(0.6).setTint(0xcfd8ea);
    const yazi = oyun.add.text(0, 0, '', { fontFamily: 'sans-serif', fontSize: 15, fontStyle: 'bold', color: '#1a1320', backgroundColor: '#ffd45e', padding: { x: 7, y: 3 } }).setOrigin(0.5).setDepth(9560);
    const yakin = () => kapali && HK.uzaklik(orta, b) < 1.5;
    const sirtiDonuk = () => n.durum !== 'baygin' && Math.abs(Phaser.Math.Angle.Wrap(n.aci)) < Math.PI * 0.4;
    const is = () => !yakin() ? '' : durum === 'belde' ? (sirtiDonuk() ? 'E  Bayılt' : '') : durum === 'yerde' ? 'E  Anahtarı al' : 'E  Kapıyı aç';
    let uyardi = false;
    const guncelle = (_, ms) => {
      if (!kapali) return;
      const e = HK.ekrana(n.x, n.y);
      if (durum === 'belde') {
        anahtar.setPosition(e.x + 9, e.y - 26).setAngle(70).setDepth(n.x + n.y + 0.01);
        // Taş sesine gidip dönerse yine parmaklığa yaslanır
        if (n.durum === 'devriye' && !oyun.durdu) n.x += Phaser.Math.Clamp(yeri - n.x, -ms / 800, ms / 800);
        if (n.durum === 'bak' && !uyardi) oyun.balon(n, 'Otur yerine, casus.');
        uyardi = n.durum === 'bak';
        if (n.durum === 'baygin') {
          durum = 'yerde';
          const y = HK.ekrana(orta.x + 0.15, orta.y + 0.1);
          anahtar.setDepth(9000);
          oyun.tweens.add({ targets: anahtar, x: y.x, y: y.y - 6, angle: 0, scale: 0.9, duration: 420, ease: 'Bounce.easeOut' });
          HK.ses('anahtar');
        }
      }
      const ne = is(), yer = durum === 'belde' ? { x: e.x, y: e.y - 88 } : HK.ekrana(orta.x, orta.y);
      yazi.setText(ne).setVisible(!!ne && !oyun.durdu && !oyun.harput.bayilt.visible).setPosition(yer.x, durum === 'belde' ? yer.y : yer.y - 96);
    };
    oyun.events.on('update', guncelle);
    oyun.events.once('shutdown', () => oyun.events.off('update', guncelle));
    oyun.input.keyboard.on('keydown-E', () => {
      if (!yakin() || oyun.durdu || oyun.bitti || (n.durum === 'baygin' && durum === 'belde')) return;
      if (durum === 'belde') {
        // Parmaklığın arasından uzanır: bayıltma kuralı aynı, yalnız erişim biraz uzun
        if (!n.arkadanYakala({ x: n.x - 0.05, y: n.y })) oyun.yazi('Sana bakıyor. Bekle, sonra Shift ile yaklaş.');
      } else if (durum === 'yerde') {
        durum = 'sende'; anahtar.destroy(); HK.ses('anahtar'); oyun.yazi('Hücrenin anahtarı sende!');
      } else {
        kapali = false; h.kareler[kapi.y][kapi.x] = '.'; yazi.destroy(); HK.ses('kapi');
        delete b.bosMu; h.engel = engel; oyun.nobetciler.forEach(k => delete k.gorur);   // hücre kuralları biter
        h.resimler = h.resimler.filter(k => k !== kanat);
        oyun.tweens.add({ targets: kanat.r, y: kanat.r.y - 46, alpha: 0, duration: 450, onComplete: () => kanat.r.destroy() });
        oyun.yazi(this.ipucu2, 7000);
      }
    });
  },
  // LD: kamera anahtar odasına gider, yankı odayı aydınlatır, geri döner. Bu sırada oyun durur.
  anahtariGoster(oyun) {
    const kam = oyun.cameras.main, a = [...oyun.harita.esyalar, ...(oyun.harita.gizliEsyalar || [])].find(e => e.tur === 'A');
    if (!a) return;
    const e = HK.ekrana(a.x, a.y), b = oyun.bond.resim;
    oyun.durdu = true; kam.stopFollow();
    const isit = (_, ms) => { oyun.yanki.guncelle(Math.min(ms, 50) / 1000); oyun.harita.isikVer(); };
    kam.pan(e.x, e.y, 800, 'Sine.easeInOut');
    oyun.time.delayedCall(700, () => { oyun.yanki.halkalar.push({ x: a.x, y: a.y, t: 0 }); oyun.events.on('update', isit); });
    oyun.time.delayedCall(2500, () => kam.pan(b.x, b.y, 700, 'Sine.easeInOut'));
    oyun.time.delayedCall(3250, () => { oyun.events.off('update', isit); kam.startFollow(b, true, 0.12, 0.12); oyun.durdu = false; });
  },
  // K1: 4 saniye sonra bağırır, 1. ve 2. nöbetçi hücresinin önüne koşar
  bagir(oyun, t) {
    oyun.yazi('K1 birazdan bağıracak, saklan!', 4000);
    oyun.time.delayedCall(4000, () => {
      if (oyun.bitti) return;
      oyun.balon({ x: t.x + 0.5, y: t.y + 0.5 }, 'Çorba yine soğuk! Kimse yok mi?');
      const ses = { x: t.demir[0] + 1.5, y: t.demir[1] + 0.5, yaricap: 99, kaynak: 'tutsak' };
      oyun.nobetciler.slice(0, 2).forEach(n => n.duydu(ses));
    });
  },
  dokular(oyun) {
    const ciz = (ad, en, boy, f) => {
      if (oyun.textures.exists(ad)) return;
      const g = oyun.make.graphics({ add: false }); f(g); g.generateTexture(ad, en, boy); g.destroy();
    };
    for (const t of this.tutsaklar) ciz('tutsak-' + t.ad, 48, 76, g => {
      const cok = (renk, n) => g.fillStyle(renk).fillPoints(n.map(([x, y]) => ({ x, y })), true);
      g.fillStyle(0x000000, 0.35).fillEllipse(24, 68, 34, 14);
      g.fillStyle(0xc99a70).fillRect(17, 56, 5, 12).fillRect(26, 56, 5, 12);
      cok(t.giysi, [[15, 28], [33, 28], [38, 60], [31, 56], [24, 61], [17, 56], [10, 60]]);   // yırtık etek
      cok(t.koyu, [[24, 28], [33, 28], [38, 60], [31, 56], [24, 61]]);
      g.fillStyle(0x2b2320).fillRect(12, 43, 24, 3);
      g.fillStyle(0xd3a47a).fillCircle(24, 19, 9);
      cok(t.sac, [[13, 24], [14, 11], [24, 6], [34, 11], [35, 24], [31, 15], [17, 15]]);
      if (t.sakal) cok(t.sac, [[16, 21], [32, 21], [28, 38], [24, 42], [20, 38]]);
      else cok(t.sac, [[17, 23], [31, 23], [28, 29], [20, 29]]);
      g.lineStyle(2, 0x9aa5ba).strokeCircle(12, 50, 3).strokeCircle(36, 50, 3);                 // bilek zinciri
    });
  }
};
