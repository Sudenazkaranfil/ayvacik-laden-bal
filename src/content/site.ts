/**
 * Sitenin tüm metinleri. Ürün, politika ve iletişim bilgileri ilk sürümün
 * content.ts dosyasından birebir alınmıştır.
 *
 * DEĞİŞTİRİLENLER (yalnızca sağlık/abartı ifadeleri, sahibince onaylandı) için
 * docs/icerik-degisiklikleri.md dosyasına bakın.
 */

export const SITE_URL = 'https://ayvacikladenbal.com.tr';

export const BUSINESS = {
  name: 'Laden Bal',
  brand: 'Ayvacık Laden Bal',
  producerName: 'Sadık Karanfil',
  registryNo: '170001019914',
  sinceYear: 2006,
  phone: '05459720349',
  phoneFormatted: '0545 972 03 49',
  phoneE164: '+905459720349',
  instagram: '@ayvacikladenbal',
  instagramUrl: 'https://instagram.com/ayvacikladenbal',
  location: 'Ayvacık, Çanakkale',
  region: 'Ayvacık Yaylaları ve Çevresi',
} as const;

export const SEO = {
  title: "Ayvacık Laden Bal — Ayvacık Yaylaları Doğal Bal · 2006'dan Beri",
  description:
    "Ayvacık yaylaları ve çevresinde 2006'dan bu yana üretilen ilaçsız, katkısız doğal laden, dilfil ve çam balı. Kovanımızdan doğrudan sofranıza saf petek ve süzme bal.",
};

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  weightInfo: string;
  badge: string;
  image: ImageName;
  imageAlt: string;
  features: string[];
}

export type ImageName =
  | 'family_story'
  | 'gallery_1'
  | 'gallery_2'
  | 'gallery_3'
  | 'gallery_4'
  | 'logo'
  | 'product_petek'
  | 'product_suzme'
  | 'product_suzme_petek';

export const PRODUCTS: Product[] = [
  {
    id: 'suzme-petek',
    name: 'Süzme & Petek Balı',
    tagline: 'Kahvaltı sofranız için ikisi bir arada özel lezzet',
    description:
      'Kahvaltı sofranız için petek ve süzme balı bir arada. Laden, dilfil, hayıt ve daha fazlasından — yılda bir kez hasat, ilaçsız ve katkısız.',
    weightInfo: 'Süzme ve petek balı bir arada',
    badge: 'Doğal & Ham',
    image: 'product_suzme_petek',
    imageAlt: 'Laden Bal etiketli kapta petek ve süzme bal',
    features: [
      'Yılda tek sağım özel hasat',
      'İlaçsız ve katkısız üretim',
      'Doğal petek ve süzme bal dengesi',
      'Ayvacık yaylaları zengin flora aroması',
    ],
  },
  {
    id: 'petek-bali',
    name: 'Doğal Petek Balı',
    tagline: 'Arının peteği sırladığı andaki gibi, tamamen el değmeden',
    description:
      'Laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam nektarlarının buluştuğu bal — doğal peteğiyle birlikte. Hiç süzülmemiş, yılda bir kez hasat.',
    weightInfo: 'Doğal peteğiyle birlikte · Katkısız',
    badge: 'Ham & Sırlı',
    image: 'product_petek',
    imageAlt: 'Çerçevesiyle doğal petek bal',
    features: [
      'Arıların kendi ördüğü doğal petek',
      'Isıl işlem veya filtrasyon görmemiş',
      'Yılda tek sağım özel hasat',
      'Bozulmamış doğal petek gözleri',
    ],
  },
  {
    id: 'suzme-bali',
    name: 'Saf Süzme Balı',
    tagline: 'Sekiz farklı bitkinin nektarını taşıyan yoğun akışkanlık',
    description:
      'Sekiz farklı bitkinin nektarını taşıyan akışkan bal. Geleneksel yöntemle süzülmüş, yılda bir kez hasat edilmiş. Her damla Ayvacık’ın özü.',
    weightInfo: 'Geleneksel soğuk süzüm · Cam kavanoz',
    badge: '%100 Saf Çiçek & Çam',
    image: 'product_suzme',
    imageAlt: 'Laden Bal etiketli cam kavanozda süzme bal',
    features: [
      'Geleneksel dinlendirme ve süzme',
      'Kristalleşebilir doğal canlı enzimler',
      'Kahvaltılar ve doğal tarifler için ideal',
      'İlaçsız kovanlardan saf dolum',
    ],
  },
];

