// Sahibi: BARAN. Şimdilik basit bip sesleri. Kayıtlar gelince assets/ses/ içinden çalın.
// Kullanım: HK.ses('tok')
HK.SESLER = {
  tok:     [[140, 0.09, 'triangle']],
  cin:     [[1250, 0.35, 'sine'], [1870, 0.3, 'sine']],
  adim:    [[90, 0.04, 'triangle']],
  horoz:   [[520, 0.12, 'sawtooth'], [780, 0.25, 'sawtooth']],
  fark:    [[330, 0.12, 'square'], [220, 0.25, 'square']],
  anahtar: [[880, 0.1, 'sine'], [1320, 0.2, 'sine']],
  kapi:    [[70, 0.5, 'sawtooth']]
};
HK.ses = ad => {
  const c = HK.oyun && HK.oyun.sound && HK.oyun.sound.context;
  if (!c || c.state !== 'running' || !HK.SESLER[ad]) return;
  let t = c.currentTime;
  for (const [frekans, sure, tur] of HK.SESLER[ad]) {
    const o = c.createOscillator(), k = c.createGain();
    o.type = tur; o.frequency.value = frekans;
    k.gain.setValueAtTime(0.08, t); k.gain.exponentialRampToValueAtTime(0.001, t + sure);
    o.connect(k).connect(c.destination); o.start(t); o.stop(t + sure);
    t += sure * 0.6;
  }
};
