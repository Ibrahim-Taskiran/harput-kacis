// Sahibi: BARAN. Bond'un hareketi ve çarpışması.
HK.Bond = class {
  constructor(oyun, yer) {
    this.oyun = oyun;
    this.x = yer.x; this.y = yer.y;
    this.hareketli = false; this.atiliyor = false;
    this.resim = oyun.add.image(0, 0, 'bond').setOrigin(0.5, 0.92);
    this.tus = oyun.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SHIFT,SPACE');
    this.adim = 0;
    this.yerlestir();
  }
  yerlestir() {
    const e = HK.ekrana(this.x, this.y);
    this.resim.setPosition(e.x, e.y).setDepth(this.x + this.y);
  }
  bosMu(x, y, r = 0.24) {
    const h = this.oyun.harita;
    return !h.engel(x - r, y - r) && !h.engel(x + r, y - r) && !h.engel(x - r, y + r) && !h.engel(x + r, y + r);
  }
  guncelle(dt) {
    const t = this.tus, A = HK.AYAR.bond;
    const ix = (t.D.isDown || t.RIGHT.isDown) - (t.A.isDown || t.LEFT.isDown);
    const iy = (t.S.isDown || t.DOWN.isDown) - (t.W.isDown || t.UP.isDown);
    // Ekran yönünü ızgara yönüne çevir: W ekranda yukarı gider
    let gx = ix + iy, gy = iy - ix;
    const boy = Math.hypot(gx, gy);
    this.hareketli = boy > 0;
    if (this.hareketli) {
      const hiz = t.SHIFT.isDown ? A.sessiz : A.yurume;
      gx = gx / boy * hiz * dt; gy = gy / boy * hiz * dt;
      if (this.bosMu(this.x + gx, this.y)) this.x += gx;
      if (this.bosMu(this.x, this.y + gy)) this.y += gy;
      if (ix) this.resim.setFlipX(ix < 0);
      this.adim += dt;
      if (this.adim > 0.4) {
        this.adim = 0;
        if (!t.SHIFT.isDown) {
          HK.ses('adim');
          this.oyun.events.emit('ses', { x: this.x, y: this.y, yaricap: A.adimSesi, kaynak: 'adim' });
        }
      }
    }
    // YAPILACAK (Baran): Space ile atılma. this.atiliyor = true iken gölge korumaz.
    this.yerlestir();
  }
};
