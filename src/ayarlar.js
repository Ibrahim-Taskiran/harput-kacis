// ORTAK DOSYA. Herkes yalnız kendi bloğunu değiştirir.
window.HK = { BOLUMLER: {} };

HK.AYAR = {
  // Bir karenin ekrandaki eni ve boyu (izometrik, 2:1)
  kare: { W: 96, H: 48 },
  ekran: { W: 960, H: 540 },

  // ---------- BARAN ----------
  bond: {
    yurume: 3, sessiz: 1.6,        // kare/sn
    adimSesi: 1.5,                 // kare
    atilma: 2.5, atilmaBekleme: 1.2, atilmaSesi: 3,
    atilmaHizi: 14,                // kare/sn
    ivme: 0.05                     // hıza ulaşma süresi, sn (büyürse yürüyüş ağırlaşır)
  },
  yanki: { menzil: 6, bekleme: 3, yaricap: 5, sure: 1.5 },   // yaricap: taşın sesi kaç kareden duyulur
  orcik: { yaricap: 7, sure: 8, dolma: 18 },                 // yenince kaç kare öteyi, kaç sn görür; etkisi bitince kaç sn'de dolar

  // ---------- HUSEYIN ----------
  nobetci: {
    hiz: 1.4, koni: 70,            // kare/sn, derece
    dolma: 0.8, bosalma: 1.5,      // fark edilme çubuğu, sn
    bakma: 4,                      // sese gidince bakma süresi, sn
    yakalamaMesafe: 1, baygin: 20,
    sesHizi: 2.1, irkilme: 0.35,   // sese giderken kare/sn; yürümeden önce duraksama, sn
    noktaBekleme: 0.8,             // devriye ucunda durma, sn
    bayilmaSesi: 2,                // kare
    adimDuyma: 3, atilmaDuyma: 4.5 // Bond'un koşusu ve atılması kaç kareden duyulur; arada duvar varsa yarısı
  },

  // ---------- IBRAHIM ----------
  saat: {
    toplam: 300,
    taban: { 1: 300, 2: 150, 3: 90 },  // bölüme en az bu kadar saniyeyle girilir
    final: 45,                         // 3. anahtardan sonra kalan süre
    uyari: 3                           // evre değişmeden kaç sn önce horoz öter
  },
  banuHiz: 3.6, banuAra: 0.85,       // final koşusunda Umay'ın hızı (kare/sn) ve Bond'a uzaklığı (kare)
  // Finalde Belek Gazi ve iki asker: çıktıkları kare, sahnede kaç kare koştukları, hız (kare/sn),
  // Bond'la aralarındaki yol (kare) ve bu aranın kaç saniyede sıfıra indiği
  kovalama: { cikis: [5, 3], sahne: 5, hiz: 3.3, ara: 4, kapatma: 30 },
  golgedeGorulme: 1.5,             // gölgedeyken ancak bu kadar yakından görülürsün
  // bit: kalan süre bunun altına inince sonraki evre başlar
  evreler: [
    { ad: 'Gece',         bit: 200, gorus: 2.5, golge: 3, nobetci: 4, ortam: 0.10, ton: [0.72, 0.84, 1.10] },
    { ad: 'Ay alçalıyor', bit: 100, gorus: 4,   golge: 2, nobetci: 5, ortam: 0.24, ton: [0.80, 0.88, 1.08] },
    { ad: 'Alacakaranlık', bit: 45, gorus: 6,   golge: 1, nobetci: 6, ortam: 0.48, ton: [0.95, 0.86, 1.00] },
    { ad: 'Şafak',        bit: 0,   gorus: 99,  golge: 0, nobetci: 7, ortam: 1.00, ton: [1.10, 0.92, 0.84] }
  ]
};
