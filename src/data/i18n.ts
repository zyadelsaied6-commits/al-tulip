import type { Language, LocalizedText, MenuCategoryId, SeatingZone, ServiceMode } from '../types/restaurant';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ar', nativeLabel: 'العربية', shortLabel: 'AR', dir: 'rtl' },
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'fr', nativeLabel: 'Français', shortLabel: 'FR', dir: 'ltr' },
  { code: 'ru', nativeLabel: 'Русский', shortLabel: 'RU', dir: 'ltr' },
];

export function isRtlLanguage(lang: Language): boolean {
  return lang === 'ar';
}

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en || text.ar;
}

export const CATEGORY_LABELS_EXTRA: Record<MenuCategoryId, { fr: string; ru: string }> = {
  all: { fr: 'Tout', ru: 'Все' },
  grills: { fr: 'Grillades', ru: 'Гриль' },
  pizza: { fr: 'Pizza', ru: 'Пицца' },
  pasta: { fr: 'Pâtes', ru: 'Паста' },
  breakfast: { fr: 'Petit-déjeuner', ru: 'Завтраки' },
  mains: { fr: 'Plats', ru: 'Основные' },
  sandwiches: { fr: 'Sandwichs', ru: 'Сэндвичи' },
  cafe: { fr: 'Café & Desserts', ru: 'Кафе и десерты' },
};

export const SERVICE_LABELS: Record<ServiceMode, Record<Language, string>> = {
  dine_in: { ar: 'الجلوس داخل المكان', en: 'Dine-in', fr: 'Sur place', ru: 'В зале' },
  curbside: { ar: 'الإيصال إلى السيارة', en: 'Curbside pickup', fr: 'À la voiture', ru: 'К автомобилю' },
  delivery: { ar: 'توصيل بدون تلامس', en: 'No-contact delivery', fr: 'Livraison', ru: 'Доставка' },
};

export const ZONE_LABELS: Record<SeatingZone, Record<Language, string>> = {
  main_hall: { ar: 'الصالة الرئيسية', en: 'Main Hall', fr: 'Salle principale', ru: 'Основной зал' },
  cafe_view: { ar: 'ركن الكافيه', en: 'Café Lounge', fr: 'Salon café', ru: 'Лаунж-кафе' },
  family: { ar: 'قسم العوائل', en: 'Family Section', fr: 'Espace famille', ru: 'Семейная зона' },
  quiet_work: { ar: 'ركن هادئ للعمل', en: 'Quiet Corner', fr: 'Coin calme', ru: 'Тихий уголок' },
};

