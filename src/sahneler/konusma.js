// Sahibi: HUSEYIN. Konuşma kutusu. Oyunu ve saati durdurur, E / Space / tıklama ile ilerler.
// Kullanım: HK.konusma(oyun, [{ kim: 'Bond', metin: '...' }], () => { bitince })
HK.konusma = (oyun, satirlar, sonra) => {
  if (!satirlar || !satirlar.length) return sonra && sonra();
  const { W, H } = HK.AYAR.ekran;
  oyun.durdu = true;
  const sabit = n => n.setScrollFactor(0).setDepth(20000);
  const kutu = sabit(oyun.add.rectangle(W / 2, H - 70, W - 80, 100, 0x0b0d18, 0.93).setStrokeStyle(2, 0xd9c9a3));
  const kim = sabit(oyun.add.text(64, H - 110, '', { fontFamily: 'Georgia, serif', fontSize: 18, color: '#ffd45e' }));
  const metin = sabit(oyun.add.text(64, H - 82, '', { fontFamily: 'Georgia, serif', fontSize: 21, color: '#f4eede', wordWrap: { width: W - 130 } }));
  const devam = sabit(oyun.add.text(W - 60, H - 36, 'E', { fontFamily: 'sans-serif', fontSize: 14, color: '#8a8fa8' }).setOrigin(1, 0.5));
  let i = 0;
  const ilerle = () => {
    if (i >= satirlar.length) {
      [kutu, kim, metin, devam].forEach(n => n.destroy());
      oyun.input.keyboard.off('keydown-E', ilerle); oyun.input.keyboard.off('keydown-SPACE', ilerle); oyun.input.off('pointerdown', ilerle);
      oyun.durdu = false;
      return sonra && sonra();
    }
    kim.setText(satirlar[i].kim); metin.setText(satirlar[i].metin); i++;
  };
  ilerle();
  // Konuşmayı açan tuş aynı anda ilk satırı geçmesin
  oyun.time.delayedCall(120, () => {
    oyun.input.keyboard.on('keydown-E', ilerle); oyun.input.keyboard.on('keydown-SPACE', ilerle); oyun.input.on('pointerdown', ilerle);
  });
};
