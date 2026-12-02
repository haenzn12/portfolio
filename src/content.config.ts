/**
 * Definition der Content Collections.
 * ---------------------------------------------------------------------------
 * "case-studies": jede Markdown-/MDX-Datei wird zu einer Case Study.
 *   Deutsch:  src/content/case-studies/de/musterdepot.md → /arbeiten/musterdepot/
 *   Englisch: src/content/case-studies/en/musterdepot.md → /en/work/musterdepot/
 * Beide Sprachfassungen haben denselben Dateinamen.
 *
 * Die LAYOUT-Felder (reihenfolge, featured, inArbeit, kartenfarbe, bildschirm,
 * cover) werden nur in der DEUTSCHEN Datei gepflegt und gelten für beide
 * Sprachen. In der englischen Datei stehen nur die Texte.
 *
 * Das Schema unten prüft beim Build, ob alle Pflichtfelder im Kopfbereich
 * (Frontmatter) einer Datei vorhanden und korrekt sind.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      /** Titel der Case Study */
      title: z.string(),
      /** Ein bis zwei Sätze für Übersicht und Meta-Description */
      kurzbeschreibung: z.string(),
      firma: z.string(),
      /** Freitext, z. B. "2023 – 2024" */
      zeitraum: z.string(),
      /** Eigene Rolle im Projekt */
      rolle: z.string(),
      /** Team-Zusammensetzung, z. B. "1 PM, 3 Devs" */
      team: z.string(),
      tags: z.array(z.string()).default([]),
      /** Layout (nur DE): optionales Titelbild (Pfad relativ zur Markdown-Datei) */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Layout (nur DE): Sortierung, kleinere Zahl = weiter oben */
      reihenfolge: z.number().int().optional(),
      /** Layout (nur DE): true = erscheint auf der Startseite */
      featured: z.boolean().optional(),
      /** Layout (nur DE): true = Karte zeigt das Schild „Case Study folgt“ */
      inArbeit: z.boolean().optional(),
      /** Layout (nur DE): Hintergrundfarbe der Vorschau-Karte */
      kartenfarbe: z.enum(['rosa', 'oliv', 'salbei', 'sand']).optional(),
      /** Layout (nur DE): Form des Screens, "hoch" = App, "breit" = Web/Desktop */
      bildschirm: z.enum(['hoch', 'breit']).optional(),
      /**
       * Optionale Anmerkungs-Labels auf der Vorschau-Karte (max. 3),
       * z. B. { text: 'Usability-Test', position: 'unten-links' }
       */
      anmerkungen: z
        .array(
          z.object({
            text: z.string(),
            position: z
              .enum(['oben-links', 'oben-rechts', 'unten-links', 'unten-rechts'])
              .default('unten-links'),
          }),
        )
        .max(3)
        .optional(),
    }),
});

export const collections = { 'case-studies': caseStudies };