export const UI = {
  brand: {
    ar: 'التوليب',
    en: 'Al Tulip',
    fr: 'Al Tulip',
    ru: 'Al Tulip',
  },
  brandFull: {
    ar: 'مطعم وكافيه التوليب',
    en: 'Al Tulip Café & Restaurant',
    fr: 'Al Tulip Café & Restaurant',
    ru: 'Al Tulip Кафе и Ресторан',
  },
  currency: {
    ar: 'ج.م',
    en: 'EGP',
    fr: 'EGP',
    ru: 'EGP',
  },
  nav: {
    home: { ar: 'الرئيسية', en: 'Home', fr: 'Accueil', ru: 'Главная' },
    menu: { ar: 'القائمة', en: 'Menu', fr: 'Menu', ru: 'Меню' },
    reserve: { ar: 'حجز طاولة', en: 'Reserve', fr: 'Réserver', ru: 'Бронь' },
    reserveShort: { ar: 'حجز', en: 'Reserve', fr: 'Réserver', ru: 'Бронь' },
    about: { ar: 'عن التوليب', en: 'Story', fr: 'Histoire', ru: 'О нас' },
    aboutShort: { ar: 'القصة', en: 'Story', fr: 'Histoire', ru: 'О нас' },
    contact: { ar: 'التواصل والآراء', en: 'Contact', fr: 'Contact', ru: 'Контакты' },
    contactShort: { ar: 'تواصل', en: 'Contact', fr: 'Contact', ru: 'Связь' },
    order: { ar: 'سلة الطلب', en: 'Order', fr: 'Panier', ru: 'Заказ' },
    themeDark: { ar: 'الوضع الليلي', en: 'Dark Mode', fr: 'Mode sombre', ru: 'Тёмная тема' },
    themeLight: { ar: 'الوضع النهاري', en: 'Light Mode', fr: 'Mode clair', ru: 'Светлая тема' },
    language: { ar: 'اللغة', en: 'Language', fr: 'Langue', ru: 'Язык' },
  },
  status: {
    openNow: { ar: 'مفتوح الآن', en: 'Open now', fr: 'Ouvert', ru: 'Открыто' },
    closedNow: { ar: 'مغلق مؤقتاً', en: 'Temporarily closed', fr: 'Fermé', ru: 'Закрыто' },
  },
  home: {
    locationChip: {
      ar: 'ميدان الساعة · برج نصار · العريش',
      en: 'Clock Square · Nassar Tower · Al Arish',
      fr: 'Place de l’Horloge · Tour Nassar · El-Arich',
      ru: 'Площадь Часов · Башня Нассар · Эль-Ариш',
    },
    heroTitle: {
      ar: 'ضيافة هادئة ومذاق متقن في قلب العريش',
      en: 'Refined Dining in the Heart of Al Arish',
      fr: 'Cuisine raffinée au cœur d’El-Arich',
      ru: 'Изысканная кухня в сердце Эль-Ариша',
    },
    heroSubtitle: {
      ar: 'من فطور الصباح والقهوة المختصة إلى المشويات على الفحم وبيتزا فورتي ديماري. احجز طاولتك أو اطلب مباشرة عبر القائمة الرقمية.',
      en: 'From calm morning coffee and breakfast to charcoal grills and stone-baked Frutti Di Mare pizza. Reserve a table or order directly online.',
      fr: 'Du café matinal aux grillades au charbon de bois et la pizza Frutti Di Mare. Réservez votre table ou commandez en ligne.',
      ru: 'От утреннего кофе и завтраков до гриля на углях и пиццы Frutti Di Mare. Забронируйте столик или оформите заказ онлайн.',
    },
    ctaReserve: {
      ar: 'احجز طاولتك الآن',
      en: 'Reserve a Table',
      fr: 'Réserver une table',
      ru: 'Забронировать столик',
    },
    ctaMenu: {
      ar: 'استعرض قائمة الطعام',
      en: 'Explore Menu',
      fr: 'Voir le menu',
      ru: 'Открыть меню',
    },
    statRating: { ar: 'تقييم الضيوف', en: 'Guest Rating', fr: 'Note clients', ru: 'Рейтинг гостей' },
    statHours: { ar: 'مواعيد العمل', en: 'Opening Hours', fr: 'Horaires', ru: 'Часы работы' },
    statHoursVal: { ar: '٩:٠٠ ص – ٢:٠٠ ص', en: '9 AM – 2 AM', fr: '09h – 02h', ru: '9:00 – 2:00' },
    statSpend: { ar: 'متوسط الإنفاق', en: 'Average Spend', fr: 'Budget moyen', ru: 'Средний чек' },
    statLocation: { ar: 'الموقع', en: 'Location', fr: 'Adresse', ru: 'Локация' },
    statLocationVal: { ar: 'ميدان الساعة', en: 'Clock Square', fr: 'Place de l’Horloge', ru: 'Площадь Часов' },
    kitchenLabel: { ar: 'مطبخ التوليب', en: 'Our Kitchen', fr: 'Notre cuisine', ru: 'Наша кухня' },
    kitchenTitle: { ar: 'اختر تجربتك اليوم', en: 'Choose Your Experience', fr: 'Choisissez votre expérience', ru: 'Выберите вкус дня' },
    viewAllPrefix: { ar: 'عرض القائمة الكاملة', en: 'View full menu', fr: 'Tout le menu', ru: 'Всё меню' },
    dishesWord: { ar: 'صنفاً', en: 'dishes', fr: 'plats', ru: 'блюд' },
    fromGoogle: { ar: 'من تقييمات Google', en: 'From Google Reviews', fr: 'Avis Google', ru: 'Отзывы Google' },
    storyBtn: { ar: 'اقرأ قصة التوليب ومعرض الصور', en: 'Read Our Story & Gallery', fr: 'Histoire et galerie', ru: 'О нас и галерея' },
    reviewsBtn: { ar: 'تصفح جميع المراجعات والموقع', en: 'See Reviews & Location', fr: 'Avis et localisation', ru: 'Отзывы и адрес' },
  },
  menu: {
    eyebrow: { ar: 'قائمة الطعام الرقمية الفورية', en: 'Digital Ordering Menu', fr: 'Menu numérique instantané', ru: 'Цифровое меню' },
    title: { ar: 'قائمة التوليب', en: 'Al Tulip Menu', fr: 'La Carte Al Tulip', ru: 'Меню Al Tulip' },
    subtitle: { ar: 'اضغط على أي طبق لاختيار الحجم والإضافات وملاحظات المطبخ.', en: 'Tap any dish to customize size, extras, and kitchen notes.', fr: 'Touchez un plat pour choisir la taille, les suppléments et vos notes.', ru: 'Нажмите на блюдо, чтобы выбрать размер, добавки и комментарий.' },
    searchPlaceholder: { ar: 'ابحث عن طبق...', en: 'Search dishes...', fr: 'Rechercher un plat...', ru: 'Поиск блюда...' },
    signatures: { ar: 'الأكثر طلباً', en: 'Signatures', fr: 'Incontournables', ru: 'Хиты' },
    soldOut: { ar: 'غير متاح الآن', en: 'Sold out', fr: 'Épuisé', ru: 'Нет в наличии' },
    signatureBadge: { ar: 'مميز', en: 'Signature', fr: 'Signature', ru: 'Хит' },
    from: { ar: 'من ', en: 'from ', fr: 'dès ', ru: 'от ' },
    add: { ar: 'أضف', en: 'Add', fr: 'Ajouter', ru: 'В заказ' },
    empty: { ar: 'لا توجد أطباق مطابقة لاختياراتك.', en: 'No dishes match your filter.', fr: 'Aucun plat trouvé.', ru: 'Блюда не найдены.' },
    reset: { ar: 'إعادة ضبط الفلاتر', en: 'Reset filters', fr: 'Réinitialiser', ru: 'Сбросить' },
    minutes: { ar: 'د', en: 'min', fr: 'min', ru: 'мин' },
    countLabel: { ar: 'عدد الأصناف', en: 'Dishes', fr: 'Plats', ru: 'Позиций' },
  },
  reserve: {
    eyebrow: { ar: 'الحجز المسبق بدون انتظار', en: 'Instant Table Booking', fr: 'Réservation instantanée', ru: 'Мгновенное бронирование' },
    title: { ar: 'احجز طاولتك في التوليب', en: 'Reserve a Table', fr: 'Réserver une table', ru: 'Забронировать столик' },
    subtitle: { ar: 'اختر عدد الضيوف والموعد والمنطقة المفضلة وسنجهّز لك تذكرة تأكيد فورية لإرسالها عبر واتساب.', en: 'Select your party size, preferred time, and seating area to receive an instant booking pass.', fr: 'Choisissez la date, le nombre de convives et la zone pour obtenir votre billet instantané.', ru: 'Выберите дату, число гостей и зону, чтобы получить электронный пропуск.' },
    passReady: { ar: 'تم تسجيل طلب الحجز', en: 'Reservation Pass Ready', fr: 'Réservation prête', ru: 'Заявка оформлена' },
    date: { ar: 'التاريخ', en: 'Date', fr: 'Date', ru: 'Дата' },
    time: { ar: 'وقت الحضور', en: 'Time slot', fr: 'Horaire', ru: 'Время' },
    guests: { ar: 'عدد الضيوف', en: 'Guests', fr: 'Convives', ru: 'Гости' },
    area: { ar: 'منطقة الجلوس المفضلة', en: 'Seating preference', fr: 'Zone souhaitée', ru: 'Зона посадки' },
    name: { ar: 'الاسم بالكامل', en: 'Guest name', fr: 'Nom complet', ru: 'Имя гостя' },
    phone: { ar: 'رقم الهاتف', en: 'Phone number', fr: 'Téléphone', ru: 'Телефон' },
    note: { ar: 'مناسبة أو طلب خاص (اختياري)', en: 'Special request (optional)', fr: 'Demande spéciale (optionnel)', ru: 'Пожелание (необязательно)' },
    submit: { ar: 'إصدار تذكرة الحجز', en: 'Generate Booking Pass', fr: 'Créer la réservation', ru: 'Получить бронь' },
    whatsapp: { ar: 'تأكيد عبر واتساب', en: 'Confirm on WhatsApp', fr: 'Confirmer sur WhatsApp', ru: 'Подтвердить в WhatsApp' },
    newBooking: { ar: 'حجز جديد', en: 'New reservation', fr: 'Nouvelle réservation', ru: 'Новая бронь' },
    saved: { ar: 'حجوزاتك المسجلة', en: 'Your Saved Bookings', fr: 'Vos réservations', ru: 'Ваши бронирования' },
    noSaved: { ar: 'لا توجد حجوزات مسجلة حالياً على هذا الجهاز.', en: 'No reservations saved on this device yet.', fr: 'Aucune réservation enregistrée.', ru: 'Пока нет сохранённых броней.' },
  },
  about: {
    eyebrow: { ar: 'عن التوليب · العريش', en: 'About Al Tulip', fr: 'À propos d’Al Tulip', ru: 'О ресторане Al Tulip' },
    title: { ar: 'مكان يجمع دفء الضيافة السيناوية وإتقان المطبخ المعاصر', en: 'Warm Sinai Hospitality Meets Contemporary Dining', fr: 'Hospitalité du Sinaï & cuisine contemporaine', ru: 'Гостеприимство Синая и современная кухня' },
    body: { ar: 'يقع مطعم وكافيه التوليب في قلب ميدان الساعة ببرج نصار، ليقدّم تجربة متكاملة تبدأ من فطور الصباح الهادئ والقهوة المختصة، مروراً بالمشويات المصرية على الفحم والبيتزا الإيطالية، وحتى سهرات المساء.', en: 'Located at Clock Square in Nassar Tower, Al Tulip brings together calm morning coffee and breakfast, charcoal-grilled Egyptian specialties, and stone-baked Italian pizza till 2:00 AM.', fr: 'Situé place de l’Horloge dans la tour Nassar, Al Tulip réunit café matinal, grillades égyptiennes au charbon de bois et pizza italienne jusqu’à 2h du matin.', ru: 'Расположенный на площади Часов в башне Нассар, Al Tulip объединяет утренний кофе, египетский гриль на углях и итальянскую пиццу до 2 часов ночи.' },
    gallery: { ar: 'معرض الصور', en: 'Inside Al Tulip', fr: 'Galerie', ru: 'Галерея' },
    hours: { ar: 'ساعات العمل الأسبوعية', en: 'Opening Hours', fr: 'Horaires d’ouverture', ru: 'Часы работы' },
    busyness: { ar: 'أوقات الزحمة والهدوء', en: 'Peak & Quiet Hours', fr: 'Affluence', ru: 'Загруженность' },
  },
  contact: {
    eyebrow: { ar: 'الموقع، التواصل وتقييمات الضيوف', en: 'Location, Contact & Reviews', fr: 'Adresse, Contact & Avis', ru: 'Адрес, контакты и отзывы' },
    title: { ar: 'تواصل معنا', en: 'Contact & Reviews', fr: 'Contact & Avis', ru: 'Контакты и отзывы' },
    directTitle: { ar: 'معلومات الوصول السريع', en: 'Direct Channels', fr: 'Accès direct', ru: 'Быстрая связь' },
    inquiryTitle: { ar: 'استفسار للمناسبات أو الاقتراحات', en: 'Events & Inquiries', fr: 'Événements & demandes', ru: 'Мероприятия и вопросы' },
    writeReview: { ar: 'اكتب مراجعة', en: 'Write a review', fr: 'Laisser un avis', ru: 'Оставить отзыв' },
    reviewsLabel: { ar: 'تقييمات Google', en: 'Google Reviews', fr: 'Avis Google', ru: 'Отзывы Google' },
  },
  footer: {
    pages: { ar: 'الصفحات', en: 'Pages', fr: 'Pages', ru: 'Разделы' },
    connect: { ar: 'التواصل المباشر', en: 'Connect', fr: 'Contact', ru: 'Связь' },
    rights: {
      ar: 'مطعم وكافيه التوليب — العريش، شمال سيناء.',
      en: 'Al Tulip Restaurant & Café — Al Arish, North Sinai.',
      fr: 'Al Tulip Restaurant & Café — El-Arich, Nord-Sinaï.',
      ru: 'Al Tulip Кафе и Ресторан — Эль-Ариш, Северный Синай.',
    },
  },
};
