import type {
  BusynessSlot,
  DishOption,
  MenuCategory,
  MenuItem,
  ReviewItem,
  SeatingZone,
} from '../types/restaurant';

const BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  hero: `${BASE}assets/images/hero_tulip_interior_1797633911744.jpg`,
  mixGrill: `${BASE}assets/images/dish_mix_grill_1797633912907.jpg`,
  fruttiDiMare: `${BASE}assets/images/dish_frutti_di_mare_1797633912903.jpg`,
  breakfast: `${BASE}assets/images/dish_breakfast_spread_1797633913550.jpg`,
  pasta: `${BASE}assets/images/dish_pasta_creamy_1797633914635.jpg`,
  cafeDessert: `${BASE}assets/images/dish_cafe_dessert_1797633914558.jpg`,
} as const;

export const BRAND_ASSETS = {
  fullLogo: `${BASE}assets/images/al-tulip-logo.png`,
  mark: `${BASE}assets/images/al-tulip-mark.png`,
} as const;
export const RESTAURANT_INFO = {
  nameEn: 'Al Tulip',
  nameAr: 'التوليب',
  phoneDisplay: '010 15558777',
  phoneHref: 'tel:+201015558777',
  whatsappNumber: '201015558777',
  linktreeUrl: 'https://linktr.ee/al.tuliparish',
  websiteUrl: 'https://www.altulip.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Al+Tulip+Clock+Square+Nassar+Tower+El+Arish+North+Sinai',
  plusCode: '4QQV+JQ',
  ratingBase: 4.3,
  reviewsCountBase: 194,
  priceRangeLabel: {
    ar: '٢٠٠–٤٠٠ ج.م للشخص',
    en: '200–400 EGP per guest',
  },
  address: {
    ar: 'ميدان الساعة، برج نصار، قسم ثان العريش، شمال سيناء 45511',
    en: 'Clock Square, Nassar Tower, Second Al Arish, North Sinai 45511',
  },
  hours: {
    ar: 'يومياً · ٩:٠٠ ص – ٢:٠٠ ص',
    en: 'Daily · 9:00 AM – 2:00 AM',
  },
  services: [
    { ar: 'الجلوس داخل المكان', en: 'Dine-in' },
    { ar: 'الإيصال إلى السيارة', en: 'Curbside pickup' },
    { ar: 'التسليم بدون تلامس', en: 'No-contact delivery' },
  ],
} as const;

