// Sahibi: IBRAHIM. Bond kapıdan çıkınca başlar: oyun kazanılmıştır, gerisi hikâyedir.
// YAPILACAK (İbrahim): Belek Gazi ve nöbetçilerin belirmesi, müziğin susması.
HK.Kapanis = {
  baslat(oyun) {
    oyun.durdu = true;
    oyun.yazi('Kapı açıldı!');
    const h = oyun.harita, kapi = h.kapiYeri, b = oyun.bond, kam = oyun.cameras.main;
    const dis = HK.ekrana(kapi.x + 2.5, kapi.y + 0.5), ic = HK.ekrana(kapi.x - 0.7, kapi.y + 0.5);
    kam.stopFollow(); kam.pan(dis.x, dis.y - 30, 1200, 'Sine.easeInOut');
    // Banu eşiğin içinde
    const banu = oyun.add.image(ic.x, ic.y, 'banu').setOrigin(0.5, 0.92).setDepth(kapi.x + kapi.y);
    oyun.time.delayedCall(1700, () => HK.konusma(oyun, [{ kim: 'Banu', metin: 'Ailemi, yaşadığım yeri bırakamam.' }], () => {
      oyun.durdu = true;
      oyun.time.delayedCall(1200, () => oyun.tweens.add({
        targets: b, x: kapi.x - 0.2, y: kapi.y + 0.5, duration: 1600,
        onUpdate: () => b.yerlestir(),
        onComplete: () => {
          h.degistir(kapi.x, kapi.y, 'K'); h.isikVer(); HK.ses('kapi');
          b.resim.setVisible(false); banu.setVisible(false);
          oyun.time.delayedCall(2000, () => {
            kam.fadeOut(700, 0, 0, 0);
            kam.once('camerafadeoutcomplete', () => oyun.scene.start('TheEnd'));
          });
        }
      }));
    }));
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
