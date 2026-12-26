# Harput Kalesi’nden Kaçış: Oyun tasarım dokümanı

26 Ara 2026 · @İbrahim Taşkıran

## Oyun bir bakışta

**Karanlıkta göremezsin, aydınlıkta saklanamazsın.** Casus Urfa Bond, 1122’de Harput Kalesi’nin zindanından gün doğmadan kaçmaya çalışır. Gece attığı taşın yankısıyla yolunu bulur; gün ağardıkça etrafı görür ama saklandığı gölgeler kısalır.

- **Kazanma:** Üç anahtarla kapıdan çıkmak.
- **Kaybetme:** Nöbetçiye yakalanmak veya güneşin doğması. İkisinde de oyuncu bölümün başına döner.
- **Süre:** 5 dakikalık tek gece, üç bölüm.

### Ekibin kararları

| Konu | Karar |
| --- | --- |
| Özgün fikir | Kısalan gölgeler + yankıyla görme |
| Karakter | Urfa Kontu Bond, kaleye bilgi almaya girip yakalanan casus |
| Ton | Komik başlar, trajik biter |
| Final | Bond kapıyı açıp çıkar, kız gelmeyince geri döner ve kapıyı içeriden kapatır. Kapıda “Ve Son” yazar |
| Anahtarlar | Gizli geçitte, gizli anlaşmaların yanında, kızda |
| Yakalanma | Bölüm başından tekrar |
| Aksiyon | Hafif: nöbetçiyi arkadan yakalama |
| Kamera | Gerçek izometrik, sabit açı |
| Motor | Phaser |
| Görseller | Hazır paket, Blender ve yapay zekâ birlikte |
| Harput ögeleri | Kale, Süt Kalesi efsanesi, Eğri Minare, Harput müziği ve ağzı |

### Yazarken yapılan seçimler

Bunlar ekibe sorulmadı; beğenmediğinizi değiştirin.

- **Kral yerine kale komutanı.** 1122’de Harput’u bir kral değil Belek Gazi yönetiyor. Kız, kurgu bir kale komutanının yetişkin kızı oldu.
- **Kazanma eşikte sayılır.** Kılavuza göre kazanmak üç anahtarla kapıdan çıkmaktır. Bond dışarı adım atınca oyun kazanılır, geri dönüşü ondan sonraki kapanış sahnesinde olur.
- **Arkadan yakalama bayıltır, öldürmez.** Nöbetçi 20 saniye sonra uyanır; yoksa haritayı boşaltmak gizlenmekten kolay olur.
- **Kovalama yalnız finalde, alarm seviyesi yok.** Diğer bölümlerde fark edilme çubuğu dolunca bölüm biter. Finaldeki kovalama da ayrı bir düşman zekâsı değil, saatle ilerleyen bir meşale hattıdır.

## Hikâye ve karakterler

Bond, üçüncü anahtarı taşıyan komutan kızının sevdiği kadın olduğunu ancak kuleye ulaşınca öğrenir. Kapıyı açar, özgürlüğe bir adım atar ve onu bırakmamak için geri döner.

