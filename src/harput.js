// Harput'a özgü yapılar. Sahibi: İbrahim
window.HK = window.HK || {};

// Eğri Minare, düz çizim. Blender parçası çıkarsa yalnız bu fonksiyon değişir.
HK.minare = function (oyun, x, y) {
  const g = oyun.add.graphics();
  g.fillStyle(0x4a3f4d).fillRect(-30, -40, 60, 40);
  g.fillStyle(0x5c4d58).fillRect(-20, -210, 40, 170);
  g.fillStyle(0x3b3240, 0.6).fillRect(4, -210, 16, 170);
  g.lineStyle(3, 0x7a6670);
  for (const k of [-70, -110, -150, -190]) g.lineBetween(-20, k, 20, k);
  g.fillStyle(0x6d5a64).fillRect(-28, -218, 56, 10);
  g.fillStyle(0x5c4d58).fillRect(-13, -250, 26, 32);
  g.fillStyle(0x3b3240).fillTriangle(-16, -250, 16, -250, 0, -285);
  const p = HK.ekrana(x, y);
  return g.setPosition(p.x, p.y).setAngle(7).setDepth(-1);
};
