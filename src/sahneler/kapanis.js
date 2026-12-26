// Kapanış. Sahibi: İbrahim
// Şimdilik yalnız siyah ekran ve The End; sahnenin tamamı 16:20'den sonra.
window.HK = window.HK || {};

HK.kapanis = function (oyun, bitince) {
  const { width: en, height: boy } = oyun.scale;
  const siyah = oyun.add.rectangle(0, 0, en, boy, 0x000000).setOrigin(0).setScrollFactor(0).setDepth(2000).setAlpha(0);
  const son = oyun.add.text(en / 2, boy / 2, 'The End', { fontFamily: 'Georgia, serif', fontSize: '64px', color: '#ffffff' })
    .setOrigin(0.5).setScrollFactor(0).setDepth(2001).setAlpha(0);
  oyun.tweens.add({ targets: siyah, alpha: 1, duration: 1200 });
  oyun.tweens.add({ targets: son, alpha: 1, delay: 1400, duration: 800 });
  oyun.time.delayedCall(5200, bitince);
};