/** İlk sürümdeki TRUST_PILLARS. Yalnız deneyim yılı sahibin isteğiyle 19+ → 20 yapıldı. */
export const PILLARS = [
  {
    title: '20 Yıllık Deneyim',
    value: '2006',
    subtitle: 'Kuruluş Yılımız',
    description:
      "2006'dan bu yana Ayvacık köylerinde arıcılık yapıyoruz. Her mevsim doğadan, her yıl daha iyisini hedefleyerek.",
  },
  {
    title: '%100 Doğal & İlaçsız',
    value: '%100',
    subtitle: 'Saf Doğa',
    description:
      'Kovanlarımızda kesinlikle kimyasal ilaç kullanılmaz. Sadece arının emeği, çiçeğin özü.',
  },
  {
    title: 'Yılda Tek Sağım',
    value: '2',
    subtitle: 'Petek & Süzme',
    description:
      'Petek ve süzme. Yılda tek sağım — sekiz farklı bitkinin nektarı, aynı kovanda buluşup eşsiz bir aroma sunar.',
  },
  {
    title: 'Kaynağından Doğrudan',
    value: '1',
    subtitle: 'Aracı Yok',
    description:
      'Aracı yok, toptancı yok. Kovanlarımızdan doğrudan kapınıza, taze, güvenilir ve özenle paketlenmiş olarak gelir.',
  },
];

/** İlk sürümdeki "Endüstriyel ballar" karşılaştırma tablosunun yalnızca bizim sütunumuz. */
export const PRACTICES = [
  { label: 'Hasat', text: 'Yılda yalnızca 1 kez sağım, tam olgunlaşmış' },
  { label: 'İlaç', text: 'Kovanlarımızda kesinlikle ilaçsız üretim' },
  { label: 'Isıl işlem', text: 'Ham bal, ısıl işlem görmez' },
  { label: 'Kaynak', text: 'Ayvacık yaylaları ve çevresi · Tek arıcı kovanı' },
];

export interface Flora {
  id: string;
  name: string;
  /** Yalnızca gerçek bilimsel adı olanlarda gösterilir. */
  latinName?: string;
  season: string;
  description: string;
  flavorNote: string;
  /** İlk sürümdeki "Şifa & Doğal Fayda" alanının yerine: kullanım önerisi. */
  atTable?: string;
}

export const FLORA: Flora[] = [
  {
    id: 'laden',
    name: 'Laden',
    latinName: 'Cistus creticus',
    season: 'Nisan - Haziran',
    description:
      'Ayvacık yaylaları maki florasının simgesi. Reçinemsi kokusu ve hoş çiçek aromasıyla bala kendine has karakterini verir.',
    flavorNote: 'Reçineli, hafif baharatlı, zarif çiçeksi tat',
    atTable: 'Kahvaltıda tahinle çok yakışır',
  },
  {
    id: 'dilfil',
    name: 'Dilfil',
    latinName: 'Trifolium sp.',
    season: 'Mayıs - Temmuz',
    description:
      'Yabani yonca ve kır çiçeği familyasından. Balın yumuşak içimini ve açık altın sarısı rengini oluşturan en değerli nektar kaynaklarından biridir.',
    flavorNote: 'Kadifemsi yumuşaklık, hafif vanilyamsı tatlılık',
    atTable: 'Yumuşak içimiyle çaya ve yoğurda uygun',
  },
  {
    id: 'hayit',
    name: 'Hayıt',
    latinName: 'Vitex agnus-castus',
    season: 'Haziran - Ağustos',
    description: 'Dere yatakları ve vadi yamaçlarında yetişir. Bala otsu, aromatik bir ferahlık katar.',
    flavorNote: 'Ferahlatıcı otsu rayiha, boğazda ipeksi his',
    atTable: 'Otsu, ferah bir koku bırakır',
  },
  {
    id: 'karacalti',
    name: 'Karaçaltı',
    latinName: 'Paliurus spina-christi',
    season: 'Mayıs - Haziran',
    description: 'Çaltı dikeni olarak da bilinir. Bala koyu kehribar rengi ve gövdeli bir tat katar.',
    flavorNote: 'Derin, gövdeli, karamelimsi buruk rayiha',
    atTable: 'Koyu rengi ve karamelimsi tadıyla peynirin yanına',
  },
  {
    id: 'liken',
    name: 'Liken',
    season: 'Tüm Yıl',
    description: 'Ayvacık yaylalarının kayalıklarında yetişir; bölgenin doğasının bir parçasıdır.',
    flavorNote: 'Doğal dağ ormanı esintisi, mineral notalar',
  },
  {
    id: 'mese',
    name: 'Meşe',
    latinName: 'Quercus petraea',
    season: 'Temmuz - Ağustos',
    description: 'Asırlık meşe ormanlarının salgısı. Bala koyu renk ve gövdeli bir rayiha kazandırır.',
    flavorNote: 'Koyu renkli, yoğun pekmezimsi doygun tat',
    atTable: 'Koyu, pekmezimsi tadıyla ekmeğe sürmeye uygun',
  },
  {
    id: 'halat',
    name: 'Halat Otu',
    season: 'Haziran - Temmuz',
    description:
      'Ayvacık köylerine özgü kır ve mera çiçeği. Bala yumuşak vanilyamsı ve çiçeksi hafifliği kazandıran yerel zenginliktir.',
    flavorNote: 'Taze kır kokusu, berrak ve narin tat',
    atTable: 'Hafif çiçeksi tadıyla sabah kahvaltısına',
  },
  {
    id: 'cam',
    name: 'Çam',
    latinName: 'Pinus brutia',
    season: 'Ağustos - Eylül',
    description:
      'Ayvacık ve çevresinin çam ormanlarından gelen salgı. Yumuşak kıvamıyla balın dengesini tamamlar.',
    flavorNote: 'Reçineli serinlik, hafif tatlı dengeli gövde',
    atTable: 'Dengeli tatlılığıyla her güne uygun',
  },
];

