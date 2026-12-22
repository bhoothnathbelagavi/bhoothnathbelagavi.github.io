export type Locale = 'en' | 'kn' | 'hi' | 'mr';

export type LocaleInfo = {
  code: Locale;
  label: string;
  nativeLabel: string;
  htmlLang: string;
  dir: 'ltr';
};

export type NavKey = 'home' | 'explore' | 'catalogue' | 'planVisit';

export type CatalogueCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type CataloguePageCopy = {
  title: string;
  description: string;
  statusHeading: string;
  statusBody: string;
  note: string;
  categoriesHeading: string;
  categoriesIntro: string;
};
