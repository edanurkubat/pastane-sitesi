// js/data/products.js
// Ürün verisi. İleride bir API'ye bağlanılırsa, bu dosyanın export ettiği
// dizi yapısı korunarak fetch() sonucu aynı şekle dönüştürülebilir.

export const products = [
  {
    id: 'p001',
    slug: 'kirmizi-meyveli-cheesecake',
    name: 'Kırmızı Meyveli Cheesecake',
    category: 'cheesecake',
    price: 320,
    oldPrice: null,
    image: 'assets/images/products/cheesecake-kirmizi-meyveli.jpg',
    description: 'Kremsi cheesecake tabanı üzerine taze kırmızı meyve sos ve meyveler.',
    ingredients: ['Krem peynir', 'Bisküvi taban', 'Kırmızı meyve sos', 'Yaş meyve'],
    tags: ['çok satan'],
    rating: 4.8
  },
  {
    id: 'p002',
    slug: 'çikolatali-islak-pasta',
    name: 'Çikolatalı Islak Pasta',
    category: 'pastalar',
    price: 280,
    oldPrice: 320,
    image: 'assets/images/products/pasta-cikolatali-islak.jpg',
    description: 'Yoğun kakao aromalı, sütlü çikolata soslu klasik ıslak pasta.',
    ingredients: ['Kakao', 'Bitter çikolata', 'Süt', 'Tereyağı'],
    tags: ['indirimli'],
    rating: 4.9
  },
  {
    id: 'p003',
    slug: 'antep-fistikli-kurabiye',
    name: 'Antep Fıstıklı Kurabiye',
    category: 'kurabiyeler',
    price: 45,
    oldPrice: null,
    image: 'assets/images/products/kurabiye-antep-fistikli.jpg',
    description: 'Gerçek Antep fıstığı ile hazırlanan, ağızda dağılan kurabiye.',
    ingredients: ['Antep fıstığı', 'Tereyağı', 'Un', 'Pudra şekeri'],
    tags: [],
    rating: 4.7
  },
  {
    id: 'p004',
    slug: 'kirmizi-kadife-cupcake',
    name: 'Kırmızı Kadife Cupcake',
    category: 'cupcake',
    price: 65,
    oldPrice: null,
    image: 'assets/images/products/cupcake-kirmizi-kadife.jpg',
    description: 'Kadife dokulu kek üzerine krem peynirli topping.',
    ingredients: ['Kakao', 'Krem peynir', 'Tereyağı', 'Vanilya'],
    tags: ['yeni'],
    rating: 4.6
  },
  {
    id: 'p005',
    slug: 'karamelli-profiterol',
    name: 'Karamelli Profiterol',
    category: 'tatlilar',
    price: 180,
    oldPrice: null,
    image: 'assets/images/products/tatli-karamelli-profiterol.jpg',
    description: 'İnce hamur toplar arası vanilyalı krema ve karamel sos.',
    ingredients: ['Choux hamuru', 'Vanilyalı krema', 'Karamel sos'],
    tags: ['çok satan'],
    rating: 4.9
  },
  {
    id: 'p006',
    slug: 'tek-katli-dogum-gunu-pastasi',
    name: 'Tek Katlı Doğum Günü Pastası',
    category: 'dogum-gunu',
    price: 450,
    oldPrice: null,
    image: 'assets/images/products/dogumgunu-tek-katli.jpg',
    description: 'Kişiye özel yazı ve renk seçenekleriyle hazırlanan doğum günü pastası.',
    ingredients: ['Vanilyalı pandispanya', 'Krema', 'Şeker hamuru süsleme'],
    tags: [],
    rating: 5.0
  },
  {
    id: 'p007',
    slug: 'ozel-tasarim-dugun-pastasi',
    name: 'Özel Tasarım Düğün Pastası',
    category: 'ozel-tasarim',
    price: 1200,
    oldPrice: null,
    image: 'assets/images/products/ozel-dugun-pastasi.jpg',
    description: 'Talebe göre tamamen özel tasarlanan çok katlı pasta.',
    ingredients: ['Talebe göre değişir'],
    tags: ['özel sipariş'],
    rating: 5.0
  },
  {
    id: 'p008',
    slug: 'filtre-kahve',
    name: 'Filtre Kahve',
    category: 'icecekler',
    price: 60,
    oldPrice: null,
    image: 'assets/images/products/icecek-filtre-kahve.jpg',
    description: 'Taze çekilmiş çekirdeklerden hazırlanan filtre kahve.',
    ingredients: ['Kahve çekirdeği', 'Su'],
    tags: [],
    rating: 4.5
  }
];