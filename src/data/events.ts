import type { LiteraryEvent } from '../types/library';

export const LITERARY_EVENTS: LiteraryEvent[] = [
  {
    id: 'event-signature-algiers',
    dateLabel: {
      fr: 'Samedi 05 Décembre 2026',
      ar: 'السبت 05 ديسمبر 2026',
    },
    time: '16:30',
    type: {
      fr: 'Rencontre & Dédicace',
      ar: 'لقاء وتوقيع كتاب',
    },
    title: {
      fr: "Autour des « Cahiers d'Alger et de la Casbah »",
      ar: 'حول رواية «دفاتر الجزائر والقصبة»',
    },
    guest: {
      fr: 'Avec Yasmine Belkacem',
      ar: 'بحضور الكاتبة ياسمين بلقاسم',
    },
    description: {
      fr: 'Discussion sur la mémoire des librairies algéroises suivie d’une séance de dédicaces autour d’un thé.',
      ar: 'حوار حول ذاكرة المكتبات العاصمية متبوع بجلسة توقيع وتبادل ثقافي.',
    },
    seatsLeft: 12,
  },
  {
    id: 'event-poetry-night',
    dateLabel: {
      fr: 'Jeudi 17 Décembre 2026',
      ar: 'الخميس 17 ديسمبر 2026',
    },
    time: '18:00',
    type: {
      fr: 'Soirée Poésie Bilingue',
      ar: 'أمسية شعرية ثنائية اللغة',
    },
    title: {
      fr: 'Voix croisées : lectures en arabe et en français',
      ar: 'أصوات متقاطعة: قراءات شعرية بالعربية والفرنسية',
    },
    guest: {
      fr: 'Animée par Kamel Benmansour',
      ar: 'بتقديم الشاعر كمال بن منصور',
    },
    description: {
      fr: 'Scène ouverte et lecture du recueil « Chants de l’Olivier et du Vent » accompagnée au oud.',
      ar: 'قراءات مختارة من ديوان «الزيتون والريح» مع فقرات مفتوحة لعشاق الشعر.',
    },
    seatsLeft: 8,
  },
  {
    id: 'event-used-books-morning',
    dateLabel: {
      fr: 'Samedi 26 Décembre 2026',
      ar: 'السبت 26 ديسمبر 2026',
    },
    time: '10:30',
    type: {
      fr: 'Matinée des Bouquinistes',
      ar: 'صباحية الكتب المستعملة والنادرة',
    },
    title: {
      fr: 'Arrivage d’éditions anciennes & bourse d’échange',
      ar: 'وصول طبعات قديمة وجلسة لتبادل الكتب',
    },
    guest: {
      fr: "L'équipe de L'Arbre à Dires",
      ar: 'بإشراف فريق مكتبة شجرة الأقوال',
    },
    description: {
      fr: 'Découverte de notre nouvelle caisse de classiques maghrébins des années 70 et 80.',
      ar: 'اكتشاف مجموعة جديدة من كلاسيكيات الأدب المغاربي من السبعينيات والثمانينيات.',
    },
    seatsLeft: 19,
  },
];
