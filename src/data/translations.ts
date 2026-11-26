import type { BookCategory, BookLanguageFilter, Locale } from '../types/library';

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/XBoy3QioDxvEoeWo7';

export const UI_COPY = {
  brand: {
    fr: "L'Arbre à Dires",
    ar: 'شجرة الأقوال',
  },
  nav: {
    catalogue: { fr: 'Catalogue', ar: 'الفهرس' },
    rencontres: { fr: 'Rencontres', ar: 'اللقاءات' },
    librairie: { fr: 'La Librairie', ar: 'المكتبة' },
    visiter: { fr: 'Visiter', ar: 'الزيارة' },
    cart: { fr: 'Panier', ar: 'السلة' },
  },
  hero: {
    ribbonLocation: {
      fr: '48, Chemin Sidi Yahia, Hydra · Alger',
      ar: '48 طريق سيدي يحيى، حيدرة · الجزائر العاصمة',
    },
    ribbonHours: {
      fr: 'Sam – Jeu : 09h30 – 19h30 · Ven : 15h00 – 19h30',
      ar: 'السبت – الخميس: 09:30 – 19:30 · الجمعة: 15:00 – 19:30',
    },
    kicker: {
      fr: 'Librairie indépendante & salon littéraire · Hydra, Alger',
      ar: 'مكتبة مستقلة وفضاء ثقافي · سيدي يحيى، الجزائر',
    },
    headline: {
      fr: "Sous la ramure des livres, là où les mots enracinent Alger.",
      ar: 'تحت ظلال الكلمات، حيث تتجذر الحكايات في قلب الجزائر.',
    },
    subheadline: {
      fr: "À L'Arbre à Dires, chaque rayon est une branche vivante : romans algériens et universels, poésie arabe et française, essais rares et livres d'occasion au cœur de Sidi Yahia.",
      ar: 'في مكتبة شجرة الأقوال، كل رفٍّ غصنٌ نابض بالحياة: روايات عربية وعالمية، دواوين شعرية، دراسات فكرية وكتب مستعملة نادرة في قلب سيدي يحيى.',
    },
    primaryCta: {
      fr: 'Explorer les rayons',
      ar: 'تصفح الرفوف',
    },
    secondaryCta: {
      fr: 'Ouvrir sur Google Maps',
      ar: 'الموقع على خرائط غوغل',
    },
    highlights: [
      {
        value: { fr: '12 400+', ar: '+12 400' },
        label: { fr: 'Ouvrages en rayon', ar: 'كتاب على الرفوف' },
      },
      {
        value: { fr: 'FR & AR', ar: 'عربي وفرنسي' },
        label: { fr: 'Fonds bilingue vivant', ar: 'رصيد ثقافي ثنائي اللغة' },
      },
      {
        value: { fr: 'Neuf & Rare', ar: 'جديد ونادر' },
        label: { fr: 'Éditions choisies et d’occasion', ar: 'طبعات حديثة ومستعملة' },
      },
      {
        value: { fr: 'Sidi Yahia', ar: 'سيدي يحيى' },
        label: { fr: 'Rencontres & dédicaces', ar: 'توقيعات ولقاءات أدبية' },
      },
    ],
  },
  gallery: {
    eyebrow: {
      fr: 'La librairie en images · Fiche Google Maps vérifiée',
      ar: 'صور حقيقية للمكتبة · مباشرة من خرائط غوغل',
    },
    title: {
      fr: 'Pousser la porte du 48 Chemin Sidi Yahia',
      ar: 'نظرة من داخل مكتبة شجرة الأقوال بسيدي يحيى',
    },
    loading: {
      fr: 'Chargement des photographies réelles depuis Google Maps...',
      ar: 'جاري تحميل الصور الحقيقية من خرائط غوغل...',
    },
    reviewsSuffix: {
      fr: 'avis lecteurs sur Google Maps',
      ar: 'تقييم القراء على خرائط غوغل',
    },
    photoCredit: {
      fr: 'Photo Google Maps ·',
      ar: 'صورة من خرائط غوغل ·',
    },
    viewAllMaps: {
      fr: 'Voir toutes les photos sur Google Maps',
      ar: 'عرض كل الصور على خرائط غوغل',
    },
  },
  catalog: {
    eyebrow: {
      fr: "L'Arbre des Rayons · Prix indicatifs en Dinar Algérien",
      ar: 'أغصان الفهرس · أسعار استرشادية بالدينار الجزائري',
    },
    title: {
      fr: 'Cueillir vos prochaines lectures',
      ar: 'اختر قراءاتك القادمة من أغصان المكتبة',
    },
    subtitle: {
      fr: 'Une sélection inaugurale d’ouvrages neufs et d’occasion en français, en arabe et en éditions bilingues.',
      ar: 'مختارات أولية من الكتب الجديدة والمستعملة باللغتين العربية والفرنسية وإصدارات ثنائية اللغة.',
    },
    searchPlaceholder: {
      fr: 'Rechercher un titre, un auteur, un éditeur...',
      ar: 'ابحث عن عنوان، كاتب أو دار نشر...',
    },
    categories: {
      all: { fr: 'Toute la canopée', ar: 'كل الأغصان' },
      fiction: { fr: 'Romans', ar: 'روايات' },
      poetry: { fr: 'Poésie', ar: 'شعر' },
      essays: { fr: 'Essais & Histoire', ar: 'فكر وتاريخ' },
      used_rare: { fr: 'Occasion & Rares', ar: 'مستعمل ونادر' },
      youth: { fr: 'Jeunesse', ar: 'أدب الطفل' },
    } satisfies Record<BookCategory, { fr: string; ar: string }>,
    languages: {
      all: { fr: 'Toutes langues', ar: 'كل اللغات' },
      fr: { fr: 'Français', ar: 'فرنسية' },
      ar: { fr: 'Arabe', ar: 'عربية' },
      bilingual: { fr: 'Bilingue', ar: 'ثنائي اللغة' },
    } satisfies Record<BookLanguageFilter, { fr: string; ar: string }>,
    sortOptions: {
      featured: { fr: 'Coups de cœur', ar: 'مختارات المكتبة' },
      priceAsc: { fr: 'Prix croissant', ar: 'السعر: من الأقل' },
      priceDesc: { fr: 'Prix décroissant', ar: 'السعر: من الأعلى' },
    },
    conditionLabels: {
      new: { fr: 'Neuf', ar: 'جديد' },
      used: { fr: 'Occasion', ar: 'مستعمل' },
    },
    resultsCount: {
      fr: (n: number) => `${n} ouvrage${n > 1 ? 's' : ''}`,
      ar: (n: number) => `${n} كتاب`,
    },
    emptyTitle: {
      fr: 'Aucun ouvrage ne correspond à cette recherche.',
      ar: 'لم يتم العثور على أي كتاب مطابق لبحثك.',
    },
    emptyReset: {
      fr: 'Réinitialiser les filtres',
      ar: 'إعادة ضبط الفلاتر',
    },
    previewBtn: {
      fr: 'Feuilleter',
      ar: 'تصفح',
    },
    addBtn: {
      fr: 'Ajouter',
      ar: 'أضف للسلة',
    },
    addedBtn: {
      fr: 'Ajouté',
      ar: 'تمت الإضافة',
    },
    currency: {
      fr: 'DA',
      ar: 'د.ج',
    },
  },
  modal: {
    overviewTab: { fr: 'Présentation', ar: 'تقديم الكتاب' },
    excerptTab: { fr: 'Lire un extrait', ar: 'قراءة مقتطف' },
    publisher: { fr: 'Éditeur', ar: 'دار النشر' },
    year: { fr: 'Parution', ar: 'سنة النشر' },
    pages: { fr: 'Pagination', ar: 'عدد الصفحات' },
    pagesUnit: { fr: 'pages', ar: 'صفحة' },
    condition: { fr: 'État', ar: 'الحالة' },
    language: { fr: 'Langue', ar: 'اللغة' },
    isbn: { fr: 'Référence', ar: 'الرقم المرجعي' },
    availability: { fr: 'En rayon à Sidi Yahia', ar: 'متوفر في مكتبة سيدي يحيى' },
    addToCart: { fr: 'Ajouter au panier', ar: 'أضف إلى السلة' },
    close: { fr: 'Fermer', ar: 'إغلاق' },
  },
  events: {
    eyebrow: { fr: 'Les Racines & Rencontres', ar: 'الجذور واللقاءات الأدبية' },
    title: {
      fr: 'Un refuge de lecture, de débats et de dédicaces.',
      ar: 'ملاذ للقراءة والنقاشات الثقافية وحفلات التوقيع.',
    },
    storyP1: {
      fr: "Nichée sur les hauteurs de Hydra au 48 Chemin Sidi Yahia, L'Arbre à Dires cultive l'esprit de la librairie indépendante : des tables renouvelées chaque semaine, un rayon d'occasion exigeant et des conseils sur mesure.",
      ar: 'تتربع مكتبة شجرة الأقوال في أعالي حيدرة، بـ 48 طريق سيدي يحيى، حاملة رسالة المكتبة المستقلة التي تحتفي بالكتاب الجيد، وتجمع بين الإصدارات الحديثة والكتب النادرة والمستعملة في فضاء حميمي دافئ.',
    },
    storyP2: {
      fr: "Comme un arbre aux branches généreuses, la librairie réunit romanciers, poètes, historiens et jeunes lecteurs autour de rencontres ouvertes à tous.",
      ar: 'ومثل شجرة وارفة الظلال، تجمع المكتبة الروائيين والشعراء والمؤرخين والقراء الشباب في أمسيات ثقافية وحفلات توقيع مفتوحة للجميع.',
    },
    agendaTitle: { fr: 'Prochains rendez-vous', ar: 'المواعيد الثقافية القادمة' },
    reserveSeat: { fr: 'Réserver une place', ar: 'احجز مقعداً' },
    seatReserved: { fr: 'Place réservée', ar: 'تم حجز مقعدك' },
    seatsLeft: {
      fr: (n: number) => `${n} places restantes`,
      ar: (n: number) => `بقي ${n} مقعداً`,
    },
  },
  visit: {
    eyebrow: { fr: 'Plan d’accès & Commande spéciale', ar: 'الموقع على الخريطة وطلب كتاب خاص' },
    title: {
      fr: 'Nous retrouver à Sidi Yahia ou commander un ouvrage.',
      ar: 'زيارتنا في سيدي يحيى أو طلب كتاب مخصص.',
    },
    addressLabel: { fr: 'Adresse', ar: 'العنوان' },
    addressValue: {
      fr: '48, Chemin Sidi Yahia, Hydra, 16035 Alger',
      ar: '48 طريق سيدي يحيى، حيدرة، 16035 الجزائر العاصمة',
    },
    hoursLabel: { fr: 'Horaires d’ouverture', ar: 'أوقات العمل' },
    hoursSchedule: [
      {
        day: { fr: 'Samedi – Jeudi', ar: 'السبت – الخميس' },
        hours: '09:30 – 19:30',
      },
      {
        day: { fr: 'Vendredi', ar: 'الجمعة' },
        hours: '15:00 – 19:30',
      },
    ],
    openMapsBtn: {
      fr: 'Itinéraire Google Maps',
      ar: 'الاتجاهات عبر خرائط غوغل',
    },
    coordinatesLabel: {
      fr: 'Quartier Sidi Yahia · Hydra, Alger',
      ar: 'حي سيدي يحيى · حيدرة، الجزائر',
    },
    requestTitle: {
      fr: 'Rechercher ou commander un livre introuvable',
      ar: 'طلب كتاب خاص أو البحث عن طبعة معينة',
    },
    requestSubtitle: {
      fr: 'Vous cherchez un essai, un manuel universitaire ou une édition épuisée ? Laissez-nous le titre et nous vous répondons sous 24h.',
      ar: 'هل تبحث عن رواية، مرجع جامعي أو طبعة قديمة؟ اترك لنا تفاصيل الكتاب وسنتواصل معك خلال 24 ساعة.',
    },
    formName: { fr: 'Votre nom', ar: 'الاسم الكامل' },
    formPhone: { fr: 'Téléphone ou e-mail', ar: 'رقم الهاتف أو البريد الإلكتروني' },
    formBook: { fr: 'Titre du livre & auteur souhaité', ar: 'عنوان الكتاب واسم المؤلف' },
    formSubmit: { fr: 'Envoyer la demande', ar: 'إرسال الطلب' },
    formSuccessTitle: {
      fr: 'Demande enregistrée avec soin',
      ar: 'تم تسجيل طلبكم بنجاح',
    },
    formSuccessDesc: {
      fr: 'Notre équipe à Sidi Yahia vérifie la disponibilité en rayon et auprès de nos éditeurs partenaires.',
      ar: 'سيقوم فريق المكتبة في سيدي يحيى بالتحقق من توفر الكتاب والرد عليكم في أقرب وقت.',
    },
    formReset: { fr: 'Faire une autre demande', ar: 'إرسال طلب آخر' },
  },
  cart: {
    title: { fr: 'Votre Panier', ar: 'سلة المشتريات' },
    emptyTitle: { fr: 'Votre panier est vide', ar: 'سلتك فارغة حالياً' },
    emptyDesc: {
      fr: 'Parcourez nos branches littéraires pour réserver vos lectures en français et en arabe.',
      ar: 'تصفح أغصان الفهرس لاختيار كتبك المفضلة باللغتين العربية والفرنسية.',
    },
    browseBtn: { fr: 'Découvrir les livres', ar: 'تصفح الكتب' },
    subtotal: { fr: 'Sous-total', ar: 'المجموع الفرعي' },
    deliveryNote: {
      fr: 'Retrait gratuit à Sidi Yahia · Livraison à Alger (400 DA, offerte dès 5 000 DA)',
      ar: 'استلام مجاني من مكتبة سيدي يحيى · توصيل داخل الجزائر العاصمة (400 د.ج، مجاني ابتداءً من 5000 د.ج)',
    },
    deliveryFeeLabel: { fr: 'Livraison', ar: 'التوصيل' },
    freeLabel: { fr: 'Gratuit', ar: 'مجاني' },
    totalLabel: { fr: 'Total estimé', ar: 'المجموع الكلي' },
    pickupOption: { fr: 'Retrait en librairie (Sidi Yahia)', ar: 'استلام من المكتبة (سيدي يحيى)' },
    deliveryOption: { fr: 'Livraison à domicile (Alger)', ar: 'توصيل للمنزل (الجزائر العاصمة)' },
    checkoutName: { fr: 'Nom complet', ar: 'الاسم الكامل' },
    checkoutPhone: { fr: 'Numéro de téléphone', ar: 'رقم الهاتف' },
    checkoutAddress: { fr: 'Adresse de livraison (Alger)', ar: 'عنوان التوصيل' },
    confirmOrder: { fr: 'Confirmer la réservation', ar: 'تأكيد الطلب' },
    orderSuccessTitle: {
      fr: 'Réservation confirmée',
      ar: 'تم تأكيد طلبك بنجاح',
    },
    orderSuccessDesc: {
      fr: 'Paiement à la réception ou en librairie. Vos ouvrages sont mis de côté au comptoir.',
      ar: 'الدفع عند الاستلام أو في المكتبة. تم حجز كتبك وسنتصل بك للتأكيد.',
    },
    continueShopping: { fr: 'Retour au catalogue', ar: 'العودة إلى الفهرس' },
    remove: { fr: 'Retirer', ar: 'إزالة' },
  },
  footer: {
    tagline: {
      fr: 'Librairie indépendante, papeterie fine et carrefour culturel à Hydra, Alger.',
      ar: 'مكتبة مستقلة وفضاء ثقافي في قلب سيدي يحيى، حيدرة، الجزائر.',
    },
    rights: {
      fr: "© 2026 Librairie L'Arbre à Dires — 48 Chemin Sidi Yahia, Alger.",
      ar: '© 2026 مكتبة شجرة الأقوال — 48 طريق سيدي يحيى، الجزائر.',
    },
  },
} as const;

export function formatPrice(priceDzd: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat('fr-DZ').format(priceDzd);
  return `${formatted} ${UI_COPY.catalog.currency[locale]}`;
}
