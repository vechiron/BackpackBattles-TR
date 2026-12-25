# Backpack Battles – Türkçe Yama

Backpack Battles'ın bütün metni Türkçe: menüler, eşya adları, etkileri ve hikâyeleri, anahtar kelimeler, öğretici ve konuşmalar. Tek dosya indirilir, tek pencereden kurulur, aynı pencereden kaldırılır.

<p align="center">
  <img src="gorseller/pencere.png" width="620" alt="Backpack Battles Türkçe Yama penceresi">
</p>

<p align="center">
  <a href="https://github.com/vechiron/BackpackBattles-TR/releases/latest/download/BackpackBattlesTR-Kurulum.exe"><img src="gorseller/dugme-indir.png" width="210" alt="Yamayı indir"></a>
</p>

<p align="center">
  BackpackBattlesTR-Kurulum.exe, 35 MB · <a href="https://github.com/vechiron/BackpackBattles-TR/releases">Tüm sürümler</a>
</p>

<p align="center">
  Hazırlayan: <b>Vechiron</b>
</p>

<p align="center">
  <a href="https://kick.com/vechiron"><img src="gorseller/dugme-kick.png" width="104" alt="Kick"></a>
  <a href="https://www.youtube.com/@vechiron"><img src="gorseller/dugme-youtube.png" width="134" alt="YouTube"></a>
  <a href="https://discord.gg/pGhysmFGEE"><img src="gorseller/dugme-discord.png" width="128" alt="Discord"></a>
</p>

## Oyunda nasıl görünüyor?

<p align="center">
  <img src="gorseller/esya-ipucu.png" width="49%" alt="Eşya ipucu: Kumbara">
  <img src="gorseller/tarif.png" width="49%" alt="Tarifler: Kral Goobert">
  <img src="gorseller/ana-menu.png" width="49%" alt="Ana menü">
  <img src="gorseller/dukkan.png" width="49%" alt="Dükkân">
</p>

## Gereksinimler

- Backpack Battles'ın Steam sürümü, Windows 10 ya da 11 (64 bit). Oyunun 1.1.9b sürümünde denendi.

Başka bir program kurmanız gerekmez. Oyunu daha önce hiç açmamış olmanız da sorun değil.

## Kurulum

