// Sahibi: HUSEYIN. Bütün dokular burada. Kod dokuları adıyla çağırır:
// zemin, disari, duvar, duvarAlcak, sut, sutun, kapi, bond, nobetci, banu, anahtar, mektup, portre-*
// Hazır görsel koymak için: dosyayı assets/gorsel/ altına at, DOSYALAR'a ekle. Aynı adlı çizim devre dışı kalır.
// Görsel kare tabanlıysa genişliği 96 piksel olmalı ve alt kenarı karenin alt köşesine değmeli.
// Taş ve ahşap dokular Kenney "Isometric Miniature Dungeon" paketinden (CC0) üretildi.
HK.DOSYALAR = {
  zemin: './assets/gorsel/paket/zemin.png',
  disari: './assets/gorsel/paket/disari.png',
  duvar: './assets/gorsel/paket/duvar.png',
  duvarAlcak: './assets/gorsel/paket/duvaralcak.png',
  sut: './assets/gorsel/paket/sut.png',
  sutun: './assets/gorsel/paket/sutun.png',
  kapi: './assets/gorsel/paket/kapi.png'
};
(function () {
  const { W: G, H: Y } = HK.AYAR.kare;
  const RENK = {
    zemin: '#3a4468', zeminCizgi: '#2b3353', disari: '#141a30',
    tasUst: '#6b7699', tasSol: '#465073', tasSag: '#343c5c',
    sutUst: '#fff3d6', sutSol: '#e2d2ab', sutSag: '#bfae88',
    ahsapUst: '#a8713f', ahsapSol: '#7d4f2a', ahsapSag: '#5e3a1f',
    ten: '#e0ac7e', mesale: '#f2a93b'
  };

  function rastgele(tohum) {
    return () => ((tohum = (tohum * 16807) % 2147483647) - 1) / 2147483646;
  }
  function cokgen(c, renk, noktalar) {
    c.fillStyle = renk;
    c.beginPath();
    noktalar.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fill();
  }
  function daire(c, renk, x, y, r, ry) {
    c.fillStyle = renk;
    c.beginPath();
    c.ellipse(x, y, r, ry || r, 0, 0, Math.PI * 2);
    c.fill();
  }

  function zemin(renk, cizgi) {
    return [G, Y, (c) => {
      cokgen(c, renk, [[48, 0], [96, 24], [48, 48], [0, 24]]);
      if (!cizgi) return;
      c.strokeStyle = cizgi;
      c.lineWidth = 1.5;
      c.beginPath();
      [[48, 0, 96, 24], [96, 24, 48, 48], [48, 48, 0, 24], [0, 24, 48, 0], [24, 12, 72, 36], [60, 18, 36, 30]]
        .forEach(([a, b, d, e]) => { c.moveTo(a, b); c.lineTo(d, e); });
      c.stroke();
    }];
  }

  // Tabanı bir kare olan blok. h: yükseklik, k: kenardan içeri pay (0 ile 0.5 arası)
  function blok(h, ust, sol, sag, k = 0, tasli = true) {
    return [G, Y + h, (c) => {
      const dx = 48 * (1 - 2 * k), dy = 24 * (1 - 2 * k), oy = 24;
      cokgen(c, sol, [[48 - dx, oy], [48, oy + dy], [48, oy + dy + h], [48 - dx, oy + h]]);
      cokgen(c, sag, [[48 + dx, oy], [48, oy + dy], [48, oy + dy + h], [48 + dx, oy + h]]);
      if (tasli) {
        const r = rastgele(7);
        c.strokeStyle = 'rgba(0,0,0,.22)';
        c.lineWidth = 1.5;
        for (let s = 0; s < h; s += 16) {
          c.beginPath();
          c.moveTo(48 - dx, oy + s); c.lineTo(48, oy + dy + s); c.lineTo(48 + dx, oy + s);
          [-1, 1].forEach((yon) => {
            const t = 0.25 + r() * 0.5, x = 48 + yon * dx * t, y = oy + dy * (1 - t) + s;
            c.moveTo(x, y); c.lineTo(x, Math.min(y + 16, oy + dy * (1 - t) + h));
          });
          c.stroke();
        }
      }
      cokgen(c, ust, [[48, oy - dy], [48 + dx, oy], [48, oy + dy], [48 - dx, oy]]);
    }];
  }

  // adim: 0 duruyor, 1 ve 2 yürüyüş kareleri. arka: sırtı dönükken başın rengi, önden çizimde boş.
  function kisi(govde, koyu, bas, ek, adim = 0, arka) {
    return [48, 76, (c) => {
      const sol = adim === 1 ? 6 : 0, sag = adim === 2 ? 6 : 0;
      daire(c, 'rgba(0,0,0,.35)', 24, 68, 17, 7);
      cokgen(c, koyu, [[14, 50], [24, 50], [23, 69 - sol], [16, 69 - sol]]);
      cokgen(c, koyu, [[24, 50], [34, 50], [32, 69 - sag], [25, 69 - sag]]);
      if (adim) c.translate(0, -1.5);
      cokgen(c, govde, [[16, 28], [32, 28], [37, 58], [11, 58]]);
      cokgen(c, koyu, [[24, 28], [32, 28], [37, 58], [24, 58]]);
      daire(c, arka || RENK.ten, 24, 19, 9);
      bas(c);
      if (ek) ek(c);
    }];
  }
  // ad, ad1, ad2 önden; adArka, adArka1, adArka2 arkadan
  function kisiKareleri(ad, { govde, koyu, arka, bas, on, hep }) {
    const kareler = {};
    for (const adim of [0, 1, 2]) {
      kareler[ad + (adim || '')] = kisi(govde, koyu, bas, (c) => { if (on) on(c); if (hep) hep(c); }, adim);
      kareler[ad + 'Arka' + (adim || '')] = kisi(govde, koyu, bas, hep, adim, arka);
    }
    return kareler;
  }

  const CIZIM = {
    zemin: zemin(RENK.zemin, RENK.zeminCizgi),
    disari: zemin(RENK.disari),
    duvar: blok(64, RENK.tasUst, RENK.tasSol, RENK.tasSag),
    duvarAlcak: blok(22, RENK.tasUst, RENK.tasSol, RENK.tasSag),
    sut: blok(64, RENK.sutUst, RENK.sutSol, RENK.sutSag),
    sutun: blok(72, RENK.tasUst, RENK.tasSol, RENK.tasSag, 0.24),
    kapi: blok(60, RENK.ahsapUst, RENK.ahsapSol, RENK.ahsapSag, 0.1),
    ...kisiKareleri('bond', {
      govde: '#1d2233', koyu: '#10131f', arka: '#241a14',
      bas: (c) => cokgen(c, '#241a14', [[14, 18], [16, 9], [27, 7], [34, 13], [33, 18], [26, 13]]),
      on: (c) => {
        cokgen(c, '#dfe4ee', [[20, 28], [28, 28], [24, 38]]);
        cokgen(c, '#c8322f', [[20, 29], [24, 31], [28, 29], [28, 34], [24, 32], [20, 34]]);
      }
    }),
    ...kisiKareleri('nobetci', {
      govde: '#3f6fae', koyu: '#274a78', arka: '#7f8aa0',
      bas: (c) => cokgen(c, '#aab3c4', [[14, 18], [17, 9], [24, 2], [31, 9], [34, 18]]),
      hep: (c) => {
        c.fillStyle = '#8a6238'; c.fillRect(39, 6, 3, 62);
        cokgen(c, '#d5dbe6', [[40.5, -1], [45, 10], [36, 10]]);
      }
    }),
    ...kisiKareleri('banu', {
      govde: '#8f3f6b', koyu: '#662b4c', arka: '#e39ab8',
      bas: (c) => cokgen(c, '#e39ab8', [[13, 30], [14, 12], [24, 6], [34, 12], [35, 30], [31, 27], [31, 14], [17, 14], [17, 27]])
    }),
    anahtar: [40, 24, (c) => {
      c.strokeStyle = RENK.mesale; c.lineWidth = 4;
      c.beginPath(); c.arc(10, 12, 6, 0, Math.PI * 2);
      c.moveTo(16, 12); c.lineTo(36, 12); c.moveTo(28, 12); c.lineTo(28, 19); c.moveTo(34, 12); c.lineTo(34, 19);
      c.stroke();
    }],
    mektup: [36, 28, (c) => {
      cokgen(c, '#f3e3bd', [[2, 4], [34, 2], [33, 25], [3, 26]]);
      c.strokeStyle = '#8b7348'; c.lineWidth = 1.5; c.beginPath();
      [9, 14, 19].forEach((y) => { c.moveTo(7, y); c.lineTo(28, y - 1); });
      c.stroke();
      daire(c, '#b3261e', 27, 21, 4);
    }]
  };

  function portre(zeminRenk, govde, ciz) {
    return [160, 160, (c) => {
      c.fillStyle = zeminRenk; c.fillRect(0, 0, 160, 160);
      cokgen(c, govde, [[18, 160], [32, 122], [62, 110], [98, 110], [128, 122], [142, 160]]);
      c.fillStyle = '#c48e63'; c.fillRect(66, 92, 28, 26);
      daire(c, RENK.ten, 80, 70, 31, 37);
      ciz(c);
    }];
  }
  function goz(c, renk) {
    [68, 92].forEach((x) => { daire(c, '#fff', x, 69, 6, 4); daire(c, renk, x, 69, 3); });
  }
  Object.assign(CIZIM, {
    'portre-bond': portre('#24345f', '#161a28', (c) => {
      cokgen(c, '#241a14', [[47, 66], [48, 38], [66, 24], [98, 25], [113, 42], [113, 66], [104, 48], [72, 44]]);
      goz(c, '#2b2b2b');
      c.strokeStyle = '#241a14'; c.lineWidth = 4; c.beginPath();
      c.moveTo(60, 60); c.lineTo(75, 60); c.moveTo(85, 56); c.lineTo(101, 53); c.stroke();
      c.strokeStyle = '#8d4a35'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 91); c.quadraticCurveTo(86, 96, 94, 86); c.stroke();
      cokgen(c, '#dfe4ee', [[62, 111], [98, 111], [80, 145]]);
      cokgen(c, '#c8322f', [[62, 112], [80, 120], [98, 112], [98, 130], [80, 122], [62, 130]]);
    }),
    'portre-banu': portre('#3a2446', '#8f3f6b', (c) => {
      cokgen(c, '#e39ab8', [[38, 126], [42, 46], [80, 20], [118, 46], [122, 126], [106, 112], [109, 56], [80, 40], [51, 56], [54, 112]]);
      goz(c, '#4a2c17');
      c.strokeStyle = '#a03a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(72, 91); c.quadraticCurveTo(80, 96, 88, 91); c.stroke();
    }),
    'portre-nobetci': portre('#26304a', '#3f6fae', (c) => {
      cokgen(c, '#aab3c4', [[45, 62], [50, 36], [80, 8], [110, 36], [115, 62]]);
      cokgen(c, '#7f8aa0', [[44, 56], [116, 56], [116, 64], [44, 64]]);
      goz(c, '#2b2b2b');
      cokgen(c, '#2d2018', [[56, 86], [80, 80], [104, 86], [94, 92], [80, 88], [66, 92]]);
    })
  });

  // Nöbetçinin fener ışığı
  CIZIM.isik = [256, 128, (c) => {
    c.scale(1, 0.5);
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,176,74,.55)');
    g.addColorStop(0.4, 'rgba(255,140,50,.2)');
    g.addColorStop(1, 'rgba(255,120,40,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  }];

  // Yürüyen kişinin o anki dokusu. aci: ızgarada baktığı yön (radyan), yol: yürüdüğü toplam kare
  // Kullanım: resim.setTexture(HK.kisiDoku('bond', aci, yol, yuruyor))
  HK.kisiDoku = (ad, aci, yol, yuruyor) =>
    ad + (Math.cos(aci) + Math.sin(aci) < -0.05 ? 'Arka' : '') + (yuruyor ? ['1', '', '2', ''][Math.floor(yol * 4) % 4] : '');

  HK.Yukle = class extends Phaser.Scene {
    constructor() { super('Yukle'); }
    preload() {
      for (const [ad, yol] of Object.entries(HK.DOSYALAR)) this.load.image(ad, yol);
      this.load.on('loaderror', (d) => console.warn('Görsel bulunamadı:', d.src));
    }
    create() {
      for (const [ad, [w, h, ciz]] of Object.entries(CIZIM)) {
        if (this.textures.exists(ad)) continue;
        const doku = this.textures.createCanvas(ad, w, h);
        ciz(doku.getContext());
        doku.refresh();
      }
      // Geliştirirken: index.html?bolum=3 doğrudan o bölümü açar
      const b = Number(new URLSearchParams(location.search).get('bolum'));
      HK.BOLUMLER[b] ? this.scene.start('Oyun', { bolum: b }) : this.scene.start('Baslangic');
    }
  };
})();
