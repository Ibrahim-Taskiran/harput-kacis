// Sahibi: IBRAHIM. Harput'a özgü yapılar ve kişiler: Eğri Minare, kale kapısı, Belek Gazi, meşale hattı.
HK.Harput = class {
  constructor(oyun, tanim) {
    this.oyun = oyun;
    if (tanim.minare) this.minareCiz(...tanim.minare);
  }
  // Geçici çizim. Blender'dan gelince: this.oyun.add.image(e.x, e.y, 'minare')
  minareCiz(x, y) {
    const e = HK.ekrana(x, y), g = this.oyun.add.graphics({ x: e.x, y: e.y }).setDepth(-1500);
    g.fillStyle(0x6d5a4e).fillPoints([{ x: -26, y: 0 }, { x: -2, y: -230 }, { x: 26, y: -227 }, { x: 28, y: 0 }], true);
    g.fillStyle(0x8a7362).fillPoints([{ x: -10, y: -170 }, { x: -8, y: -186 }, { x: 34, y: -182 }, { x: 32, y: -166 }], true);
    g.fillStyle(0x4c3f3a).fillPoints([{ x: -2, y: -230 }, { x: 16, y: -276 }, { x: 26, y: -227 }], true);
  }
  // YAPILACAK (İbrahim): 3. anahtardan sonra arkadan yaklaşan meşale hattı.
  // Konumu saatten hesapla: HK.AYAR.saat.final saniyeden 0'a inerken soldan kapıya ilerlesin.
  guncelle(dt) {}
};