/** Yıllık çizelge: ay indeksleri 0 = Ocak. */
export const CALENDAR = [
  { label: 'Arı Bakımı & Kovan Kontrolleri', range: 'Şubat — Kasım', start: 1, end: 10, bar: 'Kovan Bakımı & Çoğaltma', tone: 'leaf' },
  { label: 'Bal Sezonu (Ayvacık Yaylaları Nektar Akımı)', range: 'Haziran — Eylül', start: 5, end: 8, bar: 'Yoğun Çiçek & Çam Nektarı Toplama', tone: 'honey' },
  { label: 'Bal Sağımı (Yılda Tek Hasat)', range: 'Ağustos Sonu — Eylül Başı', start: 7, end: 8, bar: 'Hasat & Dolum', tone: 'amber' },
] as const;

export const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

export interface Faq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ: Faq[] = [
  {
    id: 'kargo',
    category: 'Kargo & Teslimat',
    question: 'Siparişim ne zaman kargoya verilir, kaç günde ulaşır?',
    answer:
      'Siparişiniz onaylandığında aynı gün veya en geç ertesi iş günü özenle hazırlanarak kargoya verilir; Türkiye geneline ortalama 1–3 iş günü içerisinde ulaşır.',
  },
  {
    id: 'kirilma',
    category: 'Kargo & Teslimat',
    question: 'Kargoda kavanoz kırılır veya sızarsa ne olur?',
    answer:
      'Cam kavanozlarımız ve peteklerimiz özel kalın koruyucu strafor ve darbeye dayanıklı hava kanallı ambalajlarla paketlenir. Kargoda yaşanabilecek herhangi bir kırılma veya sızma durumunda, doğrudan bizimle iletişime geçtiğinizde koşulsuz olarak anında yeni ürününüz ücretsiz gönderilir.',
  },
  {
    id: 'iade',
    category: 'İade',
    question: 'İade kabul ediyor musunuz?',
    answer:
      'Kapağı ve koruyucu ambalajı açılmamış ürünleri teslimden itibaren 14 gün içinde iade edebilirsiniz. Gıda ve hijyen nedeniyle kapağı veya ambalajı açılmış ürünlerin iadesi kabul edilmez. Kargoda kırılan, sızan veya hatalı gelen ürünler için iade beklemeden ücretsiz yeni ürün gönderilir.',
  },
  {
    id: 'kristal',
    category: 'Doğallık',
    question: 'Balınız zamanla donar veya kristalleşir mi?',
    answer:
      'Evet. Ham balın zamanla kristalleşmesi (halk arasında donması) doğaldır ve balın ısıl işlem görmediğini gösterir. Donan balınızı krem kıvamında tüketebilir veya kavanozu 45°C’yi aşmayan ılık suda (benmari usulü) bekleterek yeniden akışkan hale getirebilirsiniz.',
  },
  {
    id: 'cocuk',
    category: 'Tüketim',
    question: 'Çocuklar için tüketim tavsiyesi nedir?',
    answer:
      '1 yaşından küçük bebeklere hiçbir bal verilmemelidir. 1 yaşından büyük çocuklar ve yetişkinler balımızı kahvaltıda, yoğurtta veya ekmek üzerinde tüketebilir.',
  },
  {
    id: 'saklama',
    category: 'Saklama',
    question: 'Balı nasıl ve nerede muhafaza etmeliyim?',
    answer:
      'Bal buzdolabına konmamalıdır. Oda sıcaklığında (18–24°C), kapağı sıkıca kapalı ve doğrudan güneş ışığı almayan nemsiz bir kiler veya mutfak dolabında muhafaza edilmelidir. Kavanoza ıslak kaşık sokulmamalı, tercihen tahta veya porselen kaşık kullanılmalıdır.',
  },
  {
    id: 'tek-hasat',
    category: 'Üretim',
    question: 'Neden yılda sadece 1 kez sağım (hasat) yapıyorsunuz?',
    answer:
      'Arılarımızın doğal döngüsünü bozmadan, ilkbahardan sonbahara kadar Ayvacık yaylalarında açan 8 bitkinin (laden, hayıt, dilfil, çam vb.) nektarının peteklerde tamamen olgunlaşmasını bekleriz. Ağustos sonundaki tek sağım sayesinde tüm mevsimin aroması tek bir kovan lezzetinde buluşur.',
  },
];

export const NAV = [
  { href: '#hikaye', label: 'Hikayemiz' },
  { href: '#urunler', label: 'Ürünler' },
  { href: '#takvim', label: 'Hasat Takvimi' },
  { href: '#sss', label: 'SSS' },
  { href: '#siparis', label: 'İletişim' },
];
