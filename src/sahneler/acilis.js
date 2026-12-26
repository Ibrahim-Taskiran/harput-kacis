// Sahibi: BARAN. En fazla 15 saniye, herhangi bir tuşla geçilir.
HK.Acilis = class extends Phaser.Scene {
  constructor() { super('Acilis'); }
  create() {
    const { W, H } = HK.AYAR.ekran;
    const satirlar = [
      'Yıl 1122. Belek Gazi, Urfa Kontu\'nu Harput\'a hapsetti.',
      'Kontun adamları pazarlık için en iyi casuslarını yolladı.\nGörevi: kale komutanının kızını kaçırmak.',
      'Casus daha ilk gece yakalandı.'
    ];
    const yazi = this.add.text(W / 2, H / 2, '', { fontFamily: 'Georgia, serif', fontSize: 26, color: '#f0e6d2', align: 'center', lineSpacing: 10 }).setOrigin(0.5);
    this.add.text(W / 2, H - 40, 'Geçmek için bir tuşa bas', { fontFamily: 'sans-serif', fontSize: 14, color: '#8a8fa8' }).setOrigin(0.5);
    let i = 0;
    const goster = () => {
      if (i >= satirlar.length) return this.bitir();
      yazi.setText(satirlar[i++]).setAlpha(0);
      this.tweens.add({ targets: yazi, alpha: 1, duration: 500 });
    };
    goster();
    this.time.addEvent({ delay: 4500, loop: true, callback: goster });
    this.input.keyboard.once('keydown', () => this.bitir());
    this.input.once('pointerdown', () => this.bitir());
  }
  bitir() { this.scene.start('Oyun', { bolum: 1 }); }
};
