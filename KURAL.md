# Kurallar: Harput Kalesi'nden Kaçış

Kısa kontrol listesi. Ayrıntı: [WORKTREE.md](WORKTREE.md) (dosya sahipleri, git), [GOREV_DAGILIMI.md](GOREV_DAGILIMI.md) (görevler).

## Yarışma kuralları (el kılavuzundan)

- Zorunlu: üç bölüm, üç anahtar, nöbetçi, süre, başlangıç ve bitiş ekranı. Baştan sona bitmeyen oyun sıralamaya girmez.
- Kazanma: üç anahtarla kapıdan çıkmak. Kaybetme: yakalanmak veya sürenin bitmesi.
- En az 3 Harput ögesi ve en az 1 özgün fikir olur.
- İbadet yerinde ve türbede dövüş geçmez. Eğri Minare'nin gölgesinde arkadan yakalama kapalıdır.
- Oyun Chrome'da kurulumsuz ve üyeliksiz, bağlantıyla açılır; klavye ve fareyle oynanır.
- Oyun çalışırken yapay zekâya bağlanmaz.
- 16:00: ilk bağlantı gönderilir, sürpriz kural açıklanır. 19:00: bağlantı ve ZIP teslim edilir.

## Ekip kuralları

- Herkes kendi dalında, yalnız kendi dosyalarında çalışır. Başkasının dosyası için sahibine söylenir.
- `src/ayarlar.js` içinde herkes yalnız kendi bloğunu değiştirir.
- WORKTREE.md'deki ortak adlar (`oyun.saat.evre()`, `HK.konusma` vb.) değişmez.
- `main` her zaman baştan sona oynanır. `main`'e aynı anda tek kişi, haber vererek girer.
- `git push --force` yok. Çakışmada `git merge --abort`, sonra dosyanın sahibiyle çözülür.
- 18:15'ten sonra yeni özellik yok, yalnız hata düzeltilir.

## Kod kuralları

- Phaser 3.90.0 ve düz JavaScript. Derleme adımı ve başka kütüphane yok; dış bağlantıdan dosya çekilmez.
- Oyun mantığı düz ızgarada çalışır, ekrana yalnız `HK.ekrana(x, y)` ile çizilir.
- Dosya adları küçük harf; Türkçe karakter ve boşluk yok. Yollar `./assets/...` biçimindedir.
- Oyundaki metinler Türkçedir. Replikler en fazla iki satırdır, konuşurken saat durur.
- Eklenen her görsel ve sesin kaynağı ve lisansı README'ye yazılır.
- 007 logosu, film müziği ve namlu açılışı kullanılmaz.
- Krem rengi yalnız süt taşında kullanılır.
