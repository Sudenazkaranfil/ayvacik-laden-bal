# Ayvacık Laden Bal

Çanakkale Ayvacık'ta 2006'dan beri arıcılık yapan ailemizin sitesi: [ayvacikladenbal.com.tr](https://ayvacikladenbal.com.tr).
Sitenin ilk sürümünü Google AI Studio ve Claude ile React + Vite olarak hazırlamıştım. Bu depo, aynı içeriği ve
tasarım birikimini **Next.js (App Router) + TypeScript + Tailwind v4** ile statik olarak yeniden kurduğum ikinci sürümdür.

## Ekran görüntüleri

| Masaüstü | Mobil |
|---|---|
| ![masaüstü](docs/ekran-goruntuleri/masaustu.webp) | ![mobil](docs/ekran-goruntuleri/mobil.webp) |

## Amaç

- Sağlam bir SEO temeli: içerik HTML'de hazır, JSON-LD, sitemap, OG görseli.
- Hızlı ve erişilebilir bir mobil deneyim.
- Siparişlerin geldiği WhatsApp mesajının ilk sürümle **birebir aynı** kalması.
- Gıdada sağlık beyanı kurallarına uygun, tat ve kullanım odaklı bir dil.

## Tasarım kararları: "Kovan Defteri"

Değerlendirilen üç yön şunlardı: Kovan Defteri, Petek Işığı ve Maki Yaylası. Kovan Defteri seçildi, çünkü mevcut orman yeşili ve bal sarısı kimliğini korurken onu sadeleştiriyor ve logodaki ince altın altıgenle birebir uyuyor.
Bu sürümün ilk taslağı Catering'e fazla benzediği için ikinci turda bal kimliği öne çıkarıldı: bej zeminler bal kremasına döndü; bal rengi bant, petek motifleri ve ilk sürümdeki polen efekti eklendi.

- **Renk:** orman yeşili `#16261A`, bal sarısı `#C8830A` (metinde kontrast için `#8A5300`), bal kreması `#FFFAF0` / `#FBEFD4`.
  Ailemizin diğer işi Ayvacık Catering'in keten zemini, zeytin yeşili ve kiremit renginden bilinçli olarak uzak durur.
  Bal rengi tam genişlikte bir bant ve altından süzülen bal damlaları sitenin imzasıdır.
- **Yazı tipleri:** ilk sürümün yazı tipleri marka sürekliliği için korundu: Cormorant Garamond (başlıklar) ve Plus Jakarta Sans (metin).
  `next/font` ile derlemede indirilir ve sitenin kendi sunucusundan servis edilir; Google Fonts'a istek gitmez.
  Cormorant Garamond varsayılan olarak eski stil rakam kullandığı için ("%0" → "%o", "1" → "ı" gibi okunuyordu)
  bütün sayfada `font-variant-numeric: lining-nums` açık.
- **Motif:** logodaki altıgen her yerde: altıgen (petek) çerçeveli giriş fotoğrafı, petek dizilimli galeri, çizilerek beliren altıgen ikonlar.
- **8 px ızgara:** Tailwind'de `--spacing: 0.5rem`, yani `p-1` = 8 px, `p-2` = 16 px.
- **Hareket:** zengin ama ölçülü.
  - **Uçuşan polenler:** ilk sürümdeki polen efektinin hafifletilmiş hâli. Canvas'ta çiziliyor, parlama görüntüsü bir kez hazırlanıyor. Sayfa yüklendikten sonra başlıyor, giriş bölümü ekranda değilse veya sekme gizliyse duruyor. Fareyle hafifçe itilebiliyor.
  - **Diğer efektler:** CSS hareket yolunda uçan bir arı, nabız gibi atan bal ışığı, fotoğrafın arkasında dönen altın altıgen ve damlayan bal.
  - **Kaydırma efektleri:** kaydırmayla sırayla gelen kartlar ve soldan büyüyen takvim çubukları. Bunlar JS kullanmadan CSS scroll-driven animasyonlarla yapıldı.
  - **Azaltılmış hareket:** `prefers-reduced-motion` açıkken bunların hepsi kapanıyor, polenler de çizilmiyor. Bu davranış testle doğrulanıyor.
- **Fotoğraflar:** yalnızca sitedeki gerçek fotoğraflar kullanıldı, stok fotoğraf yok. Eksikler [docs/fotograf-plani.md](docs/fotograf-plani.md) dosyasında listelendi.
- **İçerik:** sağlık iddiaları tat ve kullanım odaklı ifadelerle değiştirildi. Kuruluş yılı, ilaçsızlık, kargo, kırılma ve
  kayıt bilgileri sahibince teyit edildi; SSS'ye iade kuralı eklendi. Ürün fotoğraflarında ürün gerçek, arka plan
  dijital düzenleme olduğu için sitede bunu belirten bir not var.
  Ayrıntılar [docs/icerik-degisiklikleri.md](docs/icerik-degisiklikleri.md) dosyasında.
  **Açık konu:** bitki listesindeki "halat (otu)" büyük ihtimalle "ahlat" (yabani armut, *Pyrus elaeagnifolia*)
  yazım hatası; teyit edilince bitki kartı ve metindeki dört geçiş düzeltilecek.
- **WhatsApp butonu dört yerde:** üst menü, giriş bölümü, sipariş penceresi ve mobil sabit buton. Diğer "Sipariş Ver" butonları pencereyi açar.

## Neden Next.js?

- **Statik dışa aktarım** (`output: "export"`) sayesinde sunucu gerektirmez, Netlify'a sürükle-bırak yüklenebilir.
- **Server components:** bölümlerin hepsi sunucuda HTML'e dönüşür. İstemcide çalışan yalnızca sipariş
  penceresi, onu açan butonlar, mobil menü ve isteğe bağlı Instagram akışıdır.
- `next/font`, Metadata API, `sitemap.ts`, `robots.ts` ve `opengraph-image.tsx` ile SEO dosyaları koddan üretilir.

## Proje yapısı

```
src/app/            layout, sayfa, sitemap, robots, OG görseli, ikonlar, 404
src/components/     bölümler (server), OrderDialog/OrderButton/MobileMenu/InstagramFeed (client)
src/content/site.ts tüm metinler: ürünler, SSS, bitkiler, iletişim
src/lib/order.ts    WhatsApp sipariş mesajı (saf fonksiyon)
src/lib/jsonld.ts   LocalBusiness + Product JSON-LD (yalnız gerçek bilgiler)
assets-src/images/  kaynak fotoğraflar → npm run images → public/img (AVIF + WebP)
legacy/             ilk sürüm (React + Vite); sipariş mesajı eşdeğerlik testi için
tests/unit          Vitest
tests/e2e           Playwright
```

## Test ve kalite sonuçları

| Kontrol | Sonuç |
|---|---|
| Vitest (sipariş mesajı, Behold ayrıştırıcı) | 9/9 geçti |
| Playwright | 20/20 geçti |
| ↳ WhatsApp eşdeğerliği: ilk sürümle yan yana, 6 senaryo | aynı URL |
| ↳ 360 / 390 / 768 / 1280 / 1440 px | yatay taşma yok, konsol hatası yok |
| ↳ WhatsApp butonu sayısı | 4 (üst menü, giriş, pencere, mobil) |
| ↳ SSS (kargo, iade, kırılma), yapışkan menü, mobil buton, polenler, azaltılmış hareket, JSON-LD, robots, sitemap | geçti |
| TypeScript `tsc --noEmit` | hatasız |

**Lighthouse** (yerel sunucu, Lighthouse 13; raporlar [docs/lighthouse](docs/lighthouse) klasöründe):

| | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP |
|---|---|---|---|---|---|
| **Mobil** | **93–97** | **100** | **100** | **100** | 0,9 sn |
| **Masaüstü** | **100** | **100** | **100** | **100** | 0,3 sn |

Mobil performansı 100'den aşağı çeken tek ölçüt, Next.js/React çalışma zamanının 4× CPU yavaşlatması altındaki
Total Blocking Time'ıdır (~200–330 ms). Polen animasyonu sayfa yüklendikten sonra başladığı için LCP'yi etkilemez.

## Komutlar

```bash
npm install
```

```bash
npm run dev          # geliştirme sunucusu
```

```bash
npm run build        # statik çıktı: out/
```

```bash
npm test             # Vitest
```

```bash
npm --prefix legacy install   # eşdeğerlik testi için ilk sürüm (bir kez)
```

```bash
npm run build && npm run test:e2e   # Playwright (bu sürüm :4173, ilk sürüm :4174)
```

```bash
npm run images       # assets-src/images → public/img (AVIF + WebP)
```

### Instagram akışı (isteğe bağlı)

[Behold.so](https://behold.so) üzerinde bir JSON akışı oluşturun ve kimliğini derleme ortamına verin:

```bash
NEXT_PUBLIC_BEHOLD_FEED_ID=xxxxxxxx npm run build
```

Kimlik verilmezse ya da akış çekilemezse "Son paylaşımlar" bölümü hiç görünmez.

## Netlify'da yayınlama

**Git ile:** Netlify'da *Add new site → Import from Git* ile bu depoyu seçin. `netlify.toml` hazırdır
(derleme komutu `npm run build`, yayın klasörü `out`). İsterseniz *Site settings → Environment variables*
bölümüne `NEXT_PUBLIC_BEHOLD_FEED_ID` ekleyin. Son olarak *Domain management* bölümünden `ayvacikladenbal.com.tr` alan adını bağlayın.

**Sürükle-bırak:** `npm run build` komutunu çalıştırın, ardından `out/` klasörünü (ya da hazır `ayvacik-laden-bal-netlify.zip` dosyasının içeriğini)
[app.netlify.com/drop](https://app.netlify.com/drop) adresine bırakın.

`public/_headers` dosyası şu önbellek ayarlarını içerir: `/_next/static/*` için 1 yıl ve `immutable`, `/img/*` için 30 gün,
HTML için her istekte yeniden doğrulama. Ayrıca temel güvenlik başlıklarını ekler.

### Google Search Console

İlk sürümdeki `google-site-verification` kodu `src/app/layout.tsx` içinde `metadata.verification.google` olarak
korunur. Böylece yeni sürüm yayına girince doğrulama düşmez; bunu bir Playwright testi de kontrol eder.
Yayından sonra Search Console'da *Site haritaları* bölümüne `sitemap.xml` adresini
(`https://ayvacikladenbal.com.tr/sitemap.xml`) gönderin. `robots.txt` de bu adresi gösterir.

---

İlk sürüm Google AI Studio ve Claude ile hazırlandı; bu sürüm Claude Code ile geliştirildi.
