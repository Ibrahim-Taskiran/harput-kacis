// Sahibi: HUSEYIN. Devriye, görüş konisi, fark edilme, sese gitme.
// Devriyedeki iki nöbetçi arada atışır. Ağzı Harputlu birine okutun.
HK.ATISMALAR = [
  ['Gakgoş, uyisen mi?', 'Yoh, gözümi dinlendirirem.'],
  ['Bu taşların harcına süt katmışlar, doğri mi?', 'Doğri. Su yohmuş, süt varmış.'],
  ['Casusi yakalamışlar, duydin mi?', 'Duydim. Adıni iki kere söylemiş.'],
  ['Çorba kaldi mi?', 'Mahkûma verdiler, biz aç.'],
  ['Sabaha çoh var mi?', 'Horoza sor, ben nöbetçiyem.']
];
HK.Nobetci = class {
  constructor(oyun, tanim) {
    this.oyun = oyun; this.tanim = tanim;
    this.yol = tanim.yol.map(([x, y]) => ({ x: x + 0.5, y: y + 0.5 }));
    this.x = this.yol[0].x; this.y = this.yol[0].y;
    this.sira = this.yol.length > 1 ? 1 : 0;
    this.aci = (tanim.bak || 0) * Math.PI / 180;
    this.durum = 'devriye';         // devriye | ses | bak | don | baygin
    this.rota = []; this.sayac = 0; this.fark = 0; this.dur = 0;
    this.yurunen = 0; this.yuruyor = false; this.sohbet = 5 + Math.random() * 8;
    this.resim = oyun.add.image(0, 0, 'nobetci').setOrigin(0.5, 0.92);
    this.isik = oyun.add.image(0, 0, 'isik').setBlendMode(Phaser.BlendModes.ADD).setDepth(-450);
    this.isaret = oyun.add.text(0, 0, '', { fontFamily: 'Georgia, serif', fontSize: 28, fontStyle: 'bold', stroke: '#05060c', strokeThickness: 5 }).setOrigin(0.5, 1).setDepth(9002);
    this.g = oyun.add.graphics().setDepth(-500);
    this.cubuk = oyun.add.graphics().setDepth(9001);
    this.ciz(false);
    this.gizlen();
    oyun.events.on('ses', this.duydu, this);
    oyun.events.once('shutdown', () => oyun.events.off('ses', this.duydu, this));
  }
  // Bu ses kaç kareden duyulur? Shift ile yürüyen Bond hiç ses yaymaz.
  duymaMesafesi(ses) {
    const A = HK.AYAR.nobetci, m = { adim: A.adimDuyma, atilma: A.atilmaDuyma }[ses.kaynak];
    if (!m) return ses.yaricap;
    return this.oyun.harita.gorusAcik(this, ses) ? m : m / 2;
  }
  duydu(ses) {
    if (this.durum === 'baygin' || this.oyun.harita.gizliMi(this.x, this.y) || HK.uzaklik(ses, this) > this.duymaMesafesi(ses)) return;
    const rota = this.oyun.harita.yol(this, ses);
    if (!rota.length) { this.aci = Math.atan2(ses.y - this.y, ses.x - this.x); this.durum = 'bak'; this.sayac = 1; return; }
    if (this.durum !== 'ses') this.dur = HK.AYAR.nobetci.irkilme;
    if (this.durum === 'devriye' && ses.kaynak !== 'tas') this.oyun.balon(this, Math.random() < 0.5 ? 'Ayak sesi mi o?' : 'Kim var orda?');
    this.rota = rota; this.durum = 'ses';
    if (ses.kaynak === 'tas') this.oyun.balon(this, Math.random() < 0.5 ? 'Gakgoş, o ses neydi?' : 'Kedidir, kedi.');
  }
  sohbetEt(dt) {
    const o = this.oyun, bos = n => n.durum === 'devriye' && n.fark === 0;
    this.sohbet -= dt;
    if (this.sohbet > 0 || !bos(this)) return;
    this.sohbet = 14 + Math.random() * 10;
    if (o.bolum === 3 && o.anahtarlar[2]) return;   // Umay'dan sonra espri yok
    const es = o.nobetciler.find(n => n !== this && bos(n) && HK.uzaklik(n, this) < 9);
    if (!es || HK.uzaklik(this, o.bond) > 9) return;
    es.sohbet = Math.max(es.sohbet, 12);
    const no = o.registry.get('atisma') || 0, [soru, cevap] = HK.ATISMALAR[no % HK.ATISMALAR.length];
    o.registry.set('atisma', no + 1);
    o.balon(this, soru);
    o.time.delayedCall(1900, () => { if (!o.durdu && !o.bitti && bos(es)) o.balon(es, cevap); });
  }
  // Hedefe yürür, varınca true döner
  git(hedef, dt) {
    const u = HK.uzaklik(hedef, this), A = HK.AYAR.nobetci, adim = (this.durum === 'ses' ? A.sesHizi : A.hiz) * dt;
    this.yuruyor = true; this.yurunen += Math.min(u, adim);
    if (u <= adim) { this.x = hedef.x; this.y = hedef.y; return true; }
    const a = Math.atan2(hedef.y - this.y, hedef.x - this.x);
    this.aci = Phaser.Math.Angle.RotateTo(this.aci, a, 6 * dt);
    this.x += Math.cos(a) * adim; this.y += Math.sin(a) * adim;
    return false;
  }
  yuru(dt) {
    if (this.dur > 0) { this.dur -= dt; return; }
    if (this.durum === 'devriye') {
      if (this.yol.length === 1) this.aci = Phaser.Math.Angle.RotateTo(this.aci, (this.tanim.bak || 0) * Math.PI / 180, 3 * dt);
      else if (this.git(this.yol[this.sira], dt)) { this.sira = (this.sira + 1) % this.yol.length; this.dur = HK.AYAR.nobetci.noktaBekleme; }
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
  // Bond arkadan E'ye basınca: nöbetçi bayılır, sonra uyanır. Olduysa true döner.
  // Minare gölgesinde çalışmaz: ibadet yerinde dövüş yok.
  arkadanYakala(b) {
    const A = HK.AYAR.nobetci, g = this.oyun.golge;
    if (this.durum === 'baygin' || HK.uzaklik(b, this) > A.yakalamaMesafe || !this.oyun.harita.gorusAcik(this, b)) return false;
    if (g.minareMi(b.x, b.y) || g.minareMi(this.x, this.y)) return false;
    const a = Phaser.Math.Angle.Wrap(Math.atan2(b.y - this.y, b.x - this.x) - this.aci);
    if (Math.abs(a) < Math.PI * 0.55) return false;
    this.durum = 'baygin'; this.sayac = A.baygin; this.fark = 0; this.dur = 0; this.rota = [];
    HK.ses('tok');
    this.oyun.events.emit('ses', { x: this.x, y: this.y, yaricap: A.bayilmaSesi, kaynak: 'bayilma' });
    return true;
  }

  gizlen() {
    const gizli = this.oyun.harita.gizliMi(this.x, this.y);
    for (const r of [this.resim, this.isik, this.isaret, this.g, this.cubuk]) r.setVisible(!gizli);
    return gizli;
  }
  guncelle(dt) {
    const A = HK.AYAR.nobetci, o = this.oyun;
    // Bulunduğu yer henüz yankıyla ortaya çıkmadıysa bekler, görünmez
    if (this.gizlen()) return;
    if (this.durum === 'baygin') {
      this.sayac -= dt;
      if (this.sayac <= 0) { this.durum = 'bak'; this.sayac = A.bakma; o.balon(this, 'Başım... Noldi bana?'); }
    }
    this.yuruyor = false;
    this.sohbetEt(dt);
    const goruyor = this.durum !== 'baygin' && this.gorur(o.bond);
    // Bond'u görünce durup ona döner, görmüyorsa işine bakar
    if (goruyor) this.aci = Phaser.Math.Angle.RotateTo(this.aci, Math.atan2(o.bond.y - this.y, o.bond.x - this.x), 4 * dt);
    else if (this.durum !== 'baygin') this.yuru(dt);
    if (goruyor && this.fark === 0) HK.ses('fark');
    this.fark = Phaser.Math.Clamp(this.fark + (goruyor ? dt / A.dolma : -dt / A.bosalma), 0, 1);
    this.ciz(goruyor);
    if (this.fark >= 1) o.kaybet('Yakalandın');
  }
  ciz(goruyor) {
    const e = HK.ekrana(this.x, this.y), isik = this.oyun.harita.aydinlik(this.x, this.y);
    this.resim.setPosition(e.x, e.y).setDepth(this.x + this.y).setAlpha(isik > 0.4 ? 1 : 0.15);
    const baygin = this.durum === 'baygin', supheli = this.durum === 'ses' || this.durum === 'bak';
    this.resim.setTexture(HK.kisiDoku('nobetci', this.aci, this.yurunen, this.yuruyor))
      .setAngle(baygin ? 90 : 0).setFlipX(Math.cos(this.aci) - Math.sin(this.aci) < 0);
    this.isik.setPosition(e.x, e.y).setVisible(!baygin);
    this.isaret.setPosition(e.x, e.y - 76).setText(baygin ? 'z' : this.fark > 0 ? '!' : supheli ? '?' : '')
      .setColor(this.fark > 0 ? '#ff5a45' : '#ffd45e');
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
