// Sahibi: HUSEYIN. Devriye, görüş konisi, fark edilme, sese gitme.
HK.Nobetci = class {
  constructor(oyun, tanim) {
    this.oyun = oyun; this.tanim = tanim;
    this.yol = tanim.yol.map(([x, y]) => ({ x: x + 0.5, y: y + 0.5 }));
    this.x = this.yol[0].x; this.y = this.yol[0].y;
    this.sira = this.yol.length > 1 ? 1 : 0;
    this.aci = (tanim.bak || 0) * Math.PI / 180;
    this.durum = 'devriye';         // devriye | ses | bak | don
    this.rota = []; this.sayac = 0; this.fark = 0;
    this.resim = oyun.add.image(0, 0, 'nobetci').setOrigin(0.5, 0.92);
    this.g = oyun.add.graphics().setDepth(-500);
    this.cubuk = oyun.add.graphics().setDepth(9001);
    this.ciz(false);
    oyun.events.on('ses', this.duydu, this);
    oyun.events.once('shutdown', () => oyun.events.off('ses', this.duydu, this));
  }
  duydu(ses) {
    if (this.durum === 'baygin' || HK.uzaklik(ses, this) > ses.yaricap) return;
    const rota = this.oyun.harita.yol(this, ses);
    if (!rota.length) { this.aci = Math.atan2(ses.y - this.y, ses.x - this.x); this.durum = 'bak'; this.sayac = 1; return; }
    this.rota = rota; this.durum = 'ses';
    if (ses.kaynak === 'tas') this.oyun.balon(this, Math.random() < 0.5 ? 'Gakgoş, o ses neydi?' : 'Kedidir, kedi.');
  }
  // Hedefe yürür, varınca true döner
  git(hedef, dt) {
    const u = HK.uzaklik(hedef, this), adim = HK.AYAR.nobetci.hiz * dt;
    if (u <= adim) { this.x = hedef.x; this.y = hedef.y; return true; }
    const a = Math.atan2(hedef.y - this.y, hedef.x - this.x);
    this.aci = Phaser.Math.Angle.RotateTo(this.aci, a, 6 * dt);
    this.x += Math.cos(a) * adim; this.y += Math.sin(a) * adim;
    return false;
  }
  yuru(dt) {
    if (this.durum === 'devriye') {
      if (this.yol.length === 1) this.aci = Phaser.Math.Angle.RotateTo(this.aci, (this.tanim.bak || 0) * Math.PI / 180, 3 * dt);
      else if (this.git(this.yol[this.sira], dt)) this.sira = (this.sira + 1) % this.yol.length;
    } else if (this.durum === 'ses') {
      if (!this.rota.length || (this.git(this.rota[0], dt) && (this.rota.shift(), !this.rota.length))) {
        this.durum = 'bak'; this.sayac = HK.AYAR.nobetci.bakma;
      }
    } else if (this.durum === 'bak') {
      this.sayac -= dt; this.aci += Math.sin(this.sayac * 2) * 1.2 * dt;
      if (this.sayac <= 0) { this.rota = this.oyun.harita.yol(this, this.yol[this.sira]); this.durum = 'don'; }
    } else if (this.durum === 'don') {
      if (!this.rota.length || (this.git(this.rota[0], dt) && (this.rota.shift(), !this.rota.length))) this.durum = 'devriye';
    }
  }
  menzil() { return this.oyun.saat.evre().nobetci; }
  gorur(b) {
    const u = HK.uzaklik(b, this);
    const sinir = this.oyun.golge.icinde(b.x, b.y) && !b.atiliyor ? HK.AYAR.golgedeGorulme : this.menzil();
    if (u > sinir) return false;
    const a = Phaser.Math.Angle.Wrap(Math.atan2(b.y - this.y, b.x - this.x) - this.aci);
    return Math.abs(a) < HK.AYAR.nobetci.koni * Math.PI / 360 && this.oyun.harita.gorusAcik(this, b);
  }
  // YAPILACAK (Hüseyin): arkadan yakalama. Olduysa true dön, durum = 'baygin' yap, 20 sn sonra uyandır.
  // Minare gölgesinde çalışmasın: this.oyun.golge.minareMi(x, y)
  arkadanYakala() { return false; }

  guncelle(dt) {
    const A = HK.AYAR.nobetci, o = this.oyun;
    if (this.durum !== 'baygin') this.yuru(dt);
    const goruyor = this.durum !== 'baygin' && this.gorur(o.bond);
    if (goruyor && this.fark === 0) HK.ses('fark');
    this.fark = Phaser.Math.Clamp(this.fark + (goruyor ? dt / A.dolma : -dt / A.bosalma), 0, 1);
    this.ciz(goruyor);
    if (this.fark >= 1) o.kaybet('Yakalandın');
  }
  ciz(goruyor) {
    const e = HK.ekrana(this.x, this.y), isik = this.oyun.harita.aydinlik(this.x, this.y);
    this.resim.setPosition(e.x, e.y).setDepth(this.x + this.y).setAlpha(isik > 0.4 ? 1 : 0.15);
    this.g.clear(); this.cubuk.clear();
    if (this.durum !== 'baygin') {
      const yari = HK.AYAR.nobetci.koni * Math.PI / 360, n = [{ x: this.x, y: this.y }], m = this.menzil();
      for (let i = 0; i <= 18; i++) {
        const a = this.aci - yari + i * yari / 9;
        let u = 0;
        while (u < m && !this.oyun.harita.engel(this.x + Math.cos(a) * u, this.y + Math.sin(a) * u)) u += 0.1;
        n.push({ x: this.x + Math.cos(a) * u, y: this.y + Math.sin(a) * u });
      }
      this.g.fillStyle(goruyor ? 0xff4d3d : 0xffb04a, goruyor ? 0.45 : 0.24);
      HK.zemineCiz(this.g, n); this.g.fillPath();
    }
    if (this.fark > 0) {
      this.cubuk.fillStyle(0x000000, 0.6).fillRect(e.x - 21, e.y - 74, 42, 8);
      this.cubuk.fillStyle(0xff5a45).fillRect(e.x - 20, e.y - 73, 40 * this.fark, 6);
    }
  }
};
