// Sahibi: HUSEYIN. Başlangıç, kaybetme ve bitiş ekranları.
HK.metin = (s, y, yazi, boy, renk = '#f0e6d2') =>
  s.add.text(HK.AYAR.ekran.W / 2, y, yazi, { fontFamily: 'Georgia, serif', fontSize: boy, color: renk, align: 'center', lineSpacing: 8 }).setOrigin(0.5);
HK.dugme = (s, y, yazi, tikla) => {
  const d = HK.metin(s, y, yazi, 28, '#1a1320').setBackgroundColor('#ffd45e').setPadding(26, 12).setInteractive({ useHandCursor: true });
  d.on('pointerover', () => d.setBackgroundColor('#ffe69a')).on('pointerout', () => d.setBackgroundColor('#ffd45e')).on('pointerdown', tikla);
  s.input.keyboard.once('keydown-ENTER', tikla);
  return d;
};

// Kılavuzdaki siluet: ay, kale, Eğri Minare. 1280x720'ye göre çizilir, ekrana ölçeklenir.
HK.manzara = (s, gok, ay) => {
  const w = 1280, h = 720, g = s.add.graphics().setScale(HK.AYAR.ekran.W / 1280), taban = h * 0.8;
  s.cameras.main.setBackgroundColor(gok);
  g.fillStyle(ay).fillCircle(w * 0.72, h * 0.62, h * 0.2);
  g.fillStyle(0x0d1730);
  g.fillPoints([[0, h], [0, taban + 30], [w * 0.15, taban], [w * 0.3, taban + 12], [w * 0.45, taban - 20], [w * 0.9, taban - 20], [w, taban + 10], [w, h]].map(([x, y]) => ({ x, y })), true);
  const burc = (x, gen, boy) => {
    g.fillRect(x, taban - boy, gen, boy);
    for (let i = 0; i < gen; i += 28) g.fillRect(x + i, taban - boy - 14, 14, 14);
  };
  burc(w * 0.46, 112, 120); burc(w * 0.55, w * 0.3, 80); burc(w * 0.68, 112, 150); burc(w * 0.84, 84, 125);
  const mx = w * 0.38;
  g.fillPoints([[mx - 17, taban], [mx + 15, taban], [mx + 34, taban - 170], [mx + 45, taban - 168], [mx + 47, taban - 180], [mx + 37, taban - 181], [mx + 38, taban - 205], [mx + 30, taban - 240], [mx + 14, taban - 208], [mx + 13, taban - 184], [mx + 2, taban - 185], [mx + 1, taban - 173], [mx + 10, taban - 172]].map(([x, y]) => ({ x, y })), true);
  g.fillStyle(0xf2a93b).fillRect(w * 0.68 + 42, taban - 46, 28, 46).fillCircle(w * 0.68 + 56, taban - 46, 14);
};

HK.Baslangic = class extends Phaser.Scene {
  constructor() { super('Baslangic'); }
  create() {
    HK.manzara(this, '#263a6b', 0xf2a93b);
    HK.metin(this, 75, "Harput Kalesi'nden Kaçış", 48, '#ffffff');
    HK.metin(this, 128, 'Karanlıkta göremezsin, aydınlıkta saklanamazsın.', 22, '#ffd45e');
    HK.dugme(this, 200, 'Başla', () => {
      this.registry.set({ yakalanma: 0, toplam: 0, belekGitti: false, kaleIciGirildi: false });
      this.scene.start('Acilis');
    });
    HK.metin(this, 492, 'WASD / ok tuşları: yürü     Shift: sessiz yürü     Space: atıl\nQ: fareyle gösterdiğin yere taş at     E: etkileşim, arkadan yakala     Esc: duraklat', 17, '#b9bdd0');
  }
};

HK.Kaybetme = class extends Phaser.Scene {
  constructor() { super('Kaybetme'); }
  create(veri) {
    const gunes = veri.neden === 'Güneş doğdu';
    HK.manzara(this, gunes ? '#b9654a' : '#33192a', gunes ? 0xffdf8a : 0x8f3b32);
    HK.metin(this, 90, veri.neden, 54, gunes ? '#ffffff' : '#ff6b57');
    HK.metin(this, 150, HK.BOLUMLER[veri.bolum].ad + ' baştan başlıyor.', 20);
    HK.dugme(this, 220, 'Tekrar dene', () => this.scene.start('Oyun', { bolum: veri.bolum, kalan: veri.kalan }));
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
