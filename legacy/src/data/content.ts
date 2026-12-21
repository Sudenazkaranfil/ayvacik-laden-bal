import { BusinessInfo, FloraItem, Product, Recipe, FaqItem } from '../types';
import { SITE_IMAGES } from './images';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Laden Bal',
  producerName: 'Sadık Karanfil',
  registryNo: '170001019914',
  sinceYear: 2006,
  phone: '05459720349',
  phoneFormatted: '0545 972 03 49',
  instagram: '@ayvacikladenbal',
  instagramUrl: 'https://instagram.com/ayvacikladenbal',
  location: 'Ayvacık, Çanakkale',
  region: 'Ayvacık Yaylaları ve Çevresi',
};

export const TRUST_PILLARS = [
  {
    title: '19+ Yıllık Deneyim',
    value: '2006',
    suffix: '',
    subtitle: 'Kuruluş Yılımız',
    description: "2006'dan bu yana Ayvacık köylerinde arıcılık yapıyoruz. Her mevsim doğadan, her yıl daha iyisini hedefleyerek.",
  },
  {
    title: '%100 Doğal & İlaçsız',
    value: '100',
    prefix: '%',
    suffix: '',
    subtitle: 'Saf Doğa',
    description: 'Bal sezonunun başından itibaren kesinlikle kimyasal ilaç kullanılmaz. Sadece arının emeği, çiçeğin özü.',
  },
  {
    title: 'Yılda Tek Sağım',
    value: '2',
    suffix: ' Saf Ürün',
    subtitle: 'Petek & Süzme',
    description: 'Petek ve süzme. Yılda tek sağım — sekiz farklı bitkinin nektarı, aynı kovanda buluşup eşsiz bir aroma sunar.',
  },
  {
    title: 'Kaynağından Doğrudan',
    value: '1',
    suffix: ' Doğrudan Kaynak',
    subtitle: 'Aracı Yok',
    description: 'Aracı yok, toptancı yok. Kovanlarımızdan doğrudan kapınıza, taze, güvenilir ve özenle paketlenmiş olarak gelir.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'suzme-petek',
    name: 'Süzme & Petek Balı',
    tagline: 'Kahvaltı sofranız için ikisi bir arada özel lezzet',
    description:
      'Kahvaltı sofranız için petek ve süzme balı bir arada. Laden, dilfil, hayıt ve daha fazlasından — yılda bir kez hasat, ilaçsız ve katkısız.',
    weightInfo: 'Süzme ve petek balı bir arada',
    badge: 'Doğal & Ham',
    stockBadge: 'Sınırlı Hasat Stoğu',
    image: SITE_IMAGES.productSuzmePetek,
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
    stockBadge: 'Sınırlı Stok',
    image: SITE_IMAGES.productPetek,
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
    stockBadge: 'Taze Hasat',
    image: SITE_IMAGES.productSuzme,
    features: [
      'Geleneksel dinlendirme ve süzme',
      'Kristalleşebilir doğal canlı enzimler',
      'Kahvaltılar ve doğal tarifler için ideal',
      'İlaçsız kovanlardan saf dolum',
    ],
  },
];

