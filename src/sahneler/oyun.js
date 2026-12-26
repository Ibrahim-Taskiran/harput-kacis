// ORTAK DOSYA. Parçaları birleştirir. Değiştirmeden önce diğer ikisine haber verin.
HK.Oyun = class extends Phaser.Scene {
  constructor() { super('Oyun'); }
  create({ bolum = 1, kalan }) {
    this.bolum = bolum; this.tanim = HK.BOLUMLER[bolum];
    this.girisKalan = kalan === undefined ? HK.AYAR.saat.taban[bolum] : kalan;
    this.durdu = false; this.bitti = false; this.kapiBasili = 0;
    // Bu bölüme kadarki anahtarlar elde, bu bölümünki değil
    this.anahtarlar = [1, 2, 3].map(n => n < bolum);

    this.harita = new HK.Harita(this, this.tanim);
    this.harita.kapiYeri = this.harita.bul('K')[0];
    this.bond = new HK.Bond(this, this.harita.baslangic);
    this.yanki = new HK.Yanki(this);
    this.saat = new HK.Saat(this, this.girisKalan);
    this.golge = new HK.Golge(this);
    this.harput = new HK.Harput(this, this.tanim);
    this.nobetciler = this.tanim.nobetciler.map(n => new HK.Nobetci(this, n));

    this.cameras.main.setBackgroundColor('#05060c').startFollow(this.bond.resim, true, 0.12, 0.12).fadeIn(400);
    this.tusE = this.input.keyboard.addKey('E');
    this.input.keyboard.on('keydown-E', () => this.etkilesim());
    this.input.keyboard.on('keydown-ESC', () => this.duraklat());

    const sabit = n => n.setScrollFactor(0).setDepth(15000);
    this.yuva = [0, 1, 2].map(i => sabit(this.add.image(HK.AYAR.ekran.W - 120 + i * 40, 30, 'anahtar')));
    this.bilgi = sabit(this.add.text(HK.AYAR.ekran.W / 2, 84, '', { fontFamily: 'sans-serif', fontSize: 18, color: '#ffe9a8', backgroundColor: '#0b0d18cc', padding: { x: 12, y: 6 } }).setOrigin(0.5)).setVisible(false);
    sabit(this.add.text(20, 18, `${bolum}. ${this.tanim.ad}`, { fontFamily: 'Georgia, serif', fontSize: 22, color: '#ffd45e' }));
    this.tasYazi = sabit(this.add.text(20, HK.AYAR.ekran.H - 34, '', { fontFamily: 'sans-serif', fontSize: 16, color: '#f0e6d2' }));
    this.isaret = this.add.text(0, 0, 'E', { fontFamily: 'sans-serif', fontSize: 16, color: '#1a1320', backgroundColor: '#ffd45e', padding: { x: 7, y: 3 } }).setOrigin(0.5).setDepth(9500).setVisible(false);

    this.anahtarGoster(); this.harita.isikVer(); this.saat.ciz();
    // Bölümün kendi açılış sahnesi varsa o oynar
    if (this.tanim.giris) this.tanim.giris(this, () => this.yazi(this.tanim.ipucu, 6000));
    else HK.konusma(this, kalan === undefined || bolum > 1 ? this.tanim.baslangicKonusmasi : null, () => this.yazi(this.tanim.ipucu, 6000));
  }
  update(_, ms) {
    if (this.durdu || this.bitti) return;
    const dt = Math.min(ms, 50) / 1000;
    this.bond.guncelle(dt); this.yanki.guncelle(dt); this.harput.guncelle(dt);
    this.harita.isikVer();
    for (const n of this.nobetciler) { n.guncelle(dt); if (this.bitti) return; }
    this.tasYazi.setText(this.yanki.bekleme > 0 ? `Q  taş: ${this.yanki.bekleme.toFixed(1)}` : 'Q  taş hazır');
    this.isaretGoster(); this.kapiKontrol(dt);
    if (!this.bitti && !this.durdu) this.saat.guncelle(dt);
  }

  // Bond'un ulaşabildiği en yakın şey
  yakindaki() {
    const b = this.bond, adaylar = this.harita.esyalar.map(e => ({ ...e, esya: e }));
    for (const tur of ['O', 'K']) for (const k of this.harita.bul(tur)) if (tur === 'K' || this.harita.bulundu.has(k.x + ',' + k.y)) adaylar.push({ tur, x: k.x + 0.5, y: k.y + 0.5, kare: k });
    return adaylar.filter(a => HK.uzaklik(a, b) < 1.35).sort((p, q) => HK.uzaklik(p, b) - HK.uzaklik(q, b))[0];
  }
  isaretGoster() {
    const y = this.yakindaki();
    this.isaret.setVisible(!!y);
    if (y) { const e = HK.ekrana(y.x, y.y); this.isaret.setText(y.yazi || 'E').setPosition(e.x, e.y - 62); }
  }
  etkilesim() {
    if (this.durdu || this.bitti) return;
    if (this.nobetciler.some(n => n.arkadanYakala(this.bond))) return;
    const y = this.yakindaki();
    if (!y) return;
    const al = () => { y.esya.resim.destroy(); this.harita.esyalar = this.harita.esyalar.filter(e => e !== y.esya); };
    if (y.tur === 'O') {
      if (!this.harita.bulundu.has(y.kare.x + ',' + y.kare.y)) return this.yazi('Taşlar birbirine benziyor. Orcik ye, boş olanı gör (F).');
      this.harita.degistir(y.kare.x, y.kare.y, '.'); HK.ses('kapi');
    } else if (y.is) y.is();   // bölümün kendi etkileşimi (HK.Harita.nokta)
    else if (y.tur === 'A') { al(); this.anahtarVer(); }
    else if (y.tur === 'M') { al(); HK.konusma(this, this.tanim.mektup); }
    else if (y.tur === 'Z') HK.konusma(this, this.tanim.kuleIlk, () => {
      this.durdu = true;     // konuşma oyunu yeniden başlatır, sessizlikte de durmalı
      this.time.delayedCall(1500, () => HK.konusma(this, this.tanim.kuleKonusmasi, () => { al(); this.anahtarVer(); this.saat.sabitle(HK.AYAR.saat.final); }));
    });
    else if (y.tur === 'K' && !this.anahtarlar[this.bolum - 1]) this.yazi('Kapı kilitli. Bu bölümün anahtarı lazım.');
  }
  anahtarVer() { this.anahtarlar[this.bolum - 1] = true; HK.ses('anahtar'); this.anahtarGoster(); this.yazi(`${this.bolum}. anahtar sende!`); }
  anahtarGoster() { this.yuva.forEach((r, i) => r.setAlpha(this.anahtarlar[i] ? 1 : 0.2)); }

  kapiKontrol(dt) {
    const k = this.harita.kapiYeri, b = this.bond;
    if (this.harita.al(k.x, k.y) === 'K') {
      const yakin = HK.uzaklik({ x: k.x + 0.5, y: k.y + 0.5 }, b) < 1.35 && this.anahtarlar.slice(0, this.bolum).every(Boolean);
      // Bölümün çıkmadan önce istediği başka bir şey varsa Bond söyler, kapı açılmaz
      const eksik = yakin && this.tanim.cikisEngeli && this.tanim.cikisEngeli(this);
      if (eksik) {
        this.kapiBasili = 0;
        if (!(this.eksikSoz > this.time.now)) { this.eksikSoz = this.time.now + 3500; this.balon(this.bond, eksik); }
        return;
      }
      // Son kapıda beklemek yok: üç anahtarla varınca kapı açılır, kapanış sahnesi başlar
      if (yakin && this.bolum === 3) {
        this.bitti = true;
        this.harita.degistir(k.x, k.y, '.'); HK.ses('kapi');
        this.harput.kapiGuncelle(); this.harita.isikVer();
        return HK.Kapanis.baslat(this);
      }
      this.kapiBasili = yakin && this.tusE.isDown ? this.kapiBasili + dt : 0;
      if (yakin) this.yazi(`E'ye basılı tut: ${Math.min(100, Math.round(this.kapiBasili / 1.5 * 100))}%`, 200);
      if (this.kapiBasili >= 1.5) { this.harita.degistir(k.x, k.y, '.'); HK.ses('kapi'); }
    } else if (Math.floor(b.x) === k.x && Math.floor(b.y) === k.y) {
      this.bitti = true;
      const sonraki = this.bolum + 1, kalan = Math.max(this.saat.kalan, HK.AYAR.saat.taban[sonraki]);
      this.cameras.main.fadeOut(500);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Oyun', { bolum: sonraki, kalan }));
    }
  }
  kaybet(neden) {
    if (this.bitti) return;
    this.bitti = true;
    this.registry.set('yakalanma', (this.registry.get('yakalanma') || 0) + 1);
    this.cameras.main.fadeOut(350);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Kaybetme', { neden, bolum: this.bolum, kalan: this.girisKalan }));
  }
  duraklat() {
    if (this.bitti || (this.durdu && !this.perde)) return;
    if (this.perde) { this.perde.forEach(n => n.destroy()); this.perde = null; this.durdu = false; return; }
    this.durdu = true;
    this.perde = [
      this.add.rectangle(0, 0, HK.AYAR.ekran.W, HK.AYAR.ekran.H, 0x000000, 0.7).setOrigin(0).setScrollFactor(0).setDepth(19000),
      HK.metin(this, 240, 'Duraklatıldı', 40).setScrollFactor(0).setDepth(19001),
      HK.metin(this, 300, 'Devam için Esc', 18).setScrollFactor(0).setDepth(19001)
    ];
  }
  // Üstte kısa bilgi yazısı
  yazi(metin, sure = 2600) {
    if (!metin) return;
    this.bilgi.setText(metin).setVisible(true);
    if (this.bilgiSayac) this.bilgiSayac.remove();
    this.bilgiSayac = this.time.delayedCall(sure, () => this.bilgi.setVisible(false));
  }
  // Birinin başının üstünde kısa söz
  balon(kisi, metin) {
    const e = HK.ekrana(kisi.x, kisi.y);
    const t = this.add.text(e.x, e.y - 90, metin, { fontFamily: 'Georgia, serif', fontSize: 15, color: '#1a1320', backgroundColor: '#f4eede', padding: { x: 8, y: 4 } }).setOrigin(0.5).setDepth(9600);
    this.time.delayedCall(1800, () => t.destroy());
  }
};
