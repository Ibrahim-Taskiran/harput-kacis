// Sahibi: BARAN. Bütün sesler burada kodla üretilir, dosya indirilmez.
// Efekt:   HK.ses('tok')
// Müzik:   HK.muzik.cal('hareketli' | 'yalniz')   HK.muzik.sus(saniye)
// Replik:  kayıtları assets/ses/ içine koyup adlarını HK.REPLIKLER listesine yazın
HK.sesBaglami = () => HK.oyun && HK.oyun.sound && HK.oyun.sound.context;
HK.sesCikisi = c => HK.oyun.sound.destination || c.destination;

// Tek nota. f2 verilirse ses f'den f2'ye kayar.
HK.nota = (c, cikis, t, { f, f2, sure, tur = 'sine', guc = 0.1 }) => {
  const o = c.createOscillator(), k = c.createGain();
  o.type = tur; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
  k.gain.setValueAtTime(0.0001, t);
  k.gain.exponentialRampToValueAtTime(guc, t + 0.008);
  k.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(k).connect(cikis); o.start(t); o.stop(t + sure);
};
// Süzülmüş hışırtı: adım, taş, rüzgâr
HK.hisirti = (c, cikis, t, { f, f2, sure, q = 1, guc = 0.1, tip = 'bandpass' }) => {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * sure), c.sampleRate), v = b.getChannelData(0);
  for (let i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), z = c.createBiquadFilter(), k = c.createGain();
  s.buffer = b; z.type = tip; z.Q.value = q; z.frequency.setValueAtTime(f, t);
  if (f2) z.frequency.exponentialRampToValueAtTime(f2, t + sure);
  k.gain.setValueAtTime(guc, t); k.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  s.connect(z).connect(k).connect(cikis); s.start(t);
};
HK.SESLER = {
  // Dolu taş: kısa ve boğuk
  tok(c, h, t) {
    HK.nota(c, h, t, { f: 170, f2: 70, sure: 0.16, guc: 0.3 });
    HK.hisirti(c, h, t, { f: 500, sure: 0.07, guc: 0.3, tip: 'lowpass' });
  },
  // Boş taş: uzun çınlar
  cin(c, h, t) {
    HK.hisirti(c, h, t, { f: 2500, sure: 0.03, guc: 0.2 });
    for (const [f, sure, guc] of [[1180, 1.3, 0.12], [1187, 1.2, 0.08], [2790, 0.8, 0.06], [4650, 0.4, 0.03]]) HK.nota(c, h, t, { f, sure, guc });
  },
  adim(c, h, t) { HK.hisirti(c, h, t, { f: 260 + Math.random() * 90, sure: 0.08, guc: 0.6 }); },
  atilma(c, h, t) { HK.hisirti(c, h, t, { f: 400, f2: 1500, sure: 0.22, q: 1.5, guc: 0.8 }); },
  // Ü-ürü-üüü
  horoz(c, h, t) {
    const z = c.createBiquadFilter(); z.type = 'bandpass'; z.frequency.value = 1500; z.Q.value = 1.2; z.connect(h);
    for (const [ne, f, f2, sure] of [[0, 520, 700, 0.16], [0.18, 700, 760, 0.12], [0.31, 760, 930, 0.18], [0.5, 960, 560, 0.7]]) {
      HK.nota(c, z, t + ne, { f, f2, sure, tur: 'sawtooth', guc: 0.16 });
    }
  },
  fark(c, h, t) {
    HK.nota(c, h, t, { f: 440, sure: 0.12, tur: 'square', guc: 0.09 });
    HK.nota(c, h, t + 0.1, { f: 622, sure: 0.28, tur: 'square', guc: 0.1 });
  },
  anahtar(c, h, t) {
    [2093, 2637, 3136, 4186].forEach((f, i) => HK.nota(c, h, t + i * 0.07, { f, sure: 0.35, tur: 'triangle', guc: 0.09 }));
  },
  // Gıcırtı ve gümleme
  kapi(c, h, t) {
    const z = c.createBiquadFilter(); z.type = 'lowpass'; z.frequency.value = 700; z.connect(h);
    HK.nota(c, z, t, { f: 62, f2: 96, sure: 0.45, tur: 'sawtooth', guc: 0.16 });
    HK.nota(c, h, t + 0.4, { f: 95, f2: 38, sure: 0.45, guc: 0.4 });
    HK.hisirti(c, h, t + 0.4, { f: 300, sure: 0.25, guc: 0.35, tip: 'lowpass' });
  }
};
HK.ses = ad => {
  const c = HK.sesBaglami();
  if (c && c.state === 'running' && HK.SESLER[ad]) HK.SESLER[ad](c, HK.sesCikisi(c), c.currentTime);
};