**Arka plan.** Belek Gazi 1122’de Urfa Kontu’nu esir alıp Harput’a hapsetti ([TDV İslâm Ansiklopedisi](https://islamansiklopedisi.org.tr/belek-b-behram)). Oyunda bu kont Bond’un kendisidir. Harput Kalesi’nden bilgi almak için surlara tek başına, casus gibi tırmanır. Daha ilk gece yakalanır ve zindana atılır.

| Karakter | Kim | Oyundaki yeri |
| --- | --- | --- |
| Urfa Bond | Urfa Kontu; kendine fazla güvenen, sakar casus | Oyuncu |
| Banu (çalışma adı) | Kale komutanının yetişkin kızı. Bond onu Urfa çarşısından tanır, kimin kızı olduğunu bilmez | 3. bölümde, 3. anahtar onda |
| Nöbetçiler | Harput ağzıyla atışan, uykusuz adamlar | Üç bölümde de |
| Belek Gazi | Harput’un hâkimi, saygıyla gösterilir | Finalde nöbetçilerle arkadan gelir; saldırmaz, onunla dövüşülmez |

### Tonun kırıldığı yer

1. **Zindan:** Espri serbest. Bond kendini tanıtır, kimse etkilenmez.
2. **Kale içi:** Espri sürer. Gizli anlaşmaların arasında bir mektup vardır, Bond el yazısını tanır gibi olur ve geçiştirir.
3. **Surlar:** Kuledeki kız arkasını döner. Bu andan sonra espri yok, müzik tek bağlamaya iner.
4. **Kapı:** Banu kaçmaktan vazgeçer. Bond açık kapıdan geri döner ve kapıyı kameranın yüzüne kapatır. Kapıda “Ve Son” yazar.

### Örnek replikler

- **Bond:** “Adım Bond. Urfa Bond.” **Nöbetçi:** “İyi. Çorban soğuyor.”
- **Nöbetçi (taş sesine):** “Gakgoş, o ses neydi?” **Diğeri:** “Kedidir, kedi.”
- **Bond (mektubu görünce):** “Bu yazıyı bir yerden... Neyse. İş iştir.”
- **Banu (kulede):** “Kalemizi gözetleyen casus sen miydin?”
- **Banu (kapıda):** “Ben ailemi, evimi bırakamam. Sen zamanın varken kaç, kurtar kendini.” **Bond:** “Sensiz kont olacağıma, sana mahkûm olurum.”

Replikler en fazla iki satır olsun ve konuşurken saat dursun. Ağız cümlelerini Harputlu biri okuyup düzeltsin.

⚠️ Bond adı yalnızca isim şakası olarak kalsın. 007 logosu, film müziği ve namlu açılışı kullanılmasın.

## Mekanikler

Her şey tek saate bağlı: 300 saniyelik gece. Saat ilerledikçe oyuncu daha uzağı görür, gölgeler kısalır, nöbetçiler de daha uzağı görür.

![Diagram: Gün ağardıkça görüş açılır, saklanacak gölge azalır (gecenin dört evresi · gölge, görüş ve bölümler)](images/chart-2631d10825f43be3.png)

*The text below describes the image above and may be incomplete or inexact.*

+ Gece · Ay alçalıyor · Alacakaranlık · Şafak
+ Gölge
+ Görüş
+ Bölüm
+ Eğri Minare
+ Zindan · yankıyla yol bul
+ Kale içi · gölgeden geç
+ Surlar (highlighted) · son gölge kapıya uzanır, koş

### Gecenin dört evresi

| Evre | Kalan süre (sn) | Oyuncunun görüşü (kare) | Gölge boyu (kare) | Nöbetçi görüşü (kare) |
| --- | --- | --- | --- | --- |
| Gece | 300–200 | 2,5 | 3 | 4 |
| Ay alçalıyor | 200–100 | 4 | 2 | 5 |
| Alacakaranlık | 100–45 | 6 | 1 | 6 |
| Şafak | 45–0 | Tüm ekran | Yalnız Eğri Minare’nin gölgesi | 7 |

Evre değişmeden 3 saniye önce horoz öter ve gölgeler titrer. Böylece kimse gölgesi aniden kaybolduğu için yakalanmaz.

### Yankı (Q)

- Taş fareyle gösterilen yere atılır; menzil 6 kare, bekleme 3 saniye.
- Düştüğü yerden 5 karelik bir halka yayılır. Duvarları, nöbetçileri ve oynak taşları 1,5 saniye gösterir.
- Aynı halkadaki nöbetçiler sese gider, 4 saniye bakar, yerine döner. Görmek için ses çıkarmak gerekir, risk budur.
- Oynak taş farklı ses verir: dolu duvar tok, boşluk çınlar.

### Gölge ve fark edilme

- Görüş konisi 70 derecedir ve zeminde şeffaf çizilir. Duvar koniyi keser.
- Koni içindeki oyuncunun fark edilme çubuğu 0,8 saniyede dolar, koniden çıkınca 1,5 saniyede boşalır. Dolunca bölüm biter.
- Gölgede duran oyuncu ancak 1,5 kareden yakınsa görülür. Gölgede hızlı atılmak bu korumayı bozar.

### Arkadan yakalama (E)

- Nöbetçinin arkasında, 1 kare yakınındayken çalışır; 1 saniye sürer.
- Nöbetçi bayılır, 20 saniye sonra uyanır. Kan ve ölüm yok.
- 2 karelik ses çıkarır, yakındaki ikinci nöbetçi duyar.
- Eğri Minare’nin gölgesinde kapalıdır, çünkü kılavuz ibadet yerinde dövüşü yasaklıyor.

### Hareket

| Hareket | Hız veya mesafe | Ses yarıçapı (kare) |
| --- | --- | --- |
| Yürüme | 3 kare/sn | 1,5 |
| Sessiz yürüme (Shift) | 1,6 kare/sn | 0 |
| Atılma (Space) | 2,5 kare, 1,2 sn bekleme | 3 |
| Nöbetçi devriyesi | 1,6 kare/sn | – |

### Yakalanma ve saat

Bölüme girerken kalan süre kaydedilir, yakalanınca o değere dönülür. Geç kalan oyuncu da bitirebilsin diye bir taban vardır: Kale içi en az 150, Surlar en az 90 saniyeyle başlar.

Bu sayılar başlangıç değeridir. İlk oynanabilir sürümde deneyip değiştirin.

## Bölümler

Her bölüm bir şey öğretir: Zindan yankıyı, Kale içi gölgeyi, Surlar ikisini zaman baskısı altında birleştirir.

### 1. Zindan (hedef 100 saniye)

Harita yaklaşık 14 × 10 kare, 2 nöbetçi, neredeyse tamamen karanlık.

1. Bond hücrede uyanır. Ekranda tek ipucu çıkar: “Q ile taş at.”
2. Yankı hücredeki oynak taşı gösterir. Bond taşı çeker, koridora çıkar.
3. İlk nöbetçi sırtı dönük durur. Arkadan yakalama burada öğretilir, yanından gizlice geçmek de mümkündür.
4. Koridorda üç açık renkli “süt taşı” vardır. Yalnız biri çınlar, arkasında gizli geçit ve **1. anahtar** bulunur.
5. Anahtar merdiven kapısını açar.

### 2. Kale içi (hedef 110 saniye)

Harita yaklaşık 18 × 14 kare, 3 nöbetçi: açık avlu ve kale komutanının odası.

1. Bond avluyu gölgeden gölgeye geçer.
2. İki yol vardır: avludan kısa ve riskli, süt taşlı geçitten uzun ve güvenli.
3. Komutanın odasında gizli anlaşmalar ve tanıdık el yazılı mektup durur. **2. anahtar** yanlarındadır.
4. Belge, komutanın kızının sur kulesinde olduğunu söyler. Anahtar sur kapısını açar.

### 3. Surlar (hedef 45 + 45 saniye)

Harita uzun ve dar, yaklaşık 26 × 8 kare, 3 nöbetçi. Arkada Eğri Minare görünür.

1. Bond kısalan burç gölgelerinden kuleye ilerler.
2. Kulede Banu’yu bulur. Saat durur, dört satırlık konuşma geçer. Banu onunla gelmeye karar verir ve surun anahtarını, yani **3. anahtarı** verir.
3. O sırada Belek Gazi ve nöbetçiler arkadan gelir. Saat 45 saniyeye sabitlenir, şafak başlar. Bütün gölgeler silinir, yalnız minarenin gölgesi kapıya uzanır.
4. Banu önden koşar, Bond gölge boyunca onu izler. Arkadaki meşale hattı saatle birlikte yaklaşır; süre bitince yetişir ve Bond yakalanır.
5. Bond üç anahtarla kapıya varınca oyun kazanılır ve saat durur. Kapıyı açıp dışarı çıkması kapanış sahnesinde oynar.

45 saniyeye sabitleme finali herkes için aynı gerilimde tutar, test etmeyi de kolaylaştırır.

### Kapanış sahnesi (yaklaşık 25 saniye)

Kontrol oyuncudan çıkar, sahne oyunun kendi içinde oynar.

1. Kapı açılır, kamera kapının dışına geçer. Bond dışarıda, Banu eşiktedir.
2. Banu’nun arkasında Belek Gazi ve nöbetçiler belirir, dururlar. Kimse kılıç çekmez.
3. Banu: “Ben ailemi, evimi bırakamam.” “Sen zamanın varken kaç, kurtar kendini.”
4. Bond önündeki açık yola, sonra Banu’ya bakar: “Sensiz kont olacağıma, sana mahkûm olurum.”
5. Kamera kapının tam karşısına geçer. Bond içeri girer, döner ve kapıyı kameranın yüzüne kapatır. Bond ve Banu üzgün, Belek Gazi ve nöbetçiler sinirlidir.
6. Kapının üstünde **Ve Son** belirir. Ardından süre, yakalanma sayısı, ekip adları ve Yeniden oyna düğmesi gelir.

**Haritayı çizerken:** Kapıyı surun kameraya bakan kenarına koyun (x veya y değeri en büyük kenar). Böylece dışarısı kamerayı döndürmeden görünür; kapının önüne 6 × 4 karelik zemin yeter.

## Harput ögeleri

Kılavuz en az 3 yerel öge istiyor, oyunda 4 tane var. Her biri oynanışta iş görüyor, dekor olarak durmuyor.

| Öge | Oyundaki işi | Bölüm |
| --- | --- | --- |
| Harput Kalesi | Oyunun geçtiği yer: zindan, avlu, surlar | 1, 2, 3 |
| Süt Kalesi efsanesi | Açık renkli süt taşları gizli geçitleri ele verir | 1, 2 |
| Eğri Minare | Şafakta kalan son gölge, kaçış yolunun kendisi | 3 |
| Harput müziği ve ağzı | Nöbetçi atışmaları ve bölümle değişen ezgi | 1, 2, 3 |

**Efsane.** Anlatılana göre kale yapılırken kuraklık vardı ve harca su yerine süt katıldı ([KÜRE Ansiklopedi](https://kureansiklopedi.com/tr/detay/harput-kalesi-sut-kalesi-217dc)). Bir nöbetçi bunu 1. bölümde tek cümleyle anlatsın, yoksa süt taşının anlamı kaybolur.

**Kural.** İbadet yeri ve türbelerde dövüş geçmez. Oyuncu camiye hiç girmez, minare yalnız uzaktan ve gölgesiyle görünür.

**Jüri sorarsa.** Eğri Minare’nin camisi 1156–1157’de yapıldı ([TRT Haber](https://www.trthaber.com/haber/kultur-sanat/pisa-kulesinden-daha-egik-olan-ulu-cami-minaresinin-plastik-restorasyonu-tamamlandi-371063.html)), yani 1122’de henüz yoktu. Kılavuz hem minareyi örnek veriyor hem hikâyenin kurgu olduğunu söylüyor. Bitiş ekranına “Minare 1122’de yoktu, Harput’suz olmazdı” gibi bir not koyun; bilinçli tercih olduğu anlaşılır.

## Kontroller ve ekranlar

| Tuş | İş |
| --- | --- |
| WASD veya yön tuşları | Hareket (ekran yönüne göre: W yukarı) |
| Shift | Sessiz yürüme |
| Space | Atılma |
| E | Etkileşim ve arkadan yakalama |
| Q | Fareyle gösterilen yere taş atma |
| Esc | Duraklatma, ses, bölümü yeniden başlatma |

### Ekranlar

1. **Başlangıç:** Oyun adı, Başla düğmesi, tuşlar. Chrome sesi ancak tıklamadan sonra açar, Başla düğmesi bunu da çözer.
2. **Açılış sahnesi:** Yaklaşık 24 saniye, oyun motorunda canlı oynayan dört sahne, herhangi bir tuşla geçilir.
3. **Oyun ekranı:** Üstte ayın alçalıp güneşin doğduğu gökyüzü şeridi (saat budur) ve kalan saniye. Sağda üç anahtar yuvası, altta taş bekleme göstergesi.
4. **Kaybetme:** “Yakalandın” veya “Güneş doğdu”. Tek tuşla bölüm başına dönülür.
5. **Bitiş:** Kapanış sahnesi, kapıda Ve Son, ardından toplam süre, yakalanma sayısı, ekip adları ve Yeniden oyna düğmesi.

## Görsel ve ses

Üç kaynağı karıştırmanın riski, oyunun üç ayrı oyun gibi görünmesi. Bu yüzden her kaynağın işi ayrı ve hepsinin üstüne aynı renk ve ışık geliyor.

| Kaynak | Ne üretir | Ne üretmez |
| --- | --- | --- |
| Hazır paket | Zemin, duvar, merdiven, sandık; Bond ve nöbetçilerin yürüyüşü | Harput’a özgü yapılar |
| Blender | Eğri Minare, kale kapısı, sur burcu: hareketsiz 3–4 parça | Karakter, animasyon |
| Yapay zekâ | Başlangıç görseli, açılış sahnesi, konuşma portreleri | Yürüme kareleri |

**Paket:** Kenney’nin [Isometric Dungeon Tiles](https://kenney-assets.itch.io/isometric-dungeon-tiles) paketi. 70’ten fazla parça, 8 yönlü ve 3 animasyonlu bir karakter içeriyor; CC0 lisanslı, izin veya kaynak gösterme istemiyor. Bond’u kırmızı kuşakla, nöbetçileri mavi tonla ayırın.

**Blender kamerası:** Orthographic, dönüş X 60°, Y 0°, Z 45°. Render ayarlarında Film > Transparent açık olsun, PNG alın. İlk parçayı paketteki bir duvarın yanına koyup açıyı karşılaştırın, tutmuyorsa kamerayı düzeltin.

**Renkler:** Gece lacivert, meşale turuncu, süt taşı krem, şafak soluk pembe. Krem yalnız süt taşında kullanılsın ki göze çarpsın.

**Yapay zekâ sınırı:** Kılavuz, çalışan oyunun yapay zekâya bağlanmasını yasaklıyor. Görseller önceden üretilip dosya olarak konur.

### Ses

- **Müzik:** Kürsübaşı havasında kısa bir bağlama döngüsü. 1 ve 2’de hareketli, 3’te tek bağlama. Hazır türkü kaydı telifli olabilir; kendiniz çalıp kaydedin veya lisansı açık bir kayıt kullanın.
- **Efektler:** Taş (tok ve çınlayan), adım, horoz, fark edilme, anahtar, kapı kapanması.
- **Nöbetçi sesleri:** Ekipten biri telefonla 5–6 replik kaydetsin. Ucuz, komik ve doğrudan Harput’a ait.

## Teknik yapı

**Oyun mantığı düz kare ızgarada çalışır, izometrik yalnızca çizimdir.** Hareket, çarpışma, koni ve gölge ızgara koordinatında hesaplanır; ekrana çizerken tek fonksiyon dönüştürür. Phaser’ın hazır Arcade fiziği izometrik haritaya uymaz, çarpışmayı kare kontrolüyle kendiniz yaparsınız.

```js
// Paketin kare ölçüsüne göre değiştirin
const W = 128, H = 64;
const ekrana = (x, y) => ({ x: (x - y) * W / 2, y: (x + y) * H / 2 });
const izgaraya = (sx, sy) => ({ x: sx / W + sy / H, y: sy / H - sx / W });
// Öndeki nesne üstte görünsün:
nesne.setDepth(x + y);
```

**Sürüm:** Phaser 3.90.0. Phaser 4 çıktı ama yeni; örneklerin ve yapay zekâ araçlarının bildiği kodun çoğu 3 için. Dosyayı projeye indirin, dış bağlantıdan çekmeyin.

### Dosya düzeni

```
index.html
lib/phaser.min.js
src/ayarlar.js      tüm sayılar tek yerde
src/izo.js          ekrana / izgaraya dönüşümü
src/bolumler.js     üç harita, metin ızgarası olarak
src/sahneler.js     başlangıç, açılış, oyun, bitiş
src/nobetci.js      devriye, koni, sese gitme
src/yanki.js        taş ve halka
src/golge.js        dört evre ve gölge kareleri
assets/             gorsel/ ve ses/
README.md
```

Haritaları metin ızgarası olarak yazın (`#` duvar, `.` zemin, `S` süt taşı, `N` nöbetçi). Bir bölümü değiştirmek saniyeler sürer, 16:00’daki sürpriz kural için de bu gerekir.

### Baştan bilinmesi gerekenler

- **Bölüm atlama:** Adrese `?bolum=3` yazınca o bölüm açılsın. Finali test etmek için her seferinde baştan oynamayın.
- **Dosya adları:** Küçük harf, Türkçe karakter ve boşluk yok. Windows’ta çalışan `Kapi.png` / `kapi.png` farkı GitHub Pages’te 404 verir.
- **Yollar:** `/assets/...` değil `./assets/...` kullanın, yoksa GitHub Pages’te görseller açılmaz.
- **ZIP yedeği:** `index.html` çift tıklayınca görseller yüklenmez. README’ye `python -m http.server` komutunu yazın.

## İş bölümü ve saat planı

Hedef: 14:00’te çirkin ama baştan sona biten bir oyun yayında olsun. Kılavuza göre bitmeyen oyun sıralamaya girmiyor.

| Saat | 1. kişi: kod | 2. kişi: bölüm ve hikâye | 3. kişi: görsel ve ses |
| --- | --- | --- | --- |
| 11:30–12:00 | Phaser projesi, izometrik ızgara, boş sayfayı GitHub Pages’e yayınlama | Üç haritayı metin ızgarası olarak yazma | Kenney paketini indirme, renkleri seçme |
| 12:00–13:00 | Hareket, çarpışma, nöbetçi devriyesi ve konisi | Zindanı oyuna koyma, anahtar ve kapı | Zemin, duvar ve karakterleri oyuna koyma |
| 13:00–14:00 | Yankı, süre, yakalanma | Kale içi ve Surlar, gölge evrelerinin ilk hâli | Başlangıç ve bitiş ekranı, gökyüzü şeridi |
| 14:00–16:00 | Yemek ve oyunlar | Yemek ve oyunlar | Yemek ve oyunlar |
| 16:00–16:20 | Sürpriz kurala birlikte karar | Sürpriz kurala birlikte karar | Sürpriz kurala birlikte karar |
| 16:20–17:30 | Sürpriz kural, arkadan yakalama | Kule konuşması, meşale hattı, kapanış sahnesi | Eğri Minare, kale kapısı (dıştan da), Belek Gazi, ışık |
| 17:30–18:15 | Hata düzeltme | Sayıları dengeleme, sunum metni | Müzik, efektler, nöbetçi sesleri |
| 18:15–18:45 | Yalnız hata düzeltme | Üç yabancıya oynatma | Açılış görselleri, The End ekranı |
| 18:45–19:00 | ZIP ve son yayın | Bağlantıyı başka bilgisayarda deneme | Teslim |

### Geri dönüşü olmayan saatler

- **12:00:** Boş sayfa bile olsa bağlantı açılıyor.
- **13:00:** İzometrikte yürüme, çarpışma ve koni çalışıyor. Çalışmıyorsa tam tepeden görünüme geçin; mantık düz ızgarada olduğu için yalnız `izo.js` ve görseller değişir.
- **14:00:** Üç bölüm, üç anahtar, süre ve bitiş ekranı var. Oyun baştan sona bitiyor.
- **16:00:** İlk bağlantı gönderildi.
- **18:15:** Yeni özellik eklemek bitti.

## Kapsam ve sürpriz kural

**Asla kesilmez:** üç bölüm, üç anahtar, nöbetçi, süre, başlangıç ve bitiş ekranı, yankı, gölge evreleri, Eğri Minare’nin gölgesi, süt taşı.

Geç kalırsanız sırayla şunları kesin:

1. Atılma (Space)
2. Kale içindeki ikinci yol
3. Meşale hattı (45 saniyelik saat tek başına kalır, Belek Gazi yalnız kapanış sahnesinde görünür)
4. Açılış sahnesi yerine tek görsel ve üç cümle
5. Konuşma portreleri
6. Bayılan nöbetçinin uyanması (yerine bölüm başına tek yakalama hakkı)
7. Blender parçaları (minare düz bir çizim olarak kalır)

### Sürpriz kural (10 puan)

Kural 16:00’da açıklanıyor ve 16:20’den 17:30’a kadar 1. kişinin asıl işi o. Yeni sistem kurmak yerine eldekine bağlayın:

- Yeni bir engel isterse: nöbetçi türü veya harita işareti olarak ekleyin.
- Yeni bir nesne isterse: E ile alınan eşya olarak ekleyin.
- Süre veya görüşle ilgiliyse: `ayarlar.js` içindeki evre tablosunu değiştirin.
- Hikâyeyle ilgiliyse: nöbetçi repliği ve kapanış sahnesi yeterli olur.

Jüriye “kural oyunda şurada” diye gösterebileceğiniz tek ve net bir an olsun.

## Sunum ve teslim

| Ölçüt | Puan | Bizim cevabımız |
| --- | --- | --- |
| Oynanış ve eğlence | 35 | Yankı ve gölge arasında sürekli seçim, 45 saniyelik final koşusu |
| Özgün fikir | 25 | Karanlıkta göremezsin, aydınlıkta saklanamazsın |
| Harput’un oyuna etkisi | 20 | Süt taşı yolu açar, Eğri Minare’nin gölgesi kapıya götürür |
| Sürpriz kural | 10 | 16:00’da belli olacak |
| Sunum | 10 | Aşağıdaki akış |

### Sunum akışı

1. Tek cümle: “Karanlıkta göremezsin, aydınlıkta saklanamazsın.”
2. Canlı gösterim: Zindanda bir yankı, sonra `?bolum=3` ile final koşusu.
3. Harput: süt taşı ve minarenin gölgesi.
4. Sürpriz kuralın oyundaki yeri.
5. Claude’u nerede kullandığınız, neyi kendinizin yaptığı.

Trajik sonu sunumda anlatmayın, jüri oynarken görsün. Sunum süresi kılavuzda yazmıyor, görevlilere sorun.

### Teslimden önce

- [ ] Bağlantı gizli sekmede, üyeliksiz ve kurulumsuz açılıyor
- [ ] Oyun başka bir bilgisayarda, Chrome’da baştan sona bitti
- [ ] Klavye ve fareyle oynanıyor, ses Başla’dan sonra geliyor
- [ ] Üç anahtar olmadan kapı açılmıyor
- [ ] Yakalanma ve süre bitişi kaybettiriyor, bölüm yeniden başlıyor
- [ ] Minare gölgesinde arkadan yakalama çalışmıyor
- [ ] Oyun çalışırken hiçbir yapay zekâ servisine bağlanmıyor
- [ ] Kullanılan görsel ve seslerin lisansı README’de yazıyor
- [ ] ZIP yedeği indirildi, açıldı ve çalıştı
- [ ] Bağlantı ve ZIP 19:00’dan önce teslim edildi

### Açık kalanlar

- [ ] Üç ekip üyesinin adları ve hangi işi aldığı
- [ ] Kızın adı: Banu mu, Nare mi, Gülnar mı, başka bir ad mı?
- [ ] Yayın yeri: GitHub Pages mi, itch.io mu?
