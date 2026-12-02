/**
 * Texte der Startseite an einer Stelle, auf Deutsch und Englisch.
 * ---------------------------------------------------------------------------
 * Deutsch: aus dem Entwurf design/startseite-c.html, PLATZHALTER.
 * Englisch: ÜBERSETZUNGS-PLATZHALTER (von Claude übersetzt, noch nicht
 * von Hannah geprüft).
 */
import type { Sprache } from '../i18n/sprachen';

interface Polaroid {
  bildunterschrift: string;
  verlauf: string;
  drehung: number;
}

/** Notiz im Hero: kurzes Label, aufgeklappt Text und optional ein Link */
interface HeroNotiz {
  label: string;
  text: string;
  link?: { text: string; ziel: 'arbeiten' | 'ki' | 'ueberMich' | 'lebenslauf' | 'kontakt' };
}

interface StartseiteTexte {
  heroZeilen: string[];
  /** Genau 4 Notizen um das Foto: links oben, links unten, rechts oben, rechts unten */
  heroNotizen: [HeroNotiz, HeroNotiz, HeroNotiz, HeroNotiz];
  laufband: string[];
  intro: {
    titel: [string, string];
    label: string;
    text: string;
    buttonArbeiten: string;
    buttonLebenslauf: string;
    polaroids: Polaroid[];
  };
  arbeiten: { titel: [string, string]; text: string; alle: string };
  ki: {
    /** Titel in drei Teilen: vor dem Textmarker, markiert, danach */
    titel: [string, string, string];
    text: string;
    schritte: { label: string; titel: string; text: string }[];
    protokollLabel: string;
    protokoll: { kommentar: string; zeilen: { wer: string; text: string }[] };
    mehr: string;
  };
  weg: {
    titel: string;
    text: string;
    stationen: { label: string; titel: string; text: string }[];
    freizeit: string;
    mehr: string;
    polaroids: Polaroid[];
  };
  kontakt: {
    titel: [string, string];
    text: string;
    email: string;
    linkedin: string;
    lebenslauf: string;
  };
}

// Farbverläufe der Polaroid-Platzhalter (gleich in beiden Sprachen)
const verlauf = {
  oliv: 'linear-gradient(160deg, #c9c27a, #6e6440)',
  rosa: 'linear-gradient(160deg, #e9c2d0, #b0778d)',
  moos: 'linear-gradient(160deg, #a3ad6a, #4c4630)',
  sand: 'linear-gradient(160deg, #e7c9a9, #9c6d4e)',
  beere: 'linear-gradient(160deg, #e9c2d0, #9b6a7f)',
};

