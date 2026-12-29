# Harput Kalesi'nden Kaçış

> **Karanlıkta göremezsin, aydınlıkta saklanamazsın.**

Yıl 1122. Urfa Kontu Bond, bilgi almak için girdiği Harput Kalesi'nde yakalanır ve zindanda uyanır. Gün doğmadan üç anahtarı bulup kapıdan çıkması gerekir.

Tarayıcıda oynanan, üç bölümlük ve yaklaşık 5 dakikalık izometrik bir gizlilik oyunu.

Bu oyun 26 Aralık 2026'da tek günlük bir game jam için yapıldı ve Latverian takımı tarafından geliştirildi.

**Oyna:** https://latverian.vercel.app · **Takım:** Latverian

## Nasıl oynanır

- **Kazanma:** Üç anahtarla kapıdan çıkmak.
- **Kaybetme:** Nöbetçiye yakalanmak ya da güneşin doğması. İkisinde de bölümün başına dönülür.

| Tuş | İş |
| --- | --- |
| WASD / yön tuşları | Hareket |
| Shift | Sessiz yürüme |
| Space | Atılma |
| E | Etkileşim, arkadan yakalama |
| Q | Fareyle gösterilen yere taş atma (ses çıkarır) |
| F | Orcik yeme (karanlıkta etrafını görme, gizli taş ve kapıları bulma) |
| Esc | Duraklatma |

## Özgün fikir

- **Orcik:** Cevizli Harput tatlısı. Yenince Bond kısa süre karanlıkta duvarları, nöbetçileri ve gizli taşları görür, sonra zamanla yeniden dolar.
- **Taş:** Yalnız ses çıkarır. Nöbetçi sese gider; dikkat dağıtmak için kullanılır.
- **Kısalan gölgeler:** Gün ağardıkça daha uzağı görürsün ama saklandığın gölgeler küçülür.

## Bölümler

1. **Zindan:** Orcikle yolunu bul, hücreden çık, 1. anahtarı al.
2. **Kale içi:** Gölgeden gölgeye geç, 2. anahtarı al.
3. **Surlar:** 3. anahtarı al, güneş doğmadan kapıya ulaş.

## Harput ögeleri

| Öge | Oyundaki işi |
| --- | --- |
| Harput Kalesi | Oyunun geçtiği yer: zindan, avlu, surlar |
| Süt Kalesi efsanesi | Açık renkli süt taşları gizli geçitleri ele verir |
| Eğri Minare | Şafakta kalan son gölge, kaçış yolunun kendisi |
| Harput müziği ve ağzı | Bölümle değişen ezgi ve nöbetçi atışmaları |

Hikâye kurgudur; Belek Gazi'nin 1122'de Urfa kontunu bu kaleye hapsetmesinden esinlenir.

## Bilgisayarda çalıştırma

Terminalde:

```
git clone https://github.com/Ibrahim-Taskiran/harput-kacis.git
cd harput-kacis
python -m http.server 8000
```

Chrome'da `http://localhost:8000` adresini aç. `index.html` dosyasına çift tıklamak yetmez, görseller yüklenmez.
Belirli bir bölümü denemek için adresin sonuna `?bolum=2` ekle.

## Teknik

Phaser 3.90.0 ve düz JavaScript. Derleme adımı yok. Oyun çalışırken hiçbir yapay zekâ servisine bağlanmaz.

## Ekip

| Kişi | Bölüm |
| --- | --- |
| Baran | Zindan |
| Hüseyin | Kale içi |
| İbrahim | Surlar |

Çalışma düzeni: [WORKTREE.md](WORKTREE.md) · Görevler: [GOREV_DAGILIMI.md](GOREV_DAGILIMI.md)

## Görsel ve ses lisansları

Depoya eklenen her görsel ve ses buraya yazılır.

| Dosya | Kaynak | Lisans |
| --- | --- | --- |
| `assets/gorsel/harput/` (minare, kapı, sur taşları, ova) | Ekip için Blender ile üretildi | Kendi üretimimiz |
| `assets/gorsel/final/` (karşıdan kale kapısı, avlu, kapı kanadı) | Ekip için Blender ile üretildi | Kendi üretimimiz |
| `assets/gorsel/kisi/` (karakterler, portreler) | Ekibin referans görsellerinden kesildi, yürüme kareleri kodla üretildi | Referansların kaynağı ve lisansı ekipçe doğrulanacak |
| `assets/gorsel/paket/` (eşyalar, yedek taşlar) | [Kenney, Isometric Miniature Dungeon](https://kenney.nl/assets/isometric-miniature-dungeon) | CC0 |
| `lib/phaser.min.js` | https://phaser.io (3.90.0) | MIT |
| Müzik ve efektler (`src/ses.js`) | Kodla üretilir, ezgiler bu oyun için yazıldı; dosya yok | Ekibin kendi işi |
| `assets/gorsel/menu/` (minyatür menü çizimleri) | Ekip için kodla çizildi, kişiler `src/karakter.js` çizimleri | Kendi üretimimiz |
| `assets/yazi/kurale.woff2`, `alegreyasans*.woff2` | Google Fonts (Kurale, Alegreya Sans) | SIL OFL 1.1, `assets/yazi/lisans_minyatur.txt` |
