// Sahibi: BARAN. Bond'un hareketi, atılması ve çarpışması.
HK.Bond = class {
  constructor(oyun, yer) {
    this.oyun = oyun;
    this.x = yer.x; this.y = yer.y;
    this.hareketli = false; this.atiliyor = false;
    this.hizX = 0; this.hizY = 0;             // o anki hız, kare/sn
    this.yon = { x: 1, y: 0 };                // son gidilen yön, dururken atılma buna gider
    this.atilmaKalan = 0; this.atilmaBekleme = 0;
    this.resim = oyun.add.image(0, 0, 'bond').setOrigin(0.5, 0.92);
    this.tus = oyun.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SHIFT,SPACE');
    this.adim = 0;
    // Olayla dinlenir: konuşmayı kapatan Space aynı anda atılma başlatmasın (o sırada oyun.durdu hâlâ true)
    oyun.input.keyboard.on('keydown-SPACE', () => this.atil());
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
  // Basılı tuşların ızgaradaki yönü (boyu 1) ya da null. W ekranda yukarı gider.
  tusYonu() {
    const t = this.tus;
    const ix = (t.D.isDown || t.RIGHT.isDown) - (t.A.isDown || t.LEFT.isDown);
    const iy = (t.S.isDown || t.DOWN.isDown) - (t.W.isDown || t.UP.isDown);
    if (!ix && !iy) return null;
    if (ix) this.resim.setFlipX(ix < 0);
    const x = ix + iy, y = iy - ix, boy = Math.hypot(x, y);
    return { x: x / boy, y: y / boy };
  }
  // Duvara değen eksen durur, diğeri kayar. Küçük parçalarla gider ki atılırken duvar atlanmasın.
  ilerle(dx, dy) {
    const x0 = this.x, y0 = this.y, n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.1));
    for (let i = 0; i < n; i++) {
      if (this.bosMu(this.x + dx / n, this.y)) this.x += dx / n;
      if (this.bosMu(this.x, this.y + dy / n)) this.y += dy / n;
    }
    return Math.hypot(this.x - x0, this.y - y0);
  }
  // Dar geçidin köşesine takılınca karenin ortasına doğru kaydırır
  kosedenKay(yon, adim) {
    const h = this.oyun.harita, ox = Math.floor(this.x) + 0.5, oy = Math.floor(this.y) + 0.5;
    const kay = fark => Phaser.Math.Clamp(fark, -adim, adim);
    if (!yon.y && !h.engel(ox + Math.sign(yon.x), oy)) this.y += kay(oy - this.y);
    if (!yon.x && !h.engel(ox, oy + Math.sign(yon.y))) this.x += kay(ox - this.x);
  }
  atil() {
    const o = this.oyun, A = HK.AYAR.bond;
    if (o.durdu || o.bitti || this.atilmaBekleme > 0) return;
    this.yon = this.tusYonu() || this.yon;
    this.atiliyor = true;                     // true iken gölge korumaz
    this.atilmaKalan = A.atilma; this.atilmaBekleme = A.atilmaBekleme;
    HK.ses('atilma');
    o.events.emit('ses', { x: this.x, y: this.y, yaricap: A.atilmaSesi, kaynak: 'atilma' });
  }
  iz() {
    const r = this.resim, k = this.oyun.add.image(r.x, r.y, r.texture.key, r.frame.name);
    k.setOrigin(r.originX, r.originY).setScale(r.scaleX, r.scaleY).setFlipX(r.flipX).setDepth(r.depth - 0.01).setAlpha(0.35);
    this.oyun.tweens.add({ targets: k, alpha: 0, duration: 220, onComplete: () => k.destroy() });
  }
  guncelle(dt) {
    const A = HK.AYAR.bond, yon = this.tusYonu();
    this.atilmaBekleme = Math.max(0, this.atilmaBekleme - dt);
    if (this.atiliyor && this.atilmaKalan <= 0) this.atiliyor = false;
    if (this.atiliyor) {
      this.iz();
      const adim = Math.min(this.atilmaKalan, A.atilmaHizi * dt);
      const gidilen = this.ilerle(this.yon.x * adim, this.yon.y * adim);
      this.atilmaKalan = gidilen < adim * 0.1 ? 0 : this.atilmaKalan - adim;   // duvara çarpınca biter
      this.hizX = this.hizY = 0;
      this.resim.setAngle(this.resim.flipX ? -14 : 14);
      return this.yerlestir();
    }
    this.hareketli = !!yon;
    if (yon) this.yon = yon;
    const sessiz = this.tus.SHIFT.isDown, hiz = yon ? (sessiz ? A.sessiz : A.yurume) : 0;
    const k = 1 - Math.exp(-dt / A.ivme);
    this.hizX += ((yon ? yon.x * hiz : 0) - this.hizX) * k;
    this.hizY += ((yon ? yon.y * hiz : 0) - this.hizY) * k;
    const gidilen = this.ilerle(this.hizX * dt, this.hizY * dt);
    if (yon && gidilen < hiz * dt * 0.3) this.kosedenKay(yon, hiz * dt);
    if (yon) {
      this.adim += dt;
      this.resim.setAngle(Math.sin(this.adim / 0.4 * Math.PI * 2) * (sessiz ? 1.5 : 3));
      if (this.adim > 0.4) {
        this.adim = 0;
        if (!sessiz) {
          HK.ses('adim');
          this.oyun.events.emit('ses', { x: this.x, y: this.y, yaricap: A.adimSesi, kaynak: 'adim' });
        }
      }
    } else this.resim.setAngle(0);
    this.yerlestir();
  }
};
