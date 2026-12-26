// Sahibi: HUSEYIN. Konuşma kutusu. Oyunu ve saati durdurur, E / Space / Enter / tıklama ile ilerler.
// Kullanım: HK.konusma(oyun, [{ kim: 'Bond', metin: '...' }], () => { bitince })
HK.PORTRE = { Bond: 'portre-bond', Banu: 'portre-banu', 'Nöbetçi': 'portre-nobetci', Belge: 'mektup' };
HK.konusma = (oyun, satirlar, sonra) => {
  if (!satirlar || !satirlar.length) return sonra && sonra();
  const { W, H } = HK.AYAR.ekran, tuslar = ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'];
  oyun.durdu = true;
  const sabit = n => n.setScrollFactor(0).setDepth(20000);
  const kutu = sabit(oyun.add.rectangle(W / 2, H - 76, W - 80, 120, 0x0b1228, 0.95).setStrokeStyle(2, 0xf2a93b));
  const portre = sabit(oyun.add.image(140, H - 16, 'portre-bond'));
  const kim = sabit(oyun.add.text(0, H - 126, '', { fontFamily: 'Georgia, serif', fontSize: 18, fontStyle: 'bold', color: '#ffb04a' }));
  const metin = sabit(oyun.add.text(0, H - 98, '', { fontFamily: 'Georgia, serif', fontSize: 21, color: '#f0f2f8', lineSpacing: 4 }));
  const devam = sabit(oyun.add.text(W - 54, H - 28, 'E ▸', { fontFamily: 'sans-serif', fontSize: 14, color: '#8a8fa8' }).setOrigin(1, 0.5));
  let i = -1, harf = 0, tam = '', yazan;
  const kapat = () => {
    yazan.remove();
    [kutu, portre, kim, metin, devam].forEach(n => n.destroy());
    tuslar.forEach(t => oyun.input.keyboard.off(t, ilerle)); oyun.input.off('pointerdown', ilerle);
    oyun.durdu = false;
    if (sonra) sonra();
  };
  const goster = () => {
    const s = satirlar[++i], yuz = HK.yuz(s), doku = yuz || HK.PORTRE[s.kim], x = yuz ? 250 : doku ? 170 : 64;
    portre.setVisible(!!doku);
    if (doku) { portre.setTexture(doku); yuz ? portre.setOrigin(0.5, 1).setPosition(145, H - 17).setScale(205 / portre.height) : portre.setOrigin(0.5).setPosition(102, H - 76).setScale((doku === 'mektup' ? 72 : 104) / portre.width); }
    kim.setX(x).setText(s.kim);
    metin.setX(x).setWordWrapWidth(W - 64 - x).setText('');
    tam = s.metin; harf = 0;
    if (yazan) yazan.remove();
    yazan = oyun.time.addEvent({ delay: 18, repeat: tam.length - 1, callback: () => metin.setText(tam.slice(0, ++harf)) });
  };
  // İlk basış yazıyı tamamlar, ikincisi sonraki satıra geçer
  const ilerle = () => {
    if (harf < tam.length) { yazan.remove(); harf = tam.length; metin.setText(tam); }
    else if (i + 1 < satirlar.length) goster();
    else kapat();
  };
  goster();
  // Konuşmayı açan tuş aynı anda ilk satırı geçmesin
  oyun.time.delayedCall(120, () => {
    tuslar.forEach(t => oyun.input.keyboard.on(t, ilerle)); oyun.input.on('pointerdown', ilerle);
  });
};
