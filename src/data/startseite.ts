/**
 * Texte der Startseite an einer Stelle.
 * ---------------------------------------------------------------------------
 * Alle Texte stammen aus dem Entwurf design/startseite-c.html und sind
 * PLATZHALTER, bis Hannah die endgültigen Texte liefert.
 */

/** Die drei Zeilen unter dem Porträt im Hero */
export const heroZeilen = [
  'Product Designerin aus Leipzig',
  'Fintech · Travel · Design Systems',
  'baut mit KI',
];

/** Begriffe im Laufband (werden automatisch wiederholt) */
export const laufband = [
  'Case Studies',
  'Product Design',
  'User Research',
  'Design Systems',
  'KI-Workflow',
];

export const intro = {
  text: 'Ich gestalte digitale Produkte von der ersten Research-Frage bis zum Launch. Am liebsten dort, wo Dinge kompliziert sind und sich trotzdem einfach anfühlen sollen: Geld, Reisen, Vertrauen.',
  polaroids: [
    { bildunterschrift: 'Design Sprint', verlauf: 'linear-gradient(160deg, #c9c27a, #6e6440)', drehung: -4 },
    { bildunterschrift: 'Testessen', verlauf: 'linear-gradient(160deg, #e9c2d0, #b0778d)', drehung: 3 },
  ],
};

export const arbeitenText =
  'Vier Projekte aus Fintech und Travel: von Research über Konzept bis zum System, auf dem andere weiterbauen.';

export const ki = {
  text: 'KI ist mein Sparringspartner, nicht mein Ersatz. Diese Website ist das beste Beispiel: entworfen von mir, gebaut zusammen mit Claude.',
  schritte: [
    {
      label: '01 · Verstehen',
      titel: 'Denken',
      text: 'Research-Synthese, Interview-Leitfäden, Konkurrenzanalysen schneller aufbereiten. Die Schlüsse ziehe ich selbst.',
    },
    {
      label: '02 · Bauen',
      titel: 'Bauen',
      text: 'Vom Figma-Entwurf zum echten Prototypen in Code. Ideen testen, solange sie noch billig sind.',
    },
    {
      label: '03 · Prüfen',
      titel: 'Prüfen',
      text: 'Kontraste, Barrierefreiheit, Microcopy-Varianten: KI findet Lücken, ich entscheide.',
    },
  ],
  protokoll: {
    kommentar: '# So ist diese Seite entstanden (Platzhalter)',
    zeilen: [
      { wer: 'hannah', text: 'Ich will analoge 90s-Vibes, aber erstklassig digital.' },
      { wer: 'claude', text: 'Drei Style Tiles: Zine, Warm Retro, 90s Studio …' },
      { wer: 'hannah', text: 'C. Aber Case Studies müssen ruhig und lesbar bleiben.' },
    ],
  },
};

export const weg = {
  text: 'Kein gerader Lebenslauf, und genau das hilft mir, Produkte aus vielen Blickwinkeln zu sehen.',
  stationen: [
    { label: 'Ausbildung', titel: 'Bankkauffrau', text: ': Finanzen aus Sicht der Kund:innen' },
    {
      label: 'Studium',
      titel: 'Buch- und Medienproduktion',
      text: ', HTWK Leipzig, mit Automatisierung per Skript',
    },
    { label: '2021–2026', titel: 'UX/UI Design bei Evergreen', text: ': Fintech, Research, Design System' },
    { label: 'Seit 2026', titel: 'UX/UI Design bei flüge.de', text: ': Travel' },
  ],
  freizeit: 'Außerhalb der Arbeit stehe ich mit meiner Band auf der Bühne, bin auf Reisen oder draußen.',
  polaroids: [
    { bildunterschrift: 'Auf der Bühne', verlauf: 'linear-gradient(160deg, #a3ad6a, #4c4630)', drehung: -6 },
    { bildunterschrift: 'Unterwegs', verlauf: 'linear-gradient(160deg, #e7c9a9, #9c6d4e)', drehung: 4 },
    { bildunterschrift: 'Platzhalter', verlauf: 'linear-gradient(160deg, #e9c2d0, #9b6a7f)', drehung: -1 },
  ],
};

export const kontaktText =
  'Ich suche eine neue Rolle im Product Design. Wenn du ein Team hast, das gute Produkte ernst nimmt, freu ich mich von dir zu hören.';