export const FLORA_ITEMS: FloraItem[] = [
  {
    id: 'laden',
    name: 'Laden',
    latinName: 'Cistus creticus',
    icon: '🌸',
    season: 'Nisan - Haziran',
    description: 'Ayvacık yaylaları maki florasının simgesi. Güçlü antioksidan reçinesi ve hoş çiçek aroması ile bala kendine has karakteristik tadını verir.',
    flavorNote: 'Reçineli, hafif baharatlı, zarif çiçeksi tat',
    healingBenefit: 'Doğal antioksidan deposu, hücresel koruma ve zindelik',
  },
  {
    id: 'dilfil',
    name: 'Dilfil',
    latinName: 'Trifolium sp. (Yabani Dağ Yoncası)',
    icon: '🌼',
    season: 'Mayıs - Temmuz',
    description: 'Yabani yonca ve kır çiçeği familyasından. Balın yumuşak içimini ve açık altın sarısı rengini oluşturan en değerli nektar kaynaklarından biridir.',
    flavorNote: 'Kadifemsi yumuşaklık, hafif vanilyamsı tatlılık',
    healingBenefit: 'Sindirim dostu, rahatlatıcı ve yumuşak içim dengesi',
  },
  {
    id: 'hayit',
    name: 'Hayıt',
    latinName: 'Vitex agnus-castus',
    icon: '🌿',
    season: 'Haziran - Ağustos',
    description: 'Dere yatakları ve vadi yamaçlarında yetişen şifalı bitki. Boğazı yakmayan, aromatik ferahlık veren meşhur nefasetini katar.',
    flavorNote: 'Ferahlatıcı otsu rayiha, boğazda ipeksi his',
    healingBenefit: 'Hormonal denge, bağışıklık kalkanı ve üst solunum rahatlatıcı',
  },
  {
    id: 'karacalti',
    name: 'Karaçaltı',
    latinName: 'Paliurus spina-christi',
    icon: '🌵',
    season: 'Mayıs - Haziran',
    description: 'Çaltı dikeni olarak da bilinir. Koyu kehribar rengi, yüksek mineral değeri ve antibakteriyel enzim yoğunluğuyla bilinir.',
    flavorNote: 'Derin, gövdeli, karamelimsi buruk rayiha',
    healingBenefit: 'Böbrek ve idrar yolları sağlığı, güçlü antimikrobiyal etki',
  },
  {
    id: 'liken',
    name: 'Liken',
    latinName: 'Flora Dağ Likeni',
    icon: '🪨',
    season: 'Tüm Yıl',
    description: 'Ayvacık yaylalarının tertemiz kayalıklarında yetişen liken dokusu; bölgenin saf doğasının mikroflora zenginliğini taşır.',
    flavorNote: 'Doğal dağ ormanı esintisi, mineral notas',
    healingBenefit: 'Dünyanın en temiz havasının mikroflora biyoçeşitliliği',
  },
  {
    id: 'mese',
    name: 'Meşe',
    latinName: 'Quercus petraea',
    icon: '🌳',
    season: 'Temmuz - Ağustos',
    description: 'Asırlık meşe ormanlarının salgısı. Prolin değeri ve mineral açısından son derece zengin, gövdeli bir bal rayihası kazandırır.',
    flavorNote: 'Koyu renkli, yoğun pekmezimsi doygun tat',
    healingBenefit: 'Yüksek prolin ve demir-mineral deposu, kan yapıcı özellik',
  },
  {
    id: 'halat',
    name: 'Halat Otu',
    latinName: 'Ayvacık Yöresi Kır Çiçeği',
    icon: '🌾',
    season: 'Haziran - Temmuz',
    description: 'Ayvacık köylerine özgü kır ve mera çiçeği. Bala yumuşak vanilyamsı ve çiçeksi hafifliği kazandıran yerel zenginliktir.',
    flavorNote: 'Taze kır kokusu, berrak ve narin tat',
    healingBenefit: 'Mide ferahlığı, sabah enerjisi ve canlılık',
  },
  {
    id: 'cam',
    name: 'Çam',
    latinName: 'Pinus brutia (Ayvacık Çamı)',
    icon: '🌲',
    season: 'Ağustos - Eylül',
    description: 'Ayvacık ve çevresinin tertemiz çam ormanlarının çam balı salgısı. Boğazı yakmayan kıvamı ve uzun süre dayanıklılığı tamamlar.',
    flavorNote: 'Reçineli serinlik, hafif tatlı dengeli gövde',
    healingBenefit: 'Boğaz yumuşatıcı, öksürük ve nefes açıcı etki',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Balınız zamanla donar veya kristalleşir mi?',
    answer:
      'Evet, saf ve ham balın zamanla kristalleşmesi (halk arasında donması) tamamen doğaldır ve balın hiçbir ısıl işlem görmediğinin, canlı enzimlerinin ve doğal polenlerinin korunduğunun en kesin göstergesidir. Endüstriyel ballar rafta berrak kalsın diye yüksek ısıyla pastörize edilir ve tüm şifasını kaybeder. Donan balınızı doğrudan krem kıvamında tüketebilir veya dilerseniz kavanozu 45°C’yi aşmayan ılık suda (benmari usulü) bekleterek akışkan hale getirebilirsiniz.',
    category: 'Doğallık & Özellik',
  },
  {
    id: 'faq-2',
    question: 'Çocuklar için tüketim tavsiyesi nedir?',
    answer:
      'Tüm dünyada kabul edilen sağlık standartlarına göre 1 yaşından küçük bebeklere bağışıklık sistemi olgunlaşmadığı için hiçbir bal verilmemelidir. 1 yaşından büyük çocuklarda ve yetişkinlerde ise Ayvacık yaylalarının kimyasal ilaçsız ham balı; sabah kahvaltılarında doğal enerji, bağışıklık desteği ve kış aylarında boğazı yumuşatmak için güvenle tüketilebilir.',
    category: 'Tüketim & Sağlık',
  },
  {
    id: 'faq-3',
    question: 'Balı nasıl ve nerede muhafaza etmeliyim?',
    answer:
      'Bal kesinlikle buzdolabına konmamalıdır. Oda sıcaklığında (18–24°C), kapağı sıkıca kapalı ve doğrudan güneş ışığı almayan nemsiz bir kiler veya mutfak dolabında muhafaza edilmelidir. Balın canlı enzimlerini korumak için kavanoza ıslak kaşık sokulmamalı, tercihen tahta veya porselen kaşık kullanılmalıdır.',
    category: 'Saklama Koşulları',
  },
  {
    id: 'faq-4',
    question: 'Kargo kaç günde ulaşır ve ambalajınız kırılmaya karşı güvenli mi?',
    answer:
      'Siparişiniz onaylandığında aynı gün veya en geç ertesi iş günü özenle hazırlanarak kargoya verilir; Türkiye geneline ortalama 1–3 iş günü içerisinde ulaşır. Cam kavanozlarımız ve peteklerimiz özel kalın koruyucu strafor ve darbeye dayanıklı hava kanallı ambalajlarla paketlenir. Kargoda yaşanabilecek herhangi bir kırılma veya sızma durumunda, doğrudan bizimle iletişime geçtiğinizde koşulsuz olarak anında yeni ürününüz ücretsiz gönderilir.',
    category: 'Kargo & Teslimat',
  },
  {
    id: 'faq-5',
    question: 'Neden yılda sadece 1 kez sağım (hasat) yapıyorsunuz?',
    answer:
      'Ticari ve endüstriyel arıcılıkta kovanlar sezon boyunca 3–5 kez sağılarak yüksek tonaj hedeflenir. Biz ise arılarımızın doğal döngüsünü bozmadan, ilkbahardan sonbahara kadar Ayvacık yaylalarında açan tüm 8 bitkinin (laden, hayıt, dilfil, çam vb.) nektarının peteklerde tamamen olgunlaşmasını bekleriz. Ağustos sonundaki tek sağım sayesinde tüm mevsimin şifası ve yoğun aroması tek bir kovan lezzetinde buluşur.',
    category: 'Üretim Felsefesi',
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'tahini-toast',
    name: 'Laden Ballı Tahini Toast',
    type: 'Kahvaltılık',
    emoji: '🍞',
    description: 'Sabahın en sade ve en lezzetli tarifi. Tahin ve Laden Balı birleşince kahvaltı sofrası başkalaşır.',
    prepTime: '5 Dakika',
    difficulty: 'Çok Kolay',
    ingredients: [
      '2 dilim ekşi mayalı köy ekmeği',
      '2 yemek kaşığı taze çifte kavrulmuş tahin',
      '1.5 - 2 yemek kaşığı saf Ayvacık Laden Balı',
      'İsteğe bağlı: Kavrulmuş susam veya ceviz içi',
    ],
    instructions:
      'Ekşi mayalı ekmekleri tavada veya ekmek kızartma makinesinde altın sarısı olana dek kızartın. Üzerine ılıkken tahini yayın, ardından cömertçe Laden Balı gezdirin. Susam veya ince kıyılmış ceviz serperek hemen sıcak servis edin.',
  },
  {
    id: 'yulaf-kurabiye',
    name: 'Ballı Cevizli Yulaf Kurabiyesi',
    type: 'Sağlıklı Tatlı',
    emoji: '🍯',
    description: 'Şeker kullanmadan hazırlanan, Laden Balının doğal tatlılığıyla tatlandırılan sağlıklı fırın kurabiyesi.',
    prepTime: '20 Dakika',
    difficulty: 'Kolay',
    ingredients: [
      '1 su bardağı ince öğütülmüş yulaf ezmesi',
      '3 yemek kaşığı saf Ayvacık Laden Balı',
      '½ su bardağı iri dövülmüş yerli Ayvacık cevizi',
      '1 adet organik köy yumurtası',
      '1 çay kaşığı toz Seylan tarçını',
    ],
    instructions:
      'Tüm malzemeleri derin bir kapta homojen bir kıvam alana kadar yoğurun. Yağlı kağıt serili fırın tepsisine kaşık yardımıyla ceviz büyüklüğünde porsiyonlar halinde dizin. Önceden ısıtılmış 180°C fırında 12-14 dakika üzeri pembeleşene kadar pişirin.',
  },
  {
    id: 'enerji-karisimi',
    name: 'Antrenman Öncesi Enerji Karışımı',
    type: 'Fit & Sporcu',
    emoji: '💪',
    description: 'Doğal şeker ve protein kombinasyonu. Spora 30 dakika önce al, arının saf enerjisini hisset.',
    prepTime: '2 Dakika',
    difficulty: 'Pratik',
    ingredients: [
      '1 tatlı kaşığı saf Ayvacık Laden Balı',
      '1 tatlı kaşığı şekersiz doğal fıstık ezmesi',
      'Bir tutam toz tarçın',
      '5-6 adet çiğ badem',
    ],
    instructions:
      'Küçük bir kasede bal ve fıstık ezmesini pürüzsüzce karıştırın. Üzerine bir tutam tarçın serpip çiğ bademleri ekleyin. Antrenman veya yoğun tempolu bir günden 30 dakika önce tüketin.',
  },
];

export const COMPARISON_DATA = [
  {
    feature: 'Hasat Sıklığı',
    industrial: 'Yılda 3-5 kez sağım, hızlı devir',
    laden: 'Yılda yalnızca 1 kez sağım, tam olgunlaşmış',
  },
  {
    feature: 'İlaç & Kimyasal Kullanımı',
    industrial: 'Mevsim boyunca sentetik varroa ilaçları',
    laden: 'Bal sezonu başından itibaren kesinlikle ilaçsız',
  },
  {
    feature: 'Isıl İşlem & Pastörizasyon',
    industrial: 'Kristalleşmesin diye yüksek ısıda eritilir',
    laden: 'Ham bal (raw honey), asla ısıl işlem görmez',
  },
  {
    feature: 'Besin & Enzim Değeri',
    industrial: 'Isıtma sonucu canlı enzimler ve polen ölür',
    laden: 'Tüm canlı enzimler, polenler ve propolis korunur',
  },
  {
    feature: 'Üretim Yeri & Kaynak',
    industrial: 'Anonim harmanlanmış ithal/farklı ballar',
    laden: 'Ayvacık yaylaları ve çevresi · Tek arıcı kovanı',
  },
];
