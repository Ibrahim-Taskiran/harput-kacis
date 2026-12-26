// ORTAK DOSYA. Yeni sahne eklenirse listeye yazılır.
HK.oyun = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'oyun',
  backgroundColor: '#05060c',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: HK.AYAR.ekran.W, height: HK.AYAR.ekran.H },
  loader: { maxRetries: 8 },   // zayıf ağda inmeyen görseli yeniden dener
  scene: [HK.Yukle, HK.Baslangic, HK.Acilis, HK.Oyun, HK.Kaybetme, HK.VeSon, HK.Bitis]
});