1. Oyunu kapatın.
2. [BackpackBattlesTR-Kurulum.exe](https://github.com/vechiron/BackpackBattles-TR/releases/latest/download/BackpackBattlesTR-Kurulum.exe) dosyasını indirip açın. Nereye indirdiğiniz önemli değil.
3. Program oyunun klasörünü Steam'den kendisi bulur; bulamazsa **Göz At** ile gösterin (içinde `BackpackBattles.exe` olan).
4. **Kur**'a basın. Birkaç saniye sürer, sonra oyunu açabilirsiniz.

Eski sürümü (siyah pencereli olanı) kurduysanız kaldırmanız gerekmez, yeni programı açıp **Kur**'a basın.

### Windows neden "güvenli değil" diyor?

Programı ilk açışınızda Windows "Bilgisayarınızı korudu" ya da "Bilinmeyen yayımcı" uyarısı gösterebilir. **Ek bilgi > Yine de çalıştır** deyin.

Bu uyarı programda zararlı bir şey bulunduğu için değil, program dijital olarak imzalı olmadığı için çıkar. İmza sertifikası her yıl yenilenen, ücretli bir belge; ücretsiz dağıtılan bu yama için alınmadı. Programın kaynak kodu bu depoda, indirdiğiniz dosyayı da [Güvenlik](#güvenlik) bölümündeki kodla doğrulayabilirsiniz.

### Pencerede ne yazıyor?

| yazı | ne yapmalı |
|---|---|
| **Türkçe kurulu** | Bir şey yapmanız gerekmez, oyunu açın. |
| **Türkçe kurulu değil** | **Kur**'a basın. |
| **Başka dil seçili** | Oyunun menüsünden başka bir dil seçilmiş. **Kur**'a basınca Türkçe geri gelir. |
| **Oyun güncellendi** | **Kur**'a basın, Türkçe oyunun yeni sürümüne taşınır. Güncellemede İngilizcesi değişen metinler, yamanın yeni sürümüne kadar İngilizce görünür. |
| **Türkçe eksik** | Yamanın bazı dosyaları silinmiş. **Kur**'a basınca yerine konur. |
| **Başka bir yama kurulu** | Oyun klasöründe başka bir yamanın dosyaları var. Önce onu kaldırın. |

Türkçe, oyunun kendi dil listesinde yer almaz; oyunun menüsünden başka bir dil seçerseniz geri dönmek için bu pencereyi kullanın.

### Kaldırma

Oyunu kapatın, pencerede **Kaldır**'a basın: oyun eski diline döner.

## İngilizce kalanlar

Oyunun logosu ve açılıştaki "Loading..." yazısı İngilizcedir, çünkü bunlar resmin içine çizilmiş.

## Güvenlik

- Programın kodunda internete bağlanan hiçbir şey yoktur; yönetici izni istemez. Alttaki Kick, YouTube ve Discord düğmeleri yalnızca siz tıklarsanız sayfayı tarayıcınızda açar.
- Oyunun paketine (`BackpackBattles.pck`) ve programına (`.exe`) dokunmaz: Türkçe, oyunun yanına ayrı dosyalar olarak eklenir. Bir de oyunun dil ayarı değişir; Kaldır'a basınca eski hâline döner.
- Oyun açıkken hiçbir şey yazmaz.
- İmzasız olduğu ve içinde Node.js taşıdığı için bazı antivirüsler de uyarı verebilir.

İndirdiğiniz dosyayı PowerShell'de `Get-FileHash .\BackpackBattlesTR-Kurulum.exe` ile doğrulayabilirsiniz:

| dosya (sürüm 1.1.0) | SHA-256 |
|---|---|
| `BackpackBattlesTR-Kurulum.exe` | `b74e8d6c3a6577a713925314c4763789ec1e86eb279a7a8e34cfa7dd9050c0f9` |
| `Node.js-LICENSE.txt` | `ed34dd8e3f0a78dbaf00d0444ce8e285b015b765379c2e17880455f70370f8e9` |

## Sorun bildirme

Yanlış, tuhaf ya da İngilizce kalmış bir metin görürseniz [Discord sunucumdan](https://discord.gg/pGhysmFGEE), mümkünse ekran görüntüsüyle bildirin. Kurulum sorununda pencerenin günlüğüne sağ tıklayıp **Günlüğü kopyala** deyin ve metni ekleyin. Bu depo yorumlara ve bildirimlere kapalı.

## Destek

Yama ücretsiz olarak herkesin kullanımına açık. Beğenip destek olmak isteyenler [Kick kanalıma](https://kick.com/vechiron) abone olabilir. Yaptığım öteki Türkçe yamalar [GitHub sayfamda](https://github.com/vechiron?tab=repositories).

Çeviri yapay zekâ desteğiyle (Claude) yapıldı ve oyunda denendi.

<details>
<summary><b>Geliştiriciler ve meraklılar için</b></summary>

### Nasıl çalışır?

- Oyun Godot motoruyla yapılmış. Motor, oyun klasöründeki `override.cfg` dosyasıyla bazı ayarların değiştirilmesine izin verir; program bu dosyaya Türkçe çeviri dosyalarının yerini yazar.
- Oyunun okuduğu çeviri dosyaları (`.translation`) kurulum anında üretilir ve oyun klasöründeki `turkce` klasörüne yazılır.
- Oyunun dil ayarı (`%APPDATA%\Godot\app_userdata\Backpack Battles\<Steam hesabı>\full\backpack.cfg`) Türkçe yapılır. Oyun hiç açılmamışsa bu dosya oluşturulur, kaldırırken silinir.
- Ne yapıldığı `turkce\kurulum.json` dosyasında durur; kaldırırken yalnızca programın yazdığı ve sonradan değişmemiş dosyalar silinir.
- `BackpackBattlesTR-Kurulum.exe` küçük bir C# penceresidir. İçinde resmî Node.js v24.22.1, `tools/` ve `ceviri/tr/` sıkıştırılmış olarak durur; bunlar geçici bir klasöre açılır, pencere kapanınca silinir.
- Node.js kuruluysa pencere olmadan da çalışır: `node tools/pencere-kur.mjs durum --oyun "<oyun klasörü>"` (`kur` ve `geri-al` da var).

### Depo düzeni

| yer | ne |
|---|---|
| `uygulama/` | pencerenin kaynağı (C#, WinForms) ve alttaki simgeler |
| `tools/pencere-kur.mjs` | pencerenin çağırdığı giriş: durum, kur, geri al |
| `tools/override-kur.mjs` | kurulumun kendisi: çeviri dosyalarını üretir, `override.cfg`'yi ve dil ayarını yazar, kaldırırken geri alır |
| `tools/` öteki dosyalar | ikisinin kullandığı yardımcılar: oyunun çeviri dosyası biçimi, oyun paketini okuma, Türkçe metin denetimi, oyun güncellenince taşıma |
| `ceviri/tr/` | Türkçe metinler, oyunun çeviri tablosu başına bir dosya. İngilizce metnin kendisi değil, 16 haneli karması durur; oyun güncellenince hangi metnin değiştiği bununla anlaşılır |

Pencerenin kapak resmi, logosu ve başlık yazı tipi oyundan geldiği için bu depoda yoktur, yalnızca indirilen programın içindedir.

</details>

## İletişim

**Ahmet Gürkan** (Vechiron) · [vechiron@gmail.com](mailto:vechiron@gmail.com)

Oyunun yapımcıları ya da hak sahipleri bu yamayla ilgili her türlü isteği, kaldırılması dahil, bu adrese yazabilir.

*To the developers and rights holders: this is a free, non-commercial fan translation. If you would like anything changed or removed, please write to the address above.*

## Lisans

- Kod (`tools/`, `uygulama/`): MIT, bkz. `LICENSE`.
- Programın içindeki Node.js'in lisansı sürüm sayfasında, `Node.js-LICENSE.txt`.

Backpack Battles'ın adı, görselleri ve özgün metinleri üzerindeki bütün haklar sahiplerine aittir. Bu yama resmî değildir ve oyunun geliştiricileriyle bir bağı yoktur.
