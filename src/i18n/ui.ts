export const languages = {
  en: { label: 'English', short: 'EN' },
  pt: { label: 'Português', short: 'PT' },
  es: { label: 'Español', short: 'ES' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Locales that already have translated content. Others are shown but link to the default. */
export const publishedLangs: Lang[] = ['en'];

const en = {
  'nav.menu': 'Menu',
  'nav.close': 'Close menu',
  'nav.language': 'Language',
  'nav.new': 'New',
  'cta.learnMore': 'Learn More',
  'cta.contact': 'Contact Us',
  'footer.follow': 'Follow',
  'footer.landline': '(National Landline call)',
  'footer.certified': 'Certified with the NP EN ISO 9001:2015 - Quality Management System',
  'footer.cofinanced': 'Cofinanced by:',
  'footer.madeBy': 'Made with ❤️ by',
  'footer.privacy': 'Privacy Policy',
  'footer.cookies': 'Cookies Policy',
  'footer.complaints': 'Complaints Book',
  'footer.quality': 'Quality Policy',
  'footer.suppliers': 'Suppliers',
  'form.name': 'Name',
  'form.country': 'Country',
  'form.countryPlaceholder': 'Select your country',
  'form.email': 'Email',
  'form.message': 'Message (optional)',
  'form.acceptPrivacy': 'I accept the',
  'form.privacyPolicy': 'Privacy Policy',
  'form.honeypot': 'Please leave this field empty.',
  'form.submit': 'Submit',
  'form.sending': 'Sending…',
} as const;

export type UiKey = keyof typeof en;

/** Missing keys fall back to English. */
export const ui: { en: Record<UiKey, string> } & Record<Exclude<Lang, 'en'>, Partial<Record<UiKey, string>>> = {
  en,
  pt: {},
  es: {},
};
