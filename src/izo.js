// Sahibi: BARAN. Oyun mantığı düz ızgarada çalışır, izometrik yalnızca bu iki fonksiyondur.
HK.ekrana = (x, y) => {
  const { W, H } = HK.AYAR.kare;
  return { x: (x - y) * W / 2, y: (x + y) * H / 2 };
};
HK.izgaraya = (sx, sy) => {
  const { W, H } = HK.AYAR.kare;
  return { x: sx / W + sy / H, y: sy / H - sx / W };
};
HK.uzaklik = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Zemine yatan çokgen çizer. noktalar: [{x,y}] ızgara koordinatı
HK.zemineCiz = (g, noktalar) => {
  g.beginPath();
  noktalar.forEach((n, i) => {
    const e = HK.ekrana(n.x, n.y);
    i ? g.lineTo(e.x, e.y) : g.moveTo(e.x, e.y);
  });
  g.closePath();
};
HK.kareCiz = (g, x, y, pay = 0) => HK.zemineCiz(g, [
  { x: x + pay, y: y + pay }, { x: x + 1 - pay, y: y + pay },
  { x: x + 1 - pay, y: y + 1 - pay }, { x: x + pay, y: y + 1 - pay }
]);
