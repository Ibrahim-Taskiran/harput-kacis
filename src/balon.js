// Sahibi: BARAN. Bütün konuşmalar konuşanın başının üstünde baloncuk olarak çıkar; alttaki portreli kutu kullanılmaz.
// konusma.js ile aynı kullanım: HK.konusma(oyun, [{ kim: 'Bond', metin: '...' }], () => { bitince }). E / Space / Enter / tıklama ile ilerler.
// karakter.js'ten hemen sonra yüklenmeli.
(function () {
  const BAS = 76, KUYRUK = 12;               // başın ayaktan yüksekliği, kuyruğun boyu
  const DOKU = { 'Nöbetçi': /^(s-)?nobetci/, Umay: /^(s-)?banu/, 'Belek Gazi': /^(s-)?belek/, LD: /^tutsak-LD$/, K1: /^tutsak-K1$/ };

  // Konuşan kişinin resmi. Birden çok nöbetçi varsa Belek'e, o yoksa Bond'a en yakın ayakta olan konuşur.
  const bul = (o, kim) => {
    const hepsi = d => o.children.list.filter(n => n.type === 'Image' && n.visible && n.alpha > 0.05 && Math.abs(n.angle) < 30 && d.test(n.texture.key));
    if (!DOKU[kim]) return o.bond.resim;
    const yakin = (kim === 'Nöbetçi' && hepsi(DOKU['Belek Gazi'])[0]) || o.bond.resim, u = n => Math.hypot(n.x - yakin.x, n.y - yakin.y);
    return hepsi(DOKU[kim]).sort((a, b) => u(a) - u(b))[0] || o.bond.resim;
  };

  const AD = { bond: 'Bond', banu: 'Umay', belek: 'Belek Gazi', nobetci: 'Nöbetçi', K1: 'K1' };
  const adi = (o, k) => AD[k.ad] || (k === o.bond ? 'Bond' : HK.Nobetci && k instanceof HK.Nobetci ? 'Nöbetçi' : '');

  // Baloncuk: ucu (0,0)'da duran kap. ad: konuşan, sol üstte yazar. kagit: belge okunurken mühürlü kâğıt görünür, kuyruğu olmaz
  const yap = (o, metin, { boy = 17, en = 290, kagit = false, tus = false, ad = '' } = {}) => {
    const yazi = o.add.text(0, 0, metin, { fontFamily: 'Georgia, serif', fontSize: boy, color: '#1a1320', lineSpacing: 3, ...(kagit ? { fontStyle: 'italic' } : {}) }).setWordWrapWidth(en);
    const tam = yazi.getWrappedText().join('\n');
    yazi.setWordWrapWidth(null).setText(tam);
    const isim = o.add.text(0, 0, ad, { fontFamily: 'Georgia, serif', fontSize: 13, fontStyle: 'bold', color: '#a3341f' }), pay = ad ? 17 : 0;
    const w = Math.max(56, Math.ceil(Math.max(yazi.width, isim.width)) + 28), h = Math.ceil(yazi.height) + (tus ? 30 : 16) + pay, ust = -KUYRUK - h, g = o.add.graphics();
    isim.setPosition(-w / 2 + 14, ust + 7); yazi.setPosition(-w / 2 + 14, ust + 8 + pay);
    const kap = o.add.container(0, 0, [g, isim, yazi]).setScrollFactor(0);
    if (tus) kap.add(o.add.text(w / 2 - 10, -KUYRUK - 12, 'E ▸', { fontFamily: 'sans-serif', fontSize: 12, color: '#8a7a5c' }).setOrigin(1, 0.5));
    const ciz = k => {
      const zemin = kagit ? 0xead9ae : 0xfbf5e6, kenar = kagit ? 0x8b6a35 : 0x1a1320, a = Phaser.Math.Clamp(k, -w / 2 + 20, w / 2 - 20);
      const uc = [{ x: a - 8, y: -KUYRUK - 1 }, { x: a + 8, y: -KUYRUK - 1 }, { x: Phaser.Math.Clamp(k, a - 16, a + 16), y: 0 }];
      g.clear().fillStyle(0x000000, 0.35).fillRoundedRect(-w / 2 + 3, ust + 4, w, h, 11);
      g.lineStyle(4, kenar, 1).strokeRoundedRect(-w / 2, ust, w, h, 10);
      if (!kagit) g.strokeTriangle(uc[0].x, uc[0].y, uc[1].x, uc[1].y, uc[2].x, uc[2].y);
      g.fillStyle(zemin, 1).fillRoundedRect(-w / 2, ust, w, h, 10);
      if (!kagit) g.fillTriangle(uc[0].x, uc[0].y - 1, uc[1].x, uc[1].y - 1, uc[2].x, uc[2].y);
      else g.fillStyle(0xb3261e, 1).fillCircle(0, ust, 8).fillStyle(0x7d1712, 1).fillCircle(0, ust, 4);
    };
    o.tweens.add({ targets: kap, scale: { from: 0.7, to: 1 }, alpha: { from: 0, to: 1 }, duration: 170, ease: 'Back.easeOut' });
    // x, y: başın dünyadaki yeri. sikistir: ekranın dışına taşmaz, kuyruk konuşanı gösterir
    const koy = (x, y, sikistir) => {
      const kam = o.cameras.main, { W, H } = HK.AYAR.ekran, sx = x - kam.scrollX, sy = y - kam.scrollY;
      const px = sikistir ? Phaser.Math.Clamp(sx, w / 2 + 14, W - w / 2 - 14) : sx, py = sikistir ? Phaser.Math.Clamp(sy, h + KUYRUK + 72, H - 14) : sy;
      kap.setPosition(px, py); ciz(sx - px);
    };
    return { kap, yazi, tam, koy };
  };

  HK.konusma = (oyun, satirlar, sonra) => {
    if (!satirlar || !satirlar.length) return sonra && sonra();
    const tuslar = ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'];
    let i = -1, harf = 0, b = null, kisi = null, yazan = null;
    oyun.durdu = true; oyun.isaret.setVisible(false);
    const izle = () => { if (b && kisi.active) b.koy(kisi.x, kisi.y - BAS, true); };
    const birak = () => {
      tuslar.forEach(t => oyun.input.keyboard.off(t, ilerle)); oyun.input.off('pointerdown', ilerle);
      oyun.events.off('postupdate', izle); oyun.events.off('shutdown', birak);
    };
    const goster = () => {
      const s = satirlar[++i];
      if (yazan) yazan.remove();
      if (b) b.kap.destroy();
      kisi = bul(oyun, s.kim);
      b = yap(oyun, s.metin, { kagit: s.kim === 'Belge', tus: true, ad: s.kim }); b.kap.setDepth(20000);
      harf = 0; b.yazi.setText(''); izle();
      yazan = oyun.time.addEvent({ delay: 18, repeat: b.tam.length - 1, callback: () => b.yazi.setText(b.tam.slice(0, ++harf)) });
    };
    // İlk basış yazıyı tamamlar, ikincisi sonraki söze geçer
    const ilerle = () => {
      if (harf < b.tam.length) { yazan.remove(); harf = b.tam.length; b.yazi.setText(b.tam); }
      else if (i + 1 < satirlar.length) goster();
      else { birak(); yazan.remove(); b.kap.destroy(); b = null; oyun.durdu = false; if (sonra) sonra(); }
    };
    goster();
    oyun.events.on('postupdate', izle); oyun.events.once('shutdown', birak);
    // Konuşmayı açan tuş aynı anda ilk sözü geçmesin
    oyun.time.delayedCall(120, () => { tuslar.forEach(t => oyun.input.keyboard.on(t, ilerle)); oyun.input.on('pointerdown', ilerle); });
  };

  // Oyun sürerken söylenen kısa sözler de aynı baloncukla çıkar, 1,8 saniye kalır ve konuşanla yürür
  document.addEventListener('DOMContentLoaded', () => {
    HK.Oyun.prototype.balon = function (kisi, metin, sure = 1800) {
      const b = yap(this, metin, { boy: 15, en: 230, ad: adi(this, kisi) }), izle = () => { const e = HK.ekrana(kisi.x, kisi.y); b.koy(e.x, e.y - BAS, false); };
      b.kap.setDepth(9600); izle();
      this.events.on('postupdate', izle);
      const bitir = () => { this.events.off('postupdate', izle); this.events.off('shutdown', bitir); if (b.kap.active) b.kap.destroy(); };
      this.events.once('shutdown', bitir); this.time.delayedCall(sure, bitir);
    };
  });
})();
