// Sahibi: IBRAHIM. Bond kapıdan çıkınca başlar: oyun kazanılmıştır, gerisi hikâyedir.
HK.Kapanis = {
  async baslat(oyun) {
    oyun.durdu = true;
    oyun.yazi('Kapı açıldı!');
    const h = oyun.harita, kapi = h.kapiYeri, b = oyun.bond, H = oyun.harput, kam = oyun.cameras.main;
    const y = kapi.y + 0.5;
    const bekle = ms => new Promise(r => oyun.time.delayedCall(ms, r));
    const yuru = (k, x, y, sure) => new Promise(r => oyun.tweens.add({
      targets: { x: k.x, y: k.y }, x, y, duration: sure, onComplete: () => { bk(k, k.x, k.y); r(); },
      onUpdate: (_, h) => bk(k, h.x, h.y)
    }));
    // Bond kendi sınıfından, diğerleri HK.Harput kişisi; ikisi de adım atarak yürür
    const bk = (k, x, y) => { if (k === b) k.ad = 'bond'; H.yurut(k, x, y); };

    // Kovalama biter: kimse saldırmaz, koniler ve meşale hattı kalkar
    H.hat.forEach(k => H.sil(k));
    for (const n of oyun.nobetciler) { [n.resim, n.isik, n.isaret].forEach(r => r.setVisible(false)); n.g.clear(); n.cubuk.clear(); }
    [oyun.isaret, H.kizil, H.bayilt, H.ok, H.hedefYazi].forEach(n => n.setVisible(false));

    const dis = HK.ekrana(kapi.x + 1.5, y);
    kam.stopFollow(); kam.pan(dis.x, dis.y - 30, 1200, 'Sine.easeInOut');
    await yuru(b, kapi.x - 0.3, y, 250);      // önce kapının tam önüne, duvara girmesin
    await Promise.all([yuru(b, kapi.x + 2.2, y, 900), yuru(H.banu, kapi.x + 0.98, y, 1100)]);
    // Umay eşikte durur; arkasında Belek Gazi ve nöbetçiler belirir
    const gelen = [H.kisi('belek', kapi.x - 5, y, true), H.kisi('nobetci', kapi.x - 5.6, y - 1.1, true), H.kisi('nobetci', kapi.x - 5.6, y + 1.1, true)];
    await Promise.all(gelen.map(k => yuru(k, k.x + 3, k.y, 1800)));
    await bekle(500);
    await new Promise(r => HK.konusma(oyun, [
      { kim: 'Umay', metin: 'Dur, bekle.', yuz: 3 },
      { kim: 'Bond', metin: 'Vakit yok! Ya şimdi ya hiç.', yuz: 1 },
      { kim: 'Umay', metin: 'Ben yapamam. Burası benim evim, bırakamam.', yuz: 3 },
      { kim: 'Umay', metin: 'Sen kendini kurtar.', yuz: 3 }
    ], r));
    oyun.durdu = true;   // konuşma kutusu oyunu yeniden başlatır

    // Bond önce açık yola, sonra Umay'a bakar
    b.resim.setFlipX(false); await bekle(1400);
    b.resim.setFlipX(true); await bekle(1400);
    await Promise.all([yuru(b, kapi.x + 0.75, y, 1700), yuru(H.banu, kapi.x - 0.6, y, 1500)]);
    await yuru(b, kapi.x - 0.2, y, 700);
    oyun.sound.stopAll();
    h.degistir(kapi.x, kapi.y, 'K'); H.kapiGuncelle(); h.isikVer(); HK.ses('kapi');
    b.resim.setVisible(false); H.banu.resim.setVisible(false);
    await bekle(2000);
    kam.fadeOut(700, 0, 0, 0);
    kam.once('camerafadeoutcomplete', () => oyun.scene.start('TheEnd'));
  }
};
HK.TheEnd = class extends Phaser.Scene {
  constructor() { super('TheEnd'); }
  create() {
    this.cameras.main.setBackgroundColor('#000000');
    const y = HK.metin(this, HK.AYAR.ekran.H / 2, 'The End', 60).setAlpha(0);
    this.tweens.add({ targets: y, alpha: 1, duration: 1000 });
    this.time.delayedCall(3500, () => this.scene.start('Bitis'));
  }
};