export const WEEKLY_HOURS = [
  { day: { ar: 'السبت', en: 'Saturday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الأحد', en: 'Sunday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الإثنين', en: 'Monday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الثلاثاء', en: 'Tuesday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الأربعاء', en: 'Wednesday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الخميس', en: 'Thursday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص' },
  { day: { ar: 'الجمعة', en: 'Friday' }, hours: '9:00 AM – 2:00 AM', hoursAr: '٩:٠٠ ص – ٢:٠٠ ص', isPeak: true },
] as const;

export const RATING_DISTRIBUTION = [
  { stars: 5, percent: 64 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 8 },
  { stars: 2, percent: 4 },
  { stars: 1, percent: 6 },
] as const;

const PIZZA_SIZES: DishOption[] = [
  { id: 'sm', label: { ar: 'صغير', en: 'Small' }, priceDelta: 0 },
  { id: 'md', label: { ar: 'وسط', en: 'Medium' }, priceDelta: 45 },
  { id: 'lg', label: { ar: 'كبير', en: 'Large' }, priceDelta: 85 },
];

const PIZZA_EXTRAS: DishOption[] = [
  { id: 'extra-cheese', label: { ar: 'جبنة موزاريلا إضافية', en: 'Extra mozzarella' }, priceDelta: 30 },
  { id: 'stuffed-crust', label: { ar: 'أطراف محشية جبن', en: 'Cheese-stuffed crust' }, priceDelta: 40 },
  { id: 'ranch-dip', label: { ar: 'صوص رانش جانبي', en: 'Ranch dipping sauce' }, priceDelta: 20 },
];

const GRILL_EXTRAS: DishOption[] = [
  { id: 'extra-tahini', label: { ar: 'سلطة طحينة إضافية', en: 'Extra tahini salad' }, priceDelta: 20 },
  { id: 'basmati-rice', label: { ar: 'أرز بسمتي مبهر', en: 'Spiced basmati rice' }, priceDelta: 35 },
  { id: 'fries', label: { ar: 'بطاطس مقرمشة', en: 'Crispy fries' }, priceDelta: 30 },
];

const CAFE_SIZES: DishOption[] = [
  { id: 'reg', label: { ar: 'عادي', en: 'Regular' }, priceDelta: 0 },
  { id: 'lrg', label: { ar: 'كبير', en: 'Large' }, priceDelta: 20 },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'grills', label: { ar: 'المشويات', en: 'Grills' } },
  { id: 'pizza', label: { ar: 'البيتزا', en: 'Pizza' } },
  { id: 'pasta', label: { ar: 'الباستا', en: 'Pasta' } },
  { id: 'breakfast', label: { ar: 'الفطور', en: 'Breakfast' } },
  { id: 'mains', label: { ar: 'أطباق رئيسية', en: 'Mains' } },
  { id: 'sandwiches', label: { ar: 'الساندويتشات', en: 'Sandwiches' } },
  { id: 'cafe', label: { ar: 'الكافيه والحلويات', en: 'Café & Desserts' } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mix-grill',
    category: 'grills',
    name: { ar: 'ميكس جريل التوليب', en: 'Al Tulip Mix Grill' },
    description: {
      ar: 'تشكيلة مشوية على الفحم من الكباب، الكفتة المتبلة، والشيش طاووق تقدم مع خبز ساخن وسلطة طحينة وبصل بالسماق.',
      en: 'Charcoal-grilled platter of beef kebab, spiced kofta, and shish tawook with warm flatbread, tahini, and sumac onions.',
    },
    priceEgp: 365,
    isSignature: true,
    prepMinutes: 25,
    image: IMAGES.mixGrill,
    sizes: [
      { id: 'single', label: { ar: 'طبق فردي', en: 'Individual' }, priceDelta: 0 },
      { id: 'sharing', label: { ar: 'صينية عائلية (٢–٣)', en: 'Sharing Platter' }, priceDelta: 280 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'charcoal-kofta',
    category: 'grills',
    name: { ar: 'كفتة مشوية على الفحم', en: 'Charcoal-Grilled Kofta' },
    description: {
      ar: 'أصابع كفتة بلدي مشوية على نار هادئة مع طماطم وفلفل مشوي وأرز بسمتي أو بطاطس.',
      en: 'Flame-grilled seasoned kofta skewers served with charred tomatoes, peppers, and rice or fries.',
    },
    priceEgp: 245,
    prepMinutes: 20,
    extras: GRILL_EXTRAS,
  },
  {
    id: 'shish-tawook',
    category: 'grills',
    name: { ar: 'شيش طاووق التوليب', en: 'Signature Shish Tawook' },
    description: {
      ar: 'قطع صدور دجاج متبلة بالزبادي والبهارات الشرقية مشوية على الفحم وتقدم مع ثومية وخبز محمص.',
      en: 'Yogurt-and-spice marinated chicken skewers over charcoal with garlic dip and toasted bread.',
    },
    priceEgp: 225,
    prepMinutes: 18,
    extras: GRILL_EXTRAS,
  },
  {
    id: 'beef-kebab',
    category: 'grills',
    name: { ar: 'كباب لحم بلدي', en: 'Tender Beef Kebab' },
    description: {
      ar: 'مكعبات لحم طرية متبلة ومشوية حسب الطلب مع خضار مشوي وطحينة.',
      en: 'Tender local beef cubes grilled to order alongside roasted vegetables and sesame tahini.',
    },
    priceEgp: 340,
    prepMinutes: 25,
    extras: GRILL_EXTRAS,
  },
  {
    id: 'frutti-di-mare',
    category: 'pizza',
    name: { ar: 'بيتزا فورتي ديماري', en: 'Frutti Di Mare Pizza' },
    description: {
      ar: 'عجينة إيطالية رقيقة مخبوزة على الحجر بصوص الطماطم، جمبري، كاليماري، بلح البحر، موزاريلا وريحان طازج.',
      en: 'Stone-baked artisan crust topped with tomato sauce, shrimp, calamari, mussels, mozzarella, and fresh basil.',
    },
    priceEgp: 195,
    isPriceFrom: true,
    isSignature: true,
    prepMinutes: 18,
    image: IMAGES.fruttiDiMare,
    sizes: PIZZA_SIZES,
    extras: PIZZA_EXTRAS,
  },
  {
    id: 'pizza-margherita',
    category: 'pizza',
    name: { ar: 'بيتزا مارجريتا كلاسيك', en: 'Classic Margherita Pizza' },
    description: {
      ar: 'صوص طماطم إيطالي، جبن موزاريلا طبيعي، رشة أوريجانو وأوراق ريحان طازجة مع زيت زيتون.',
      en: 'Italian tomato base, fresh melted mozzarella, wild oregano, basil leaves, and olive oil drizzle.',
    },
    priceEgp: 120,
    isPriceFrom: true,
    prepMinutes: 14,
    sizes: PIZZA_SIZES,
    extras: PIZZA_EXTRAS,
  },
  {
    id: 'pizza-chicken-bbq',
    category: 'pizza',
    name: { ar: 'بيتزا تشيكن باربيكيو', en: 'BBQ Chicken Pizza' },
    description: {
      ar: 'قطع دجاج مشوية، صوص باربيكيو مدخن، فلفل ألوان، زيتون أسود ومزيج أجبان.',
      en: 'Grilled chicken pieces, smoky barbecue glaze, bell peppers, black olives, and cheese blend.',
    },
    priceEgp: 165,
    isPriceFrom: true,
    prepMinutes: 16,
    sizes: PIZZA_SIZES,
    extras: PIZZA_EXTRAS,
  },
  {
    id: 'pizza-four-cheese',
    category: 'pizza',
    name: { ar: 'بيتزا كواترو فورماجيو', en: 'Four Cheese Pizza' },
    description: {
      ar: 'تناغم غني بين الموزاريلا، الشيدر، البارميزان، والروكفور على عجينة مقرمشة.',
      en: 'Rich quartet of mozzarella, aged cheddar, parmesan, and blue cheese on a blistered crust.',
    },
    priceEgp: 175,
    isPriceFrom: true,
    prepMinutes: 15,
    sizes: PIZZA_SIZES,
    extras: PIZZA_EXTRAS,
  },
  {
    id: 'pasta-alfredo',
    category: 'pasta',
    name: { ar: 'فيتوتشيني ألفريدو دجاج', en: 'Chicken Fettuccine Alfredo' },
    description: {
      ar: 'شرائط فيتوتشيني في صوص كريمة غني بالمشروم الطازج والدجاج المشوي ورقائق البارميزان.',
      en: 'Ribbon pasta folded in velvety cream sauce with sautéed mushrooms, seared chicken, and parmesan curls.',
    },
    priceEgp: 185,
    isSignature: true,
    prepMinutes: 16,
    image: IMAGES.pasta,
    extras: [
      { id: 'parmesan', label: { ar: 'بارميزان إضافي', en: 'Extra parmesan' }, priceDelta: 25 },
      { id: 'shrimp-swap', label: { ar: 'إضافة جمبري', en: 'Add grilled shrimp' }, priceDelta: 65 },
    ],
  },
  {
    id: 'pasta-seafood',
    category: 'pasta',
    name: { ar: 'باستا فواكه البحر', en: 'Seafood Cream Pasta' },
    description: {
      ar: 'مكرونة بصوص الكريمة الليمونية أو الريد صوص مع جمبري وكاليماري طازج.',
      en: 'Al dente pasta tossed in lemon cream or herbed tomato sauce with shrimp and calamari.',
    },
    priceEgp: 235,
    prepMinutes: 20,
    extras: [{ id: 'parmesan', label: { ar: 'بارميزان إضافي', en: 'Extra parmesan' }, priceDelta: 25 }],
  },
  {
    id: 'pasta-arrabbiata',
    category: 'pasta',
    name: { ar: 'بيني أرابياتا', en: 'Penne Arrabbiata' },
    description: {
      ar: 'صلصة طماطم إيطالية حارة قليلاً مع الثوم والريحان ورشة جبن بارميزان.',
      en: 'Zesty garlic-chili tomato sauce with fresh basil and grated parmesan.',
    },
    priceEgp: 135,
    prepMinutes: 14,
  },
  {
    id: 'pastrami-omelet',
    category: 'breakfast',
    name: { ar: 'أومليت البسطرمة', en: 'Pastrami Omelet' },
    description: {
      ar: 'بيض طازج مطهو مع شرائح البسطرمة وجبن مذاب، يقدم مع خبز محمص وزيتون ومربى.',
      en: 'Fluffy folded eggs filled with spiced pastrami and melted cheese, served with toast and olives.',
    },
    priceEgp: 95,
    isSignature: true,
    prepMinutes: 12,
    image: IMAGES.breakfast,
    extras: [
      { id: 'orange-juice', label: { ar: 'عصير برتقال طازج', en: 'Fresh orange juice' }, priceDelta: 45 },
      { id: 'mint-tea', label: { ar: 'شاي بالنعناع', en: 'Fresh mint tea' }, priceDelta: 25 },
    ],
  },
  {
    id: 'mix-cheese-toast',
    category: 'breakfast',
    name: { ar: 'توست مكس تشيز', en: 'Mixed Cheese Toast' },
    description: {
      ar: 'توست ذهبي محمص محشو بخليط الشيدر والموزاريلا والجبن الرومي مع سلطة خضراء.',
      en: 'Golden toasted sourdough melted with cheddar, mozzarella, and roumi cheese alongside greens.',
    },
    priceEgp: 85,
    prepMinutes: 10,
  },
  {
    id: 'morning-club',
    category: 'breakfast',
    name: { ar: 'كلوب ساندويتش التوليب', en: 'Al Tulip Club Sandwich' },
    description: {
      ar: 'ثلاث طبقات توست محمص مع دجاج مدخن، بيض، جبن، خس وطماطم مع بطاطس مقرمشة.',
      en: 'Triple-decker toasted sandwich layered with smoked turkey, egg, cheese, crisp greens, and fries.',
    },
    priceEgp: 135,
    prepMinutes: 14,
  },
  {
    id: 'oriental-chicken-pan',
    category: 'mains',
    name: { ar: 'دجاج بالكريمة والمشروم', en: 'Creamy Mushroom Chicken' },
    description: {
      ar: 'صدور دجاج مشوية بصوص المشروم البني أو الكريمي تقدم مع أرز مبهر وسوتيه خضار.',
      en: 'Seared chicken breast finished in rich mushroom cream with fragrant rice and seasonal vegetables.',
    },
    priceEgp: 220,
    prepMinutes: 22,
  },
  {
    id: 'beef-stroganoff',
    category: 'mains',
    name: { ar: 'بيف ستروجانوف', en: 'Beef Stroganoff' },
    description: {
      ar: 'شرائح لحم طرية مطهوة مع المشروم وصوص الكريمة الدافئ وتقدم مع أرز أبيض.',
      en: 'Simmered tender beef strips in silky mushroom cream sauce over steamed white rice.',
    },
    priceEgp: 275,
    prepMinutes: 22,
  },
  {
    id: 'grilled-chicken-wrap',
    category: 'sandwiches',
    name: { ar: 'ساندويتش دجاج بالبيستو', en: 'Grilled Chicken Pesto' },
    description: {
      ar: 'خبز شاباتا محمص مع دجاج مشوي، جبن موزاريلا، طماطم مجففة وصوص بيستو ريحان.',
      en: 'Toasted ciabatta filled with grilled chicken, mozzarella, tomatoes, and fresh basil pesto.',
    },
    priceEgp: 130,
    prepMinutes: 14,
  },
  {
    id: 'philly-steak',
    category: 'sandwiches',
    name: { ar: 'فيلي ستيك تشيز', en: 'Philly Cheese Steak' },
    description: {
      ar: 'شرائح ستيك متبلة مع بصل مكرمل وفلفل ألوان وطبقة جبن شيدر ساخن.',
      en: 'Seared steak strips with caramelized onions, bell peppers, and melted cheddar.',
    },
    priceEgp: 160,
    prepMinutes: 16,
  },
  {
    id: 'molten-cake',
    category: 'cafe',
    name: { ar: 'مولتن كيك شوكولاتة', en: 'Molten Chocolate Fondant' },
    description: {
      ar: 'كيك شوكولاتة دافئ بقلب سائل يقدم مع بولة آيس كريم فانيليا وتوت طازج.',
      en: 'Warm dark chocolate cake with a molten center, vanilla bean ice cream, and fresh berries.',
    },
    priceEgp: 115,
    isSignature: true,
    prepMinutes: 12,
    image: IMAGES.cafeDessert,
    extras: [{ id: 'extra-scoop', label: { ar: 'بولة آيس كريم إضافية', en: 'Extra ice cream scoop' }, priceDelta: 25 }],
  },
  {
    id: 'specialty-cappuccino',
    category: 'cafe',
    name: { ar: 'كابتشينو مختص', en: 'Specialty Cappuccino' },
    description: {
      ar: 'إسبريسو محمص طازج مع حليب مبخر ناعم ورغوة غنية.',
      en: 'Double-shot freshly roasted espresso under silky micro-foamed milk.',
    },
    priceEgp: 65,
    prepMinutes: 5,
    sizes: CAFE_SIZES,
  },
  {
    id: 'hibiscus-berry',
    category: 'cafe',
    name: { ar: 'موهيتو كركديه وتوت بارد', en: 'Iced Hibiscus Berry Refresher' },
    description: {
      ar: 'مزيج منعش من الكركديه السيناوي المثلج والتوت الأحمر مع أوراق النعناع الطازج.',
      en: 'Refreshing iced hibiscus infusion layered with wild berries and garden mint.',
    },
    priceEgp: 75,
    prepMinutes: 5,
    sizes: CAFE_SIZES,
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-shahd',
    author: 'Shahd Ahmed',
    meta: { ar: '4 مراجعات', en: '4 reviews' },
    rating: 5,
    dateLabel: { ar: 'قبل شهرين', en: '2 months ago' },
    comment: 'المكان راقي ونظيف والخدمة ممتازه والاكل تحفه بجد وكل الشكر للويتر ابراهيم الذوق',
    serviceTag: { ar: 'الجلوس داخل المكان', en: 'Dine-in' },
  },
  {
    id: 'rev-hasabo',
    author: 'Hasabo Wafa',
    meta: { ar: 'مرشد محلي · 175 مراجعة · 68 صورة', en: 'Local Guide · 175 reviews' },
    rating: 5,
    dateLabel: { ar: 'قبل شهر', en: '1 month ago' },
    comment: 'الخدمة رائعة والاستاف متعاون جدا وممتاز والأكل تحفة',
    serviceTag: { ar: 'داخل المطعم', en: 'Dine-in' },
  },
  {
    id: 'rev-adel',
    author: 'Adel Ramadan',
    meta: { ar: 'مراجعة واحدة', en: '1 review' },
    rating: 3,
    dateLabel: { ar: 'قبل 4 أشهر', en: '4 months ago' },
    comment:
      'بصراحة الأكل كويس ولكن كخدمة ليه المنيو يجي بعد عشر دقايق مع ان في ترابيزة جمبي نزلها المنيو في وقت ما قعدو علي طول!',
    serviceTag: { ar: 'ملاحظة تم حلها بالمنيو الرقمي الفوري', en: 'Addressed via instant digital menu' },
  },
];

export const FRIDAY_BUSYNESS: BusynessSlot[] = [
  { hourLabel: { ar: '٩ص', en: '9 AM' }, level: 22, note: { ar: 'مثالي للفطور والقهوة الهادئة', en: 'Quiet morning breakfast & coffee' } },
  { hourLabel: { ar: '١٢م', en: '12 PM' }, level: 40, note: { ar: 'حركة خفيفة · مناسب للعمل', en: 'Light crowd · good for work' } },
  { hourLabel: { ar: '٣م', en: '3 PM' }, level: 68, note: { ar: 'وقت الغداء العائلي', en: 'Family lunch peak' } },
  { hourLabel: { ar: '٦م', en: '6 PM' }, level: 82, note: { ar: 'ذروة المساء الأولى', en: 'Early evening rush' } },
  { hourLabel: { ar: '٨م', en: '8 PM' }, level: 96, note: { ar: 'الأكثر ازدحاماً أيام الجمعة', en: 'Busiest Friday hour' } },
  { hourLabel: { ar: '١٠م', en: '10 PM' }, level: 74, note: { ar: 'أجواء سهرة حيوية بالكافيه', en: 'Lively café evening' }, isCurrent: true },
  { hourLabel: { ar: '١٢ص', en: '12 AM' }, level: 48, note: { ar: 'أقل زحمة من المعتاد', en: 'Less busy than usual' } },
  { hourLabel: { ar: '٢ص', en: '2 AM' }, level: 18, note: { ar: 'آخر طلبات الليل والإغلاق', en: 'Last orders before closing' } },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    image: IMAGES.hero,
    title: { ar: 'أجواء المساء في الصالة الرئيسية', en: 'Evening ambiance in the main hall' },
    category: { ar: 'الأجواء', en: 'Atmosphere' },
  },
  {
    id: 'gal-2',
    image: IMAGES.mixGrill,
    title: { ar: 'ميكس جريل مشوي على الفحم', en: 'Charcoal-grilled Mix Grill platter' },
    category: { ar: 'المشويات', en: 'Grills' },
  },
  {
    id: 'gal-3',
    image: IMAGES.fruttiDiMare,
    title: { ar: 'بيتزا فورتي ديماري الطازجة', en: 'Stone-baked Frutti Di Mare' },
    category: { ar: 'البيتزا', en: 'Pizza' },
  },
  {
    id: 'gal-4',
    image: IMAGES.breakfast,
    title: { ar: 'مائدة الفطور الصباحي', en: 'Morning breakfast spread' },
    category: { ar: 'الفطور', en: 'Breakfast' },
  },
  {
    id: 'gal-5',
    image: IMAGES.pasta,
    title: { ar: 'فيتوتشيني ألفريدو بالبارميزان', en: 'Chicken Fettuccine Alfredo' },
    category: { ar: 'الباستا', en: 'Pasta' },
  },
  {
    id: 'gal-6',
    image: IMAGES.cafeDessert,
    title: { ar: 'ركن الكافيه والحلويات المسائية', en: 'Evening café & fondant' },
    category: { ar: 'الكافيه', en: 'Café' },
  },
];

export const SEATING_ZONES: { id: SeatingZone; label: { ar: string; en: string }; desc: { ar: string; en: string } }[] = [
  {
    id: 'main_hall',
    label: { ar: 'الصالة الرئيسية', en: 'Main Hall' },
    desc: { ar: 'مناسبة للغداء والعشاء وسط أجواء المطعم.', en: 'Ideal for lunch and evening dining.' },
  },
  {
    id: 'cafe_view',
    label: { ar: 'ركن الكافيه', en: 'Café Lounge' },
    desc: { ar: 'مقاعد مريحة للقهوة والحلويات والسهرات.', en: 'Comfortable lounge seating for coffee & desserts.' },
  },
  {
    id: 'family',
    label: { ar: 'قسم العوائل', en: 'Family Section' },
    desc: { ar: 'طاولات واسعة وخصوصية مريحة للعائلات.', en: 'Spacious tables with added privacy for families.' },
  },
  {
    id: 'quiet_work',
    label: { ar: 'ركن هادئ للعمل', en: 'Quiet Corner' },
    desc: { ar: 'مناسب للاجتماعات والعمل الهادئ صباحاً.', en: 'Best for focused work and meetings.' },
  },
];

export const RESERVATION_TIME_SLOTS = [
  '10:00 ص',
  '12:00 م',
  '2:00 م',
  '4:00 م',
  '6:00 م',
  '7:30 م',
  '9:00 م',
  '10:30 م',
  '12:00 ص',
] as const;
