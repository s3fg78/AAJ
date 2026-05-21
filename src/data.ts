import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'espresso',
    nameAr: 'إسبريسو دبل',
    nameEn: 'Double Espresso',
    descriptionAr: 'جرعة مكثفة من أجود حبوب البن المحمصة بعناية لطعم هادف عميق.',
    descriptionEn: 'Double shot of our carefully roasted premium beans for a rich, bold flavor.',
    price: 14,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=600&q=80',
    badgeAr: 'الأكثر طلباً',
    badgeEn: 'Popular',
    isPopular: true
  },
  {
    id: 'vanilla-latte',
    nameAr: 'لاتيه بالفانيليا',
    nameEn: 'Vanilla Latte',
    descriptionAr: 'إسبريسو ناعم مع بخار الحليب وطعم الفانيليا الكلاسيكي الفاخر.',
    descriptionEn: 'Smooth espresso with velvety steamed milk and a signature hint of rich vanilla.',
    price: 18,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80'
  },
  {
    id: 'cappuccino',
    nameAr: 'كابتشينو إيطالي',
    nameEn: 'Italian Cappuccino',
    descriptionAr: 'تراث إيطالي أصيل — رغوة رغدة كثيفة وبن محمص بامتياز فني.',
    descriptionEn: 'An authentic Italian masterpiece with thick luxurious milk foam and flawless espresso.',
    price: 16,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80'
  },
  {
    id: 'cold-brew',
    nameAr: 'كولد برو منقوع',
    nameEn: 'Cold Brew',
    descriptionAr: 'قهوة مبردة مقطرة بعناية تُنقع لمدة ١٨ ساعة لطعم سلس ومنعش.',
    descriptionEn: 'Slow-steeped cold coffee of more than 18 hours, crafting a ultra-smooth refreshing drink.',
    price: 22,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1568649929103-28ffbefaca1e?w=600&q=80',
    badgeAr: 'مميز وجديد',
    badgeEn: 'New',
    isNew: true
  },
  {
    id: 'chocolate-cake',
    nameAr: 'كيك الشوكولاتة الداكنة',
    nameEn: 'Dark Chocolate Cake',
    descriptionAr: 'طبقات كثيفة غنية من الشوكولاتة البلجيكية مع كريمة الغناش الفاخرة.',
    descriptionEn: 'Decadent layers of genuine premium Belgian chocolate infused with thick luxurious chocolate ganache.',
    price: 26,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
    badgeAr: 'الأكثر مباعة',
    badgeEn: 'Best Seller',
    isPopular: true
  },
  {
    id: 'croissant',
    nameAr: 'كرواسون زبدة فرنسي',
    nameEn: 'French Butter Croissant',
    descriptionAr: 'طازج يومياً بالزبدة الفاخرة — هش ومقرمش من الخارج ومنساب من الداخل.',
    descriptionEn: 'Baked fresh daily using premium butter. Flaky golden layers on the outside, soft and airy inside.',
    price: 12,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80'
  },
  {
    id: 'donut',
    nameAr: 'دونات النوتلا',
    nameEn: 'Nutella Donut',
    descriptionAr: 'دونات طازجة مخملية محشوة بالنيوتيلا الكريمية الغنية ومزينة بالسكر البودرة ناصع البياض.',
    descriptionEn: 'Fluffy fresh-baked donut generously filled with creamy Nutella chocolate, finished with fine icing sugar.',
    price: 14,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80',
    badgeAr: 'جديد',
    badgeEn: 'New',
    isNew: true
  },
  {
    id: 'cheesecake',
    nameAr: 'تشيز كيك التوت',
    nameEn: 'Blueberry Cheesecake',
    descriptionAr: 'قاعدة بسكويت مقرمشة مخبوزة مع طبقة جبن كريمي حريري وصلصة التوت البري الطازج.',
    descriptionEn: 'Crunchy golden biscuit crust topped with rich velvet cream cheese and sweetened berry compote.',
    price: 24,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80'
  }
];

export const COFFEE_INFO = {
  addressAr: '7279 حي المغرزات، RHRB2988 - أبي سفيان بن حرب، الرياض 12483، المملكة العربية السعودية',
  addressEn: '7279 Al Mughrizat District, Obi Sufyan bin Harb, Riyadh 12483, Kingdom of Saudi Arabia',
  phone: '+966567658198',
  phoneFormatted: '+966 56 765 8198',
  hoursAr: 'الأحد – الخميس: 7:00 ص – 12:00 م | الجمعة – السبت: 8:00 ص – 1:00 ص',
  hoursEn: 'Sunday – Thursday: 7:00 AM – 12:00 PM | Friday – Saturday: 8:00 AM – 1:00 AM',
  servicesAr: 'تناول داخل المقهى · Takeaway · جلسات خارجية راقية · واي فاي مجاني الصبيب',
  servicesEn: 'Dine-in · Takeaway · Premium Outdoor seating · High speed free Wi-Fi'
};

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80', descriptionAr: 'أجواء داخلية مريحة للإبداع والعمل', descriptionEn: 'Warm indoor atmosphere for productivity and conversations' },
  { url: 'https://images.unsplash.com/photo-1507914372368-b2b085b925a1?w=600&q=80', descriptionAr: 'أجود أنواع البن المختص يتم إعداده بعناية فائقة', descriptionEn: 'Indulging specialty coffee beans poured with accuracy' },
  { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', descriptionAr: 'فن اللاتيه رائع بأيدي باريستا محترفون', descriptionEn: 'Vibrant latte art crafted by skilled artisans' },
  { url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&q=80', descriptionAr: 'حلويات طازجة ومقرمشات لتكتمل مع رشفاتك اللذيذة', descriptionEn: 'Scrumptious bakery items to perfect your coffee notes' },
  { url: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80', descriptionAr: 'فريق عمل ودود ومحترف يسعد بخدمتك دوماً', descriptionEn: 'Caring, talented baristas who strive to serve greatness' }
];
