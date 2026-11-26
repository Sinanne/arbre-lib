export type Locale = 'fr' | 'ar';

export type BookCategory =
  | 'all'
  | 'fiction'
  | 'poetry'
  | 'essays'
  | 'used_rare'
  | 'youth';

export type BookLanguageFilter = 'all' | 'fr' | 'ar' | 'bilingual';

export type BookCondition = 'new' | 'used';

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface Book {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  category: Exclude<BookCategory, 'all'>;
  language: Exclude<BookLanguageFilter, 'all'>;
  condition: BookCondition;
  priceDzd: number;
  publisher: LocalizedText;
  year: number;
  pages: number;
  isbn: string;
  inStock: boolean;
  featured?: boolean;
  imageUrl?: string;
  coverStyle: {
    bg: string;
    accent: string;
    text: string;
    motif: 'arch' | 'botanical' | 'geometric' | 'calligraphy' | 'horizon' | 'medallion';
  };
  synopsis: LocalizedText;
  excerpt: LocalizedText;
}

export interface LiteraryEvent {
  id: string;
  dateLabel: LocalizedText;
  time: string;
  type: LocalizedText;
  title: LocalizedText;
  guest: LocalizedText;
  description: LocalizedText;
  seatsLeft: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}