export const startseite: Record<Sprache, StartseiteTexte> = {
  de: {
    heroZeilen: ['Product Designerin aus Leipzig', 'Fintech · Travel · Design Systems', 'baut mit KI'],
    // PLATZHALTER: Inhalte aus bestehenden Texten der Seite, bis Hannah entscheidet
    heroNotizen: [
      {
        label: 'Bankkauffrau',
        text: 'Mein Weg ins Design begann am Bankschalter: Finanzen kenne ich aus Sicht der Kund:innen.',
        link: { text: 'Mein Weg →', ziel: 'ueberMich' },
      },
      {
        label: 'Geld · Reisen · Vertrauen',
        text: 'Am liebsten gestalte ich dort, wo Dinge kompliziert sind und sich trotzdem einfach anfühlen sollen.',
        link: { text: 'Meine Arbeiten →', ziel: 'arbeiten' },
      },
      {
        label: 'baut mit KI',
        text: 'Diese Website: entworfen von mir, gebaut zusammen mit Claude. KI findet Lücken, ich entscheide.',
        link: { text: 'Mein KI-Workflow →', ziel: 'ki' },
      },
      {
        label: 'Band & Bühne',
        text: 'Außerhalb der Arbeit stehe ich mit meiner Band auf der Bühne, bin auf Reisen oder draußen.',
      },
    ],
    laufband: ['Case Studies', 'Product Design', 'User Research', 'Design Systems', 'KI-Workflow'],
    intro: {
      titel: ['Hi, ich', 'bin Hannah'],
      label: 'Platzhalter-Text',
      text: 'Ich gestalte digitale Produkte von der ersten Research-Frage bis zum Launch. Am liebsten dort, wo Dinge kompliziert sind und sich trotzdem einfach anfühlen sollen: Geld, Reisen, Vertrauen.',
      buttonArbeiten: 'Meine Arbeiten →',
      buttonLebenslauf: 'Lebenslauf',
      polaroids: [
        { bildunterschrift: 'Design Sprint', verlauf: verlauf.oliv, drehung: -4 },
        { bildunterschrift: 'Testessen', verlauf: verlauf.rosa, drehung: 3 },
      ],
    },
    arbeiten: {
      titel: ['Ausgewählte', 'Arbeiten'],
      text: 'Vier Projekte aus Fintech und Travel: von Research über Konzept bis zum System, auf dem andere weiterbauen.',
      alle: 'Alle Arbeiten ansehen →',
    },
    ki: {
      titel: ['Wie ich mit', 'KI', 'arbeite'],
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
      protokollLabel: 'Beispiel aus dem Arbeitsprotokoll',
      protokoll: {
        kommentar: '# So ist diese Seite entstanden (Platzhalter)',
        zeilen: [
          { wer: 'hannah', text: 'Ich will analoge 90s-Vibes, aber erstklassig digital.' },
          { wer: 'claude', text: 'Drei Style Tiles: Zine, Warm Retro, 90s Studio …' },
          { wer: 'hannah', text: 'C. Aber Case Studies müssen ruhig und lesbar bleiben.' },
        ],
      },
      mehr: 'Mehr zu meinem KI-Workflow →',
    },
    weg: {
      titel: 'Mein Weg',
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
      mehr: 'Mehr über mich →',
      polaroids: [
        { bildunterschrift: 'Auf der Bühne', verlauf: verlauf.moos, drehung: -6 },
        { bildunterschrift: 'Unterwegs', verlauf: verlauf.sand, drehung: 4 },
        { bildunterschrift: 'Platzhalter', verlauf: verlauf.beere, drehung: -1 },
      ],
    },
    kontakt: {
      titel: ['Lass uns', 'reden'],
      text: 'Ich suche eine neue Rolle im Product Design. Wenn du ein Team hast, das gute Produkte ernst nimmt, freu ich mich von dir zu hören.',
      email: 'E-Mail schreiben',
      linkedin: 'LinkedIn',
      lebenslauf: 'Lebenslauf',
    },
  },

  // ---------------------------------------------------------------------
  // ENGLISCH – Übersetzungs-Platzhalter, bitte prüfen
  // ---------------------------------------------------------------------
  en: {
    heroZeilen: ['Product designer from Leipzig', 'Fintech · Travel · Design Systems', 'builds with AI'],
    heroNotizen: [
      {
        label: 'Bank clerk',
        text: 'My path into design started at the bank counter: I know finance from the customer’s point of view.',
        link: { text: 'My path →', ziel: 'ueberMich' },
      },
      {
        label: 'Money · Travel · Trust',
        text: 'I like designing where things are complicated but should still feel simple.',
        link: { text: 'My work →', ziel: 'arbeiten' },
      },
      {
        label: 'builds with AI',
        text: 'This website: designed by me, built together with Claude. AI finds the gaps, I decide.',
        link: { text: 'My AI workflow →', ziel: 'ki' },
      },
      {
        label: 'Band & stage',
        text: 'Outside of work I’m on stage with my band, travelling or outdoors.',
      },
    ],
    laufband: ['Case Studies', 'Product Design', 'User Research', 'Design Systems', 'AI Workflow'],
    intro: {
      titel: ["Hi, I'm", 'Hannah'],
      label: 'Placeholder text',
      text: 'I design digital products from the first research question to launch. Ideally where things are complicated but should still feel simple: money, travel, trust.',
      buttonArbeiten: 'My work →',
      buttonLebenslauf: 'CV',
      polaroids: [
        { bildunterschrift: 'Design sprint', verlauf: verlauf.oliv, drehung: -4 },
        { bildunterschrift: 'Test lunch', verlauf: verlauf.rosa, drehung: 3 },
      ],
    },
    arbeiten: {
      titel: ['Selected', 'work'],
      text: 'Four projects from fintech and travel: from research and concept to the system others build on.',
      alle: 'See all work →',
    },
    ki: {
      titel: ['How I work with', 'AI', ''],
      text: 'AI is my sparring partner, not my replacement. This website is the best example: designed by me, built together with Claude.',
      schritte: [
        {
          label: '01 · Understand',
          titel: 'Think',
          text: 'Prepare research synthesis, interview guides and competitor analyses faster. I draw the conclusions myself.',
        },
        {
          label: '02 · Build',
          titel: 'Build',
          text: 'From Figma design to a real prototype in code. Test ideas while they are still cheap.',
        },
        {
          label: '03 · Review',
          titel: 'Review',
          text: 'Contrast, accessibility, microcopy variants: AI finds the gaps, I decide.',
        },
      ],
      protokollLabel: 'Example from the work log',
      protokoll: {
        kommentar: '# How this site came about (placeholder)',
        zeilen: [
          { wer: 'hannah', text: 'I want analogue 90s vibes, but first-class digital.' },
          { wer: 'claude', text: 'Three style tiles: Zine, Warm Retro, 90s Studio …' },
          { wer: 'hannah', text: 'C. But case studies have to stay calm and readable.' },
        ],
      },
      mehr: 'More about my AI workflow →',
    },
    weg: {
      titel: 'My path',
      text: 'Not a straight CV, and that is exactly what helps me see products from many angles.',
      stationen: [
        { label: 'Apprenticeship', titel: 'Bank clerk', text: ': finance from the customer’s point of view' },
        {
          label: 'Studies',
          titel: 'Book and media production',
          text: ', HTWK Leipzig, with automation via scripting',
        },
        { label: '2021–2026', titel: 'UX/UI design at Evergreen', text: ': fintech, research, design system' },
        { label: 'Since 2026', titel: 'UX/UI design at flüge.de', text: ': travel' },
      ],
      freizeit: 'Outside of work I’m on stage with my band, travelling or outdoors.',
      mehr: 'More about me →',
      polaroids: [
        { bildunterschrift: 'On stage', verlauf: verlauf.moos, drehung: -6 },
        { bildunterschrift: 'On the road', verlauf: verlauf.sand, drehung: 4 },
        { bildunterschrift: 'Placeholder', verlauf: verlauf.beere, drehung: -1 },
      ],
    },
    kontakt: {
      titel: ["Let's", 'talk'],
      text: 'I’m looking for a new role in product design. If your team takes good products seriously, I’d love to hear from you.',
      email: 'Write an email',
      linkedin: 'LinkedIn',
      lebenslauf: 'CV',
    },
  },
};