// ---------- Bağlama ----------
// Perdeler: karar sesine (la) uzaklık, yarım ses. si ve fa bağlamadaki gibi komalıdır.
HK.PERDE = { la: 0, si: 1.55, do: 3, re: 5, mi: 7, fa: 8.6, sol: 10, LA: 12 };
// Ezgiler bu oyun için yazıldı. "mi2": mi, iki sekizlik. "-": sus.
HK.EZGI = {
  hareketli: {
    sekizlik: 0.26, dem: 0.35, uzama: 0.9,
    notalar: `mi1 mi1 re1 mi1 sol2 mi2    re1 do1 re1 mi1 re2 do2    do1 re1 do1 si1 la2 si2    do1 si1 la1 si1 la4
              mi1 mi1 re1 mi1 sol2 mi2    fa1 mi1 re1 mi1 re2 do2    si1 do1 re1 do1 si1 la1 si1 do1    la2 la1 si1 la4
              LA2 LA1 sol1 LA2 sol1 fa1   sol1 fa1 mi1 fa1 mi4       mi1 fa1 sol1 fa1 mi1 re1 do1 re1   mi2 re1 mi1 re4
              re1 mi1 re1 do1 si2 do2     re1 do1 si1 do1 la2 si2    do1 si1 do1 re1 do1 si1 la1 si1    la2 la2 la4`
  },
  yalniz: {
    sekizlik: 0.5, dem: 0, uzama: 2.6,
    notalar: `la4 do2 si2   la6 -2   mi4 re2 do2   re3 do1 si4   do2 re1 do1 si2 la2   si3 la1 la4   re2 do2 si3 do1   la6 -2`
  }
};
// Mızraplı tel (Karplus-Strong). Sondan taşan ses başa eklenir, döngü kesintisiz olur.
HK.tel = (v, oran, bas, f, sure, guc) => {
  const P = oran / f - 0.5, N = Math.floor(P), d = P - N, C = (1 - d) / (1 + d);
  const h = new Float32Array(N), son = Math.floor(sure * oran), kuyruk = son * 0.15;
  for (let i = 0, s = 0; i < N; i++) h[i] = s = s * 0.35 + (Math.random() * 2 - 1) * 0.65;
  for (let n = 0, i = 0, onceki = 0, px = 0, py = 0; n < son; n++) {
    const x = h[i], lp = 0.997 * 0.5 * (x + onceki), y = C * lp + px - C * py;
    onceki = x; px = lp; py = y; h[i] = y; i = (i + 1) % N;
    v[(bas + n) % v.length] += x * guc * Math.min(1, (son - n) / kuyruk);
  }
};
HK.baglama = ({ sekizlik, dem, uzama, notalar }, oran = 22050) => {
  const liste = notalar.trim().split(/\s+/).map(n => [n.slice(0, -1), +n.slice(-1)]);
  const v = new Float32Array(Math.round(liste.reduce((t, n) => t + n[1], 0) * sekizlik * oran));
  const LA = 220;
  let yer = 0;
  for (const [ad, boy] of liste) {
    const bas = Math.round(yer * sekizlik * oran), vurgu = yer % 4 === 0 ? 1 : 0.72;
    if (ad !== '-') {
      const f = LA * 2 ** (HK.PERDE[ad] / 12), sure = Math.max(uzama, boy * sekizlik);
      HK.tel(v, oran, bas, f, sure, vurgu);                                  // çift tel, biri azıcık akortsuz
      HK.tel(v, oran, bas + Math.round(0.006 * oran), f * 1.003, sure, vurgu * 0.6);
    }
    if (dem && yer % 2 === 0) HK.tel(v, oran, bas, yer % 8 === 4 ? LA * 2 ** (-7 / 12) : LA / 2, 0.8, dem * vurgu);
    yer += boy;
  }
  let en = 0;
  for (const x of v) en = Math.max(en, Math.abs(x));
  for (let i = 0; i < v.length; i++) v[i] *= 0.8 / en;
  return v;
};
HK.muzik = {
  guc: 0.22, tamponlar: {}, calan: null,
  cal(ad) {
    const c = HK.sesBaglami();
    if (!c || !HK.EZGI[ad]) return;
    if (this.calan && this.calan.ad === ad) {              // aynı ezgi sürüyorsa kesme, sesini geri aç
      clearTimeout(this.calan.sayac);
      return this.ayarla(this.calan.k, this.guc, 0.5);
    }
    this.sus(0.5);
    if (!this.tamponlar[ad]) {
      const oran = 22050, v = HK.baglama(HK.EZGI[ad], oran);
      this.tamponlar[ad] = c.createBuffer(1, v.length, oran);
      this.tamponlar[ad].copyToChannel(v, 0);
    }
    const s = c.createBufferSource(), k = c.createGain();
    s.buffer = this.tamponlar[ad]; s.loop = true; k.gain.value = 0;
    s.connect(k).connect(HK.sesCikisi(c)); s.start();      // Chrome sesi açana kadar bekler, sonra başlar
    this.ayarla(k, this.guc, 0.5);
    this.calan = { ad, s, k };
  },
  sus(sure = 0.8) {
    const m = this.calan;
    if (!m) return;
    this.ayarla(m.k, 0, sure);
    clearTimeout(m.sayac);
    m.sayac = setTimeout(() => { m.s.stop(); if (this.calan === m) this.calan = null; }, sure * 1000 + 100);
  },
  ayarla(k, hedef, sure) {
    const t = HK.sesBaglami().currentTime, g = k.gain, simdi = g.value;
    g.cancelScheduledValues(t); g.setValueAtTime(simdi, t); g.linearRampToValueAtTime(hedef, t + sure);
  }
};

// ---------- Nöbetçi kayıtları ----------
// Taşı duyan nöbetçi buradan rastgele birini söyler. Örnek: ['gakgos.mp3', 'kedidir.mp3']
HK.REPLIKLER = [];
HK.replikler = {};
HK.replik = async () => {
  const c = HK.sesBaglami(), ad = HK.REPLIKLER[Math.floor(Math.random() * HK.REPLIKLER.length)];
  if (!ad || !c || c.state !== 'running') return;
  try {
    HK.replikler[ad] = HK.replikler[ad] || await c.decodeAudioData(await (await fetch('./assets/ses/' + ad)).arrayBuffer());
    const s = c.createBufferSource(); s.buffer = HK.replikler[ad]; s.connect(HK.sesCikisi(c)); s.start();
  } catch (e) { console.warn('Replik çalınamadı:', ad, e.message); }
};
