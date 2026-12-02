/**
 * Sprachen der Website: Deutsch (Standard) und Englisch.
 * ---------------------------------------------------------------------------
 * - Deutsche Seiten liegen ohne Präfix:   /arbeiten/, /ki/ …
 * - Englische Seiten liegen unter /en/:   /en/work/, /en/ai/ …
 * Hier stehen die Adressen aller Seiten und die kurzen Texte der Oberfläche
 * (Buttons, Navigation, Labels) in beiden Sprachen.
 *
 * Englische Texte sind ÜBERSETZUNGS-PLATZHALTER (von Claude übersetzt,
 * von Hannah noch nicht geprüft).
 */

export const sprachen = ['de', 'en'] as const;
export type Sprache = (typeof sprachen)[number];
export const standardSprache: Sprache = 'de';

/** Alle Seiten der Website mit ihrer Adresse pro Sprache */
export const seiten = {
  start: { de: '/', en: '/en/' },
  arbeiten: { de: '/arbeiten/', en: '/en/work/' },
  ki: { de: '/ki/', en: '/en/ai/' },
  ueberMich: { de: '/ueber-mich/', en: '/en/about/' },
  lebenslauf: { de: '/lebenslauf/', en: '/en/cv/' },
  impressum: { de: '/impressum/', en: '/en/legal-notice/' },
  datenschutz: { de: '/datenschutz/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Sprache, string>>;

export type Seite = keyof typeof seiten;

/** Adresse einer Seite in einer Sprache. Mit slug: Detailseite einer Case Study. */
export function url(seite: Seite, sprache: Sprache, slug?: string): string {
  const basis = seiten[seite][sprache];
  return slug ? `${basis}${slug}/` : basis;
}

/** Hauptnavigation: Reihenfolge = Anzeige-Reihenfolge */
export function navigation(sprache: Sprache) {
  const t = ui[sprache];
  return [
    { seite: 'arbeiten', label: t.nav.arbeiten, href: url('arbeiten', sprache) },
    { seite: 'ki', label: t.nav.ki, href: url('ki', sprache) },
    { seite: 'ueberMich', label: t.nav.ueberMich, href: url('ueberMich', sprache) },
    { seite: 'lebenslauf', label: t.nav.lebenslauf, href: url('lebenslauf', sprache) },
    { seite: 'kontakt', label: t.nav.kontakt, href: `${url('start', sprache)}#kontakt` },
  ] as const;
}

/** Kurze Texte der Oberfläche */
export const ui = {
  de: {
    locale: 'de_DE',
    name: 'Deutsch',
    rolle: 'Product Designerin',
    beschreibung: 'Portfolio von Hannah Zobel, Product Designerin. (Platzhalter – Text folgt.)',
    skipLink: 'Zum Inhalt springen',
    nav: {
      label: 'Hauptnavigation',
      menue: 'Menü',
      schliessen: 'Schließen',
      arbeiten: 'Arbeiten',
      ki: 'KI',
      ueberMich: 'Über mich',
      lebenslauf: 'Lebenslauf',
      kontakt: 'Kontakt',
    },
    sprachwahl: {
      label: 'Sprache und Ansicht',
      mdLabel: 'MD – Markdown-Ansicht',
    },
    footer: {
      gebaut: 'gebaut mit Astro & KI',
      rechtliches: 'Rechtliches',
      impressum: 'Impressum',
      datenschutz: 'Datenschutz',
    },
    portraitAlt: 'Hannah Zobel lächelt in die Kamera, Schwarzweißfoto vor einer Graffiti-Wand',
    portraitPlatzhalter: 'Platzhalter: Foto kommt hier hin',
    karte: {
      folgt: 'Case Study folgt',
      schlagworte: 'Schlagworte',
    },
    case: {
      zurueck: '← Alle Arbeiten',
      firma: 'Firma',
      zeitraum: 'Zeitraum',
      rolle: 'Rolle',
      team: 'Team',
    },
    lebenslauf: {
      erfahrung: 'Berufserfahrung',
      ausbildung: 'Ausbildung',
      skills: 'Skills',
      sprachen: 'Sprachen',
      pdfDe: 'Lebenslauf als PDF (Deutsch)',
      pdfEn: 'CV as PDF (English)',
    },
  },
  en: {
    locale: 'en_US',
    name: 'English',
    rolle: 'Product Designer',
    beschreibung: 'Portfolio of Hannah Zobel, Product Designer. (Placeholder – text to follow.)',
    skipLink: 'Skip to content',
    nav: {
      label: 'Main navigation',
      menue: 'Menu',
      schliessen: 'Close',
      arbeiten: 'Work',
      ki: 'AI',
      ueberMich: 'About',
      lebenslauf: 'CV',
      kontakt: 'Contact',
    },
    sprachwahl: {
      label: 'Language and view',
      mdLabel: 'MD – Markdown view',
    },
    footer: {
      gebaut: 'built with Astro & AI',
      rechtliches: 'Legal',
      impressum: 'Legal notice',
      datenschutz: 'Privacy',
    },
    portraitAlt: 'Hannah Zobel smiling at the camera, black-and-white photo in front of a graffiti wall',
    portraitPlatzhalter: 'Placeholder: photo goes here',
    karte: {
      folgt: 'Case study coming soon',
      schlagworte: 'Tags',
    },
    case: {
      zurueck: '← All work',
      firma: 'Company',
      zeitraum: 'Period',
      rolle: 'Role',
      team: 'Team',
    },
    lebenslauf: {
      erfahrung: 'Experience',
      ausbildung: 'Education',
      skills: 'Skills',
      sprachen: 'Languages',
      pdfDe: 'Lebenslauf als PDF (Deutsch)',
      pdfEn: 'CV as PDF (English)',
    },
  },
} as const;
