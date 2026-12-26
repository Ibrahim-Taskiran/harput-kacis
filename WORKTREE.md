# WorkTree: Harput Kalesi'nden Kaçış

Herkes kendi bilgisayarında, kendi dalında çalışır. Her dosyanın tek sahibi vardır. Başkasının dosyasını değiştirmek gerekiyorsa sahibine söyleyin, o değiştirsin.

| Kişi | Parça | Dal |
|---|---|---|
| Baran | A: Zindan | `baran-zindan` |
| Hüseyin | B: Kale içi | `huseyin-kale-ici` |
| İbrahim | C: Surlar | `ibrahim-surlar` |
| Ortak | Yayındaki oyun | `main` |

`main` her zaman baştan sona oynanabilir olmalı, çünkü GitHub Pages onu yayınlar.

## Dosya ağacı ve sahipleri

```
harput-kacis/
├─ index.html                    ORTAK
├─ README.md                     ORTAK   (görsel ve ses lisansları buraya)
├─ GOREV_DAGILIMI.md             ORTAK
├─ WORKTREE.md                   ORTAK
├─ lib/phaser.min.js             dokunulmaz (Phaser 3.90.0)
├─ src/
│  ├─ ayarlar.js                 ORTAK   (herkes yalnız kendi bloğunu değiştirir)
│  ├─ main.js                    ORTAK
│  ├─ izo.js                     Baran
│  ├─ harita.js                  Baran   (harita işaretleri dosyanın başında)
│  ├─ bond.js                    Baran
│  ├─ yanki.js                   Baran
│  ├─ ses.js                     Baran
│  ├─ gorsel.js                  Hüseyin
│  ├─ nobetci.js                 Hüseyin
│  ├─ saat.js                    İbrahim
│  ├─ golge.js                   İbrahim
│  ├─ harput.js                  İbrahim (minare, kapı, Belek Gazi, meşale hattı)
│  ├─ bolumler/
│  │  ├─ 1-zindan.js             Baran
│  │  ├─ 2-kale-ici.js           Hüseyin
│  │  └─ 3-surlar.js             İbrahim
│  └─ sahneler/
│     ├─ oyun.js                 ORTAK   (değiştirmeden önce haber verin)
│     ├─ acilis.js               Baran
│     ├─ konusma.js              Hüseyin
│     ├─ ekranlar.js             Hüseyin
│     └─ kapanis.js              İbrahim
└─ assets/
   ├─ ses/                       Baran
   └─ gorsel/
      ├─ paket/                  Hüseyin
      ├─ portre/                 Hüseyin
      └─ harput/                 İbrahim
```

## Kurulum

### 1. Baran (bir kez, hemen)

1. GitHub'da `harput-kacis` adında **Public** ve boş bir depo açın.
2. ZIP'i çıkarın, `harput-kacis` klasöründe terminal açın:

```
git init -b main
git add -A
git commit -m "Iskelet"
git remote add origin https://github.com/BARAN-KULLANICI-ADI/harput-kacis.git
git push -u origin main
git switch -c baran-zindan
git push -u origin baran-zindan
git worktree add ../harput-main main
```

3. Settings > Collaborators: Hüseyin ve İbrahim'i ekleyin. İkisi de gelen daveti kabul etmeli.
4. Settings > Pages: "Deploy from a branch", `main`, `/ (root)`. Birkaç dakika sonra oyun şurada açılır: `https://BARAN-KULLANICI-ADI.github.io/harput-kacis/`

### 2. Hüseyin

```
git clone https://github.com/BARAN-KULLANICI-ADI/harput-kacis.git
cd harput-kacis
git switch -c huseyin-kale-ici
git push -u origin huseyin-kale-ici
git worktree add ../harput-main main
```

### 3. İbrahim

```
git clone https://github.com/BARAN-KULLANICI-ADI/harput-kacis.git
cd harput-kacis
git switch -c ibrahim-surlar
git push -u origin ibrahim-surlar
git worktree add ../harput-main main
```

Artık herkesin yan yana iki klasörü var:

- `harput-kacis`: kendi dalınız. Yapay zekâ yalnız burada çalışır.
- `harput-main`: ortak oyun. Burada kod yazılmaz, yalnız birleştirip denersiniz.

### Oyunu açmak

`harput-kacis` klasöründe `python -m http.server 8000` çalıştırın, Chrome'da `http://localhost:8000` açın. Adresin sonuna `?bolum=2` yazarsanız doğrudan o bölüm açılır. Değişiklik görünmüyorsa Ctrl+F5 yapın.

## Çalışma döngüsü

**Her küçük iş bitince** (15-20 dakikada bir), `harput-kacis` içinde:

```
git add -A
git commit -m "Yaptigin isin kisa adi"
git pull --no-rebase --no-edit origin main
git push
```

**Çalışan bir şeyi ortak oyuna almak için** önce yukarıdaki dört satırı yapın, sonra diğerlerine "main'e giriyorum" deyin:

```
cd ../harput-main
git pull --no-rebase --no-edit
git merge --no-edit KENDI-DALIN
```

Oyunu bu klasörden açıp deneyin. Çalışıyorsa:

```
git push
cd ../harput-kacis
```

`main`'e aynı anda tek kişi girer. `git push` reddedilirse biri sizden önce girmiştir: `git pull --no-rebase --no-edit` yapıp yeniden deneyin.

