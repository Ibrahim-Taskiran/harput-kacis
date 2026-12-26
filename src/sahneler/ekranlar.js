// Sahibi: HUSEYIN. Başlangıç, kaybetme ve bitiş ekranları.
HK.metin = (s, y, yazi, boy, renk = '#f0e6d2') =>
  s.add.text(HK.AYAR.ekran.W / 2, y, yazi, { fontFamily: 'Georgia, serif', fontSize: boy, color: renk, align: 'center', lineSpacing: 8 }).setOrigin(0.5);
HK.dugme = (s, y, yazi, tikla) => {
  const d = HK.metin(s, y, yazi, 28, '#1a1320').setBackgroundColor('#ffd45e').setPadding(26, 12).setInteractive({ useHandCursor: true });
  d.on('pointerover', () => d.setBackgroundColor('#ffe69a')).on('pointerout', () => d.setBackgroundColor('#ffd45e')).on('pointerdown', tikla);
  s.input.keyboard.once('keydown-ENTER', tikla);
  return d;
};

HK.Baslangic = class extends Phaser.Scene {
  constructor() { super('Baslangic'); }
  create() {
    HK.metin(this, 110, "Harput Kalesi'nden Kaçış", 48, '#ffd45e');
    HK.metin(this, 170, 'Karanlıkta göremezsin, aydınlıkta saklanamazsın.', 22);
    HK.dugme(this, 265, 'Başla', () => {
      this.registry.set({ yakalanma: 0, toplam: 0 });
      this.scene.start('Acilis');
    });
    HK.metin(this, 410, 'WASD / ok tuşları: yürü     Shift: sessiz yürü     Q: taş at\nE: etkileşim     Fare: taşın hedefi     Esc: duraklat', 18, '#b9bdd0');
  }
};

HK.Kaybetme = class extends Phaser.Scene {
  constructor() { super('Kaybetme'); }
  create(veri) {
    HK.metin(this, 200, veri.neden, 54, '#ff6b57');
    HK.metin(this, 265, HK.BOLUMLER[veri.bolum].ad + ' baştan başlıyor.', 20);
    HK.dugme(this, 360, 'Tekrar dene', () => this.scene.start('Oyun', { bolum: veri.bolum, kalan: veri.kalan }));
    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Oyun', { bolum: veri.bolum, kalan: veri.kalan }));
  }
};

HK.Bitis = class extends Phaser.Scene {
  constructor() { super('Bitis'); }
  create() {
    const sn = Math.round(this.registry.get('toplam') || 0);
    HK.metin(this, 120, 'The End', 56);
    HK.metin(this, 225, `Süre: ${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}     Yakalanma: ${this.registry.get('yakalanma') || 0}`, 24, '#ffd45e');
    HK.metin(this, 300, 'Baran · Hüseyin · İbrahim', 22);
    HK.metin(this, 345, "Eğri Minare 1122'de henüz yoktu. Harput'suz olmazdı.", 16, '#8a8fa8');
    HK.dugme(this, 430, 'Yeniden oyna', () => this.scene.start('Baslangic'));
  }
};