### Birleştirme saatleri

| Saat | Ne olmalı |
|---|---|
| 12:00 | İskelet yayında, üçünüz de kendi dalınızı açtınız |
| 13:00 | Üç dal ilk kez `main`'e girdi |
| 13:45 | Son giriş; 14:00'te oyun baştan sona oynanıyor |
| 15:45 | Yayındaki bağlantı denendi, 16:00'da gönderiliyor |
| 17:30 | Sürpriz kural ve büyük işler `main`'de |
| 18:15 | Yeni özellik girişi kapandı |
| 18:45 | Son yayın, ZIP `harput-main` klasöründen alındı |

### Çakışma çıkarsa

`git merge --abort` yazın, her şey eski hâline döner. Hangi dosyada çıktığına bakın ve o dosyanın sahibiyle birlikte çözün. Yapay zekâya "çakışmayı çöz" deyip bırakmayın, diğerinin işini silebilir.

## Parçalar birbirine nasıl bağlı

Bu adları değiştirmeyin; diğer ikisinin kodu bunları kullanıyor.

| Ne | Nasıl kullanılır | Sahibi |
|---|---|---|
| Ses çıkarma | `HK.ses('cin')` | Baran |
| Nöbetçilerin duyduğu ses | `oyun.events.emit('ses', { x, y, yaricap, kaynak })` | Baran yayar, Hüseyin dinler |
| Duvar kontrolü | `oyun.harita.engel(x, y)`, `oyun.harita.gorusAcik(a, b)` | Baran |
| Bir karenin aydınlığı | `oyun.harita.aydinlik(x, y)`: 0 ile 1 arası | Baran |
| Görsel adları | `zemin`, `disari`, `duvar`, `duvarAlcak`, `sut`, `sutun`, `kapi`, `bond`, `nobetci`, `banu`, `anahtar`, `mektup` | Hüseyin |
| Konuşma kutusu | `HK.konusma(oyun, [{ kim, metin }], bitince)` | Hüseyin |
| Arkadan yakalama | `nobetci.arkadanYakala(bond)`: yakaladıysa `true` | Hüseyin |
| Gecenin evresi | `oyun.saat.evre()`: `gorus`, `golge`, `nobetci`, `ton` | İbrahim |
| Evre değişince | `oyun.events.on('evre', ...)` | İbrahim yayar |
| Gölgede mi | `oyun.golge.icinde(x, y)`, `oyun.golge.minareMi(x, y)` | İbrahim |
| Kaybetme | `oyun.kaybet('Yakalandın')` | Ortak |
| Ekranda kısa yazı | `oyun.yazi('...')`, `oyun.balon(kisi, '...')` | Ortak |

Konumlar düz ızgaradadır: karenin ortası `x + 0.5, y + 0.5`. Ekrana çizerken `HK.ekrana(x, y)` kullanılır.

## Yapay zekâya verilecek ilk mesaj

Ajanı `harput-kacis` klasöründe açıp kendinizinkini yapıştırın.

**Baran**

```
Phaser 3.90 ile izometrik bir gizlilik oyunu yapıyoruz. Önce WORKTREE.md ve GOREV_DAGILIMI.md dosyalarını oku.
Ben Baran'ım, A parçası benim. Yalnız sahibi Baran olan dosyaları ve src/ayarlar.js içindeki BARAN bloklarını değiştir.
Başka dosyaya ihtiyaç olursa değiştirme, bana söyle. Dış kütüphane ekleme. Oyun çalışırken internete bağlanmasın.
İlk iş: src/bond.js içine Space ile atılmayı ekle (2,5 kare, 1,2 sn bekleme, 3 karelik ses). Bitince nasıl deneyeceğimi yaz.
```

**Hüseyin**

```
Phaser 3.90 ile izometrik bir gizlilik oyunu yapıyoruz. Önce WORKTREE.md ve GOREV_DAGILIMI.md dosyalarını oku.
Ben Hüseyin'im, B parçası benim. Yalnız sahibi Hüseyin olan dosyaları ve src/ayarlar.js içindeki HUSEYIN bloğunu değiştir.
Başka dosyaya ihtiyaç olursa değiştirme, bana söyle. Dış kütüphane ekleme. Oyun çalışırken internete bağlanmasın.
İlk iş: assets/gorsel/paket/ içine koyduğum Kenney görsellerini src/gorsel.js üzerinden zemin ve duvar olarak oyuna al,
96 piksellik kareye otursun. Bitince nasıl deneyeceğimi yaz.
```

**İbrahim**

```
Phaser 3.90 ile izometrik bir gizlilik oyunu yapıyoruz. Önce WORKTREE.md ve GOREV_DAGILIMI.md dosyalarını oku.
Ben İbrahim'im, C parçası benim. Yalnız sahibi İbrahim olan dosyaları ve src/ayarlar.js içindeki IBRAHIM bloğunu değiştir.
Başka dosyaya ihtiyaç olursa değiştirme, bana söyle. Dış kütüphane ekleme. Oyun çalışırken internete bağlanmasın.
İlk iş: Surlar bölümünü (?bolum=3) oynanır zorluğa getir. Kapı sağ kenarda kalsın, dışı görünsün. Bitince nasıl deneyeceğimi yaz.
```
